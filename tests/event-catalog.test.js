const test=require('node:test');
const assert=require('node:assert/strict');
const {EVENTS,eventForWeek}=require('../app/src/main/assets/event-catalog');
const C=require('../app/src/main/assets/cards');

test('fifty events have distinct identities, tokens and exclusive support-card names',()=>{
 assert.equal(EVENTS.length,50);
 for(const field of ['id','name','token'])assert.equal(new Set(EVENTS.map(e=>e[field])).size,50,field);
 const cards=EVENTS.flatMap(e=>e.cards);
 assert.equal(cards.length,150);
 assert.equal(new Set(cards).size,150,'exclusive support-card names are unique');
 for(const event of EVENTS){
  assert.match(event.id,/^[a-z0-9-]+$/);
  assert(event.character&&event.boss&&event.premise);
  assert(C.BN[event.art],event.art+' must have a valid illustration subject');
  for(const name of event.cards){
   assert(C.BN[name],name+' must be defined as an event support card');
   assert.equal(C.BN[name].set,'broken-wards',name+' must belong to the Broken Wards set');
  }
  assert.deepEqual(event.rewards.map(r=>r.kind),['gold','card','card','card','avatar','die','back','background','emote','emote','dust']);
  assert.deepEqual(event.rewards.map(r=>r.cost),[10,20,30,40,50,60,70,80,90,90,100]);
  assert.equal(new Set(event.rewards.map(r=>r.key)).size,event.rewards.length);
  assert.deepEqual(event.rewards.filter(r=>r.kind==='card').map(r=>r.id),event.cards);
 }
 for(const kind of ['avatar','die','back','background','emote']){
  assert.equal(new Set(EVENTS.map(e=>e.rewards.find(r=>r.kind===kind).id)).size,50,kind+' identifiers are event-specific');
 }
 const emotes=EVENTS.flatMap(e=>e.rewards.filter(r=>r.kind==='emote'));
 assert.equal(new Set(emotes.map(r=>r.id)).size,100,'both emote IDs are unique across rotations');
 assert.equal(new Set(emotes.map(r=>r.name)).size,100);
 assert.equal(new Set(emotes.map(r=>r.text)).size,100);
 assert(emotes.every(r=>r.text&&r.text.length<70));
});

test('weekly rotation visits every event before repeating',()=>{
 assert.equal(new Set(Array.from({length:50},(_,week)=>eventForWeek(week).id)).size,50);
 assert.equal(eventForWeek(50),eventForWeek(0));
 assert.throws(()=>eventForWeek(-1),/Invalid/);
 assert.throws(()=>eventForWeek(1.5),/Invalid/);
});
