import {test} from 'node:test';
import assert from 'node:assert/strict';
import {previewEquipment,equipmentCategory} from '../lib/equipment.js';
import {existsSync} from 'node:fs';
test('one product identity per photo and two views of the gold focus mitts',()=>{
 const urls=previewEquipment.flatMap(p=>p.images.nodes.map(i=>i.url));
 assert.equal(previewEquipment.length,8);assert.equal(urls.length,9);assert.equal(new Set(urls).size,9);
 assert.equal(new Set(previewEquipment.map(p=>p.handle)).size,8);
 assert.equal(previewEquipment.find(p=>p.handle==='gold-focus-mitts').images.nodes.length,2);
 assert(previewEquipment.every(p=>p.preview&&!p.availableForSale&&p.variants.nodes.length===0));
 assert(urls.every(url=>existsSync(new URL('../public'+url,import.meta.url))));
 assert.equal(previewEquipment.filter(p=>equipmentCategory(p)==='strap').length,5);
 assert.equal(previewEquipment.filter(p=>equipmentCategory(p)==='lace').length,2);
 assert.equal(previewEquipment.filter(p=>equipmentCategory(p)==='mitts').length,1);
});
