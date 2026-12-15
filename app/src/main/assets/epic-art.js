(function(root){
'use strict';
const req=typeof require==='function'&&typeof module!=='undefined';
const EventArt=req?require('./event-art.js'):root.DelversEventArt;
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=a=>'#'+a.map(n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=rgb(a),y=rgb(b);return hex(x.map((n,i)=>n+(y[i]-n)*t))};
const rng=seed=>{let s=hash(seed)||1;return()=>{s=(s^(s<<13))>>>0;s=(s^(s>>>17))>>>0;s=(s^(s<<5))>>>0;return s/4294967296}};
const R=(x,y,w,h,c,o)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${o?` opacity="${o}"`:''}/>`;
const P=(d,c,o)=>`<path d="${d}" fill="${c}"${o?` opacity="${o}"`:''}/>`;
const C=(x,y,r,c,o)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${o?` opacity="${o}"`:''}/>`;

// sky top, sky bottom, glow, far silhouette, near silhouette, ground
const THEMES={
 gate:['#08171a','#2d6a60','#c6e4a6','#1a3b38','#0e2224','#0d1f1f'],
 marsh:['#07151a','#2f6b6a','#9be8cf','#17353a','#0c2327','#0a1b1f'],
 cairn:['#12161c','#56626e','#e6dcc0','#2d353c','#1a2026','#14181c'],
 grove:['#08150d','#3b7a4a','#d8f0a0','#1a3a24','#0d2216','#0a180f'],
 road:['#161018','#a8744a','#ffd48a','#3b2b2e','#1f161a','#18110f'],
 vault:['#100c1c','#5a4b8f','#e2c6ff','#2a2145','#151026','#110c1d'],
 rift:['#0a0c1c','#3f8a9a','#9be8ff','#1d2e45','#101a2a','#0c1220'],
 ember:['#1a0b08','#b8542c','#ffcf80','#3a1a12','#1f0d09','#170907']
};
const ORDER=['gate','rift','road','marsh','grove','cairn','vault','ember'];
const RULES=[
 ['rift',/rift|veil(?!wing)|drake|wyrm|vhalra|demon|neris|breachstorm|glass|sun through|breachseal|stormglass|void/i],
 ['marsh',/mire|marsh|fen|reef|water|rain|tide|hydra|croc|serpent|wisp|gloam|blackfen|lurker|conch|flask/i],
 ['grove',/briar|thorn|grove|root|green|druid|stag|moth|wolf|boar|bramble|oldroot|ilyra|veilwing|court|elder|tender|gardener|leaf|beast/i],
 ['vault',/vault|key|ledger|archive|scholar|conservator|tamsin|saboteur|informant|infiltrat|cutthroat|shadow|smuggler|docket|rune|scribe/i],
 ['ember',/ember|cinder|ash|fire|flame|oath|revenant|imp\b|foundry|forge|furnace|bonecaller|exorcist/i],
 ['cairn',/cairn|stone|colossus|giant|echo|ruin|burrow|manticore|basilisk|shard|hammer|golem|plate/i],
 ['road',/bell|road|lantern|ravel|mara|caravan|messenger|minstrel|song|verse|orin|hearth|kite|scout|wanderer|footing|sandals/i],
 ['gate',/gate|ward|wall|breach|sentinel|captain|commander|sera|vigil|shield|guard|bulwark|sever|seal|pike|veteran|duelist|recruit|protector|sellsword/i]
];
function themeFor(name){for(const [t,re] of RULES)if(re.test(name))return t;return ORDER[hash(name)%ORDER.length]}

function sky(p){let o='';for(let i=0;i<9;i++)o+=R(0,i*3.4,64,3.6,mix(p[0],p[1],i/8));return o}
function glowDisc(r,p,high){const cx=Math.round(18+r()*28),cy=high?12:16;return C(cx,cy,12,p[2],.1)+C(cx,cy,8.5,p[2],.16)+C(cx,cy,5,p[2],.32)+C(cx,cy,2.6,mix(p[2],'#ffffff',.6),.8)}
function motes(r,p,n){let o='';for(let i=0;i<n;i++){const x=Math.floor(r()*64),y=Math.floor(r()*30);o+=R(x,y,1,1,i%3?p[2]:'#ffffff',.35+r()*.5)}return o}
function ridge(r,p,base,amp,fill,steps=9){const pts=[];for(let i=0;i<=steps;i++)pts.push(`${(i*64/steps).toFixed(1)} ${(base-r()*amp).toFixed(1)}`);return P(`M0 40V${base}L${pts.join('L')}V40Z`,fill)}
const FEATURES={
 gate:(r,p)=>P('M5 40V17Q5 1 32 1T59 17V40h-6V18Q53 7 32 7T11 18V40Z',p[3])+P('M11 40V18Q11 7 32 7T53 18V40Z',p[2],.12)+P('M29 1h6l-3 6Z',p[2])+`<path d="M5 22h6M5 29h6M5 36h6M53 22h6M53 29h6M53 36h6" stroke="${p[4]}" stroke-width="1"/>`+R(7,12,2,2,p[2],.6)+R(55,12,2,2,p[2],.6),
 marsh:(r,p)=>{let o=ridge(r,p,29,4,p[3]);for(let i=0;i<10;i++){const x=Math.floor(r()*62),h=8+Math.floor(r()*8);o+=R(x,34-h,1,h,p[4])+R(x-1,34-h,1,1,p[4])}o+=R(0,31,64,9,p[5]);for(let i=0;i<4;i++)o+=R(Math.floor(r()*40),32+i*2,12+Math.floor(r()*10),1,p[2],.22);for(let i=0;i<3;i++){const x=8+Math.floor(r()*48),y=12+Math.floor(r()*14);o+=C(x,y,3.2,p[2],.18)+C(x,y,1.2,'#ffffff',.9)}return o},
 cairn:(r,p)=>{let o=ridge(r,p,28,6,p[3]);for(const [x,w] of [[3,9],[52,10],[44,6],[13,6]]){let y=34;for(let i=0;i<5;i++){const ww=Math.max(3,w-i*1.6);o+=R(x+(w-ww)/2,y-4,ww,4,i%2?p[3]:p[4]);y-=4}o+=R(x+w/2-.5,y-1,1,1,p[2],.9)}return o},
 grove:(r,p)=>{let o='';o+=P('M0 0H24L17 6 21 10 11 8 4 13 0 10Z',p[3])+P('M64 0H40l7 6-4 4 10-2 7 5 4-3Z',p[3]);o+=P('M0 40 2 9H9l2 31Z',p[4])+P('M54 40l2-31h6l2 31Z',p[4]);for(let i=0;i<3;i++){const x=22+i*10;o+=P(`M${x} 0h5l7 32h-6Z`,p[2],.07)}for(let i=0;i<8;i++)o+=R(Math.floor(r()*60),10+Math.floor(r()*20),1,1,p[2],.9);return o},
 road:(r,p)=>{let o=ridge(r,p,29,5,p[3]);o+=P('M44 31V19l3-4 3 4v12Z',p[4])+C(47,22,1.2,p[2],.9)+P('M22 40l7-11h6l7 11Z',mix(p[5],p[2],.22));o+=R(31,31,2,2,p[2],.5)+R(31,35,2,2,p[2],.5);for(const x of [8,54]){o+=R(x,17,1,15,p[4])+R(x-1,14,3,3,p[2])+C(x+.5,15.5,4,p[2],.18)}return o},
 vault:(r,p)=>{let o=P('M0 40V12Q16 2 32 2t32 10V40Z',p[3],.55);for(const x0 of [2,46]){for(let row=0;row<3;row++){const y=10+row*8;o+=R(x0,y+6,16,1,p[4]);for(let i=0;i<7;i++){const h=3+Math.floor(r()*3);o+=R(x0+1+i*2.2,y+6-h,1.6,h,i%2?p[2]:p[4],i%2?.5:1)}}}for(let i=0;i<6;i++)o+=R(20+Math.floor(r()*24),6+Math.floor(r()*18),2,2,p[2],.75);return o},
 rift:(r,p)=>{let o=ridge(r,p,30,5,p[3]);o+=P('M32 0 35 7 31 13 36 20 32 27 35 33 29 33 28 27 32 20 27 13 31 7 29 0Z',p[2],.85)+P('M32 0 33 7 30 13 34 20 31 27 32 33 30 33 29 27 31 20 28 13 30 7Z','#ffffff',.55);for(let i=0;i<6;i++){const x=6+Math.floor(r()*52),y=6+Math.floor(r()*20);o+=P(`M${x} ${y}l2 3-2 3-2-3Z`,p[2],.7)}return o},
 ember:(r,p)=>{let o=ridge(r,p,28,7,p[3]);o+=P('M10 31V19h4v-5h4v5h4v12Z',p[4])+P('M42 31V16h5v-5h4v5h4v15Z',p[4]);o+=R(0,33,64,7,p[2],.28);for(let i=0;i<18;i++)o+=R(Math.floor(r()*64),8+Math.floor(r()*26),1,1,i%2?p[2]:'#ff8a3a',.9);return o}
};
function scene(theme,seed){
 const p=THEMES[theme]||THEMES.gate,r=rng(seed+theme);
 let o=sky(p)+glowDisc(r,p,theme==='gate')+(FEATURES[theme](r,p));
 if(theme!=='marsh')o+=R(0,32,64,8,p[5])+R(0,32,64,1,p[2],.35)+R(8,34,48,1,p[2],.14);
 o+=motes(r,p,14);
 return o+R(0,0,64,2,'#000',.28)+R(0,0,3,40,'#000',.2)+R(61,0,3,40,'#000',.2)+R(0,37,64,3,'#000',.3);
}
const DEFS='<defs><filter id="epicBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter><filter id="epicEdge" x="-15%" y="-15%" width="130%" height="130%"><feMorphology in="SourceAlpha" operator="dilate" radius=".7" result="d"/><feFlood flood-color="#070a12"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
const sparkle=(x,y,s,c)=>`<path d="M${x} ${y-s}l${s*.3} ${s*.7} ${s*.7} ${s*.3}-${s*.7} ${s*.3}-${s*.3} ${s*.7}-${s*.3}-${s*.7}-${s*.7}-${s*.3} ${s*.7}-${s*.3}Z" fill="${c}" opacity=".95"/>`;
function frame(glow,tier){
 const g='#e8c871';let o=`<rect x=".6" y=".6" width="62.8" height="38.8" fill="none" stroke="${g}" stroke-width="1" opacity=".9"/><rect x="2" y="2" width="60" height="36" fill="none" stroke="${glow}" stroke-width=".4" opacity=".45"/>`;
 for(const [x,y] of [[2,2],[62,2],[2,38],[62,38]])o+=P(`M${x} ${y-2.4}l2.4 2.4-2.4 2.4-2.4-2.4Z`,g);
 if(tier>=2)o+=sparkle(10,9,3,'#fff6cf')+sparkle(54,12,2.4,'#fff6cf')+sparkle(50,30,2,glow);
 return o;
}
// Draws the figure over an aura, with a dark outline so it reads against any scene.
function hero(figure,glow,opts){
 const o=Object.assign({scale:1,cx:32,cy:36,aura:.3,ar:15},opts);
 const t=`translate(${o.cx} ${o.cy}) scale(${o.scale}) translate(${-o.cx} ${-o.cy})`;
 return DEFS+(o.aura?`<circle cx="32" cy="${Math.min(o.cy-8,24)}" r="${o.ar}" fill="${glow}" opacity="${o.aura}" filter="url(#epicBlur)"/>`:'')+`<g transform="${t}" filter="url(#epicEdge)">${figure}</g>`;
}
function cardScene(name,rarity){
 const th=themeFor(name),p=THEMES[th];
 return{theme:th,glow:p[2],back:scene(th,name)+(rarity>=3?rays(p[2]):'')};
}
function rays(glow){let o='';for(let i=0;i<10;i++){const a=i*36*Math.PI/180,b=a+.12,x1=32+Math.cos(a)*50,y1=20+Math.sin(a)*50,x2=32+Math.cos(b)*50,y2=20+Math.sin(b)*50;o+=P(`M32 20L${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}Z`,glow,.09)}return o}
// Event rewards use the event's own colour and emblem on top of a themed scene.
function eventScene(id){
 const s=EventArt&&EventArt.scenes[id];if(!s)return null;
 const th=themeFor(id.replace(/-/g,' ')),base=s[0],p=THEMES[th].slice();
 p[1]=mix(p[1],base,.6);p[2]=mix(base,'#fff1c4',.55);p[3]=mix(p[3],base,.18);
 THEMES['ev:'+id]=p;
 const r=rng(id);
 let o=sky(p)+glowDisc(r,p,false)+rays(p[2]);
 o+=`<g transform="translate(32 20) scale(.3) translate(-120 -62)"><path d="${s[1]}" fill="${mix(base,'#ffffff',.2)}" opacity=".3"/><path d="${s[2]}" fill="none" stroke="${p[2]}" stroke-width="2.6" opacity=".5"/></g>`;
 o+=FEATURES[th](r,p);
 o+=R(0,32,64,8,p[5])+R(0,32,64,1,p[2],.4)+R(6,34,52,1,p[2],.16)+motes(r,p,16);
 return{glow:p[2],back:o+R(0,0,64,2,'#000',.28)+R(0,0,3,40,'#000',.2)+R(61,0,3,40,'#000',.2)+R(0,37,64,3,'#000',.3)};
}
const api={THEMES,themeFor,scene,frame,hero,cardScene,eventScene,rays,sparkle,mix,rng,hash};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversEpicArt=api;
})(typeof self!=='undefined'?self:globalThis);
