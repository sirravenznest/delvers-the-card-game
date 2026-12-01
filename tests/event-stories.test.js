const test=require('node:test');
const assert=require('node:assert/strict');
const {EVENTS}=require('../app/src/main/assets/event-catalog');
const {byId}=require('../app/src/main/assets/event-stories');

test('every event has its own complete four-part story',()=>{
 assert.deepEqual(Object.keys(byId).sort(),EVENTS.map(event=>event.id).sort());
 for(const field of ['opening','trail','confrontation','resolution']){
  const passages=EVENTS.map(event=>{
   const text=byId[event.id][field];
   assert.equal(typeof text,'string',`${event.id} ${field}`);
   assert(text.length>=80,`${event.id} ${field} needs a complete narrative beat`);
   return text;
  });
  assert.equal(new Set(passages).size,EVENTS.length,`${field} passages must be distinct`);
 }
});
