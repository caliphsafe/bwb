const DOMAIN = process.env.SHOPIFY_STORE_DOMAIN?.trim()?.replace(/^https:\/\//,'').replace(/\/$/,'');
const PRIVATE = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN?.trim();
const PUBLIC = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim();
const VERSION = process.env.SHOPIFY_API_VERSION || '2026-10';
export const configured = Boolean(DOMAIN && /^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i.test(DOMAIN) && (PRIVATE || PUBLIC) && /^20\d{2}-(01|04|07|10)$/.test(VERSION));
export async function shopify(query, variables={}, buyerIp) {
  if (!configured) throw new Error('Online ordering is not available yet.');
  const headers={'Content-Type':'application/json',Accept:'application/json'};
  if (PRIVATE) headers['Shopify-Storefront-Private-Token']=PRIVATE;
  else headers['X-Shopify-Storefront-Access-Token']=PUBLIC;
  if (buyerIp && PRIVATE) headers['Shopify-Storefront-Buyer-IP']=buyerIp;
  const response=await fetch('https://'+DOMAIN+'/api/'+VERSION+'/graphql.json',{method:'POST',headers,body:JSON.stringify({query,variables}),cache:'no-store',signal:AbortSignal.timeout(12000)});
  if(!response.ok) throw new Error('The shop is temporarily unavailable.');
  const json=await response.json();
  if(json.errors?.length || !json.data) throw new Error('The shop is temporarily unavailable.');
  return json.data;
}
const IMAGE='url altText width height';
const MONEY='amount currencyCode';
const PRODUCT=`
 id handle title description productType availableForSale
 featuredImage { ${IMAGE} }
 images(first:20) { nodes { ${IMAGE} } }
 priceRange { minVariantPrice { ${MONEY} } maxVariantPrice { ${MONEY} } }
 options { name values }
 variants(first:100) { nodes { id title availableForSale selectedOptions { name value } price { ${MONEY} } compareAtPrice { ${MONEY} } image { ${IMAGE} } } pageInfo { hasNextPage endCursor } }
`;
export const previewProduct={id:'preview',handle:'body-work-boxing-gloves',title:'Body Work Boxing gloves',description:'Signature Body Work Boxing gloves in black and neon yellow, featuring our original flag logo. Contact us for available weights, pricing and details.',featuredImage:{url:'/images/gloves.webp',altText:'Body Work Boxing black and neon yellow gloves'},images:{nodes:[{url:'/images/gloves.webp',altText:'Body Work Boxing black and neon yellow gloves'}]},options:[],variants:{nodes:[]},availableForSale:false,preview:true};
export async function catalog() {
 if(!configured) return {products:[previewProduct],status:'preview'};
 try {
   let products=[],after=null;
   do { const data=await shopify(`query Catalog($after:String) { products(first:50,after:$after) { nodes { ${PRODUCT} } pageInfo { hasNextPage endCursor } } }`,{after}); products.push(...data.products.nodes); after=data.products.pageInfo.hasNextPage?data.products.pageInfo.endCursor:null; } while(after && products.length<500);
   return {products,status:'live'};
 } catch { return {products:[],status:'error'}; }
}
export async function product(handle) {
 if(!configured) return handle===previewProduct.handle?previewProduct:null;
 const result=await shopify(`query Item($handle:String!) { product(handle:$handle) { ${PRODUCT} } }`,{handle});
 const p=result.product;
 if(p) { let after=p.variants.pageInfo.hasNextPage?p.variants.pageInfo.endCursor:null; while(after){ const d=await shopify(`query Variants($handle:String!,$after:String){product(handle:$handle){variants(first:100,after:$after){nodes{id title availableForSale selectedOptions{name value} price{${MONEY}} compareAtPrice{${MONEY}} image{${IMAGE}}} pageInfo{hasNextPage endCursor}}}}`,{handle,after});const v=d.product.variants;p.variants.nodes.push(...v.nodes);after=v.pageInfo.hasNextPage?v.pageInfo.endCursor:null; }}
 return p;
}
export async function policies() {
 if(!configured) return null;
 try {return (await shopify('{ shop { privacyPolicy { title url } refundPolicy { title url } shippingPolicy { title url } termsOfService { title url } } }')).shop;}catch{return null;}
}
export const CART_FIELDS=`id checkoutUrl totalQuantity cost { subtotalAmount{${MONEY}} totalAmount{${MONEY}} } lines(first:100){ nodes { id quantity merchandise { ... on ProductVariant { id title availableForSale price{${MONEY}} image{${IMAGE}} product{title handle} selectedOptions{name value} } } cost { totalAmount{${MONEY}} } } }`;
export async function cartOperation(action, input={}, ip) {
 let mutation,variables, key;
 switch(action) {
 case 'get': return (await shopify(`query Cart($id:ID!){cart(id:$id){${CART_FIELDS}}}`,{id:input.cartId},ip)).cart;
 case 'create':
 key='cartCreate';mutation=`mutation Create($lines:[CartLineInput!]!){cartCreate(input:{lines:$lines}){cart{${CART_FIELDS}} userErrors{message code}}}`;variables={lines:[{merchandiseId:input.variantId,quantity:input.quantity}]};break;
 case 'add':
 key='cartLinesAdd';mutation=`mutation Add($id:ID!,$lines:[CartLineInput!]!){cartLinesAdd(cartId:$id,lines:$lines){cart{${CART_FIELDS}} userErrors{message code}}}`;variables={id:input.cartId,lines:[{merchandiseId:input.variantId,quantity:input.quantity}]};break;
 case 'update':
 key='cartLinesUpdate';mutation=`mutation Update($id:ID!,$lines:[CartLineUpdateInput!]!){cartLinesUpdate(cartId:$id,lines:$lines){cart{${CART_FIELDS}} userErrors{message code}}}`;variables={id:input.cartId,lines:[{id:input.lineId,quantity:input.quantity}]};break;
 case 'remove':
 key='cartLinesRemove';mutation=`mutation Remove($id:ID!,$lines:[ID!]!){cartLinesRemove(cartId:$id,lineIds:$lines){cart{${CART_FIELDS}} userErrors{message code}}}`;variables={id:input.cartId,lines:[input.lineId]};break;
 default:throw new Error('Invalid action.');
 }
 const result=(await shopify(mutation,variables,ip))[key];
 if(result.userErrors?.length) throw new Error(result.userErrors[0].message);
 if(!result.cart) throw new Error('Your bag could not be updated. Please try again.');
 return result.cart;
}
