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

// ---- Lore landscapes: 240x120 backgrounds with a landmark drawn from each event's story ----
const KINDS=[
 ['tower',/bell|beacon|sentry|marshal|palisade|stormlit|post|kite|windwhistle|vigil|survey|rope/],
 ['gate',/gate|boundary|ward|seal|arch|market|crossing|bridge|pit/],
 ['grove',/briar|thorn|grove|oak|antler|stag|herd|wildsong|moth|hollow-oak|totem|living|spring|moonrun|wolf|tusk|axe|boar|garden|scarecrow|harvest/],
 ['cairn',/cairn|colossus|echoing|shield|ogre|stump|shard|mend|medicine|pilgrimage|stitchstone|march/],
 ['archive',/archive|ledger|study|shelf|silence|letter|vault|keeper|key|docket|purse|larder|hideout|barrel|heist|smuggler|names/],
 ['rift',/rift|breach|veil|stormglass|tempest|starless|shadow|ancient|glass|mirror|masque|gloom|bedside|crown|sundered|orrery|ember-orrery|void/],
 ['wyrm',/wyrm|drake|dragon|nest|brood|clutch|roost|frostfall|hide|cinder/],
 ['forge',/forge|foundry|furnace|anvil|cogwright|cogspire|ironmaw|chapel|ember|ashen|oath|hearth|rod|clay|gutter|drums/],
 ['road',/road|lantern|accord|muster|truce|pardon|dawn|company|sword|ringside|toast|musk/],
 ['reef',/reef|tide|conch|drowned|sunken|marsh|fen|blackfen|mire|loom|wispweave|lullaby|silk/],
 ['hall',/throne|hall|chandelier|empty|unlit|unburied|helm|stilled|blade|barrow|hourglass|verse|unforgotten|apprentice|pale|laboratory|sealflare/]
];
function kindFor(id){for(const[k,re]of KINDS)if(re.test(id))return k;return ['tower','gate','grove','cairn','archive','rift','road','hall'][hash(id)%8]}
const poly=(pts,c,o)=>P('M'+pts.map(q=>q.join(' ')).join('L')+'Z',c,o);
const win=(x,y,c)=>R(x,y,1.6,2.6,c,.95)+R(x-.4,y-.4,2.4,3.4,c,.18);
const LM={
 tower:(x,p,g,r)=>{let o=poly([[x-9,112],[x-7,48],[x-10,46],[x-8,40],[x+8,40],[x+10,46],[x+7,48],[x+9,112]],p.d)+poly([[x-9,40],[x,22],[x+9,40]],p.d)+R(x-1,10,2,13,p.d)+poly([[x-4,24],[x,18],[x+4,24],[x+3,30],[x-3,30]],g,.95)+C(x,27,10,g,.18);
  for(let i=0;i<4;i++)o+=win(x-2,52+i*12,g);o+=P(`M${x-30} 112l8-26h44l8 26Z`,p.d)+R(x-26,86,52,2,p.d)+`<path d="M${x} 27 L${x-60} 60 L${x-60} 14 Z M${x} 27 L${x+60} 60 L${x+60} 14Z" fill="${g}" opacity=".07"/>`;return o},
 gate:(x,p,g)=>P(`M${x-46} 112V50Q${x-46} 14 ${x} 12T${x+46} 50V112h-14V54Q${x+32} 30 ${x} 28T${x-32} 54V112Z`,p.d)+P(`M${x-32} 112V54Q${x-32} 30 ${x} 28T${x+32} 54V112Z`,g,.2)+P(`M${x-14} 112V70Q${x-14} 54 ${x} 54T${x+14} 70V112Z`,g,.35)+poly([[x-4,6],[x,0],[x+4,6],[x,14]],g)+[-46,-38,32,40].map(d=>R(x+d,30,6,82,p.d)).join('')+[-28,-18,-8,8,18,28].map(d=>R(x+d-.5,74,1,38,g,.3)).join('')+P(`M${x-40} 40h-6v-8h6zM${x+40} 40h6v-8h-6z`,g,.8),
 grove:(x,p,g,r)=>{let o=P(`M${x-70} 112Q${x-60} 60 ${x-30} 52Q${x-34} 22 ${x} 14Q${x+34} 22 ${x+30} 52Q${x+60} 60 ${x+70} 112H${x+14}Q${x+14} 86 ${x+8} 70L${x} 62L${x-8} 70Q${x-14} 86 ${x-14} 112Z`,p.d)+P(`M${x-60} 100Q${x-50} 64 ${x-26} 56`,'none');
  o+=`<path d="M${x-8} 70Q${x} 62 ${x+8} 70" stroke="${g}" stroke-width="1" fill="none" opacity=".5"/>`+poly([[x-6,112],[x-4,84],[x+4,84],[x+6,112]],g,.4);
  for(let i=0;i<16;i++)o+=C(x-50+r()*100,26+r()*56,.9,g,.9)+C(x-50+r()*100,26+r()*56,.5,'#fff',.9);
  return o},
 cairn:(x,p,g,r)=>{let o='';for(const[dx,w,h]of[[-52,26,40],[0,34,64],[48,22,36]]){let y=112,ww=w,n=Math.round(h/8);for(let i=0;i<n;i++){o+=P(`M${x+dx-ww/2} ${y}l2-8h${ww-4}l2 8Z`,i%2?p.d:p.m);ww=Math.max(6,ww-w/n*.9);y-=8}o+=P(`M${x+dx-2} ${y}h4l-2-5Z`,g)+C(x+dx,y-2,6,g,.3)}
  o+=P(`M${x-90} 112l16-22 10 8 20-24 10 14 14-10 12 18Z`,p.m,.6);o+=`<path d="M${x} 48V20M${x-4} 26h8" stroke="${g}" stroke-width="1.2" opacity=".7"/>`;return o},
 archive:(x,p,g,r)=>{let o=P(`M${x-80} 112V30Q${x} -6 ${x+80} 30V112Z`,p.d);for(const row of[0,1,2,3]){const y=34+row*19;o+=R(x-72,y+14,144,2,p.m);for(let i=0;i<34;i++){const h=6+Math.floor(r()*8);o+=R(x-70+i*4.2,y+14-h,3,h,i%5===0?g:i%2?p.m:p.d2,i%5===0?.8:1)}}
  o+=C(x,18,16,g,.14)+C(x,18,6,g,.5)+`<path d="M${x-40} 112V80h80v32" fill="${g}" opacity=".08"/>`+[-60,-30,30,60].map(d=>R(x+d-2,30,4,82,p.m,.7)).join('');return o},
 rift:(x,p,g,r)=>{let o=`<path d="M${x} -4L${x+10} 30L${x-6} 52L${x+12} 78L${x-4} 100L${x} 116L${x-12} 100L${x+2} 76L${x-14} 52L${x+4} 30Z" fill="${g}" opacity=".85"/><path d="M${x} -4L${x+4} 30L${x-2} 52L${x+4} 78L${x-1} 100L${x-5} 76L${x-6} 52L${x} 30Z" fill="#fff" opacity=".75"/>`+C(x,56,40,g,.1)+C(x,56,22,g,.16);
  for(let i=0;i<14;i++){const a=r()*Math.PI*2,d=22+r()*60,sx=x+Math.cos(a)*d*1.4,sy=56+Math.sin(a)*d*.8,z=2+r()*5;o+=poly([[sx,sy-z*1.6],[sx+z,sy],[sx,sy+z*1.6],[sx-z,sy]],i%3?p.m:g,.9)}
  return o},
 wyrm:(x,p,g,r)=>{let o='';for(let i=0;i<7;i++){const sx=x-64+i*21,h=26+Math.sin(i/6*Math.PI)*42;o+=P(`M${sx} 112Q${sx-8} ${112-h} ${sx+(i<3?10:-10)} ${112-h-10}Q${sx+4} ${112-h*.7} ${sx+5} 112Z`,i%2?p.m:p.d)}
  o+=R(x-70,108,142,6,p.d)+poly([[x-92,90],[x-70,62],[x-62,76],[x-74,96]],p.m)+poly([[x-80,70],[x-92,56],[x-72,64]],g)+C(x-72,76,2.4,g,1)+C(x-72,76,8,g,.3);return o},
 forge:(x,p,g,r)=>{let o=R(x-60,64,120,48,p.d)+poly([[x-70,64],[x-52,50],[x+52,50],[x+70,64]],p.d);for(const d of[-44,-6,34])o+=R(x+d,16,10,50,p.d)+R(x+d-2,12,14,5,p.m)+C(x+d+5,8,12,g,.12);
  o+=R(x-30,82,60,30,g,.9)+R(x-26,86,52,26,'#fff',.35)+C(x,96,44,g,.2);for(let i=0;i<22;i++)o+=R(x-50+r()*100,20+r()*80,1.2,1.2,i%2?g:'#fff',.85);
  o+=P(`M${x-8} 112l-6-18h28l-6 18Z`,p.d2)+R(x-22,84,44,3,p.d2);return o},
 road:(x,p,g,r)=>{let o=P(`M${x-34} 112L${x-3} 62h6L${x+34} 112Z`,p.m,.9)+P(`M${x-6} 112L${x-1} 62h2L${x+6} 112Z`,g,.18);
  for(let i=0;i<5;i++){const t=i/4,y=112-t*46,dx=34*(1-t)+4,w=2.4-t*1.4,hh=24-t*14;for(const sg of[-1,1]){const px=x+sg*(dx+6);o+=R(px-.5,y-hh,1,hh,p.d)+R(px-w,y-hh-2,w*2,w*1.6,g)+C(px,y-hh-1,6-t*3,g,.2)}}
  o+=poly([[x-110,70],[x-84,40],[x-62,64],[x-40,52],[x-20,70]],p.d,.9)+poly([[x+30,70],[x+60,36],[x+86,60],[x+110,44],[x+130,70]],p.d,.9)+C(x,56,24,g,.2)+C(x,56,10,g,.35);return o},
 reef:(x,p,g,r)=>{let o=R(0,70,240,50,p.d,.7);for(let i=0;i<9;i++){const sx=x-78+i*20,h=18+r()*40;o+=poly([[sx,86],[sx+3,86-h],[sx+7,86]],i%2?g:p.m,.8)+poly([[sx,86],[sx+3,86+h*.6],[sx+7,86]],i%2?g:p.m,.25)}
  for(let i=0;i<7;i++)o+=R(x-88+r()*176,72+r()*38,10+r()*30,1,g,.3);for(let i=0;i<6;i++){const wx=20+r()*200,wy=40+r()*28;o+=C(wx,wy,5,g,.2)+C(wx,wy,1.6,'#fff',.95)}return o},
 hall:(x,p,g,r)=>{let o=R(x-84,18,168,94,p.d)+P(`M${x-84} 18Q${x} -10 ${x+84} 18Z`,p.d);for(const d of[-70,-46,46,70])o+=R(x+d-3,18,6,94,p.m)+R(x+d-5,18,10,4,p.m)+R(x+d-5,108,10,4,p.m);
  o+=poly([[x-22,112],[x-18,86],[x+18,86],[x+22,112]],p.m)+poly([[x-12,86],[x-12,56],[x-8,50],[x+8,50],[x+12,56],[x+12,86]],p.d2)+R(x-3,44,6,10,g)+poly([[x-10,50],[x,34],[x+10,50]],g,.9)+C(x,56,26,g,.14)+`<path d="M${x-22} 0L${x-40} 112M${x+22} 0L${x+40} 112" stroke="${g}" stroke-width="5" opacity=".08"/>`;return o}
};
function landscape(id,p,b,forced){
 const r=rng(id+'L'),kind=forced||kindFor(id),h=hash(id),x=[78,120,162][h%3],dark=b.dark;
 const q={d:mix(p.dark,'#000000',.35),d2:mix(p.dark,'#000000',.1),m:mix(p.dark,p.color,.45)},g=p.accent;
 const sunx=x>120?60:x<120?180:(h%2?70:170),night=/night|moon|star|shadow|gloom|bed|mirror|mask|silence|ancient|glass|sleepless|midnight|lullaby|cold|unlit|empty|hollow/.test(id);
 let o=`<defs><linearGradient id="ls-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(p.dark,'#000000',.45)}"/><stop offset=".55" stop-color="${mix(p.dark,p.color,.7)}"/><stop offset="1" stop-color="${mix(p.color,p.accent,.35)}"/></linearGradient><filter id="lf-${id}"><feGaussianBlur stdDeviation="2.2"/></filter></defs><rect width="240" height="120" fill="url(#ls-${id})"/>`;
 for(let i=0;i<40;i++)o+=R(Math.floor(r()*240),Math.floor(r()*60),1,1,i%4?g:'#fff',night?.8:.45);
 o+=C(sunx,34,34,g,.1)+C(sunx,34,22,g,.16)+C(sunx,34,12,mix(g,'#ffffff',.5),night?.5:.85);
 if(night)o+=C(sunx+4,32,11,mix(p.dark,'#000000',.25),.95);
 let far=`M0 120V78`;for(let i=0;i<=12;i++)far+=`L${i*20} ${62+r()*22}`;o+=P(far+'V120Z',mix(p.dark,p.color,.3),.8);
 let mid=`M0 120V90`;for(let i=0;i<=16;i++)mid+=`L${i*15} ${78+r()*16}`;o+=P(mid+'V120Z',mix(p.dark,p.color,.15));
 const keys=Object.keys(LM),k2=keys[(keys.indexOf(kind)+1+(h>>>5)%(keys.length-1))%keys.length],x2=x<120?190:50,sc=[.85,1,1.12][(h>>>3)%3],fl=(h>>>7)%2?-1:1;
 o+=`<g opacity=".55" transform="translate(${x2} 112) scale(.42) translate(${-x2} -112)">${LM[k2](x2,{d:mix(q.d,q.m,.5),d2:q.d2,m:q.m},g,rng(id+'2'))}</g>`;
 o+=`<g transform="translate(${x} 112) scale(${sc*fl} ${sc}) translate(${-x} -112)">${LM[kind](x,q,g,r)}</g>`;
 const wx=(h>>>9)%5;
 if(wx===0)for(let i=0;i<46;i++){const rx=r()*240,ry=r()*100;o+=`<path d="M${rx.toFixed(1)} ${ry.toFixed(1)}l-2 7" stroke="${g}" stroke-width=".5" opacity=".4"/>`}
 else if(wx===1)for(let i=0;i<40;i++)o+=C(r()*240,r()*110,.8+r()*.9,'#fff',.7);
 else if(wx===2)for(let i=0;i<26;i++)o+=R(r()*240,50+r()*60,1.4,1.4,i%2?g:'#ff9a3a',.9);
 else if(wx===3)for(let i=0;i<3;i++)o+=`<path d="M0 ${14+i*9}Q60 ${i*6} 120 ${20+i*5}T240 ${12+i*8}V${22+i*9}Q180 ${30+i*4} 120 ${28+i*5}T0 ${24+i*9}Z" fill="${g}" opacity=".1" filter="url(#lf-${id})"/>`;

 for(let i=0;i<3;i++)o+=`<rect x="${-20+r()*100}" y="${78+i*9}" width="${120+r()*140}" height="8" fill="${g}" opacity=".07" filter="url(#lf-${id})"/>`;
 let fg=`M0 120V100`;for(let i=0;i<=24;i++)fg+=`L${i*10} ${98+r()*10-(i%5===0?5:0)}`;o+=P(fg+'V120Z',dark);
 for(let i=0;i<14;i++){const gx=r()*240;o+=P(`M${gx} 110l1-${5+r()*6} 1 ${5+r()*6}Z`,dark)}
 for(const sx of[0,240]){const sg=sx?-1:1;o+=P(`M${sx} 0H${sx+sg*34}Q${sx+sg*18} 30 ${sx+sg*24} 60Q${sx+sg*8} 80 ${sx} 120Z`,dark,.9)}
 for(let i=0;i<22;i++)o+=C(r()*240,r()*110,.7+r()*.8,i%3?g:'#fff',.35+r()*.5);
 return o+`<rect width="240" height="120" fill="none" stroke="${g}" stroke-width="1.2" opacity=".35"/>`;
}

