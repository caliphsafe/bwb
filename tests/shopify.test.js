import {test} from 'node:test';
import assert from 'node:assert/strict';
process.env.SHOPIFY_STORE_DOMAIN='test-store.myshopify.com';
process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN='test-token';
const {configured,catalog,product,cartOperation}=await import('../lib/shopify.js');
const variant={id:'gid://shopify/ProductVariant/1',title:'16 oz',availableForSale:true,selectedOptions:[{name:'Weight',value:'16 oz'}],price:{amount:'175',currencyCode:'USD'}};
const p={id:'gid://shopify/Product/1',handle:'gloves',title:'Gloves',variants:{nodes:[variant],pageInfo:{hasNextPage:false}},images:{nodes:[]}};
const cart={id:'gid://shopify/Cart/1?key=test',checkoutUrl:'https://test-store.myshopify.com/checkouts/c/test',totalQuantity:1,lines:{nodes:[]}};
test('catalog, product and Shopify cart operations use server API and real IDs',async()=>{
 assert(configured);const old=global.fetch;const calls=[];
 global.fetch=async(url,init)=>{const body=JSON.parse(init.body);calls.push(body);assert.match(url,/test-store.myshopify.com\/api\/2026-10\/graphql.json/);assert.equal(init.headers['Shopify-Storefront-Private-Token'],'test-token');let data;
 if(body.query.includes('query Catalog'))data={products:{nodes:[p],pageInfo:{hasNextPage:false}}};
 else if(body.query.includes('query Item'))data={product:p};
 else if(body.query.includes('query Cart'))data={cart};
 else {const key=['cartCreate','cartLinesAdd','cartLinesUpdate','cartLinesRemove'].find(k=>body.query.includes(k+'('));data={[key]:{cart,userErrors:[]}};}
 return new Response(JSON.stringify({data}),{status:200});};
 try{assert.equal((await catalog()).status,'live');assert.equal((await product('gloves')).variants.nodes[0].id,variant.id);const input={cartId:cart.id,variantId:variant.id,lineId:'gid://shopify/CartLine/1',quantity:1};for(const action of ['create','get','add','update','remove'])assert.equal((await cartOperation(action,input)).checkoutUrl,cart.checkoutUrl);assert.equal(calls.length,7)}finally{global.fetch=old}
});
test('error handling does not substitute preview products for live failures',async()=>{const old=global.fetch;global.fetch=async()=>new Response(JSON.stringify({errors:[{message:'Unauthorized'}]}),{status:200});try{assert.deepEqual(await catalog(),{products:[],status:'error'});await assert.rejects(()=>cartOperation('get',{cartId:cart.id}))}finally{global.fetch=old}});
