import {test} from 'node:test';
import assert from 'node:assert/strict';
import {matchesCategory,previewEquipment} from '../lib/equipment.js';
import {selectedProductImage,variantFor} from '../lib/commerce.js';
test('glove category excludes focus mitts and retains other gloves',()=>{assert.equal(previewEquipment.filter(p=>matchesCategory(p,'gloves')).length,7);assert(matchesCategory({title:'Boxing gloves',productType:'Boxing'},'gloves'));assert(!matchesCategory({title:'Focus mitts',productType:'Focus mitts'},'gloves'))});
test('multi-color product missing variant photo never substitutes another color',()=>{const p={options:[{name:'Color',values:['Red','Blue']}],featuredImage:{url:'red'},images:{nodes:[{url:'red'}]}};assert.equal(selectedProductImage(p,{image:null}),null);assert.equal(selectedProductImage(p,{image:{url:'blue'}}).url,'blue');assert.equal(selectedProductImage({...p,options:[]},null).url,'red')});
test('exact option combination is required',()=>{const variants=[{selectedOptions:[{name:'Color',value:'Red'},{name:'Weight',value:'12 oz'}],availableForSale:true}];assert.equal(variantFor(variants,{Color:'Red',Weight:'16 oz'}),undefined)});
