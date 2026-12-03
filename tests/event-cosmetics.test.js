const test=require('node:test');
const assert=require('node:assert/strict');
const {EVENTS}=require('../app/src/main/assets/event-catalog.js');
const cosmetics=require('../app/src/main/assets/event-cosmetics.js');
const dice=require('../app/src/main/assets/dice.js');
const emotes=require('../app/src/main/assets/emotes.js');

test('every event reward cosmetic has its own artwork',()=>{
 assert.equal(EVENTS.length,100);
 for(const kind of ['avatar','boss','sleeve','background'])assert.equal(new Set(EVENTS.map(e=>cosmetics[kind](e.id))).size,100,kind);
 for(const encore of [false,true])assert.equal(new Set(EVENTS.map(e=>cosmetics.emote(e.id,encore))).size,100,'emote '+encore);
 assert.equal(new Set(EVENTS.map(e=>JSON.stringify(cosmetics.die(e.id)))).size,100);
 assert.equal(new Set(EVENTS.map(e=>dice.byId['event-'+e.id].body+dice.byId['event-'+e.id].edge)).size,100);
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

test('story opponents have purchasable, unique card backs',()=>{
 const backs=require('../app/src/main/assets/card-backs.js');
 const story=backs.CATALOG.filter(x=>x.book);
 assert.equal(story.length,40);
 assert.ok(story.every(x=>x.price===450));
 assert.equal(new Set(story.map(x=>cosmetics.storySleeve(x.storyIndex))).size,40);
 const save={gold:500,cosmetics:{backs:[],back:'classic'}};
 backs.buy(save,'story-back-01');
 assert.equal(save.gold,50);
 assert.deepEqual(backs.clean(save.cosmetics).backs,['story-back-01']);
});

test('every die has its own finish, effect and number style',()=>{
 const D=require('../app/src/main/assets/dice.js');
 assert.equal(new Set(D.CATALOG.map(d=>JSON.stringify(D.look(d))+d.body+d.edge)).size,D.CATALOG.length);
 assert.ok(new Set(D.CATALOG.map(d=>D.look(d).finish)).size>=8);
 assert.ok(new Set(D.CATALOG.map(d=>D.look(d).fx)).size>=8);
 assert.match(D.layers(D.byId.emberheart).classes,/finish-molten fx-ember num-foil/);
});
