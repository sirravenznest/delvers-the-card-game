(function(root){
'use strict';
const Catalog=typeof require!=='undefined'?require('./event-catalog.js'):root.DelversEventCatalog;
const EventCosmetics=typeof require!=='undefined'?require('./event-cosmetics.js'):root.DelversEventCosmetics;
const Story=typeof require!=='undefined'?require('./story-cosmetics.js'):root.DelversStoryCosmetics;
const CATALOG=[
 {id:'classic',name:'Guild Ivory',price:0,body:'#dccfb0',edge:'#fff4d4',ink:'#211c28'},
 {id:'emberheart',name:'Emberheart',price:250,body:'#972f25',edge:'#ffcd73',ink:'#fff5da'},
 {id:'deep-anvil',name:'Deep Anvil',price:400,body:'#344966',edge:'#c7e6ff',ink:'#ffffff'},
 {id:'gloamwood',name:'Gloamwood',price:550,body:'#235444',edge:'#a9e3af',ink:'#f3ffdc'},
 {id:'starless',name:'Starless Court',price:800,body:'#493269',edge:'#dcc0ff',ink:'#fff1ff'},
 {id:'gold-sun',name:'Shining Gold Sun',price:600,body:'#9c6518',edge:'#ffe28a',ink:'#fff8dc'},
 {id:'silver-moon',name:'Glittering Silver Moon',price:700,body:'#435775',edge:'#eef6ff',ink:'#ffffff'},
 {id:'veilglass',name:'Veilglass',price:550,body:'#244b58',edge:'#97e1da',ink:'#e9fffa'},
 {id:'ember-oath',name:'Ember Oath',price:0,pass:true,body:'#602b22',edge:'#ffba63',ink:'#fff5dc'},
 {id:'riftlight',name:'Riftlight',price:0,pass:true,body:'#314b43',edge:'#b6e4ad',ink:'#f3ffd9'}
];
Story.opponents.forEach(o=>CATALOG.push({id:o.dieId,name:o.name,price:450,body:o.dark,edge:o.accent,ink:'#ffffff',storyIndex:o.index,book:o.book}));
if(Catalog)Catalog.EVENTS.forEach(event=>{const look=EventCosmetics.die(event.id);CATALOG.push({id:'event-'+event.id,name:event.name+' d20',price:0,event:true,body:look.body,edge:look.edge,ink:look.ink})});

const FINISHES=['gloss','metal','marble','gem','glass','frost','void','molten'];
const EFFECTS=['none','sparkle','shine','pulse','ember','snow','rune','orbit'];
const NUMBERS=['plain','foil','outline'];
const hash=text=>{let h=2166136261;for(const c of String(text))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const named={
 classic:['gloss','none','plain'],emberheart:['molten','ember','foil'],'deep-anvil':['metal','shine','foil'],gloamwood:['marble','rune','plain'],
 starless:['void','orbit','outline'],'gold-sun':['metal','sparkle','foil'],'silver-moon':['metal','sparkle','plain'],veilglass:['glass','shine','outline'],
 'ember-oath':['molten','ember','foil'],riftlight:['gem','rune','outline']
};
function look(d){
 const h=hash(d.id),n=named[d.id];
 const finish=n?n[0]:FINISHES[h%8],fx=n?n[1]:EFFECTS[(h>>>3)%8],num=n?n[2]:NUMBERS[(h>>>7)%3];
 return{finish,fx,num,facet:(h>>>9)%3,edge:(h>>>11)%3,tilt:(h>>>13)%5};
}
const lighten=(hex,amount)=>{const n=parseInt(hex.slice(1),16),c=s=>Math.max(0,Math.min(255,Math.round(((n>>s)&255)*(1+amount)+(amount>0?255*amount*.35:0))));return'#'+[16,8,0].map(s=>c(s).toString(16).padStart(2,'0')).join('')};
const BODY='M50 3 94 28 94 80 50 107 6 80 6 28Z';
function layers(d){
 const l=look(d),id='dc-'+d.id.replace(/[^a-z0-9]/gi,''),hi=lighten(d.body,.55),lo=lighten(d.body,-.45);
 const defs=`<defs><clipPath id="${id}c"><path d="${BODY}"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${d.body}"/><stop offset="1" stop-color="${lo}"/></linearGradient><radialGradient id="${id}r" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="${hi}" stop-opacity=".9"/><stop offset=".55" stop-color="${d.body}" stop-opacity="0"/><stop offset="1" stop-color="${lo}" stop-opacity=".55"/></radialGradient></defs>`;
 let fin='';
 if(l.finish==='gloss')fin=`<path d="${BODY}" fill="url(#${id}r)"/><path d="M26 22 50 10 62 17 38 31Z" fill="#fff" opacity=".22"/>`;
 else if(l.finish==='metal')fin=`<path d="${BODY}" fill="url(#${id}g)" opacity=".9"/><path class="dieShine" d="M-30 0h24l60 110H-30Z" fill="#fff" opacity=".28"/>`;
 else if(l.finish==='marble')fin=`<path d="${BODY}" fill="url(#${id}r)"/><path d="M12 40c20 6 28-8 44 2s24 0 36 8M20 78c14-10 22 4 36-6s22-8 34-2M44 8c-4 16 8 18 2 34s6 24 2 40" fill="none" stroke="${d.edge}" stroke-width="1.2" opacity=".35"/>`;
 else if(l.finish==='gem')fin=`<g clip-path="url(#${id}c)"><path d="m50 3 24 72H26Z" fill="${hi}" opacity=".35"/><path d="m6 28 20 47-20 5Z" fill="${lo}" opacity=".45"/><path d="m94 28-20 47 20 5Z" fill="${hi}" opacity=".2"/><path d="M26 75h48l-24 32Z" fill="${lo}" opacity=".35"/><path d="m50 3 44 25H6Z" fill="#fff" opacity=".22"/></g>`;
 else if(l.finish==='glass')fin=`<path d="${BODY}" fill="url(#${id}r)" opacity=".85"/><path d="M14 30 50 12 52 24 20 40Z" fill="#fff" opacity=".35"/><path d="M80 66 66 90 74 78Z" fill="#fff" opacity=".3"/>`;
 else if(l.finish==='frost')fin=`<path d="${BODY}" fill="url(#${id}r)"/><g fill="#fff" opacity=".7">${[[24,40],[70,32],[40,64],[78,70],[56,22],[30,82]].map(([x,y],i)=>`<path d="M${x} ${y-3}l1.4 3 3 1.4-3 1.4-1.4 3-1.4-3-3-1.4 3-1.4Z" opacity="${i%2?.55:.9}"/>`).join('')}</g>`;
 else if(l.finish==='void')fin=`<path d="${BODY}" fill="${lo}" opacity=".7"/><g fill="#fff">${[[22,38],[44,22],[76,36],[64,66],[34,70],[56,90],[84,60],[16,62]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?.9:1.6}" opacity="${i%2?.5:.9}"/>`).join('')}</g>`;
 else fin=`<path d="${BODY}" fill="url(#${id}r)"/><path d="M50 8 44 38 56 52 46 80M20 40l16 6M82 44 66 54" fill="none" stroke="${d.edge}" stroke-width="2" stroke-linecap="round" class="dieCrack"/>`;
 let fx='';
 const pts=[[24,34],[78,48],[50,92],[66,20]];
 if(l.fx==='sparkle')fx=`<g class="dieSparkles">${pts.slice(0,3).map(([x,y])=>`<path class="dieSparkle" d="M${x} ${y-5}l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5Z"/>`).join('')}</g>`;
 else if(l.fx==='ember')fx=`<g class="dieMotes dieEmber">${pts.map(([x,y])=>`<circle cx="${x}" cy="${y+10}" r="2"/>`).join('')}</g>`;
 else if(l.fx==='snow')fx=`<g class="dieMotes dieSnow">${pts.map(([x,y])=>`<circle cx="${x}" cy="${y-6}" r="1.8"/>`).join('')}</g>`;
 else if(l.fx==='rune')fx=`<g class="dieRune"><path d="M50 14v10m-5-5h10M30 60l5 8M70 60l-5 8M50 86v-8" fill="none" stroke="${d.edge}" stroke-width="2" stroke-linecap="round"/></g>`;
 else if(l.fx==='orbit')fx=`<g class="dieOrbit"><circle cx="50" cy="55" r="40" fill="none" stroke="${d.edge}" stroke-width="1" stroke-dasharray="3 9" opacity=".6"/><circle cx="50" cy="15" r="3" fill="${d.edge}"/></g>`;
 else if(l.fx==='shine')fx=`<path class="dieShine" d="M-30 0h14l60 110H-30Z" fill="#fff" opacity=".35" clip-path="url(#${id}c)"/>`;
 const edge=l.edge===1?`<path d="M50 9 88 31 88 77 50 101 12 77 12 31Z" fill="none" stroke="${d.edge}" stroke-width="1.2" opacity=".7"/>`:l.edge===2?`<path d="${BODY}" fill="none" stroke="${d.edge}" stroke-width="1" stroke-dasharray="4 4" opacity=".8" transform="translate(50 55) scale(.9) translate(-50 -55)"/>`:'';
 return{classes:`finish-${l.finish} fx-${l.fx} num-${l.num} facet-${l.facet}`,svg:`${defs}<g clip-path="url(#${id}c)">${fin}</g>${edge}${fx}`};
}
const byId=Object.fromEntries(CATALOG.map(d=>[d.id,d]));
const valid=id=>Object.hasOwn(byId,id)?id:'classic';
function clean(value){
 const dice=CATALOG.filter(d=>(d.price||d.pass||d.event)&&Array.isArray(value?.dice)&&value.dice.includes(d.id)).map(d=>d.id);
 return{dice,die:valid(value?.die)==='classic'||dice.includes(value?.die)?valid(value?.die):'classic'};
}
function buy(save,id){
 const item=byId[valid(id)];
 if(item.id!==id||!item.price)throw new Error('That die is not available to buy.');
 if(save.cosmetics.dice.includes(id))throw new Error('That die is already unlocked.');
 if(save.gold<item.price)throw new Error('You need more gold for that die.');
 save.gold-=item.price;save.cosmetics.dice.push(id);save.cosmetics.die=id;
 return item;
}
function equip(save,id){
 if(valid(id)!==id||id!=='classic'&&!save.cosmetics.dice.includes(id))throw new Error('Unlock that die in the Store first.');
 save.cosmetics.die=id;
}
const api={CATALOG,byId,valid,clean,buy,equip,look,layers,FINISHES,EFFECTS};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversDice=api;
})(typeof self!=='undefined'?self:globalThis);
