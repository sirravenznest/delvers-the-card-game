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
 {id:'hollow-void',name:'Hollow Void',price:900,body:'#1a1030',edge:'#b68cff',ink:'#ffffff'},
 {id:'stormcaller',name:'Stormcaller',price:850,body:'#1b2060',edge:'#9fe0ff',ink:'#ffffff'},
 {id:'wildfire',name:'Wildfire',price:850,body:'#8a1c06',edge:'#ffc34a',ink:'#fff8e0'},
 {id:'glacier',name:'Glacier',price:850,body:'#2c6ea8',edge:'#e6fbff',ink:'#ffffff'},
 {id:'celestial',name:'Celestial',price:1000,body:'#1c1850',edge:'#ffe9a0',ink:'#fff8dc'},
 {id:'ember-oath',name:'Ember Oath',price:0,pass:true,body:'#602b22',edge:'#ffba63',ink:'#fff5dc'},
 {id:'riftlight',name:'Riftlight',price:0,pass:true,body:'#314b43',edge:'#b6e4ad',ink:'#f3ffd9'}
];
Story.opponents.forEach(o=>CATALOG.push({id:o.dieId,name:o.name,price:450,body:o.dark,edge:o.accent,ink:'#ffffff',storyIndex:o.index,book:o.book}));
if(Catalog)Catalog.EVENTS.forEach((event,eventIndex)=>{const look=EventCosmetics.die(event.id);CATALOG.push({id:'event-'+event.id,name:event.name+' d20',price:0,event:true,eventIndex,body:look.body,edge:look.edge,ink:look.ink})});

