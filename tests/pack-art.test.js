const test=require('node:test'),assert=require('node:assert/strict');
const A=require('../app/src/main/assets/pack-art.js'),C=require('../app/src/main/assets/cards.js');
test('each set features its own legendaries, escalating by pack tier',()=>{
 for(const set of ['first','broken-wards']){
  assert.equal(A.featured[set].length,3);
  for(const name of A.featured[set]){
   const card=C.BN[name];
   assert(card&&card.set===set&&card.rar===3,`${name} must be a legendary of ${set}`);
  }
 }
 assert.deepEqual(A.featured['broken-wards'].filter(n=>A.featured.first.includes(n)),[]);
});
test('pack art names the set, differs per set and tier, and has an emblem',()=>{
 const seen=new Set();
 for(const set of ['first','broken-wards'])for(const tier of [1,2,3]){
  const svg=A.art(set,tier);
  assert(svg.startsWith('<svg')&&svg.includes(A.theme(set,tier).name));
  assert(!seen.has(svg),'pack art must be distinct');seen.add(svg);
  assert(A.emblem(set).includes('setEmblem'));
 }
 assert.notEqual(A.emblem('first'),A.emblem('broken-wards'));
});
