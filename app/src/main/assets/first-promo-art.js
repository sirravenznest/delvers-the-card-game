(function(root){
'use strict';
// Hand-drawn sprites for the 78 Set 1 event promos. Creatures are bespoke; spells are two-icon scenes; gear is one large icon.
const K={ink:'#111625',dark:'#242b40',stone:'#596178',light:'#d7dfdc',skin:'#e3ae79',gold:'#f3ca69',red:'#b84d51',green:'#529c74',blue:'#659bcd',white:'#f1eedb',wood:'#98603a',fire:'#ffb74c',moss:'#6f9a4f',ash:'#8a8794',plum:'#6b4a78'};
const R=(x,y,w,h,k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${k}"/>`;
const P=(d,k)=>`<path d="${d}" fill="${k}"/>`;
const G=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;

// 20x20 icons shared by spell scenes and gear.
const I={
 rope:()=>P('M3 3h4v3H5v4h6V7h4v10h-4v-3H7v3H3Z',K.wood)+P('M5 5h1v3H5Zm7 3h2v7h-2Z',K.gold),
 gate:()=>P('M1 19V6L10 1l9 5v13h-5V10H6v9Z',K.stone)+R(3,6,14,2,K.gold),
 purse:()=>P('M4 8h12l3 11H1Z',K.wood)+P('M6 6q4-6 8 0Z',K.gold)+R(8,11,4,3,K.light),
 coin:()=>P('M5 2h10l4 4v9l-4 4H5l-4-4V6Z',K.gold)+R(8,5,4,10,K.light)+R(9,6,2,8,K.gold),
 flame:()=>P('M2 18l2-8 3 2 3-11 4 10 4-3 1 10Z',K.red)+P('M6 18l4-9 4 9Z',K.gold),
 banner:()=>R(2,1,3,19,K.gold)+P('M5 2h13v11l-5-2-4 3-4-2Z',K.red),
 sun:()=>P('M10 4a6 6 0 0 1 0 12 6 6 0 0 1 0-12Z',K.gold)+P('M9 0h2v3H9Zm0 17h2v3H9ZM0 9h3v2H0Zm17 0h3v2h-3Z',K.gold),
 sword:()=>P('M10 1l3 4v9l-3 3-3-3V5Z',K.light)+R(3,15,14,2,K.gold)+R(9,17,2,3,K.gold),
 letter:()=>P('M1 4h18v13H1Z',K.white)+P('M1 4l9 7 9-7',K.light)+P('M1 4l9 7 9-7v2l-9 7-9-7Z',K.stone)+R(14,9,4,4,K.red),
 wind:()=>P('M1 5h13q5 0 3-4l-2 2H1Zm2 5h13q5 0 3 5l-2-3H3Zm-2 5h10v3H1Z',K.light),
 bone:()=>P('M3 3l2-2 3 2 6 8 3-1 2 3-2 3-3-1-8-6-3 1-2-3Z',K.white)+R(7,8,6,2,K.light),
 heart:()=>P('M10 19 2 11Q-1 5 4 3q4-1 6 3 2-4 6-3 5 2 2 8Z',K.red)+R(9,5,2,7,K.white)+R(6,8,8,2,K.white),
 staff:()=>R(9,3,2,17,K.wood)+P('M5 5l5-5 5 5-5 5Z',K.blue)+R(9,3,2,3,K.white),
 hearth:()=>P('M1 19V4h18v15h-4V9H5v10Z',K.stone)+P('M6 19l1-5 2 2 1-5 2 5 1-2 1 5Z',K.fire)+R(0,3,20,2,K.light),
 tree:()=>R(8,10,4,10,K.wood)+P('M10 1l8 7-4 1 5 5H1l5-5-4-1Z',K.green),
 axe:()=>R(9,2,2,18,K.wood)+P('M2 2h8l3 4-3 5H2Z',K.light)+R(2,2,3,9,K.stone),
 wing:()=>P('M2 17 1 4l7 4 2-6 2 7 7-5-3 10-8 5Z',K.blue)+P('M3 15l12-6-5 7Z',K.light),
 stone:()=>P('M2 17 4 6l6-5 7 4 2 12-6 3H7Z',K.stone)+P('M6 8l4-4 4 3-2 7-6 1Z',K.light),
 boulder:()=>P('M1 18 2 9l5-6 7 1 5 7-1 7Z',K.stone)+P('M2 9l5-6 5 1-3 5Z',K.moss)+R(7,10,2,2,K.ink)+R(12,10,2,2,K.ink),
 road:()=>P('M7 1h6l6 19H1Z',K.stone)+R(9,3,2,4,K.light)+R(9,10,2,6,K.light),
 web:()=>P('M10 1v18M1 10h18M3 3l14 14M17 3 3 17',K.ink)+P('M10 1h1v18h-1ZM1 10h18v1H1Z',K.light)+P('M5 5h10v10H5Z',K.ink)+P('M6 6h8v8H6Z',K.dark)+P('M10 7l3 3-3 3-3-3Z',K.light),
 music:()=>R(12,2,3,13,K.gold)+P('M15 2l4 2v3l-4-1Z',K.gold)+P('M4 14q0-3 5-3t5 3-5 4-5-4Z',K.blue),
 moon:()=>P('M13 1a9 9 0 1 0 6 14 7 7 0 1 1-6-14Z',K.light),
 scroll:()=>P('M3 2h14v16H3Z',K.white)+R(5,5,10,1,K.ink)+R(5,8,10,1,K.ink)+R(5,11,7,1,K.ink)+P('M11 13h6l-3 6-3-3Z',K.red),
 chain:()=>P('M3 2h7v4H6v5H3Zm7 7h7v9h-7v-4h4v-3h-4Zm-5 2h5v4H5Z',K.stone),
 shard:()=>P('M10 1l5 7-2 11-3-3-3 3-2-11Z',K.blue)+P('M10 2l2 8-2 6Z',K.light),
 rod:()=>R(9,4,2,16,K.light)+P('M10 0l4 4h-8Z',K.gold)+P('M13 8l-6 6 3-1-2 6 7-8-3 1Z',K.gold),
 bolt:()=>P('M11 1H5L2 11h6L5 20l13-13h-6Z',K.gold),
 orrery:()=>P('M10 2a8 8 0 1 0 0 16 8 8 0 1 0 0-16Zm0 3a5 5 0 1 1 0 10 5 5 0 1 1 0-10Z',K.gold)+P('M10 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z',K.fire)+R(1,9,18,2,K.gold),
 star:()=>P('M10 1l2 6h7l-5 4 2 7-6-4-6 4 2-7-5-4h7Z',K.gold),
 hourglass:()=>P('M3 1h14v3l-5 6 5 6v3H3v-3l5-6-5-6Z',K.light)+P('M5 3h10l-5 6Zm0 14 5-5 5 5Z',K.gold),
 kite:()=>P('M10 1l8 8-8 10-8-10Z',K.red)+P('M10 1v18M2 9h16',K.light)+P('M10 1l8 8H2Z',K.gold)+P('M9 1h2v18H9Z',K.light),
 tower:()=>P('M6 19 7 6h6l1 13Z',K.stone)+P('M5 6V3h10v3Z',K.light)+R(8,0,4,3,K.fire)+R(9,9,2,4,K.gold),
 lantern:()=>R(6,1,8,3,K.gold)+P('M4 5h12l2 14H2Z',K.gold)+R(7,7,6,9,K.fire)+R(9,8,2,7,K.white),
 briar:()=>P('M2 18Q4 6 10 4q6 2 8 14-4-6-8-6-4 0-8 6Z',K.green)+P('M5 8l-3-3 5 1Zm7-3 1-4 3 4Zm-2 6 6-1-4 3Z',K.light)+R(9,12,2,7,K.green),
 paw:()=>P('M4 12q0-4 6-4t6 4l2 5q-1 3-4 2-2-2-4-2-2 0-4 2-3 1-4-2Z',K.wood)+R(2,5,3,4,K.wood)+R(7,2,3,5,K.wood)+R(12,2,3,5,K.wood)+R(16,5,3,4,K.wood),
 crown:()=>P('M2 17 1 4l5 4 4-7 4 7 5-4-1 13Z',K.gold)+R(4,13,12,3,K.blue),
 candle:()=>R(7,8,6,10,K.white)+R(9,3,2,5,K.gold)+P('M9 1l2 3-2 1-2-1Z',K.fire)+R(4,18,12,2,K.gold),
 thread:()=>P('M9 1h2v19H9Z',K.gold)+P('M3 7l7-4 7 4-7 7Z',K.light)+R(3,16,14,2,K.blue),
 hammer:()=>R(9,7,3,13,K.wood)+P('M2 2h16v7H2Z',K.stone)+R(4,3,12,2,K.light),
 // gear-only
 hook:()=>P('M9 1h5v4h-3v8q0 5-5 5T2 13h3q0 2 2 2t2-3Z',K.light)+R(3,13,4,3,K.gold)+R(10,1,4,2,K.gold),
 scales:()=>R(9,2,2,14,K.gold)+R(2,4,16,2,K.gold)+P('M0 12l3-6 3 6Zm14 0 3-6 3 6Z',K.light)+R(6,16,8,3,K.gold),
 pin:()=>P('M10 1l8 8-8 10-8-10Z',K.gold)+P('M10 5l4 4-4 6-4-6Z',K.red)+R(9,7,2,4,K.white),
 satchel:()=>P('M2 7h16l1 12H1Z',K.wood)+P('M2 7q8-8 16 0Z',K.gold)+R(8,10,4,4,K.gold)+R(1,5,18,2,K.stone),
 cleaver:()=>P('M3 3h10l5 4v6H3Z',K.light)+R(3,3,3,10,K.stone)+R(10,13,3,7,K.wood)+R(11,5,1,6,K.red),
 pendant:()=>P('M3 1l7 8 7-8h2l-9 11L1 1Z',K.gold)+P('M10 10l5 4-2 6H7l-2-6Z',K.red)+R(9,12,2,5,K.white),
 plates:()=>P('M2 3h16v6H2Z',K.stone)+P('M3 10h14v5H3Z',K.light)+P('M5 16h10v3H5Z',K.stone)+R(9,4,2,4,K.gold)+R(9,11,2,3,K.gold),
 mantle:()=>P('M4 2h12l3 17H1Z',K.moss)+P('M7 2h6v5H7Z',K.dark)+P('M3 11l4 4m4-6l4 6',K.dark)+R(9,8,2,10,K.gold),
 cloak:()=>P('M5 1h10l5 18H0Z',K.plum)+P('M5 1h10v5H5Z',K.dark)+P('M3 10h14M2 15h16',K.light)+P('M2 10h16v1H2Zm-1 5h18v1H1Z',K.light),
 dagger:()=>P('M10 1l3 4v8l-3 3-3-3V5Z',K.stone)+P('M9 2v12h2V2Z',K.green)+R(3,14,14,2,K.dark)+R(9,16,2,4,K.wood),
 mask:()=>P('M2 4q8-4 16 0v7q0 6-8 8-8-2-8-8Z',K.white)+P('M4 8l4 1-1 3-3-1Zm12 0-4 1 1 3 3-1Z',K.ink)+R(9,12,2,3,K.gold),
 spike:()=>P('M10 0l3 6v10h-6V6Z',K.light)+P('M7 16h6l2 4H5Z',K.gold)+P('M2 7h5v2H2Zm11 0h5v2h-5Z',K.blue),
 sandglass:()=>P('M4 1h12v3l-4 6 4 6v3H4v-3l4-6-4-6Z',K.fire)+P('M6 3h8l-4 6Zm0 14 4-4 4 4Z',K.gold)+R(2,0,16,2,K.wood)+R(2,18,16,2,K.wood),
 harness:()=>P('M3 3h14v4H3Zm4 4h6v5H7Z',K.wood)+R(9,12,2,7,K.wood)+R(1,2,3,4,K.gold)+R(16,2,3,4,K.gold)+R(8,8,4,3,K.light),
 kitewing:()=>P('M1 18 4 2l15 9-8 3Z',K.blue)+P('M4 2l15 9-8 3Z',K.light)+P('M4 2l3 14',K.gold)+R(3,17,10,2,K.wood),
 gauntlet:()=>P('M4 10 6 1h8l2 9 2 3v5H2v-5Z',K.stone)+P('M6 3h2v6H6Zm3 0h2v6H9Zm3 0h2v6h-2Z',K.light)+P('M8 14l-3-3m6 3 3-3',K.green)+R(2,15,16,2,K.green),
 totem:()=>R(6,1,8,18,K.wood)+P('M6 4h8v4H6Z',K.fire)+R(8,5,1,2,K.ink)+R(11,5,1,2,K.ink)+P('M3 9l3 2v3l-3-2Zm14 0-3 2v3l3-2Z',K.green)+R(8,12,4,2,K.gold),
 quiver:()=>P('M6 6h8l-1 14H7Z',K.wood)+R(7,1,1,6,K.light)+R(10,0,1,7,K.light)+R(13,2,1,5,K.light)+P('M7 1l-1-1h2Zm3-1-1 1h2Zm3 2-1 1h2Z',K.red)+R(6,10,8,2,K.gold),
 aegis:()=>P('M2 3l8-2 8 2v9l-3 5-5 3-5-3-3-5Z',K.stone)+P('M5 5l5-1 5 1v6l-2 3-3 2-3-2-2-3Z',K.gold)+R(9,6,2,8,K.white),
 circlet:()=>P('M2 8l3 4 5-6 5 6 3-4 1 8H1Z',K.gold)+R(1,16,18,3,K.light)+R(9,12,2,3,K.blue)+R(5,13,2,2,K.red)+R(13,13,2,2,K.green),
 blade:()=>P('M10 0l4 4v10l-4 3-4-3V4Z',K.light)+R(9,1,2,13,K.white)+R(2,14,16,3,K.gold)+R(9,17,2,3,K.wood)+R(4,15,2,1,K.red)+R(14,15,2,1,K.red),
 maul:()=>R(9,6,2,14,K.wood)+P('M1 1h18v8H1Z',K.stone)+R(3,2,14,2,K.light)+R(1,1,3,8,K.dark)+R(16,1,3,8,K.dark),
 staffp:()=>R(9,4,2,16,K.wood)+P('M4 4q0-4 6-4t6 4l-3 3q-3-2-6 0Z',K.light)+R(8,0,4,3,K.gold)+P('M12 12l5-1-1 4Z',K.green),
 lacecape:()=>P('M4 2h12l4 17H0Z','#3a3a5e')+P('M7 2h6v4H7Z',K.dark)+P('M2 14h16l1 5H1Z',K.light)+P('M3 15h2v2H3Zm4 0h2v2H7Zm4 0h2v2h-2Zm4 0h2v2h-2Z','#3a3a5e')+P('M9 6h2v8H9Z',K.gold)+R(5,9,2,2,K.light)+R(13,9,2,2,K.light),
 bell:()=>P('M6 5h8v4l4 8H2l4-8Z',K.gold)+R(8,1,4,4,K.stone)+R(8,18,4,2,K.light)
};
const I2=(k,x,y,s)=>G(x,y,s,I[k]());

const SPELLS={
 'Tightened Tollrope':['rope','gate','#7a5a3a'],'Return the Purse':['purse','coin','#c9a24a'],
 'Rekindled Muster':['flame','banner','#b84d51'],'Dawn Oath':['sun','sword','#d9b44a'],
 'Unsent Words':['letter','wind','#7d7a99'],'Cellar Offering':['bone','heart','#6f5a48'],
 'Pilgrim’s Mercy':['staff','heart','#6a8a77'],'Hearthfire Rekindling':['hearth','wind','#c46a3a'],
 'Timber Toppling':['axe','tree','#4f7a45'],'Mend the Gargoyle':['wing','stone','#68707f'],
 'Hillside Settling':['boulder','road','#5d6b4a'],'Brood-Web Lullaby':['web','music','#4a4a6e'],
 'Unsigned Contract':['scroll','chain','#8a7a5a'],'Mirror-Shard Volley':['shard','shard','#4a6f99'],
 'Conducted Arc':['rod','bolt','#6a5aa0'],'Star-Brass Eruption':['orrery','star','#a88a3a'],
 'Hourglass Turn':['hourglass','wind','#8a6a3a'],'Airmail Dive':['wing','letter','#4a7f9f'],
 'Stitch Back the Shadow':['thread','moon','#3a3a5a'],'Kite-Wind Lift':['kite','wind','#5a8aa0'],
 'Beacon Flare':['tower','flame','#a8603a'],'Briar Boon':['briar','heart','#3d6a45'],
 'Hearthwood Warmth':['tree','hearth','#7a4a2a'],'Hound Release':['paw','chain','#7a5a3a'],
 'Undying Vigil':['candle','crown','#6a6a8f'],'Crownmend':['crown','hammer','#8a7a3a']
};
function spell(name){
 const [a,b,tint]=SPELLS[name];let s='';
 s+=`<path d="M32 6a20 13 0 1 1 0 26 20 13 0 1 1 0-26Z" fill="${tint}" opacity=".35"/>`;
 if(a===b){s+=I2(a,4,6,1.3)+I2(a,22,10,1.6)+I2(a,42,5,1.2);return s+R(8,35,48,1,K.light)}
 s+=I2(a,6,8,1.35)+I2(b,34,8,1.35);
 s+=P('M32 14l2 4-2 4-2-4Z',K.light);
 s+=R(10,35,44,1,tint)+R(14,37,36,1,tint);
 return s;
}

const GEAR={
 'Tollkeeper’s Hook':'hook','Honest Scales Pouch':'scales','Muster Banner Pin':'pin','Dawnforged Blade':'blade',
 'Letter-Case Satchel':'satchel','Larder Cleaver':'cleaver','Pilgrim’s Staff':'staffp','Hearthstone Pendant':'pendant',
 'Woodcutter’s Maul':'maul','Perch Mortar Plates':'plates','Mossy Boulder Mantle':'mantle','Webspun Cloak':'cloak',
 'Hushed Blade':'dagger','Masque of Mirrors':'mask','Lightning-Rod Spike':'spike','Brass Orrery Ring':'orrery',
 'Sandglass Charm':'sandglass','Mailbag Harness':'harness','Shadelace Mantle':'lacecape','Patchwork Kite Wing':'kitewing',
 'Beacon Lantern':'lantern','Thornhedge Gauntlets':'gauntlet','Hearthwood Totem':'totem','Stag-Eye Quiver':'quiver',
 'Throne-Guard Aegis':'aegis','Crownshard Circlet':'circlet'
};
function gear(name){
 const k=GEAR[name];let s=P('M32 6a19 13 0 1 1 0 26 19 13 0 1 1 0-26Z','#2f3652');
 s+=G(14,2,1.8,I[k]());
 const extra={
  'Tollkeeper’s Hook':R(46,6,2,22,K.wood),'Honest Scales Pouch':R(14,32,36,2,K.gold),
  'Muster Banner Pin':R(18,32,28,3,K.red),'Dawnforged Blade':R(30,0,4,2,K.gold),
  'Letter-Case Satchel':R(40,6,8,6,K.white),'Larder Cleaver':R(44,32,8,2,K.red),
  'Pilgrim’s Staff':R(44,30,10,2,K.ash),'Hearthstone Pendant':R(30,0,4,3,K.fire),
  'Woodcutter’s Maul':R(14,34,36,2,K.moss),'Perch Mortar Plates':R(12,30,40,2,K.light),
  'Mossy Boulder Mantle':R(14,2,6,3,K.moss),'Webspun Cloak':R(40,4,10,1,K.light),
  'Hushed Blade':R(18,6,2,6,K.green),'Masque of Mirrors':R(46,4,4,4,K.blue),
  'Lightning-Rod Spike':R(14,4,6,2,K.gold),'Brass Orrery Ring':R(44,6,6,6,K.fire),
  'Sandglass Charm':R(14,30,8,2,K.fire),'Mailbag Harness':R(42,22,8,6,K.white),
  'Shadelace Mantle':R(18,2,28,1,K.light),'Patchwork Kite Wing':R(46,28,6,4,K.red),
  'Beacon Lantern':R(40,4,10,1,K.fire),'Thornhedge Gauntlets':R(44,8,6,3,K.moss),
  'Hearthwood Totem':R(16,20,4,4,K.fire),'Stag-Eye Quiver':R(44,10,6,6,K.red),
  'Throne-Guard Aegis':R(14,8,4,4,K.gold),'Crownshard Circlet':R(40,2,6,3,K.blue)
 }[name]||'';
 return s+extra;
}

// Creatures. Each is drawn centred near x=32 on a 64x40 field.
const person=(o)=>{
 let s='';
 s+=P(o.body||'M24 20h16l5 16H19Z',o.robe);
 s+=R(26,9,12,11,o.skin||K.skin);s+=R(29,13,2,2,K.ink);s+=R(34,13,2,2,K.ink);
 s+=R(21,22,4,9,o.skin||K.skin)+R(40,22,4,9,o.skin||K.skin);
 return s;
};
const C={
 'Ropegnaw Packrat':()=>P('M12 26l6-8 14-2 10 4 7 8-3 6H28l-4 3-6-1Z','#7b6a5c')+P('M14 22l-4-7 6 2 2 6Z','#a89886')+P('M34 15l2-7 5 6Z','#a89886')+R(13,24,2,2,K.red)+P('M10 28l-6 2 6 1Zm1-1-8-1 8-1Z',K.light)+P('M50 26q8-6 10 2t-8 6',K.wood)+P('M49 25q10-6 12 3t-9 8l-1-3q6-2 5-5t-7 1Z',K.wood)+P('M10 29h10v2H10Z',K.wood)+P('M8 28l8 4-1 2-8-4Z',K.gold)+R(22,32,3,4,'#5c4c40')+R(36,32,3,4,'#5c4c40'),
 'Reformed Pickpocket':()=>person({robe:'#5a4a72'})+P('M25 9h14l-1-5-6-2-6 2Z',K.dark)+R(24,8,16,3,K.dark)+P('M44 20l8 4-1 4-9-2Z',K.skin)+P('M50 22h8l1 8h-10Z',K.wood)+R(51,20,6,3,K.gold)+R(52,25,2,2,K.light)+R(26,29,12,3,K.gold)+R(14,24,8,4,K.gold)+R(15,25,3,2,K.light),
 'Musterfire Sergeant':()=>P('M23 20h18l5 16H18Z',K.red)+P('M25 8h14v6H25Z',K.stone)+R(30,3,4,6,K.red)+R(26,9,12,11,K.skin)+R(29,13,2,2,K.ink)+R(34,13,2,2,K.ink)+R(24,12,3,8,K.stone)+R(37,12,3,8,K.stone)+P('M44 14l2 6-4 8 4 2 4-4-2-8Z',K.wood)+P('M43 8l4-6 3 5 3-4-1 9-4 3-5-3Z',K.fire)+P('M46 8l2-4 2 5-3 3Z',K.gold)+R(14,22,9,12,K.stone)+R(16,24,5,8,K.gold),
 'Dawnbound Squire':()=>P('M8 36q0-26 24-26t24 26Z',K.gold)+P('M12 36q0-20 20-20t20 20Z','#f6e2a0')+P('M24 21h16l4 15H20Z',K.blue)+R(26,10,12,11,K.skin)+R(29,14,2,2,K.ink)+R(34,14,2,2,K.ink)+P('M25 10h14l-2-5h-10Z',K.wood)+P('M42 6l4 2-2 20-4 2 1-22Z',K.light)+R(38,28,10,2,K.gold)+R(21,22,4,8,K.skin),
 'Pale Court Postmaster':()=>P('M24 20h16l4 16H20Z','#4a4764')+P('M26 2h12l1 8H25Z',K.dark)+R(22,9,20,2,K.dark)+R(26,11,12,10,K.white)+R(28,14,3,3,K.ink)+R(34,14,3,3,K.ink)+R(30,19,5,2,K.ink)+R(31,21,1,3,K.ink)+P('M42 22l9-3 2 9-9 2Z',K.white)+P('M44 22l4 4 3-5',K.light)+R(47,24,3,3,K.red)+R(14,24,9,9,K.wood)+R(16,22,5,3,K.gold),
 'Larder Gnawer':()=>P('M20 20q0-10 12-10t12 10l4 16H16Z','#6a7a62')+R(26,12,12,9,'#8c9a80')+R(28,14,3,3,K.fire)+R(34,14,3,3,K.fire)+P('M27 19h10l-1 4h-8Z',K.ink)+R(28,19,1,3,K.white)+R(31,19,1,3,K.white)+R(34,19,1,3,K.white)+P('M22 26h20M23 29h18M24 32h16',K.ink)+R(22,25,20,1,K.light)+R(23,28,18,1,K.light)+R(24,31,16,1,K.light)+P('M16 20l-8 12 3 2 9-10Zm32 0 8 12-3 2-9-10Z','#6a7a62')+P('M8 31l-4 3 6 1Zm48 0 4 3-6 1Z',K.light)+P('M50 30l8-2 2 4-8 3Z',K.white),
 'Ashen Pilgrim':()=>P('M22 12h20l6 24H16Z',K.ash)+R(26,10,12,3,'#6e6b78')+R(27,13,10,8,K.skin)+R(29,15,2,2,K.ink)+R(34,15,2,2,K.ink)+P('M22 20l-4 14h28l-4-14Z','#6e6b78')+R(45,6,2,30,K.wood)+R(43,4,6,4,K.ash)+P('M12 22h8l2 8h-12Z',K.gold)+R(14,24,4,4,K.fire)+R(8,8,1,1,K.light)+R(54,12,1,1,K.light)+R(12,14,1,1,K.light)+R(56,22,1,1,K.light)+R(6,24,1,1,K.light),
 'Hearthbound Wraith':()=>P('M32 4q12 0 13 14l3 18-6-4-4 6-3-6-3 6-4-6-3 6-1-20q0-14 12-14Z','#8fa0c0')+R(27,13,3,4,K.ink)+R(35,13,3,4,K.ink)+R(30,20,5,3,K.ink)+P('M26 26l3-6 3 4 3-5 3 6-3 4h-6Z',K.fire)+P('M29 27l3-4 3 4-3 3Z',K.gold)+P('M10 22l12 3-3 4-10 1Zm44 0-12 3 3 4 10 1Z','#8fa0c0'),
 'Stumpbound Woodcutter':()=>P('M18 18q0-8 14-8t14 8l4 18H14Z','#6a8a58')+R(24,8,16,12,'#7d9a68')+R(27,12,3,3,K.ink)+R(35,12,3,3,K.ink)+R(27,18,10,3,K.ink)+R(28,18,2,3,K.white)+R(35,18,2,3,K.white)+P('M23 8l-4-6 6 2Zm18 0 4-6-6 2Z',K.light)+P('M8 18l12 4-1 6-12-4Z','#6a8a58')+R(46,28,14,8,K.wood)+R(47,30,12,1,'#6b4426')+R(52,4,3,26,K.wood)+P('M44 2h10l4 4-4 6H44Z',K.light)+R(18,22,8,4,K.red),
 'Perchwarden Gargoyle':()=>P('M16 34l4-10 8-4 8 4 4 10Z',K.stone)+P('M22 18l4-6 6-2 6 2 4 6-4 6H26Z','#7d8296')+P('M23 12l-3-8 6 4Zm18 0 3-8-6 4Z',K.light)+R(27,16,3,3,K.fire)+R(35,16,3,3,K.fire)+R(29,21,8,2,K.ink)+P('M20 22 6 12l2 14 10 4Zm24 0 14-10-2 14-10 4Z','#4a5068')+R(12,34,40,3,K.dark)+R(14,36,36,2,K.stone)+R(10,36,3,3,K.moss),
 'Mossback Boulderling':()=>P('M10 36 12 20l8-10 16-2 12 8 6 14-2 6Z',K.stone)+P('M12 20l8-10 16-2 4 6-12 2-8 6Z',K.moss)+P('M16 14l3-4 5 1-1 5Zm18-4 6 2-1 5-6-1Z','#86b25f')+R(24,22,4,4,K.fire)+R(36,22,4,4,K.fire)+R(28,30,10,2,K.ink)+P('M8 30l-4 4 5 2Zm50 0 4 4-5 2Z',K.stone)+R(26,36,3,2,K.moss),
 'Webhush Lullaby-Weaver':()=>P('M32 8v8M32 16 14 6M32 16l18-10',K.ink)+P('M32 2h1v14h-1Z',K.light)+R(26,14,12,10,'#46405a')+R(24,22,16,12,'#46405a')+R(28,16,3,3,K.red)+R(34,16,3,3,K.red)+P('M24 24 10 22 6 30l3 2 4-6 9 3Zm16 0 14-2 4 8-3 2-4-6-9 3Z','#46405a')+P('M24 30 12 34l-3 4 3 1 4-3 9-1Zm16 0 12 4 3 4-3 1-4-3-9-1Z','#46405a')+R(31,26,3,6,K.gold)+P('M44 4q4-2 5 1t0 5l-2-1q1-2 0-3t-3 0Z',K.blue)+R(48,6,2,8,K.blue),
 'Hushed Contractor':()=>P('M22 12h20l6 24H16Z',K.dark)+R(25,9,14,5,K.dark)+R(26,14,12,6,K.skin)+R(25,15,14,3,K.ink)+R(28,16,2,1,K.light)+R(34,16,2,1,K.light)+P('M24 20h16l4 14H20Z','#3a3550')+P('M44 14l4 2-1 22-4 2 1-24Z',K.light)+R(43,34,8,2,K.gold)+P('M12 20h8v14h-8Z',K.white)+R(13,22,6,1,K.ink)+R(13,25,6,1,K.ink)+R(13,28,4,1,K.ink)+R(18,31,3,3,K.red),
 'Masquerade Illusionist':()=>P('M20 20h24l6 16H14Z',K.plum)+P('M24 8h16l-2-6h-12Z',K.plum)+R(26,9,12,11,K.skin)+P('M25 12h14v4H25Z',K.white)+R(28,13,2,2,K.ink)+R(34,13,2,2,K.ink)+P('M25 12l-4-4 2 7Zm14 0 4-4-2 7Z',K.gold)+P('M44 18l6-6 4 6-5 6Zm-34 0 6-6 4 6-5 6Z',K.blue)+P('M46 17l3-3 2 3-2 3Zm-34 0 3-3 2 3-2 3Z',K.light)+R(29,23,6,6,K.gold)+R(8,32,3,3,K.blue)+R(54,32,3,3,K.blue),
 'Lightning-Rod Golem':()=>P('M20 14h24l4 22H16Z','#a8724a')+R(24,6,16,10,'#b5805a')+R(27,9,4,3,K.fire)+R(35,9,4,3,K.fire)+R(30,2,4,5,K.light)+P('M32 0l4 4h-8Z',K.gold)+P('M12 16l8 2-2 14-8-2Zm40 0-8 2 2 14 8-2Z','#a8724a')+P('M36 20l-6 8 4-1-3 8 8-10-4 1Z',K.gold)+R(26,18,12,1,'#7a4f32')+R(24,26,16,1,'#7a4f32')+P('M52 8l-5 7 3-1-2 6 6-8-3 0Z',K.blue)+P('M8 10l5 7-3-1 2 6-6-8 3 0Z',K.blue),
 'Orrery Ember-Sprite':()=>P('M32 4a16 16 0 1 0 0 32 16 16 0 1 0 0-32Zm0 3a13 13 0 1 1 0 26 13 13 0 1 1 0-26Z',K.gold)+P('M32 11a9 9 0 1 0 0 18 9 9 0 1 0 0-18Zm0 2a7 7 0 1 1 0 14 7 7 0 1 1 0-14Z','#c79a3a')+R(14,19,36,2,K.gold)+P('M26 28l-2-8 4 3 2-9 3 8 4-4-1 10Z',K.red)+P('M28 28l4-9 4 9Z',K.fire)+R(29,21,2,2,K.ink)+R(34,21,2,2,K.ink)+R(48,18,4,4,K.blue)+R(12,18,4,4,K.light),
 'Hourglass Wight':()=>P('M22 14h20l4 22H18Z','#4e5a6a')+R(26,3,12,11,K.light)+R(28,6,3,3,K.ink)+R(34,6,3,3,K.ink)+R(30,10,5,2,K.ink)+P('M26 2l2-2 4 3 4-3 2 2v3H26Z',K.stone)+P('M26 16h12v3l-4 5 4 5v3H26v-3l4-5-4-5Z',K.white)+P('M28 17h8l-4 5Zm0 14 4-4 4 4Z',K.gold)+P('M18 18l-8 10 3 2 8-8Zm28 0 8 10-3 2-8-8Z','#4e5a6a')+R(26,34,12,2,K.gold),
 'Postroad Wyvern':()=>P('M26 20 6 8l4 16-4 4 18 2Zm12 0 20-12-4 16 4 4-18 2Z','#7d5a3c')+P('M26 16 8 10l6 12 10 2Z','#a8794f')+P('M38 16l18-6-6 12-10 2Z','#a8794f')+P('M24 12l6-6 8 2 4 8-4 8-8 2-6-4Z','#9a5a3a')+P('M24 14l-8 2 2 4 8-1Z','#b8683f')+R(27,11,3,3,K.gold)+R(29,12,1,1,K.ink)+P('M30 24l6 2 6 8-4 2-6-6-4 2Z','#9a5a3a')+P('M42 34l12 2-2 3-12-1Z','#9a5a3a')+P('M26 24h10l2 8H24Z',K.wood)+R(27,26,8,2,K.gold)+R(29,28,4,3,K.white),
 'Bedside Shade':()=>P('M32 6q9 0 9 9v4l6 14-6-3-3 6-3-5-3 5-3-6-6 3 6-14v-4q0-9 3-9Z','#3a3a5e')+P('M32 6q9 0 9 9v4l6 14-6-3-3 6-3-5-3 5-3-6-6 3 6-14v-4q0-9 3-9Z','#4b4a76')+R(27,13,3,4,K.light)+R(34,13,3,4,K.light)+P('M29 20h6l-1 2h-4Z',K.ink)+P('M44 22l8-4-2 8-6 2Z',K.wood)+P('M44 22l8-4M47 20l-2-4m5 6 3-3',K.dark)+P('M10 10v22M10 14l6 6-6 6 6 6',K.gold)+R(10,10,1,22,K.gold)+R(9,12,3,1,K.gold)+R(9,30,3,1,K.gold)+R(48,6,2,2,K.light)+R(14,8,2,2,K.light),
 'Kiteflight Sylph':()=>P('M32 10q-8 6-14 12 6 4 12 2 3 6 2 12 4-6 6-12 8 0 10-6-8-8-16-8Z','#a9c4d8')+P('M30 12q-4 6-10 10 4 3 9 2Z',K.white)+R(28,14,3,3,K.ink)+R(34,14,3,3,K.ink)+P('M44 4l10 10-10 12-10-12Z',K.red)+P('M44 4l10 10H34Z',K.gold)+R(43,4,2,22,K.light)+P('M44 26q-6 6-2 10M44 26q8 4 4 10',K.light)+P('M14 30h14q5 0 3 4l-2-2H14Zm4 4h10v3H18Z',K.white),
 'Beacon Pseudodragon':()=>P('M20 22q0-10 12-10t12 10v10H20Z','#4e8a6a')+P('M24 12l-4-8 7 4Zm16 0 4-8-7 4Z',K.gold)+P('M22 14l-6-4 2 7Zm20 0 6-4-2 7Z','#7eb890')+R(27,15,3,3,K.gold)+R(35,15,3,3,K.gold)+R(29,20,8,2,K.ink)+P('M44 30q10 0 12-8l-2 12-10 2Z','#4e8a6a')+P('M42 24h10l2 12H40Z',K.gold)+R(44,26,6,8,K.fire)+R(46,27,2,6,K.white)+R(44,22,6,2,K.stone)+R(24,32,6,3,'#4e8a6a')+R(34,32,6,3,'#4e8a6a')+R(6,6,2,2,K.fire)+R(56,10,2,2,K.fire),
 'Archway Briar-Tender':()=>P('M8 36V18Q8 4 32 4t24 14v18h-6V18Q50 9 32 9T14 18v18Z',K.green)+P('M12 12l-3-3 5 1Zm40 0 3-3-5 1ZM32 4l-2-3 4 0Z',K.light)+P('M24 20h16l4 16H20Z',K.moss)+R(26,10,12,11,K.skin)+R(29,14,2,2,K.ink)+R(34,14,2,2,K.ink)+P('M25 10l2-4 5 2 5-2 2 4Z',K.green)+P('M42 22l8-4 2 3-8 6Zm10-4 5-2-2 6Z',K.light)+R(41,24,4,9,K.skin)+R(21,24,4,8,K.skin),
 'Hollow-Oak Hearthkeeper':()=>P('M6 36q2-30 12-30h28q10 0 12 30Z',K.wood)+P('M18 36q0-18 14-18t14 18Z',K.ink)+P('M24 36l3-10 4 5 3-8 3 8 3-4 3 9Z',K.fire)+P('M28 36l4-8 4 8Z',K.gold)+P('M20 6l-4-5 5 2 2-3 2 5Zm22 0 4-5-5 2-2-3-2 5Z',K.gold)+R(22,8,20,9,K.skin)+R(26,11,2,2,K.ink)+R(35,11,2,2,K.ink)+P('M22 6h20l2 6H20Z','#6c8a50')+R(8,16,6,10,K.moss)+R(50,16,6,10,K.moss),
 'Stag-Eye Houndmaster':()=>P('M26 12h12l6 24H20Z','#3d5a3a')+R(27,8,10,5,'#3d5a3a')+R(27,13,10,7,K.skin)+R(29,15,2,2,K.ink)+R(34,15,2,2,K.ink)+P('M42 12l10 6v14l-10 6 4-10V16Z',K.gold)+R(42,14,1,22,K.light)+P('M4 36l1-9 5-5 7 1 5 5 3 8h-4l-2-4h-9l-2 4Z','#8a6a4a')+P('M5 24l-3 4 5 1Zm6-4 2-5 2 5Z','#8a6a4a')+R(8,25,2,2,K.ink)+R(6,30,6,1,K.red)+R(44,22,10,1,K.light)+P('M50 6l8 8-8 8-8-8Z',K.white)+P('M50 9l5 5-5 5-5-5Z',K.red)+R(49,13,2,2,K.white),
 'Rowan, Throne-Warden':()=>P('M6 36V12l6-8h8l2 8h20l2-8h8l6 8v24Z','#3a2f50')+P('M10 36V16l4-6h4l2 6h24l2-6h4l4 6v20Z','#554470')+P('M22 20h20l4 16H18Z',K.red)+P('M25 6h14v8H25Z',K.stone)+R(30,1,4,6,K.gold)+R(26,14,12,6,K.skin)+R(29,15,2,2,K.ink)+R(34,15,2,2,K.ink)+R(22,10,3,10,K.stone)+R(39,10,3,10,K.stone)+P('M24 20l-6 6 4 4 6-6Zm16 0 6 6-4 4-6-6Z',K.stone)+P('M46 8l4 2-1 22-4 2 1-24Z',K.light)+R(43,32,10,3,K.gold)+R(47,34,2,4,K.gold)+R(30,24,4,10,K.gold)+R(28,26,8,2,K.gold),
 'Alaric, Crown-Mender':()=>P('M22 20h20l5 16H17Z',K.blue)+P('M22 20h20l-2 5H24Z',K.light)+R(26,9,12,11,K.skin)+R(29,13,2,2,K.ink)+R(34,13,2,2,K.ink)+R(25,8,14,3,'#cfd6dc')+P('M24 20l-8 4 2 8 8-2Zm16 0 8 4-2 8-8-2Z',K.light)+R(30,24,4,10,K.gold)+R(28,26,8,2,K.gold)+P('M42 14l4-4 3 4 4-4 3 5-3 8H42Z',K.gold)+P('M44 22h12v3H44Z',K.gold)+P('M46 16l2-3 2 3Zm6 0 2-3 2 3Z',K.light)+P('M4 14l6 4-5 4Zm48 8 8 4-6 3Z',K.gold)+R(8,22,6,2,K.fire)+R(14,16,2,2,K.fire)+P('M10 24l4-3 3 4-4 4Z',K.gold)
};
const handles=n=>!!(C[n]||SPELLS[n]||GEAR[n]);
function draw(c){
 if(C[c.name])return /^(Hollow-Oak Hearthkeeper|Rowan, )/.test(c.name)?G(6.4,5,.8,C[c.name]()):C[c.name]();
 if(SPELLS[c.name])return spell(c.name);
 if(GEAR[c.name])return gear(c.name);
 return '';
}
root.DelversFirstPromoArt={handles,draw,names:()=>[...Object.keys(C),...Object.keys(SPELLS),...Object.keys(GEAR)]};
if(typeof module!=='undefined'&&module.exports)module.exports=root.DelversFirstPromoArt;
})(typeof self!=='undefined'?self:globalThis);
