const test=require('node:test');
const assert=require('node:assert/strict');
const {EVENTS}=require('../app/src/main/assets/event-catalog.js');
const {scenes,art}=require('../app/src/main/assets/event-art.js');

test('every event has its own illustration with no repeated artwork',()=>{
 assert.equal(EVENTS.length,100);
 assert.deepEqual(Object.keys(scenes).sort(),EVENTS.map(e=>e.id).sort());
 assert.equal(new Set(EVENTS.map(e=>scenes[e.id][1])).size,100);
 for(const event of EVENTS){
  const image=art(event.id);
  assert.match(image,/<svg /);
  assert.match(image,/aria-label="Illustration for /);
 }
 assert.throws(()=>art('missing'),/Missing event illustration/);
});
