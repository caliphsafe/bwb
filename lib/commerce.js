export function money(m) {return m ? new Intl.NumberFormat('en-US',{style:'currency',currency:m.currencyCode}).format(Number(m.amount)) : '';}
export function variantFor(variants,selected) {return variants.find(v=>v.selectedOptions.every(o=>selected[o.name]===o.value));}
export function possible(variants,selected,name,value){return variants.some(v=>v.availableForSale&&v.selectedOptions.every(o=>o.name===name?o.value===value:(!selected[o.name]||selected[o.name]===o.value)));}
export function initialSelection(product){const v=product.variants.nodes.find(v=>v.availableForSale)||product.variants.nodes[0];return Object.fromEntries((v?.selectedOptions||[]).map(o=>[o.name,o.value]));}
export function validateCartInput(action,input){
 const gid=(type,x)=>typeof x==='string'&&x.length<1000&&x.startsWith('gid://shopify/'+type+'/')&&!/[\r\n]/.test(x);
 if(!['get','create','add','update','remove'].includes(action)) return false;
 if(action!=='create'&&!gid('Cart',input.cartId))return false;
 if(['create','add'].includes(action)&&!gid('ProductVariant',input.variantId))return false;
 if(['update','remove'].includes(action)&&!gid('CartLine',input.lineId))return false;
 if(['create','add','update'].includes(action)&&(!Number.isInteger(input.quantity)||input.quantity<1||input.quantity>99))return false;
 return true;
}
export function safeCheckout(url) {try{const u=new URL(url);return u.protocol==='https:'?u.href:null;}catch{return null;}}

// A missing selected-color image must not silently show another color.
export function selectedProductImage(product,variant){
 if(variant?.image?.url)return variant.image;
 const color=product.options?.find(o=>/^(colou?r|colorway)$/i.test(o.name));
 if(color?.values?.length>1)return null;
 return product.featuredImage||product.images?.nodes?.[0]||null;
}
