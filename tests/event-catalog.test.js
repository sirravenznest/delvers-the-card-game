const test=require('node:test');
const assert=require('node:assert/strict');
const {EVENTS,eventForWeek}=require('../app/src/main/assets/event-catalog');
const C=require('../app/src/main/assets/cards');

test('one hundred events have distinct identities, tokens and valid support cards',()=>{
 assert.equal(EVENTS.length,100);
 for(const field of ['id','name','token'])assert.equal(new Set(EVENTS.map(e=>e[field])).size,100,field);
 const bw=EVENTS.filter(e=>e.set==='broken-wards'),first=EVENTS.filter(e=>e.set==='first');
 assert.equal(bw.length,50);assert.equal(first.length,50);
 const cards=bw.flatMap(e=>e.cards);
 assert.equal(new Set(cards).size,150,'exclusive support-card names are unique');
 assert.equal(first.every(e=>e.cards.length===3&&new Set(e.cards).size===3),true);
 for(const event of EVENTS){
  assert.match(event.id,/^[a-z0-9-]+$/);
  assert(event.character&&event.boss&&event.premise);
  assert(C.BN[event.art],event.art+' must have a valid illustration subject');
  for(const name of event.cards){
   assert(C.BN[name],name+' must be defined as an event support card');
   assert.equal(C.BN[name].set,event.set,name+' must belong to the event\'s set');
  }
  assert.deepEqual(event.rewards.map(r=>r.kind),['gold','card','card','card','avatar','die','back','background','emote','emote','altart','dust']);
  assert.deepEqual(event.rewards.map(r=>r.cost),[10,20,30,40,50,60,70,80,90,90,95,100]);
  assert.equal(new Set(event.rewards.map(r=>r.key)).size,event.rewards.length);
  assert.deepEqual(event.rewards.filter(r=>r.kind==='card').map(r=>r.id),event.cards);
 }
 for(const kind of ['avatar','die','back','background','emote']){
  assert.equal(new Set(EVENTS.map(e=>e.rewards.find(r=>r.kind===kind).id)).size,100,kind+' identifiers are event-specific');
 }
 const emotes=EVENTS.flatMap(e=>e.rewards.filter(r=>r.kind==='emote'));
 assert.equal(new Set(emotes.map(r=>r.id)).size,200,'both emote IDs are unique across rotations');
 assert.equal(new Set(emotes.map(r=>r.name)).size,200);
 assert.equal(new Set(emotes.map(r=>r.text)).size,200);
 assert(emotes.every(r=>r.text&&r.text.length<70));
});

test('weekly rotation alternates sets and visits every event before repeating',()=>{
 assert.equal(new Set(Array.from({length:52},(_,week)=>eventForWeek(week).id)).size,52,'a full year never repeats');
 for(let w=0;w<52;w++)assert.equal(eventForWeek(w).set,w%2?'first':'broken-wards');
 assert.equal(eventForWeek(52),eventForWeek(0));
 assert.equal(eventForWeek(0),EVENTS[0]);
 assert.throws(()=>eventForWeek(-1),/Invalid/);
 assert.throws(()=>eventForWeek(1.5),/Invalid/);
});
