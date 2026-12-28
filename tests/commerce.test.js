import {test} from 'node:test';
import assert from 'node:assert/strict';
import {money,variantFor,initialSelection,possible,validateCartInput,safeCheckout} from '../lib/commerce.js';
const variants=[{id:'1',availableForSale:false,selectedOptions:[{name:'Color',value:'Red'},{name:'Weight',value:'12 oz'}]},{id:'2',availableForSale:true,selectedOptions:[{name:'Color',value:'Black'},{name:'Weight',value:'16 oz'}]}];
test('chooses first available variant',()=>assert.deepEqual(initialSelection({variants:{nodes:variants}}),{Color:'Black',Weight:'16 oz'}));
test('exact variant resolution and unavailable options',()=>{assert.equal(variantFor(variants,{Color:'Black',Weight:'16 oz'}).id,'2');assert.equal(variantFor(variants,{Color:'Black',Weight:'12 oz'}),undefined);assert.equal(possible(variants,{Weight:'12 oz'},'Color','Red'),false)});
test('cart validates merchandise and quantity',()=>{assert(validateCartInput('create',{variantId:'gid://shopify/ProductVariant/42',quantity:1}));assert(!validateCartInput('create',{variantId:'bad',quantity:1}));assert(!validateCartInput('create',{variantId:'gid://shopify/ProductVariant/42',quantity:0}));assert(validateCartInput('remove',{cartId:'gid://shopify/Cart/abc?key=xyz',lineId:'gid://shopify/CartLine/xyz'}));});
test('money and checkout',()=>{assert.equal(money({amount:'175',currencyCode:'USD'}),'$175.00');assert.equal(safeCheckout('javascript:alert(1)'),null);assert.equal(safeCheckout('https://example.myshopify.com/checkouts/c/abc'),'https://example.myshopify.com/checkouts/c/abc')});
