(function(root){
'use strict';
const FirstSet=typeof require==='function'&&typeof module!=='undefined'?require('./first-set-events.js'):root.DelversFirstSetEvents;
const Catalog=typeof require!=='undefined'?require('./event-catalog.js'):root.DelversEventCatalog;
const Decks=typeof require!=='undefined'?require('./campaign-decks.js'):root.DelversCampaignDecks;
// Each event uses a thematic campaign faction and a different deck-building arm.
const encounters={
 'last-gate-vigil':62,'court-of-briars':65,'riftlight-survey':68,'breachwyrm-nest':71,
 'bellroad-warning':74,'echoing-cairn':77,'keepers-key':80,'drowned-ledger':83,
 'far-lantern-road':86,'vaultmark-heist':89,'living-boundary':92,'blackfen-spring':95,
 'unforgotten-verse':98,'broken-oath-road':101,'reforged-foundry':104,'colossus-march':107,
 'first-seal-key':110,'stormglass-tempest':113,'veilwing-crossing':116,'first-warden':119,
 'gatemarket-toll':2,'ashen-company':5,'gutterband-drums':8,'pale-apprentice':11,
 'chapel-of-embers':14,'ironmaw-crossing':17,'deep-anvil-oath':20,'spiderthrone-bargain':23,
 'cogwright-furnace':26,'marshal-last-watch':29,'cinder-brood':32,'ancient-shadow':35,
 'gloomwoven-names':38,'marrow-pit-gates':41,'archive-silence':44,'tidecaller-conch':47,
 'thorn-queen-memory':50,'antlered-herd':53,'starless-herald':56,'throne-without-dawn':59,
 'mothfire-lights':66,'mireglass-smugglers':87,'cairnroad-medicine':75,'wildsong-flute':96,
 'sealflare-laboratory':102,'gloamreef-depths':45,'shardclaw-watch':93,'lantern-archive':81,
 'groveheart-gathering':63,'roads-of-the-accord':117
};
FirstSet.events.forEach(e=>{encounters[e.id]=e.encounter});
// Targeted profiles address consistent outliers in multi-deck live-AI samples.
const novice=new Set(['tidecaller-conch','gloamreef-depths']);
const gentler=new Set(['deep-anvil-oath','blackfen-spring','cairnroad-medicine']);
const lowerHealth=new Set(['deep-anvil-oath','blackfen-spring']);
const pressure=new Set(['keepers-key','broken-oath-road','ashen-company','mireglass-smugglers','gloomwoven-names','starless-herald']);
function definition(id){
 if(!Object.prototype.hasOwnProperty.call(encounters,id)||!Object.prototype.hasOwnProperty.call(Catalog.byId,id))throw new Error('That event battle is unavailable.');
 const event=Catalog.byId[id];
 const composition=pressure.has(id)?{creatures:24,spells:4,gear:2}:{creatures:20,spells:7,gear:3};
 return {id,event:event.name,opponent:event.boss,encounter:encounters[id],health:lowerHealth.has(id)?18:pressure.has(id)?24:22,level:novice.has(id)?0:gentler.has(id)?1:2,rarity:1,bonusMana:0,composition};
}
function build(id,random=Math.random){
 const def=definition(id);
 return {...def,deck:Decks.build(def.encounter,def.rarity,random,def.composition)};
}
const api={definition,build};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversEventBattles=api;
})(typeof self!=='undefined'?self:globalThis);