// Legendary cards: lore landscape, radiant burst, one of four halo styles and a pedestal glow behind a larger hero.
function legend(name,figure,type,opts){
 const ev=opts&&opts.event,es=ev&&EventArt&&EventArt.scenes[ev];
 const th=themeFor(name),p=THEMES[th].slice(),key=ev?name+'@'+ev:name,h=hash(key),r=rng(key+'lg'),id='lg-'+h.toString(36);
 if(es){p[0]=mix(p[0],es[0],.22);p[1]=mix(p[1],es[0],.9);p[2]=mix(es[0],'#fff1c4',.3);p[3]=mix(p[3],es[0],.35);p[4]=mix(p[4],es[0],.2)}
 const slug=String(ev||name).toLowerCase().replace(/[^a-z]+/g,'-'),glow=es?p[2]:mix(p[2],'#fff1c4',.5),gold='#f2d27a',hz=es?.55:1;
 let o=`<svg width="64" height="40" viewBox="0 8 240 112" preserveAspectRatio="xMidYMid slice">${landscape(id,{dark:p[0],color:p[1],accent:p[2]},{dark:p[5]},kindFor(slug))}</svg>`;
 if(es)o+=`<g transform="translate(32 21) scale(.34) translate(-120 -62)" opacity=".5"><path d="${es[1]}" fill="${mix(es[0],'#ffffff',.2)}" opacity=".35"/><path d="${es[2]}" fill="none" stroke="${glow}" stroke-width="3"/></g>`;
 const n=[12,16,20][h%3];
 for(let i=0;i<n;i++){const a=i*2*Math.PI/n+(h%7)*.1,w=.07+(i%2)*.05;o+=P(`M32 21L${(32+Math.cos(a-w)*60).toFixed(1)} ${(21+Math.sin(a-w)*60).toFixed(1)}L${(32+Math.cos(a+w)*60).toFixed(1)} ${(21+Math.sin(a+w)*60).toFixed(1)}Z`,glow,(i%2?.16:.1)*hz)}
 const ring=(rad,w,op,d)=>`<circle cx="32" cy="21" r="${rad}" fill="none" stroke="${gold}" stroke-width="${w}" opacity="${op}"${d?` stroke-dasharray="${d}"`:''}/>`;
 const style=(h>>3)%4;
 if(style===0)o+=ring(17,.7,.85)+ring(20,.35,.6)+ring(14,.3,.4,'1 1.4');
 else if(style===1){o+=C(32,21,16,glow,.22)+C(32,21,11,glow,.2);for(let i=0;i<16;i++){const a=i*Math.PI/8;o+=`<path d="M${(32+Math.cos(a)*17).toFixed(1)} ${(21+Math.sin(a)*17).toFixed(1)}L${(32+Math.cos(a)*(i%2?20:23)).toFixed(1)} ${(21+Math.sin(a)*(i%2?20:23)).toFixed(1)}" stroke="${gold}" stroke-width=".7" opacity=".8"/>`}}
 else if(style===2)o+=`<path d="M32 30C20 30 9 24 5 10c9 3 17 6 27 12Z" fill="${gold}" opacity=".5"/><path d="M32 30c12 0 23-6 27-20-9 3-17 6-27 12Z" fill="${gold}" opacity=".5"/><path d="M32 28C23 27 14 22 9 14c8 2 15 5 23 9Z" fill="${glow}" opacity=".4"/><path d="M32 28c9-1 18-6 23-14-8 2-15 5-23 9Z" fill="${glow}" opacity=".4"/>`+ring(15,.5,.6);
 else{o+=ring(18,.9,.7,'2.2 1.4')+ring(13,.4,.5);for(let i=0;i<8;i++){const a=i*Math.PI/4,x=32+Math.cos(a)*18,y=21+Math.sin(a)*18;o+=P(`M${x.toFixed(1)} ${(y-1.6).toFixed(1)}l1.2 1.6-1.2 1.6-1.2-1.6Z`,gold,.95)}}
 o+=`<ellipse cx="32" cy="35.5" rx="21" ry="3.2" fill="${glow}" opacity=".45"/><ellipse cx="32" cy="35.5" rx="13" ry="1.6" fill="#fff" opacity=".4"/>`;
 o+=hero(figure,glow,type==='c'?{scale:.96,cy:37,aura:.55,ar:18}:{scale:type==='s'?1.1:1.05,cy:24,aura:.55,ar:18});
 for(let i=0;i<22;i++){const x=Math.floor(r()*64),y=Math.floor(r()*36);o+=R(x,y,1,1,i%3?gold:'#ffffff',.4+r()*.5)}
 o+=`<defs><radialGradient id="${id}v"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs><rect width="64" height="40" fill="url(#${id}v)"/>`;
 return o+frame(glow,3)+sparkle(8,8,2.6,'#fff6cf')+sparkle(56,32,2.2,'#fff6cf');
}
const api={legend,landscape,kindFor,THEMES,themeFor,scene,frame,hero,cardScene,eventScene,rays,sparkle,mix,rng,hash};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversEpicArt=api;
})(typeof self!=='undefined'?self:globalThis);
