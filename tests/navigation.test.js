import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {primaryDestinations,activeDestination} from '../lib/navigation.js';
test('mobile destinations are real routes with no secondary menu',()=>{
 assert.deepEqual(primaryDestinations.map(x=>x.href),['/','/shop','/gym','/about','/contact']);
 assert.equal(new Set(primaryDestinations.map(x=>x.label)).size,5);
 const header=readFileSync(new URL('../components/Header.js',import.meta.url),'utf8');
 assert(!/club-menu|setPanel|Menu<|More</.test(header));
 assert(header.includes('primaryDestinations.map'));
 assert(header.includes('onClick={()=>setOpen(true)}'));
});
test('only one active primary destination for each nested page',()=>{
 for(const [path,expected] of [['/','/'],['/shop','/shop'],['/products/gold-focus-mitts','/shop'],['/adult-classes','/gym'],['/kids-classes','/gym'],['/private-lessons','/gym'],['/articles','/about'],['/articles/example','/about'],['/faqs','/contact']]){
  assert.deepEqual(primaryDestinations.filter(x=>activeDestination(path,x.href)).map(x=>x.href),[expected]);
 }
 assert.equal(activeDestination('/shop','/shop'),'page');
 assert.equal(activeDestination('/products/item','/shop'),'location');
});