const FINISHES=['gloss','metal','marble','gem','glass','frost','void','molten','chrome','silver','goldedge','galaxy','marbled','iridescent','lightning','fire','ice','celestial'];
const EFFECTS=['none','sparkle','shine','pulse','ember','snow','rune','orbit'];
const NUMBERS=['plain','foil','outline'];
const hash=text=>{let h=2166136261;for(const c of String(text))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const named={
 classic:['gloss','none','plain'],emberheart:['molten','ember','foil'],'deep-anvil':['chrome','shine','foil'],gloamwood:['marbled','sparkle','plain'],
 starless:['galaxy','sparkle','outline'],'gold-sun':['goldedge','sparkle','foil'],'silver-moon':['silver','sparkle','plain'],veilglass:['iridescent','shine','outline'],
 'hollow-void':['void','orbit','outline'],stormcaller:['lightning','shine','outline'],wildfire:['fire','ember','outline'],glacier:['ice','snow','plain'],celestial:['celestial','sparkle','outline'],'ember-oath':['molten','ember','foil'],riftlight:['galaxy','orbit','foil']
};
const KINDS=['tower','gate','grove','cairn','archive','rift','wyrm','forge','road','reef','hall'];
// Materials follow each die's theme; story finales and pass dice get the richest ones.
const MATERIALS={
 tower:[['silver','shine'],['lightning','shine']],gate:[['chrome','shine'],['silver','rune']],grove:[['marbled','sparkle'],['galaxy','sparkle']],
 cairn:[['ice','snow'],['silver','rune']],archive:[['iridescent','rune'],['celestial','orbit']],rift:[['galaxy','orbit'],['void','sparkle']],
 wyrm:[['fire','ember'],['molten','ember']],forge:[['chrome','ember'],['lightning','shine']],road:[['goldedge','shine'],['marbled','shine']],
 reef:[['iridescent','sparkle'],['ice','sparkle']],hall:[['goldedge','sparkle'],['chrome','sparkle']]
};
const FINALE=[['goldedge','sparkle'],['celestial','sparkle'],['galaxy','sparkle'],['lightning','shine']];
function look(d){
 const h=hash(d.id),n=named[d.id];
 let finish=FINISHES[h%FINISHES.length],fx=EFFECTS[(h>>>3)%8],num=NUMBERS[(h>>>7)%3];
 if(n)[finish,fx,num]=n;
 else if(d.storyIndex!=null||d.eventIndex!=null){
  const story=d.storyIndex!=null,i=story?d.storyIndex:d.eventIndex,kind=story?EventCosmetics.storyKind(i):KINDS[i%11];
  const finale=story&&i%20>=17,pick=finale?FINALE[i%4]:MATERIALS[kind][(story?i%20>=10:Math.floor(i/11)%2)?1:0];
  [finish,fx]=pick;num=finale||!story&&i%11===10?'foil':story&&i%20>=10?'outline':'plain';
 }
 return{finish,fx,num,facet:(h>>>9)%3,edge:(h>>>11)%3,tilt:(h>>>13)%5};
}
const inkOf=d=>['silver','chrome','iridescent'].includes(look(d).finish)?'#10141c':d.ink;
const lighten=(hex,amount)=>{const n=parseInt(hex.slice(1),16),c=s=>Math.max(0,Math.min(255,Math.round(((n>>s)&255)*(1+amount)+(amount>0?255*amount*.35:0))));return'#'+[16,8,0].map(s=>c(s).toString(16).padStart(2,'0')).join('')};
const BODY='M50 3 94 28 94 80 50 107 6 80 6 28Z';
const hueOf=hex=>{const n=parseInt(hex.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255,m=Math.max(r,g,b),d=m-Math.min(r,g,b);if(!d)return 210;const h=m===r?((g-b)/d)%6:m===g?(b-r)/d+2:(r-g)/d+4;return(h*60+360)%360};
const hsl=(h,sat,l)=>`hsl(${Math.round((h%360+360)%360)} ${sat}% ${l}%)`;
const FACET='m50 3 24 72H26Zm-44 25 20 47-20 5m88-52L74 75l20 5M6 28h88M26 75l24 32 24-32H26';
function material(finish,d,id,h,hi,lo){
 const base=hueOf(d.body),r=(()=>{let x=h||1;return()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296}})();
 const blur=`<filter id="${id}b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter><filter id="${id}s" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter>`;
 let defs=blur,fin='';
 if(finish==='chrome'){
  defs+=`<linearGradient id="${id}x" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7fbff"/><stop offset=".26" stop-color="#8fa0b8"/><stop offset=".47" stop-color="#1b2330"/><stop offset=".53" stop-color="#d6e6fa"/><stop offset=".78" stop-color="#6b788c"/><stop offset="1" stop-color="#eaf2fc"/></linearGradient>`;
  fin=`<path d="${BODY}" fill="url(#${id}x)"/><path d="${BODY}" fill="${d.body}" opacity=".28"/><path d="${FACET}" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7"/><path d="m50 3 44 25H6Z" fill="#fff" opacity=".3"/><path class="dieShine" d="M-30 0h20l60 110H-30Z" fill="#fff" opacity=".4"/>`}
 else if(finish==='silver'){
  defs+=`<linearGradient id="${id}x" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#b4bdca"/><stop offset=".5" stop-color="#eef1f6"/><stop offset=".75" stop-color="#8e98a8"/><stop offset="1" stop-color="#d9dfe8"/></linearGradient>`;
  fin=`<path d="${BODY}" fill="url(#${id}x)"/>${Array.from({length:16},(_,i)=>`<path d="M0 ${8+i*7}h100" stroke="#fff" stroke-width=".7" opacity="${i%2?.18:.1}"/>`).join('')}<path d="${FACET}" fill="none" stroke="#6f7988" stroke-width="1.1" opacity=".55"/><path d="m50 3 44 25H6Z" fill="#fff" opacity=".4"/>`}
 else if(finish==='goldedge'){
  defs+=`<linearGradient id="${id}x" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#e0aa38"/><stop offset="1" stop-color="#8a5a14"/></linearGradient>`;
  fin=`<path d="${BODY}" fill="${lo}"/><path d="${BODY}" fill="url(#${id}r)" opacity=".8"/><path d="${FACET}" fill="none" stroke="url(#${id}x)" stroke-width="2.6" stroke-linejoin="round"/><path d="${BODY}" fill="none" stroke="url(#${id}x)" stroke-width="7"/><path d="${BODY}" fill="none" stroke="#fff6c8" stroke-width="1" opacity=".8" transform="translate(50 55) scale(.93) translate(-50 -55)"/>`}
 else if(finish==='galaxy'){
  const hs=[base,base+80,base+160,base+230];
  fin=`<path d="${BODY}" fill="${hsl(base,55,7)}"/>`+hs.map((hh,i)=>`<circle cx="${20+r()*60}" cy="${22+r()*70}" r="${20+r()*14}" fill="${hsl(hh,85,i%2?52:40)}" opacity=".55" filter="url(#${id}b)"/>`).join('')+Array.from({length:26},(_,i)=>`<circle cx="${(r()*100).toFixed(1)}" cy="${(r()*110).toFixed(1)}" r="${i%6?.7:1.5}" fill="#fff" opacity="${(.4+r()*.6).toFixed(2)}"/>`).join('')+`<path d="m50 3 44 25H6Z" fill="#fff" opacity=".12"/><path d="${FACET}" fill="none" stroke="#fff" stroke-width=".8" opacity=".25"/>`}
 else if(finish==='marbled'){
  const c=[base+10,base+50,base+110,base+190],j=h%3*6;
  defs+=`<filter id="${id}m" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".018 .03" numOctaves="2" seed="${h%97}"/><feDisplacementMap in="SourceGraphic" scale="46"/><feGaussianBlur stdDeviation=".8"/></filter>`;
  fin=`<path d="${BODY}" fill="${hsl(base,45,22)}"/><g filter="url(#${id}m)">`+[0,1,2,3,4].map(i=>`<path d="M-10 ${18+i*26+j}C20 ${i*26-6} 40 ${44+i*20} 70 ${22+i*24}S100 ${50+i*14} 112 ${34+i*18}" fill="none" stroke="${hsl(c[i%4],62,i%2?60:42)}" stroke-width="${9+i*2}" opacity=".8"/>`).join('')+`</g><path d="M-6 ${30+j}C26 ${6} 46 70 74 40S98 72 108 62M-6 ${84-j}C24 60 52 108 80 78" fill="none" stroke="#fff" stroke-width=".9" opacity=".45"/><path d="m50 3 44 25H6Z" fill="#fff" opacity=".14"/><path d="${FACET}" fill="none" stroke="#000" stroke-width="1" opacity=".25"/>`}
 else if(finish==='iridescent'){
  defs+=`<linearGradient id="${id}x" x1="0" y1="0" x2="1" y2="1">${[0,1,2,3,4,5].map(i=>`<stop offset="${i/5}" stop-color="${hsl(base+i*52,80,66)}"/>`).join('')}</linearGradient>`;
  fin=`<path d="${BODY}" fill="${hsl(base,30,22)}"/><g class="dieIris"><path d="${BODY}" fill="url(#${id}x)" opacity=".82"/></g><path d="${FACET}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".5"/><path d="m50 3 44 25H6Z" fill="#fff" opacity=".28"/><path class="dieShine" d="M-30 0h14l60 110H-30Z" fill="#fff" opacity=".35"/>`}
 else if(finish==='lightning'){
  defs+=`<radialGradient id="${id}x" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#8fd8ff" stop-opacity=".8"/><stop offset=".6" stop-color="#3a2fa0" stop-opacity=".35"/><stop offset="1" stop-color="#050818" stop-opacity="0"/></radialGradient>`;
  const bolt='M60 5 36 54h15L34 106 72 46H56Z';
  fin=`<path d="${BODY}" fill="#070a24"/><circle cx="50" cy="55" r="48" fill="url(#${id}x)"/><g class="dieBolt"><path d="${bolt}" fill="#7fd0ff" filter="url(#${id}b)"/><path d="${bolt}" fill="#fff"/><path d="M36 54 14 70l12 2-8 16M72 46l16-12-12-2 6-14M51 54l20 8" fill="none" stroke="#c9f0ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g><path d="${FACET}" fill="none" stroke="#9fdcff" stroke-width=".8" opacity=".3"/>`}
 else if(finish==='fire'){
  defs+=`<linearGradient id="${id}x" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd24a"/><stop offset=".35" stop-color="#ff6a12"/><stop offset=".75" stop-color="#8a1204"/><stop offset="1" stop-color="#1c0402"/></linearGradient>`;
  const flame=(x,w,hh,c)=>`<path class="dieFlame" d="M${x-w} 108C${x-w-3} ${108-hh*.4} ${x-2} ${108-hh*.55} ${x} ${108-hh}c3 ${hh*.35} ${w+3} ${hh*.4} ${w} ${hh}Z" fill="${c}"/>`;
  fin=`<path d="${BODY}" fill="url(#${id}x)"/>`+[[20,14,44,'#ff7a1a'],[78,14,40,'#ff7a1a'],[50,22,70,'#ff9a26'],[34,14,52,'#ffc23a'],[66,14,50,'#ffc23a'],[50,10,38,'#fff2a8']].map(a=>flame(...a)).join('')+`<path d="${FACET}" fill="none" stroke="#ffd9a0" stroke-width=".8" opacity=".25"/>`}
 else if(finish==='ice'){
  defs+=`<linearGradient id="${id}x" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2fdff"/><stop offset=".45" stop-color="#8ed2f2"/><stop offset="1" stop-color="#2f78b8"/></linearGradient>`;
  fin=`<path d="${BODY}" fill="url(#${id}x)"/><path d="m50 3 24 72H26Z" fill="#fff" opacity=".28"/><path d="m6 28 20 47-20 5Z" fill="#5fb0e0" opacity=".5"/><path d="M26 75h48l-24 32Z" fill="#2a6aa8" opacity=".4"/><path d="m94 28-20 47 20 5Z" fill="#d6f4ff" opacity=".35"/><path d="M50 55 30 40M50 55l22-10M50 55v30M30 40l-6-8M72 45l8-6M50 85l-8 8" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".8"/><path class="dieShine" d="M-30 0h14l60 110H-30Z" fill="#fff" opacity=".35"/><path d="${FACET}" fill="none" stroke="#fff" stroke-width="1" opacity=".6"/>`}
 else if(finish==='celestial'){
  const pts=[[24,40],[44,28],[62,38],[76,56],[58,70],[36,66]],star=(x,y,r)=>`<path d="M${x} ${y-r}l${r*.28} ${r*.72} ${r*.72} ${r*.28}-${r*.72} ${r*.28}-${r*.28} ${r*.72}-${r*.28}-${r*.72}-${r*.72}-${r*.28} ${r*.72}-${r*.28}Z" fill="#fff4c4"/>`;
  defs+=`<radialGradient id="${id}x" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#5a46b8"/><stop offset=".55" stop-color="#1c1850"/><stop offset="1" stop-color="#080620"/></radialGradient>`;
  const rays=Array.from({length:16},(_,i)=>{const a=i*Math.PI/8;return`M50 52L${(50+Math.cos(a-.07)*70).toFixed(1)} ${(52+Math.sin(a-.07)*70).toFixed(1)}L${(50+Math.cos(a+.07)*70).toFixed(1)} ${(52+Math.sin(a+.07)*70).toFixed(1)}Z`}).join('');
  fin=`<path d="${BODY}" fill="url(#${id}x)"/><path class="dieRays" d="${rays}" fill="#ffe9a0" opacity=".22"/><circle cx="50" cy="52" r="30" fill="none" stroke="#ffe9a0" stroke-width=".8" opacity=".5"/><path d="M62 30a24 24 0 1 0 6 40 19 19 0 0 1-6-40Z" fill="#ffe9a0" opacity=".85"/><path d="${pts.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join('')}" fill="none" stroke="#ffe9a0" stroke-width=".8" opacity=".6"/>${pts.map(([x,y],i)=>star(x,y,i%2?2.6:3.6)).join('')}${Array.from({length:20},()=>`<circle cx="${(r()*100).toFixed(1)}" cy="${(r()*110).toFixed(1)}" r=".7" fill="#fff" opacity=".7"/>`).join('')}<g class="dieGlitter" fill="#fff">${Array.from({length:22},(_,i)=>`<circle cx="${(8+r()*84).toFixed(1)}" cy="${(8+r()*92).toFixed(1)}" r="${i%4?.9:1.6}" style="animation-delay:-${(r()*2.4).toFixed(2)}s"/>`).join('')}</g><path d="${BODY}" fill="none" stroke="url(#${id}g)" stroke-width="5" opacity=".8"/><path d="${FACET}" fill="none" stroke="#ffe9a0" stroke-width=".8" opacity=".35"/>`}
 return{defs,fin};
}

function layers(d){
 const l=look(d),id='dc-'+d.id.replace(/[^a-z0-9]/gi,''),hi=lighten(d.body,.55),lo=lighten(d.body,-.45);
 const defs0=`<defs><clipPath id="${id}c"><path d="${BODY}"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${d.body}"/><stop offset="1" stop-color="${lo}"/></linearGradient><radialGradient id="${id}r" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="${hi}" stop-opacity=".9"/><stop offset=".55" stop-color="${d.body}" stop-opacity="0"/><stop offset="1" stop-color="${lo}" stop-opacity=".55"/></radialGradient></defs>`;
 const defs=()=>defs0.replace('</defs>',(mat?mat.defs:'')+'</defs>');
 let fin='',mat=null;
 if(['chrome','silver','goldedge','galaxy','marbled','iridescent','lightning','fire','ice','celestial'].includes(l.finish)){mat=material(l.finish,d,id,hash(d.id),hi,lo);fin=mat.fin}
 else if(l.finish==='gloss')fin=`<path d="${BODY}" fill="url(#${id}r)"/><path d="M26 22 50 10 62 17 38 31Z" fill="#fff" opacity=".22"/>`;
 else if(l.finish==='metal')fin=`<path d="${BODY}" fill="url(#${id}g)" opacity=".9"/><path class="dieShine" d="M-30 0h24l60 110H-30Z" fill="#fff" opacity=".28"/>`;
 else if(l.finish==='marble')fin=`<path d="${BODY}" fill="url(#${id}r)"/><path d="M12 40c20 6 28-8 44 2s24 0 36 8M20 78c14-10 22 4 36-6s22-8 34-2M44 8c-4 16 8 18 2 34s6 24 2 40" fill="none" stroke="${d.edge}" stroke-width="1.2" opacity=".35"/>`;
 else if(l.finish==='gem')fin=`<g clip-path="url(#${id}c)"><path d="m50 3 24 72H26Z" fill="${hi}" opacity=".35"/><path d="m6 28 20 47-20 5Z" fill="${lo}" opacity=".45"/><path d="m94 28-20 47 20 5Z" fill="${hi}" opacity=".2"/><path d="M26 75h48l-24 32Z" fill="${lo}" opacity=".35"/><path d="m50 3 44 25H6Z" fill="#fff" opacity=".22"/></g>`;
 else if(l.finish==='glass')fin=`<path d="${BODY}" fill="url(#${id}r)" opacity=".85"/><path d="M14 30 50 12 52 24 20 40Z" fill="#fff" opacity=".35"/><path d="M80 66 66 90 74 78Z" fill="#fff" opacity=".3"/>`;
 else if(l.finish==='frost')fin=`<path d="${BODY}" fill="url(#${id}r)"/><g fill="#fff" opacity=".7">${[[24,40],[70,32],[40,64],[78,70],[56,22],[30,82]].map(([x,y],i)=>`<path d="M${x} ${y-3}l1.4 3 3 1.4-3 1.4-1.4 3-1.4-3-3-1.4 3-1.4Z" opacity="${i%2?.55:.9}"/>`).join('')}</g>`;
 else if(l.finish==='void'){mat={defs:`<filter id="${id}vb" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>`};fin=`<path d="${BODY}" fill="#05030c"/><circle cx="34" cy="46" r="26" fill="#5b2aa8" opacity=".45" filter="url(#${id}vb)"/><circle cx="68" cy="72" r="22" fill="#1f6fb0" opacity=".4" filter="url(#${id}vb)"/><g class="dieVortex" fill="none" stroke="#b68cff" stroke-linecap="round"><circle cx="50" cy="55" r="36" stroke-width="1.4" stroke-dasharray="14 18" opacity=".7"/><circle cx="50" cy="55" r="24" stroke-width="1.6" stroke-dasharray="8 12" opacity=".8"/><circle cx="50" cy="55" r="12" stroke-width="1.8" stroke-dasharray="5 8"/></g><circle cx="50" cy="55" r="6" fill="#000"/><g fill="#fff">${[[22,38],[44,22],[76,36],[64,66],[34,70],[56,90],[84,60],[16,62]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?.9:1.6}" opacity="${i%2?.5:.9}"/>`).join('')}</g>`}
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
 return{classes:`finish-${l.finish} fx-${l.fx} num-${l.num} facet-${l.facet}`,svg:`${defs()}<g clip-path="url(#${id}c)">${fin}</g>${edge}${fx}`};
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
 save.gold-=item.price;save.cosmetics.dice.push(id);
 return item;
}
function equip(save,id){
 if(valid(id)!==id||id!=='classic'&&!save.cosmetics.dice.includes(id))throw new Error('Unlock that die in the Store first.');
 save.cosmetics.die=id;
}
const api={CATALOG,byId,valid,clean,buy,equip,look,layers,inkOf,FINISHES,EFFECTS};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversDice=api;
})(typeof self!=='undefined'?self:globalThis);
