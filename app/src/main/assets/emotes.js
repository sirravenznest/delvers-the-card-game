(function(root){
'use strict';
const Catalog=typeof require!=='undefined'?require('./event-catalog.js'):root.DelversEventCatalog;
const EventArt=typeof require!=='undefined'?require('./event-art.js'):root.DelversEventArt;
const list=[
 {id:'hello',name:'Hello',text:'Hello, Delver!',price:0},
 {id:'goodgame',name:'Good game',text:'Good game. Well fought!',price:0},
 {id:'goodluck',name:'Good luck',text:'May your rolls be kind.',price:0},
 {id:'wellplayed',name:'Well played',text:'That was well played!',price:0},
 {id:'thanks',name:'Thanks',text:'You have my thanks.',price:0},
 {id:'oops',name:'Oops',text:'Not quite what I planned.',price:0},
 {id:'ember',name:'Ember salute',text:'Keep your ember bright!',price:350,
  pixels:[[6,2,4,3,'#fff0a0'],[4,5,8,3,'#ffd05a'],[3,8,10,3,'#f59638'],[5,11,6,2,'#d94c32'],[7,6,2,5,'#fff4bf']]},
 {id:'bulwark',name:'Shield salute',text:'An honourable contest!',price:350,
  pixels:[[3,2,10,7,'#90b8d5'],[4,9,8,2,'#90b8d5'],[5,11,6,2,'#90b8d5'],[7,13,2,1,'#90b8d5'],[7,3,2,9,'#f2cd72'],[5,6,6,2,'#f2cd72']]},
 {id:'lucky',name:'Lucky roll',text:'The dice have spoken!',price:350,
  pixels:[[3,3,10,10,'#eee4c5'],[2,4,1,8,'#b99d7f'],[4,13,8,1,'#b99d7f'],[5,5,2,2,'#52405f'],[9,5,2,2,'#52405f'],[7,7,2,2,'#52405f'],[5,9,2,2,'#52405f'],[9,9,2,2,'#52405f']]},
 {id:'heart',name:'Kindred hearts',text:'A little light for your road.',price:350,
  pixels:[[3,4,4,2,'#f48b9b'],[9,4,4,2,'#f48b9b'],[2,6,12,3,'#de526f'],[3,9,10,2,'#de526f'],[5,11,6,2,'#bd3c64'],[7,13,2,1,'#bd3c64'],[4,5,2,2,'#ffd7d9']]},
 {id:'oath-lantern',name:'Oath lantern',text:'A light for the road ahead.',pass:true,
  pixels:[[6,2,4,2,'#bc9869'],[4,4,8,2,'#bc9869'],[4,6,2,6,'#bc9869'],[10,6,2,6,'#bc9869'],[6,6,4,6,'#f5c46e'],[7,7,2,4,'#fff0ab'],[4,12,8,2,'#8e6e52']]},
 {id:'oath-crown',name:'Ember crown',text:'The flame endures!',pass:true,
  pixels:[[2,5,3,6,'#d7a85a'],[11,5,3,6,'#d7a85a'],[5,7,6,4,'#d7a85a'],[6,3,4,5,'#ee8749'],[7,2,2,5,'#ffe29a'],[3,11,10,2,'#9b673b']]},
 {id:'oath-dragon',name:'Dragon cheer',text:'That was legendary!',pass:true,
  pixels:[[3,4,3,4,'#a84438'],[10,4,3,4,'#a84438'],[5,5,6,7,'#d05b40'],[4,8,8,3,'#d05b40'],[6,7,1,1,'#ffe194'],[9,7,1,1,'#ffe194'],[6,11,4,2,'#853b35'],[7,12,2,1,'#ffd39a']]},
 {id:'wards-seal',name:'Repaired seal',text:'The wards hold together.',pass:true,
  pixels:[[4,2,8,2,'#80bfad'],[2,4,3,8,'#80bfad'],[11,4,3,8,'#80bfad'],[4,12,8,2,'#80bfad'],[5,5,6,6,'#438e84'],[7,4,2,8,'#dcf2b1'],[4,7,8,2,'#dcf2b1']]},
 {id:'wards-sprout',name:'Green Court sprout',text:'Let something new grow.',pass:true,
  pixels:[[7,8,2,6,'#b4d783'],[3,4,4,3,'#70b978'],[2,5,4,3,'#70b978'],[9,3,4,3,'#8dce86'],[10,4,4,3,'#8dce86'],[6,7,4,2,'#b4d783'],[4,13,8,2,'#806746']]},
 {id:'wards-gate',name:'Open gate',text:'There is room for everyone.',pass:true,
  pixels:[[2,5,3,9,'#98a991'],[11,5,3,9,'#98a991'],[3,3,3,3,'#98a991'],[10,3,3,3,'#98a991'],[6,2,4,2,'#c1d9a8'],[6,10,4,4,'#5fa59b'],[7,7,2,4,'#d9efb2'],[5,14,6,1,'#d9efb2']]}
];
if(Catalog)Catalog.EVENTS.forEach(event=>{
 const primary=Catalog.primaryEmotes[event.id],extra=Catalog.extraEmotes[event.id];
 list.push({id:'event-'+event.id,name:primary[0],text:primary[1],event:true,pass:true,eventScene:event.id,pixels:[]});
 list.push({id:'event-'+event.id+'-encore',name:extra[0],text:extra[1],event:true,pass:true,eventScene:event.id,encore:true,pixels:[]});
});
const defaults=list.filter(e=>!e.pixels).map(e=>e.id),byId=Object.fromEntries(list.map(e=>[e.id,e]));
function clean(ids){return [...new Set([...defaults,...(Array.isArray(ids)?ids:[]).filter(id=>byId[id])])]}
function art(e){
 if(e?.eventScene){
  const [color,shape,detail]=EventArt.scenes[e.eventScene];
  return `<svg class="emoteArt" viewBox="64 10 112 100" role="img" aria-label="${e.name}"><circle cx="120" cy="60" r="48" fill="${e.encore?'#203c36':'#27222b'}"/><path d="${shape}" fill="${color}" stroke="#e8d6a8" stroke-width="2" fill-rule="evenodd"/><path d="${detail}" fill="none" stroke="#f3e5bd" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${e.encore?'<path d="M75 26v10m-5-5h10m80 61v10m-5-5h10" stroke="#f3e5bd" stroke-width="2"/>':''}</svg>`;
 }
 return e&&e.pixels?`<svg class="emoteArt" viewBox="0 0 16 16" role="img" aria-label="${e.name}" shape-rendering="crispEdges">${e.pixels.map(([x,y,w,h,c])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`).join('')}</svg>`:'';
}
const api={list,defaults,byId,clean,art,COOLDOWN_MS:3000};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversEmotes=api;
})(typeof self!=='undefined'?self:globalThis);
