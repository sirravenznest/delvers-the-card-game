(function(root){
'use strict';
const Catalog=typeof require!=='undefined'?require('./event-catalog.js'):root.DelversEventCatalog;
const Story=typeof require!=='undefined'?require('./story-cosmetics.js'):root.DelversStoryCosmetics;
const CATALOG=[
 {id:'classic',name:'Delver',price:0},
 {id:'dragon',name:'Dragonfire',price:350},
 {id:'moon',name:'Moonlit Grove',price:450},
 {id:'anvil',name:'Deep Anvil',price:500},
 {id:'green-court',name:'Green Court',price:450},
 {id:'ember-oath',name:'Ember Oath',price:0,pass:true},
 {id:'broken-wards',name:'Broken Wards',price:0,pass:true}
];
if(Story)Story.opponents.forEach(o=>CATALOG.push({id:'story-back-'+String(o.index+1).padStart(2,'0'),name:o.name+' sleeve',price:450,storyIndex:o.index,book:o.book}));
if(Catalog)Catalog.EVENTS.forEach(event=>CATALOG.push({id:'event-'+event.id,name:event.name+' sleeve',price:0,event:true}));
const byId=Object.fromEntries(CATALOG.map(x=>[x.id,x]));
const valid=id=>typeof id==='string'&&Object.prototype.hasOwnProperty.call(byId,id)?id:'classic';
function clean(x){
 const backs=CATALOG.filter(c=>(c.price||c.pass||c.event)&&Array.isArray(x?.backs)&&x.backs.includes(c.id)).map(c=>c.id);
 const back=valid(x?.back);
 return{backs,back:back==='classic'||backs.includes(back)?back:'classic'};
}
function buy(s,id){
 const item=Object.prototype.hasOwnProperty.call(byId,id)?byId[id]:null;if(!item||!item.price)throw new Error('That card back is unavailable.');
 if(s.cosmetics.backs.includes(id))throw new Error('That card back is already unlocked.');
 if(s.gold<item.price)throw new Error('Not enough gold.');
 s.gold-=item.price;s.cosmetics.backs.push(id);s.cosmetics.back=id;return item;
}
function equip(s,id){
 const item=Object.prototype.hasOwnProperty.call(byId,id)?byId[id]:null;if(!item||(item.price||item.pass||item.event)&&!s.cosmetics.backs.includes(id))throw new Error('Unlock that card back first.');
 s.cosmetics.back=id;return item;
}
const api={CATALOG,byId,valid,clean,buy,equip};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversCardBacks=api;
})(typeof self!=='undefined'?self:globalThis);
