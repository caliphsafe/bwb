// Each group describes one visibly distinct item; these are not Shopify SKU or stock records.
const photo=(name,altText)=>({url:'/images/equipment/'+name+'.webp',altText,width:1100,height:1100});
const rows=[
 ['body-work-boxing-gloves','Black and neon yellow strap gloves','Strap gloves','Black / neon yellow',[['neon-trim-cuff','Black and neon yellow strap gloves, knuckle and palm views']]],
 ['red-strap-gloves','Red and black strap gloves','Strap gloves','Red / black',[['red-strap','Red and black strap gloves, front view']]],
 ['blue-strap-gloves','Blue and black strap gloves','Strap gloves','Blue / black',[['blue-strap','Blue and black strap gloves, front view']]],
 ['white-strap-gloves','White strap gloves','Strap gloves','White',[['white-strap','White strap gloves, knuckle and palm views']]],
 ['gold-strap-gloves','Gold and black strap gloves','Strap gloves','Gold / black',[['gold-strap','Gold and black strap gloves, knuckle and palm views']]],
 ['grey-lace-gloves','Grey and black lace-up gloves','Lace-up gloves','Grey / black',[['grey-lace','Grey and black lace-up gloves, knuckle and palm views']]],
 ['black-lace-gloves','Black lace-up gloves','Lace-up gloves','Black',[['black-lace','Black lace-up gloves, knuckle and palm views']]],
 ['gold-focus-mitts','Gold focus mitts','Focus mitts','Gold',[['gold-mitts-front','Gold focus mitts, striking surface and hand pocket'],['gold-mitts-back','Gold focus mitts, both hand pockets']]]
];
export const previewEquipment=rows.map(([handle,title,productType,color,views])=>{
 const nodes=views.map(([name,alt])=>photo(name,alt));
 return {id:'preview:'+handle,handle,title,productType,color,description:'Contact the Body Work Boxing team for available sizes, pricing and ordering details.',featuredImage:nodes[0],images:{nodes},options:[],variants:{nodes:[]},availableForSale:false,preview:true};
});
export const categories=[{id:'all',label:'All equipment'},{id:'gloves',label:'All gloves'},{id:'strap',label:'Strap gloves'},{id:'lace',label:'Lace-up gloves'},{id:'mitts',label:'Focus mitts'}];
export function isGlove(product){return /gloves?/i.test((product.productType||'')+' '+product.title)&&! /focus mitt|punch mitt|focus pad/i.test((product.productType||'')+' '+product.title)}
export function matchesCategory(product,category){return category==='all'||(category==='gloves'?isGlove(product):equipmentCategory(product)===category)}
export function equipmentCategory(product){
 const text=(product.productType+' '+product.title).toLowerCase();
 if(/focus mitt|punch mitt|focus pad|coach.*mitt/.test(text))return 'mitts';
 if(/lace[ -]?up|lace glove/.test(text))return 'lace';
 if(/strap|hook.and.loop|velcro/.test(text)&&/glove/.test(text))return 'strap';
 return 'other';
}
export const ringCategories=[
 {id:'strap',label:'Strap gloves',photo:photo('red-strap','Red and black strap boxing gloves')},
 {id:'lace',label:'Lace-up gloves',photo:photo('black-lace','Black lace-up boxing gloves')},
 {id:'mitts',label:'Focus mitts',photo:photo('gold-mitts-front','Gold focus mitts')}
];
// The full-yellow-cuff reference is stored but deliberately not assigned:
// its construction differs from the new black-cuff neon gloves.
// Live catalog photos must remain scoped to the merchant's actual product/variant IDs.
