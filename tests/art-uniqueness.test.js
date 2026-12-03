const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const A=path.join(__dirname,'../app/src/main/assets/');
const C=require(A+'cards.js');
globalThis.DelversCards=C;
require(A+'pixel-art.js');
const art=globalThis.DelversArt.art;
const F=require(A+'card-cosmetics.js');
const Events=require(A+'event-catalog.js');
const EventArt=require(A+'event-art.js');

test('Set 2 and promo creature sprites are not near-copies of each other',()=>{
 const cards=C.ALL.filter(c=>c.t==='c'&&(c.set==='broken-wards'||c.promo));
 const parts=cards.map(c=>new Set(art(c,'unitSprite').match(/<(rect|path|circle|polygon)[^>]*>/g)||[]));
 for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++){
  let shared=0;for(const e of parts[i])if(parts[j].has(e))shared++;
  const similarity=shared/(parts[i].size+parts[j].size-shared);
  assert.ok(similarity<.7,`${cards[i].name} and ${cards[j].name} are ${Math.round(similarity*100)}% alike`);
 }
});

test('every promo has its own art and no promo scene or event illustration repeats',()=>{
 const promos=C.ALL.filter(c=>c.promo);
 const seen=new Map();
 for(const c of promos){
  const key=art(c,'art');
  assert.ok(!seen.has(key),`${c.name} repeats the art of ${seen.get(key)}`);
  seen.set(key,c.name);
 }
 const scenes=Object.entries(EventArt.scenes).map(([id,s])=>[id,JSON.stringify(s)]);
 assert.equal(new Set(scenes.map(x=>x[1])).size,scenes.length,'event scenes must be distinct');
 for(const set of ['first','broken-wards'])for(const e of Events.rotation[set])assert.ok(EventArt.scenes[e.id],e.id);
});

test('new card finishes have their own look, price and drop rules',()=>{
 const css=fs.readFileSync(A+'card-cosmetics.css','utf8');
 const added=[['frame','ember'],['frame','obsidian'],['background','cosmos'],['background','diamond'],['foil','etched'],['foil','enchanted']];
 for(const [slot,id] of added){
  assert.ok(F.option(slot,id),`${slot} ${id} exists`);
  assert.ok(css.includes(`cc-${slot}-${id}`),`${slot} ${id} is styled`);
 }
 const prices=F.CATALOG.background.map(x=>x.cost);
 assert.equal(new Set(prices).size,prices.length,'background prices differ');
 for(let tier=1;tier<=3;tier++){
  assert.equal(F.packTreatments(0,tier).some(x=>added.some(a=>a[1]===x.id&&x.id!=='etched')),false,'common cards never drop the rare finishes');
  assert.equal(F.packTreatments(3,tier).some(x=>x.id==='diamond'),true);
 }
});

test('every event offers one alternate art whose backdrop is unique and plain art is unchanged',()=>{
 const P=require(A+'progression.js');
 const seen=new Set();
 for(const e of Events.EVENTS){
  const alt=e.rewards.filter(r=>r.kind==='altart');
  assert.equal(alt.length,1,e.id);
  assert.equal(alt[0].id,e.cards[e.cards.length-1]);
  const card={...C.BN[alt[0].id],look:{art:'event:'+e.id}},html=art(card);
  assert.notEqual(html,art(C.BN[alt[0].id]),e.id+' alt art differs from the base art');
  seen.add(html);
  assert.equal(art(card,'unitSprite'),art(C.BN[alt[0].id],'unitSprite'),'battlefield sprite is unchanged');
 }
 assert.equal(seen.size,Events.EVENTS.length,'alt art is unique per event');
 assert.equal(F.cleanLook({art:'event:cinder-brood'}).art,'event:cinder-brood');
 assert.notEqual(F.cleanLook({art:'event:<bad>'}).art,'event:<bad>');
 const s={cosmetics:{eventArt:{Foo:'cinder-brood'}}};
 assert.equal(P.ownsArt(s,'Foo'),true);
});
