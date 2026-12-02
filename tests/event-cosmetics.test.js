const test=require('node:test');
const assert=require('node:assert/strict');
const {EVENTS}=require('../app/src/main/assets/event-catalog.js');
const cosmetics=require('../app/src/main/assets/event-cosmetics.js');
const dice=require('../app/src/main/assets/dice.js');
const emotes=require('../app/src/main/assets/emotes.js');

test('every event reward cosmetic has its own artwork',()=>{
 assert.equal(EVENTS.length,50);
 for(const kind of ['avatar','boss','sleeve','background'])assert.equal(new Set(EVENTS.map(e=>cosmetics[kind](e.id))).size,50,kind);
 for(const encore of [false,true])assert.equal(new Set(EVENTS.map(e=>cosmetics.emote(e.id,encore))).size,50,'emote '+encore);
 assert.equal(new Set(EVENTS.map(e=>JSON.stringify(cosmetics.die(e.id)))).size,50);
 assert.equal(new Set(EVENTS.map(e=>dice.byId['event-'+e.id].body+dice.byId['event-'+e.id].edge)).size,50);
 for(const e of EVENTS){
  assert.notEqual(cosmetics.emote(e.id,false),cosmetics.emote(e.id,true));
  assert.match(emotes.art(emotes.byId['event-'+e.id]),/<svg class="emoteArt"/);
 }
 assert.throws(()=>cosmetics.sleeve('missing'),/Missing event cosmetics/);
});

test('season pass sleeves and portraits have dedicated artwork',()=>{
 assert.notEqual(cosmetics.passSleeve('ember-oath'),cosmetics.passSleeve('broken-wards'));
 assert.notEqual(cosmetics.passAvatar('oathkeeper'),cosmetics.passAvatar('riftwarden'));
 assert.equal(cosmetics.passSleeve('classic'),'');
 assert.equal(cosmetics.passAvatar('vanguard'),'');
});
