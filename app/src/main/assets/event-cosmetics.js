(function(root){
'use strict';
const req=typeof require==='function'&&typeof module!=='undefined';
const Catalog=req?require('./event-catalog.js'):root.DelversEventCatalog;
const EventArt=req?require('./event-art.js'):root.DelversEventArt;
const FirstSet=req?require('./first-set-events.js'):root.DelversFirstSetEvents;
const Epic=req?require('./epic-art.js'):root.DelversEpicArt;
const Story=req?require('./story-cosmetics.js'):root.DelversStoryCosmetics;
// id, character face/prop, boss face/prop. Faces and props come from the story art library.
const rows={
 'last-gate-vigil':['human','gate','construct','gate'],
 'court-of-briars':['fey','leaf','fey','trickster'],
 'riftlight-survey':['human','lens','storm','lightning'],
 'breachwyrm-nest':['dragon','rift','dragon','wing'],
 'bellroad-warning':['human','bell','giant','stone'],
 'echoing-cairn':['giant','stone','knight','stone'],
 'keepers-key':['human','key','construct','ledgerguard'],
 'drowned-ledger':['construct','ledger','storm','web'],
 'far-lantern-road':['human','lantern','human','mask'],
 'vaultmark-heist':['human','seal','goblin','mask'],
 'living-boundary':['elf','leaf','knight','leaf'],
 'blackfen-spring':['fey','water','hydra','water'],
 'unforgotten-verse':['human','song','knight','song'],
 'broken-oath-road':['human','broken','undead','broken'],
 'reforged-foundry':['human','gear','construct','architect'],
 'colossus-march':['human','stone','construct','stone'],
 'first-seal-key':['elf','seal','human','seal'],
 'stormglass-tempest':['dragon','lightning','storm','rift'],
 'veilwing-crossing':['fey','wing','knight','wing'],
 'first-warden':['human','crown','construct','crown'],
 'gatemarket-toll':['goblin','key','goblin','knife'],
 'ashen-company':['human','banner','knight','banner'],
 'gutterband-drums':['human','axe','goblin','horns'],
 'pale-apprentice':['human','bone','human','hood'],
 'chapel-of-embers':['human','star','human','candle'],
 'ironmaw-crossing':['goblin','axe','goblin','banner'],
 'deep-anvil-oath':['giant','crown','giant','axe'],
 'spiderthrone-bargain':['elf','spider','goblin','spider'],
 'cogwright-furnace':['human','architect','construct','gear'],
 'marshal-last-watch':['knight','broken','undead','banner'],
 'cinder-brood':['dragon','crown','human','flame'],
 'ancient-shadow':['human','shadow','dragon','shadow'],
 'gloomwoven-names':['human','web','undead','web'],
 'marrow-pit-gates':['giant','bone','stag','bone'],
 'archive-silence':['human','ledger','storm','water'],
 'tidecaller-conch':['sea','conch','hydra','conch'],
 'thorn-queen-memory':['fey','thorns','stag','thorns'],
 'antlered-herd':['stag','flame','knight','horns'],
 'starless-herald':['human','star','undead','song'],
 'throne-without-dawn':['elf','crown','knight','sun'],
 'mothfire-lights':['human','wing','storm','wing'],
 'mireglass-smugglers':['goblin','mask','dragon','water'],
 'cairnroad-medicine':['human','candle','hydra','stone'],
 'wildsong-flute':['elf','song','stag','leaf'],
 'sealflare-laboratory':['elf','lens','construct','lens'],
 'gloamreef-depths':['sea','lantern','sea','shadow'],
 'shardclaw-watch':['elf','knife','hydra','lightning'],
 'lantern-archive':['human','ledger','elf','lantern'],
 'groveheart-gathering':['fey','star','elf','crown'],
 'roads-of-the-accord':['human','sun','construct','banner']
};
const skins={human:['#c79c77','#b9876a','#be967f','#a98372','#d1a98a'],elf:['#d0b79b','#c4a98e','#d8c1a2'],fey:['#9fbb8a','#b7c796','#8aaa86'],goblin:['#7a9a58','#86a05f','#6f8f55'],giant:['#9b8f7d','#a89c88'],knight:['#8f9ca8','#a1acb6'],undead:['#aeb3a6','#bcc0b0'],dragon:['#9a5b46','#7f6a8a','#5f8b78'],stag:['#8a7a5f','#9a8a6c'],sea:['#5aa09c','#4f94a2'],hydra:['#6b9078','#5a8470'],construct:['#8da0a0','#7f9494'],storm:['#8fc0c6','#9fb6d4']};
const bossMood={ // bosses are drawn with cooler, heavier palettes than their allies
 mix:'#241f2e',t:.32
};
FirstSet.events.forEach(e=>{rows[e.id]=e.cosmetics});
const clamp=n=>Math.max(0,Math.min(255,Math.round(n)));
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=a=>'#'+a.map(n=>clamp(n).toString(16).padStart(2,'0')).join('');
const rgbHue=c=>{const[r,g,b]=rgb(c).map(n=>n/255),m=Math.max(r,g,b),d=m-Math.min(r,g,b);if(!d)return 0;return 60*(m===r?((g-b)/d+6)%6:m===g?(b-r)/d+2:(r-g)/d+4)};
const mix=(a,b,t)=>{const x=rgb(a),y=rgb(b);return hex(x.map((n,i)=>n+(y[i]-n)*t))};
function hash(text){let h=2166136261;for(const c of text){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function scene(id){const s=EventArt.scenes[id];if(!s||!rows[id])throw new Error('Missing event cosmetics: '+id);return s}
function palette(id,boss){
 const color0=scene(id)[0],idx=ids.indexOf(id),kind=rows[id][boss?2:0],list=skins[kind],h=hash(id);
 // Hue is spread around the wheel by event order; bosses use the contrasting side of the wheel.
 const hue=(idx*137.508+(boss?150:0)+(rgbHue(color0)*.15))%360;
 const color=Story.hsl(hue,.5,boss?.34:.42),accent=Story.hsl(hue,.74,boss?.68:.74),dark=Story.hsl(hue,.4,boss?.13:.19),second=Story.hsl(hue+150,.7,.72);
 const skin=mix(list[(h>>>(boss?5:2))%list.length],boss?bossMood.mix:color,boss?bossMood.t:.12);
 return{skin,accent,dark,color,second};
}
function figure(id,boss){
 const [ck,cd,bk,bd]=rows[id],p=palette(id,boss);
 return Story.compose(boss?bk:ck,boss?bd:cd,p.skin,p.accent,p.dark);
}
const motes=(id,color,count,w,h)=>Array.from({length:count},(_,i)=>{const g=hash(id+':m'+i);return `<rect x="${g%w}" y="${(g>>>10)%h}" width="${i%3?1.5:2.5}" height="${i%3?1.5:2.5}" fill="${color}" opacity="${i%2?.5:.85}"/>`}).join('');
const KIND_LIST=['tower','gate','grove','cairn','archive','rift','wyrm','forge','road','reef','hall'];
const storyKind=i=>KIND_LIST[(i*7+3)%11];
const tile=(key,p,kind,x,y,w,h,vb)=>Epic&&Epic.landscape?`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice">${Epic.landscape(key,p,{dark:p.dark},kind)}</svg>`:'';
const vista=(id,boss,x,y,w,h,vb)=>Epic&&Epic.landscape?`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice">${Epic.landscape(id+(boss?'@boss':'@av'),palette(id,boss),palette(id,true))}</svg>`:'';
function avatar(id){
 const p=palette(id,false),h=hash(id),pattern=Array.from({length:5},(_,i)=>`<path d="M${(h>>>i)%48} 0l${10+i*3} 52" stroke="${p.accent}" stroke-width="1" opacity=".12"/>`).join('');
 return `<svg viewBox="0 0 48 52" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><rect width="48" height="52" fill="${p.dark}"/>${vista(id,false,0,0,48,52,"50 0 140 120")||pattern}<circle cx="24" cy="25" r="21" fill="${p.accent}" opacity=".16"/><rect y="34" width="48" height="18" fill="${p.dark}" opacity=".35"/>${figure(id,false)}${motes(id,p.accent,6,46,20)}<path d="M2 2h44v48H2Z" fill="none" stroke="${p.accent}" stroke-opacity=".8"/><path d="M2 46h44v4H2Z" fill="${p.color}" opacity=".85"/></svg>`;
}
function boss(id){
 const p=palette(id,true);
 return `<svg class="eventBossPortrait" viewBox="0 0 48 52" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><rect width="48" height="52" fill="${p.dark}"/>${vista(id,true,0,0,48,52,"50 0 140 120")}<rect width="48" height="52" fill="#120006" opacity=".3"/><circle cx="24" cy="24" r="22" fill="#000" opacity=".25"/>${figure(id,true)}${motes(id,p.accent,5,46,18)}<path d="M2 2h44v48H2Z" fill="none" stroke="${p.accent}" stroke-opacity=".55" stroke-dasharray="4 2"/></svg>`;
}
function emote(id,encore){
 const p=palette(id,!!encore),h=hash(id+(encore?'e':'p'));
 return `<svg class="emoteArt" viewBox="0 0 48 52" role="img" shape-rendering="crispEdges"><circle cx="24" cy="26" r="23" fill="${p.dark}"/><circle cx="24" cy="26" r="23" fill="none" stroke="${p.accent}" stroke-width="2"/>${figure(id,!!encore)}${encore?`<path d="M6 8v8m-4-4h8m34 30v8m-4-4h8" stroke="${p.accent}" stroke-width="2"/>`:`<path d="M5 12q0-9 9-9h20q9 0 9 9" fill="none" stroke="${p.accent}" stroke-width="2" opacity=".8"/>`}${motes(id+(encore?'e':'p'),p.accent,4+(h%3),44,40)}</svg>`;
}
const motifs=['M0 0h10v10H0z','M5 0l5 5-5 5-5-5z','M5 0a5 5 0 1 0 .01 0z','M5 0l1.5 3.5L10 5 6.5 6.5 5 10 3.5 6.5 0 5l3.5-1.5z'];
const burst=(c,x,y,n,len,o)=>Array.from({length:n},(_,i)=>{const a=i*Math.PI*2/n,b=a+Math.PI/n*.8;return `<path d="M${x} ${y}L${(x+Math.cos(a)*len).toFixed(1)} ${(y+Math.sin(a)*len).toFixed(1)}L${(x+Math.cos(b)*len).toFixed(1)} ${(y+Math.sin(b)*len).toFixed(1)}Z" fill="${c}" opacity="${o}"/>`}).join('');
const halo=(c,x,y,r)=>[[1,.08],[.72,.13],[.46,.22],[.24,.4]].map(([k,o])=>`<circle cx="${x}" cy="${y}" r="${(r*k).toFixed(1)}" fill="${c}" opacity="${o}"/>`).join('');
const gold='#e8c871';
const corners=(w,h,c)=>[[3,3,1,1],[w-3,3,-1,1],[3,h-3,1,-1],[w-3,h-3,-1,-1]].map(([x,y,a,b])=>`<path d="M${x} ${y}h${5*a}M${x} ${y}v${5*b}M${x+3*a} ${y+3*b}l${2*a} ${2*b}" stroke="${c}" stroke-width="1" fill="none"/><circle cx="${x+3*a}" cy="${y+3*b}" r="1" fill="${c}"/>`).join('');
const sheen='<path d="M-4 70 30-4h8L4 70Z" fill="#fff" opacity=".09"/><path d="M14 70 40-4h3L17 70Z" fill="#fff" opacity=".07"/>';
function sleeve(id,spec){
 const p=spec||palette(id,false),s=spec?spec.scene:scene(id),h=hash(id),gap=5+h%4,pip=motifs[h%4];
 const lattice=Array.from({length:16},(_,i)=>`<path d="M${-10+i*gap*2} 0l${35} 70" stroke="${p.accent}" stroke-width=".8" opacity=".2"/><path d="M${60-i*gap*2} 0l${-35} 70" stroke="${p.second||p.accent}" stroke-width=".8" opacity=".2"/>`).join('');
 const pips=[[4,4],[36,4],[4,56],[36,56]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="${pip}" fill="${p.accent}" opacity=".9"/>`).join('');
 return `<svg viewBox="0 0 50 70" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" aria-hidden="true"><rect width="50" height="70" fill="${p.dark}"/>${tile('sl-'+id,p,spec?(id.includes('ember')?'forge':'rift'):undefined,2,2,46,66,'55 0 130 120')}<rect x="2" y="2" width="46" height="66" fill="${p.dark}" opacity=".08"/>${burst(p.accent,25,35,14,60,.1)}<rect x="2.5" y="2.5" width="45" height="65" fill="none" stroke="${p.accent}" stroke-width="1.5"/><rect x="5" y="5" width="40" height="60" fill="none" stroke="${p.color}" stroke-width="1"/>${pips}${corners(50,70,gold)}<circle cx="25" cy="35" r="17" fill="${p.dark}" stroke="${p.accent}" stroke-width="1.5"/><circle cx="25" cy="35" r="14" fill="${p.color}" opacity=".55"/><svg x="10" y="21" width="30" height="28" viewBox="64 20 112 100"><path d="${s[1]}" fill="${p.dark}" stroke="${p.accent}" stroke-width="5" stroke-linejoin="round" fill-rule="evenodd"/><path d="${s[2]}" fill="none" stroke="${p.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><path d="M13 62h24" stroke="${p.accent}" stroke-width="1" opacity=".7"/>${sheen}<rect x="1" y="1" width="48" height="68" fill="none" stroke="${gold}" stroke-width=".8"/></svg>`;
}
function background(id){
 if(Epic&&Epic.landscape)return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Epic.landscape(id,palette(id,false),palette(id,true))}</svg>`;
 const p=palette(id,false),b=palette(id,true),s=scene(id),h=hash(id),horizon=58+h%12,flip=h%2?1:-1;
 const ridge=Array.from({length:9},(_,i)=>`${i*30} ${horizon-8-(hash(id+'r'+i)%22)}`).join('L');
 const lines=Array.from({length:9},(_,i)=>`<path d="M120 ${horizon}L${-80+i*50} 120" stroke="${p.accent}" stroke-width=".7" opacity=".22"/>`).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="bs-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.dark}"/><stop offset=".7" stop-color="${p.color}" stop-opacity=".6"/><stop offset="1" stop-color="${b.dark}"/></linearGradient></defs><rect width="240" height="120" fill="url(#bs-${id})"/>${burst(p.accent,flip>0?150:90,horizon-24,18,200,.07)}${halo(p.accent,flip>0?150:90,horizon-24,58)}${motes(id,p.accent,18,240,horizon-12)}<path d="M0 ${horizon}L${ridge}L240 ${horizon}V${horizon+2}H0Z" fill="${b.dark}" opacity=".85"/><g transform="translate(${flip>0?30:150} ${horizon-62}) scale(.7)" opacity=".5"><path d="${s[1]}" fill="${p.color}" stroke="${p.accent}" stroke-width="2" fill-rule="evenodd"/></g><rect y="${horizon}" width="240" height="${120-horizon}" fill="${b.dark}"/><rect y="${horizon}" width="240" height="2" fill="${p.accent}" opacity=".5"/>${lines}<path d="M0 ${horizon+14}H240M0 ${horizon+30}H240" stroke="${p.accent}" stroke-width=".7" opacity=".16"/><g transform="translate(${flip>0?172:20} ${horizon-30}) scale(1.05)" opacity=".9">${figure(id,false)}</g><g transform="translate(${flip>0?20:172} ${horizon-30}) scale(1.05)" opacity=".9">${figure(id,true)}</g><path d="M0 ${horizon+4}Q60 ${horizon-6} 120 ${horizon+2}T240 ${horizon}V120H0Z" fill="${b.dark}" opacity=".9"/><path d="M0 ${horizon+3}Q60 ${horizon-7} 120 ${horizon+1}T240 ${horizon-1}" fill="none" stroke="${p.accent}" stroke-width=".8" opacity=".5"/><rect y="${horizon-4}" width="240" height="6" fill="${p.accent}" opacity=".08"/></svg>`;
}
const emblem=id=>{
 const p=palette(id,false),s=scene(id);
 return `<svg x="26" y="4" width="50" height="26" viewBox="30 0 180 100" preserveAspectRatio="xMidYMid slice">${Epic&&Epic.landscape?Epic.landscape(id+'@die',p,palette(id,true)):''}</svg><rect x="26" y="4" width="50" height="26" fill="none" stroke="${p.accent}" stroke-width="1" opacity=".8"/><g transform="translate(40 8) scale(.1)" fill="none" stroke="${p.accent}" stroke-width="9" stroke-linejoin="round"><path d="${s[1]}"/><path d="${s[2]}"/></g><g transform="translate(17 66) scale(.55)">${figure(id,false)}</g>`;
};
function die(id){const p=palette(id,false),idx=ids.indexOf(id);return{body:Story.hsl((idx*137.508+rgbHue(scene(id)[0])*.15)%360,.4,.15+(idx%4)*.02),edge:p.accent,ink:'#ffffff',emblem:emblem(id)}}
const ids=Catalog.EVENTS.map(e=>e.id);
const passes={
 'ember-oath':{color:'#a84a28',accent:'#ffcf80',dark:'#2a1410',skin:'#c18a62',scene:['','M120 22c-20 22-33 36-33 56a33 33 0 0 0 66 0c0-13-8-22-15-33-2 9-6 13-11 13 5-15-1-27-7-36z','M120 100q-11-7-11-19 7 2 11-9 4 11 11 9 0 12-11 19'],face:['knight','flame']},
 'broken-wards':{color:'#3f8a78',accent:'#c6e4a6',dark:'#10262a',skin:'#a7c6a0',scene:['','M120 22 80 37v33q0 25 40 42 40-17 40-42V37z','M120 28 107 58l15 8-13 24 24-27-15-8z'],face:['elf','gate']},
 'oathkeeper':{color:'#a84a28',accent:'#ffcf80',dark:'#2a1410',skin:'#c18a62',face:['knight','flame']},
 'riftwarden':{color:'#3f8a78',accent:'#c6e4a6',dark:'#10262a',skin:'#a7c6a0',face:['elf','rift']}
};
function passSleeve(id){const p=passes[id];return p&&p.scene?sleeve(id,p):''}
function passAvatar(id){
 const p=passes[id];if(!p||!p.face)return '';
 return `<svg viewBox="0 0 48 52" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><rect width="48" height="52" fill="${p.dark}"/>${Epic&&Epic.landscape?`<svg x="0" y="0" width="48" height="52" viewBox="50 0 140 120" preserveAspectRatio="xMidYMid slice">${Epic.landscape("pass-"+id,p,{dark:p.dark},id.includes("ember")||id==="oathkeeper"?"forge":"rift")}</svg>`:""}<circle cx="24" cy="25" r="21" fill="${p.accent}" opacity=".16"/>${Story.compose(p.face[0],p.face[1],p.skin,p.accent,p.dark)}${motes(id,p.accent,7,46,20)}<path d="M2 2h44v48H2Z" fill="none" stroke="${p.accent}" stroke-opacity=".85"/><path d="M2 46h44v4H2Z" fill="${p.color}"/></svg>`;
}
function storySleeve(index){
 const o=Story.opponents[index];if(!o)return '';
 const p={color:o.accent,accent:o.accent,dark:o.dark};
 return `<svg viewBox="0 0 50 70" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><rect width="50" height="70" fill="${o.dark}"/>${tile('ss-'+index,{dark:o.dark,color:o.accent,accent:o.accent},storyKind(index),2,2,46,66,'55 0 130 120')}<rect x="2" y="2" width="46" height="66" fill="${o.dark}" opacity=".08"/>${burst(o.accent,25,32,14,60,.1)}<path d="M0 0h50v36L25 52 0 36Z" fill="${o.accent}" opacity=".18"/>${motes('story'+index,o.accent,9,50,70)}<rect x="2.5" y="2.5" width="45" height="65" fill="none" stroke="${o.accent}" stroke-width="1.4"/><rect x="5.5" y="5.5" width="39" height="59" fill="none" stroke="${o.accent}" stroke-width=".6" opacity=".6"/><svg x="6" y="13" width="38" height="41" viewBox="0 0 48 52">${Story.compose(o.kind,o.detail,o.skin,o.accent,o.dark)}</svg><rect x="6" y="56" width="38" height="3" fill="${o.accent}" opacity=".8"/>${corners(50,70,gold)}${sheen}<rect x="1" y="1" width="48" height="68" fill="none" stroke="${gold}" stroke-width=".8"/></svg>`;
}
const api={tile,storyKind,storySleeve,rows,ids,palette,avatar,boss,emote,sleeve,background,die,passSleeve,passAvatar,passes};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversEventCosmetics=api;
})(typeof self!=='undefined'?self:globalThis);
