const test=require('node:test');
const assert=require('node:assert/strict');
const Catalog=require('../app/src/main/assets/event-catalog');
const Battles=require('../app/src/main/assets/event-battles');
const Cards=require('../app/src/main/assets/cards');
const Decks=require('../app/src/main/assets/campaign-decks');
const {lcg}=require('./bot');

test('all event battles have unique thematic deck profiles with valid playable cards',()=>{
 const profiles=Catalog.EVENTS.map(event=>Battles.definition(event.id));
 assert.equal(new Set(profiles.map(p=>p.encounter)).size,100);
 assert.equal(new Set(profiles.map(p=>p.opponent)).size,100,'each event has its own opponent');
 for(const profile of profiles){
  const event=Catalog.byId[profile.id],theme=Decks.THEMES[Math.floor(profile.encounter/3)];
  assert.equal(profile.opponent,event.boss);
  assert(profile.health>0&&profile.level>=0&&profile.level<=3&&profile.rarity>=0&&profile.rarity<=3);
  assert.equal(profile.bonusMana,0);
  const one=Battles.build(profile.id,lcg(92)),two=Battles.build(profile.id,lcg(92));
  assert.deepEqual(one,two,'seeded decks are reproducible');
  assert.equal(one.deck.length,30);
  for(const name of one.deck)assert(Cards.BN[name]&&Cards.BN[name].rar<=profile.rarity);
  assert(one.deck.map(name=>Cards.BN[name]).filter(card=>card.t==='c').every(card=>theme.classes.includes(card.cls)||theme.signature.includes(card.name)),'creatures belong to the thematic faction');
  for(let seed=1;seed<=10;seed++){
   const deck=Battles.build(profile.id,lcg(seed)).deck;
   assert.equal(deck.length,30);
   assert.equal(deck.filter(name=>Cards.BN[name].t==='c').length,profile.composition.creatures,profile.id+' seed '+seed);
  }
 }
 for(const id of ['missing','__proto__',null])assert.throws(()=>Battles.build(id),/unavailable/);
});
