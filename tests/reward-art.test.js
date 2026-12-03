const test=require('node:test');
const assert=require('node:assert/strict');
const {EVENTS}=require('../app/src/main/assets/event-catalog.js');
const art=require('../app/src/main/assets/reward-art.js');

test('every event has its own token art',()=>{
 const tokens=EVENTS.map(e=>art.token(e.id,e.token));
 assert.equal(new Set(tokens).size,100);
 tokens.forEach((image,i)=>assert.match(image,new RegExp('aria-label="'+EVENTS[i].token+' token"')));
 assert.throws(()=>art.token('missing'),/Missing event token art/);
});

test('every season pack tier has distinct art and currency art scales with amount',()=>{
 const ids=Object.keys(art.sets);
 assert.equal(ids.length,6);
 assert.equal(new Set(ids.map(art.pack)).size,6);
 assert.notEqual(art.gold(50),art.gold(1000));
 assert.notEqual(art.dust(50),art.dust(500));
});
