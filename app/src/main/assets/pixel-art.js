(function(root){
'use strict';
const palette={ink:'#111625',dark:'#242b40',stone:'#596178',light:'#d7dfdc',skin:'#e3ae79',gold:'#f3ca69',red:'#b84d51',green:'#529c74',blue:'#659bcd',white:'#f1eedb'};
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const figures={
 'Squire':['cap','sword','shield'],'Town Guard':['helm','spear','shield'],
 'Tusk Raider':['horns','axe','tusks'],'Pikeman':['helm','pike','mail'],
 'Dwarf Fighter':['helm','hammer','beard'],'Paladin':['crest','sword','sun'],
 'Bladedancer':['hair','twins','sash'],'Emberguard Knight':['crest','sword','flame'],
 'Apprentice':['cap','wand','book'],'Illusionist':['hood','orb','mirrors'],
 'Evoker':['point','staff','flame'],'Archmage':['point','orb','stars'],
 'Battle Mage':['helm','staff','mail'],'Acolyte':['hood','candle','robe'],
 'Priest':['cap','staff','sun'],'War Cleric':['helm','hammer','sun'],
 'High Priestess':['crown','staff','robe'],'Cutpurse':['cap','knife','purse'],
 'Goblin Skulker':['hood','knife','goblin'],'Cat Burglar':['hood','rope','mask'],
 'Assassin':['hood','twins','mask'],'Woodsman':['cap','axe','beard'],
 'Hunter':['hood','bow','quiver'],'Elven Ranger':['hair','bow','ears'],
 'Beastmaster':['hair','staff','paw'],'Druid':['antlers','staff','leaves'],
 'Sister Cera, Last Candle':['veil','candle','sun'],'Nim, Gatemarket Guide':['cap','lantern','map'],
 'Ashen Road Escort':['helm','spear','sash'],'Hollow Seal Scribe':['hood','book','runes'],
 'Gloamwood Lookout':['hood','bow','leaves'],'Rustfang Runner':['hair','knife','goblin'],
 'Ashen Standard-Bearer':['helm','banner','mail'],'Lanternbound Adept':['point','lantern','runes'],
 'Emberheart Confessor':['veil','staff','flame'],'Vaultstep Infiltrator':['hood','key','mask'],
 'Embertrail Archer':['cap','bow','flame'],
 'Wardroad Sentinel':['helm','spear','shield'],'Breachwall Pikewarden':['crest','pike','mail'],
 'Ruinshield Veteran':['helm','axe','shield'],'Gatehold Captain':['crest','banner','mail'],
 'Sera, Gate Warden':['crest','sword','sun'],'Vaultblade Sellsword':['hood','twins','purse'],
 'Mirehold Shieldbearer':['cap','shield','mail'],'Breachland Duelist':['hair','twins','sash'],
 'Ashen Wall Recruit':['cap','spear','mail'],'Wardline Commander':['crest','banner','shield'],
 'Riftlight Researcher':['hood','orb','stars'],'Glyphbreak Apprentice':['point','wand','runes'],
 'Sealkeeper Magus':['hood','staff','runes'],'Veilglass Enchanter':['hood','mirrors','veil'],
 'Mothfire Arcanist':['point','orb','flame'],'Neris, Sealkeeper':['crown','staff','runes'],
 'Lantern Archive Scholar':['cap','book','lantern'],'Covenant Healer':['veil','candle','sun'],
 'Shrineway Protector':['helm','shield','sun'],'Vigil Bell Priest':['cap','bell','robe'],
 'Oathfire Exorcist':['hood','staff','flame'],'Ravel, the Bell Unbroken':['crown','bell','sun'],
 'Cairnroad Medic':['hood','herbs','robe'],'Breachway Cutthroat':['hood','knife','mask'],
 'Ruinway Guide':['cap','map','lantern'],'Cloister Shadow':['hood','twins','mask'],
 'Mireglass Smuggler':['hood','purse','sash'],'Vaultmark Saboteur':['cap','bomb','mask'],
 'Tamsin, Keeper of Keys':['hood','key','map'],'Wildward Tracker':['hood','bow','leaves'],
 'Thornpath Stalker':['hood','knife','leaves'],'Hollowwood Beastfriend':['hair','paw','leaves'],
 'Breachland Pathfinder':['cap','bow','map'],'Mara, the Far Lantern':['hood','bow','lantern'],
 'Thorncircle Tender':['antlers','leaves','herbs'],'Grovebind Druid':['antlers','staff','leaves'],
 'Oldroot Shaper':['antlers','staff','runes'],'Ilyra, Voice of the Grove':['crown','staff','leaves'],
 'Hearthsong Wanderer':['hair','flute','sash'],'Riftway Storysinger':['cap','book','stars'],
 'Bellcourt Minstrel':['cap','flute','bell'],'Orin, the Unforgotten Verse':['crown','flute','runes'],
 'Briar Court Envoy':['crown','staff','leaves'],'Thorncrown Trickster':['antlers','orb','leaves'],
 'Elder of the Green Court':['crown','staff','leaves'],'Veilwing Herald':['hair','bow','wings'],
 'Gravebound Watcher':['hood','spear','runes'],'Cairn Lantern Wraith':['hood','lantern','veil'],
 'Hollow Oath Revenant':['helm','sword','runes'],'Cryptjaw Bonecaller':['hood','staff','tusks'],
 'Breachseal Automaton':['helm','spear','runes'],'Runeshell Guardian':['crest','shield','runes'],
 'Emberroad Warden':['crest','hammer','flame'],
 'Vigil Shieldbearer':['helm','sword','shield'],'Briarpath Escort':['hood','staff','leaves'],
 'Marsh Surveyor':['point','orb','map'],'Roost Tender':['hair','staff','paw'],
 'Bellroad Messenger':['hood','banner','sash'],'Cairn Echo-Seeker':['hood','hammer','runes'],
 'Keyward Scout':['cap','key','purse'],'Ledger Conservator':['point','book','runes'],
 'Lantern Caravaner':['helm','lantern','shield'],'Vaultmark Informant':['hood','map','purse'],
 'Boundary Gardener':['hair','staff','leaves'],'Blackfen Tender':['hood','staff','paw'],
 'Versekeeper':['hair','book','sash'],'Oathroad Witness':['cap','lantern','veil'],
 'Foundry Apprentice':['cap','hammer','runes'],'Colossus Pathfinder':['hood','spear','map'],
 'Sealway Negotiator':['hair','book','sash'],'Tempest Guide':['hood','staff','map'],
 'Veilwing Courier':['hair','banner','ears'],'Accord Guardian':['crest','spear','shield'],
 'Gatemarket Lookout':['hood','knife','purse'],'Ashen Quartermaster':['helm','banner','purse'],
 'Drumtrail Scout':['hood','bow','quiver'],'Candlelit Acolyte':['hood','candle','bell'],
 'Chapel Lamplighter':['veil','lantern','sun'],'Ironmaw Peacemaker':['helm','banner','shield'],
 'Anvil Oathkeeper':['helm','hammer','beard'],'Silkroad Courier':['hood','rope','mask'],
 'Furnace Mechanic':['cap','hammer','runes'],'Legion Remembrancer':['veil','banner','sun'],
 'Cinder Nestkeeper':['hair','spear','paw'],'Duskbridge Sentinel':['crest','spear','shield'],
 'Gloomthread Cutter':['hood','shears','mask'],'Pitgate Liberator':['helm','key','shield'],
 'Archive Pagekeeper':['point','book','book'],'Tidewatch Diver':['hood','spear','map'],
 'Thornwood Healer':['hood','staff','herbs'],'Herdway Ranger':['hood','bow','quiver'],
 'Starless Witness':['veil','book','stars'],'Dawnward Witness':['hair','candle','sun'],
 'Mothlight Keeper':['point','lantern','stars'],'Mireglass Ferrier':['hood','staff','map'],
 'Roadside Herbalist':['cap','shears','herbs'],'Wildsong Player':['hair','staff','leaves'],
 'Sealflare Technician':['cap','wand','runes'],'Reefway Diver':['hood','spear','map'],
 'Basilisk Watcher':['hood','bow','quiver'],'Archive Lamplighter':['point','lantern','book'],
 'Groveheart Envoy':['antlers','staff','leaves'],'Accord Roadkeeper':['helm','staff','shield']
};
function sprite(c,transparent=false){
 const artSeed={'Neris, Sealkeeper':'Neris, Keeper of the Broken Seal','Sera, Gate Warden':'Sera, Warden of the Last Gate'};
 const h=hash(artSeed[c.name]||c.name),p=palette,col=(root.DelversCards.CL[c.cls]||['',p.blue])[1];
 const accent=[p.gold,p.blue,p.green,p.red,p.light][h%5],shade=['#73533e','#ad7754','#e3ae79','#c99570'][h%4];
 let a='';
 const r=(x,y,w,ht,k)=>{a+=rect(x,y,w,ht,k)};
 const path=(d,fill)=>{a+=`<path d="${d}" fill="${fill}"/>`};
 const cross=(x,y,k)=>{r(x+3,y,3,11,k);r(x,y+3,9,3,k)};
 const bolt=(x,y,k)=>path(`M${x+6} ${y}h7l-6 10h6l-15 17 5-13h-6Z`,k);
 if(!transparent){
  r(0,0,64,40,p.ink);r(0,28,64,12,p.dark);
  for(let i=0;i<9;i++)r((h+i*17)%64,(h+i*11)%24,1,1,p.light);
  r(18,36,29,2,p.stone);
 }
 const promoArt=root.DelversFirstPromoArt||(typeof require==='function'?require('./first-promo-art.js'):null);
 if(promoArt&&promoArt.handles(c.name))return a+promoArt.draw(c);
if(c.look?.art==='beyond'&&c.name==='Vhalra, the Breachwyrm'){
  if(!transparent){
   r(0,0,64,40,'#06141a');r(0,8,64,10,'#0b2a30');r(0,18,64,12,'#123c40');r(0,30,64,10,'#0a1d20');
   for(const[rad,o]of[[19,.12],[14,.2],[9,.35]])a+=`<circle cx="32" cy="18" r="${rad}" fill="#9be8cf" opacity="${o}"/>`;
   path('M31 0h2l3 9-3 7 3 8-3 9h-2l-3-9 3-8-3-7Z','#d9fff0');
   for(let i=0;i<10;i++)r((h+i*13)%64,(h+i*7)%20,1,1,i%2?'#9be8cf':p.white);
   r(0,34,64,6,'#0a1d20');r(0,34,64,1,'#4fb89a');
  }
  path('M27 21 2 2l6 12-5 4 6 3-4 5 12 1 7-1Zm10 0L62 2l-6 12 5 4-6 3 4 5-12 1-7-1Z','#0f3a3a');
  path('M27 20 6 5l5 12-6 5 8 1-3 5 9 0 8-3Zm10 0L58 5l-5 12 6 5-8 1 3 5-9 0-8-3Z','#2f7f72');
  path('M27 20 11 9M27 22 8 14M37 20 53 9M37 22 56 14','none');
  a+='<path d="M27 20 10 8M27 22 7 16M37 20 54 8M37 22 57 16" stroke="#9be8cf" stroke-width=".8" fill="none"/>';
  path('M23 14 17 3l10 7 5-9 5 9 10-7-6 11 4 12-8 10H27l-8-10Z','#3f8a78');
  path('M20 9l-6-7 11 4Zm24 0 6-7-11 4Z','#efe4c8');
  path('M24 14l8-4 8 4 2 9-6 5H28l-6-5Z','#56b59a');
  path('M32 10l8 4 2 9-6-3-4 2-4-2-6 3 2-9Z','#8fe0c0');
  path('M30 7l2-6 2 6-2 4Z','#c6e4a6');path('M31 7l1-3 1 3-1 2Z','#ffffff');
  path('M25 15l6 2-2 4-5-1Zm14 0-6 2 2 4 5-1Z',p.ink);r(26,16,4,3,p.gold);r(34,16,4,3,p.gold);r(28,16,1,3,p.ink);r(36,16,1,3,p.ink);
  path('M27 24l5-2 5 2-1 7-4 3-4-3Z','#10262a');
  for(const x of [27,30,33,36])path(`M${x} 24h2.2l-1.1 4.5Z`,p.white);
  path('M29 31l3-4 3 4-3 3Z','#c6e4a6');
  path('M23 27l-8 4-1 5 6-1 5-2Zm18 0 8 4 1 5-6-1-5-2Z','#2f7f72');
  for(const x of[14,17,20])path(`M${x} 36l1 3 1-3Z`,p.white);
  for(const x of[43,46,49])path(`M${x} 36l1 3 1-3Z`,p.white);
  return a;
 }
 if(c.look?.art==='beyond'&&c.name==='Sera, Gate Warden'){
  if(!transparent){
   r(0,0,64,40,'#08181a');r(0,10,64,12,'#10302e');r(0,22,64,18,'#0a1f20');
   a+='<path d="M8 40V16Q8 0 32 0T56 16V40h-5V17Q51 6 32 6T13 17V40Z" fill="#c6e4a6" opacity=".35"/><path d="M13 40V17Q13 6 32 6T51 17V40Z" fill="#9be8cf" opacity=".18"/>';
   a+='<path d="M8 40V16Q8 0 32 0T56 16" fill="none" stroke="#e8c871" stroke-width="1"/>';
   for(const[rad,o]of[[16,.12],[11,.2],[7,.3]])a+=`<circle cx="32" cy="17" r="${rad}" fill="#e6ffc8" opacity="${o}"/>`;
   for(let i=0;i<9;i++)r((h+i*11)%64,(h+i*5)%22,1,1,i%2?'#c6e4a6':p.white);
   r(0,35,64,5,'#081416');r(0,35,64,1,'#c6e4a6');
  }
  path('M12 36 18 18 25 24 24 36Zm40 0L46 18l-7 6 1 12Z','#1d4f43');
  path('M14 33 19 20l4 5-1 8Zm36 0L45 20l-4 5 1 8Z','#3f8a78');
  path('M20 24 15 9l9 7 8-10 8 10 9-7-5 15-3 12H23Z','#6e8f7a');
  path('M22 12 32 4l10 8-3 6H25Z','#a9c4b0');
  path('M32 2l3 4-3 4-3-4Z','#e8c871');path('M30 5h4v2h-4Z','#fff6cf');
  path('M24 14 32 4l8 10-3 3H27Z','#dbe8d6');
  r(26,15,12,5,'#10262a');r(27,16,4,3,'#9be8cf');r(33,16,4,3,'#9be8cf');r(28,16,2,1,p.white);r(34,16,2,1,p.white);
  path('M27 20h10l-1 6-4 3-4-3Z','#d6b18d');
  path('M26 28h12l3 8H23Z','#3f8a78');path('M28 29h8l1 6h-10Z','#e8c871');path('M31 29h2v6h-2Z','#fff6cf');
  path('M20 26l-3 8 7 2 3-8Zm24 0 3 8-7 2-3-8Z','#a9c4b0');
  path('M52 6l2 3-1 25h-2L50 9Z','#e6f2ea');path('M50 33h6v2h-6Zm2 2h2v4h-2Z','#e8c871');
  return a;
 }
 if(c.look?.art==='fearsome'&&c.name==='Red Dragon'){
  path('M26 17 10 3l2 15-3 10 15-3-7-8 9 5Zm12 0L54 3l-2 15 3 10-15-3 7-8-9 5Z','#8d2f3c');
  path('M13 8l10 12-9 2Zm38 0L41 20l9 2Z',p.red);
  path('M24 13l-4-10 9 7 3-8 3 8 9-7-4 10 3 10-6 10H27l-6-10Z','#ba463d');
  path('M23 7l-4-6 8 8Zm18 0 4-6-8 8Z',p.gold);
  path('M25 15l6 2-3 4-3-1Zm14 0-6 2 3 4 3-1Z',p.gold);r(27,17,1,3,p.ink);r(36,17,1,3,p.ink);
  path('M25 23l7-3 7 3-1 7-6 4-6-4Z',p.dark);
  for(const x of [26,30,34,37])path(`M${x} 23h2l-1 4Z`,p.white);
  path('M29 31l3-6 3 6-3 5Z',p.gold);
  path('M24 28l-6 5-4-1 2 4h12Zm16 0 6 5 4-1-2 4H36Z',p.red);r(18,34,5,2,p.light);r(41,34,5,2,p.light);
  return a;
 }
 if(c.look?.art==='fearsome'&&c.name==='Lich'){
  path('M24 12l-8 8-4 15 9-3 4 5 7-4 8 4 3-9-5-16Z','#403650');
  path('M23 20l-7 11 8-4 3 9 4-13Zm14 0 8 12-8-5-3 9-2-13Z',p.dark);
  path('M25 7h14l2 6-3 10-5 4-7-4-3-10Z',p.light);
  path('M25 12l6 2-2 4h-4Zm13 0-6 2 2 4h4Z',p.ink);r(26,14,3,2,p.green);r(34,14,3,2,p.green);
  path('M31 17h3l1 4h-5Z',p.ink);r(28,22,9,3,p.dark);for(const x of [28,31,34])r(x,22,1,3,p.white);
  path('M23 9l-2-7 7 4 4-6 4 6 7-4-3 7Z',p.gold);r(31,5,3,4,p.red);
  r(47,11,2,25,p.gold);path('M48 4l5 5-5 5-5-5Z',p.green);r(47,6,2,5,p.white);
  path('M21 21l-8 3-3-4 2-4 2 5 7-3Z',p.light);r(30,28,5,5,p.gold);r(31,29,3,3,p.green);
  return a;
 }
 const bone='#dcd6bc',boneShade='#9a947f';
 const undeadArt={
  'Skeleton':()=>{
   path('M12 20h10v9l-5 5-5-5Z','#5f523f');r(12,20,10,2,'#8a7448');path('M15 22l2 4-2 3','#2a2118');
   path('M26 3h12l3 4v7l-3 3H26l-3-3V7Z',bone);r(23,10,2,2,boneShade);path('M27 3h5l-2 5Z',boneShade);
   r(27,7,4,4,p.ink);r(34,7,4,4,p.ink);r(28,8,2,2,'#7fe3a8');r(35,8,2,2,'#7fe3a8');r(32,12,2,2,p.ink);
   r(27,16,11,3,bone);for(const x of [29,32,35])r(x,16,1,3,p.ink);
   r(31,19,3,12,boneShade);r(23,19,19,2,bone);for(const [y,w,x] of [[21,13,26],[24,11,27],[27,9,28]])r(x,y,w,2,bone);
   r(21,19,2,12,bone);r(42,19,2,9,bone);r(20,30,4,2,bone);r(41,27,4,2,bone);
   path('M27 29h11l-2 5h-2v-3h-3v3h-2Z',bone);r(27,33,2,3,bone);r(36,33,2,3,bone);r(25,35,5,1,bone);r(35,35,5,1,bone);
   r(46,8,2,20,'#9aa5ad');r(46,6,2,3,'#c6d0d6');r(44,27,6,2,'#8a6a3a');r(46,29,2,4,'#5b3f2b');path('M46 14h2l-2 3Z','#6b4a30');
  },
  'Zombie':()=>{
   path('M25 5h13l2 5-1 8H26l-2-8Z','#7f9a6a');r(25,4,5,2,'#3a3a2a');r(36,4,3,2,'#3a3a2a');r(35,6,3,2,'#7a2e2e');
   r(27,9,4,3,'#e8e2a8');r(34,9,4,3,'#e8e2a8');r(29,10,1,1,p.ink);r(36,10,1,2,p.ink);path('M28 15h9l-1 3h-7Z',p.ink);r(30,15,1,2,p.white);r(33,15,1,2,p.white);
   path('M22 19h21l3 12H19Z','#4f5b4a');r(27,22,10,6,'#6d3a3a');for(const y of [23,25,27])r(28,y,8,1,bone);
   path('M20 19l4 3-3 4Zm22 1 5 2-4 4Z','#3f4a3d');
   path('M23 21l-12 4 1 4 13-3Z','#7f9a6a');path('M42 21l11 3-1 4-11-2Z','#7f9a6a');r(9,24,4,5,'#7f9a6a');r(51,23,4,5,'#7f9a6a');
   for(const x of [9,11])r(x,28,1,2,'#52644a');for(const x of [52,54])r(x,27,1,2,'#52644a');
   r(24,31,6,5,'#3a3f45');r(35,31,6,5,'#3a3f45');r(24,35,7,1,'#7f9a6a');r(34,34,3,2,'#6d3a3a');
  },
  'Shadow':()=>{
   path('M32 2c-7 0-11 5-11 12 0 4-3 7-7 11l6-1-2 6 6-3 0 7 4-4 3 7 3-7 4 4 0-7 6 3-2-6 6 1c-4-4-7-7-7-11 0-7-4-12-11-12Z','#3b3156');
   path('M32 5c-5 0-8 4-8 9 0 4-2 6-5 9l5-1-1 5 5-2 1 6 3-4 3 4 1-6 5 2-1-5 5 1c-3-3-5-5-5-9 0-5-3-9-8-9Z','#241d38');
   path('M18 18l-8 3 3 2-3 3 6-1 5-3Zm29 0 8 3-3 2 3 3-6-1-5-3Z','#2c2442');
   path('M26 8h12l2 8-4 3h-8l-4-3Z','#0b0813');r(27,12,4,2,'#c4a0ff');r(34,12,4,2,'#c4a0ff');r(28,12,1,2,p.white);r(35,12,1,2,p.white);
   path('M22 18l2 4M42 18l-2 4M28 30l1 5M36 30l-1 5','#5a4a85');r(14,30,2,3,'#3b3156');r(48,31,2,3,'#3b3156');
  },
  'Vampire Spawn':()=>{
   path('M32 15 9 12l6 24h35l5-24Z','#2b1f33');path('M18 13l7 11 7-5 7 5 7-11-7 3-7 5-7-5Z','#8e2f4a');
   path('M24 14h17l-2 22H26Z','#8e2f4a');r(26,22,13,12,'#1b1522');r(31,24,3,3,p.red);r(32,25,1,1,p.white);
   path('M26 3h12l2 5v7l-3 4H27l-3-4V8Z','#ddd6e0');path('M25 9l2-6 6-2 7 2 2 7-5-3-5 1-5-1Z','#1d1722');
   path('M24 9l-5-4 3 9Zm17 0 5-4-3 9Z','#ddd6e0');r(28,9,3,2,'#ff4060');r(34,9,3,2,'#ff4060');r(28,15,9,1,'#5a1c30');r(29,16,1,3,p.white);r(35,16,1,3,p.white);
   r(18,24,4,7,'#ddd6e0');r(43,24,4,7,'#ddd6e0');for(const x of [18,20])r(x,30,1,3,'#f1eedb');for(const x of [43,45])r(x,30,1,3,'#f1eedb');
  },
  'Ghoul':()=>{
   path('M22 22h22l6 11-7 3H23l-7-3Z','#6a5d78');path('M20 30l-3 6h30l-3-6Z','#4a3f5a');for(const y of [25,28])r(25,y,16,1,'#8c7f98');
   path('M23 7h16l4 7-2 9H25l-4-8Z','#8c7f98');path('M22 6l-3-4 6 3Zm18 0 3-4-6 3Z','#3a3248');
   r(26,11,4,3,'#f5e56a');r(34,11,4,3,'#f5e56a');r(28,12,1,2,p.ink);r(35,12,1,2,p.ink);path('M31 14h3l-1 4Z','#5f5270');
   r(25,18,14,4,p.ink);for(const x of [26,28,30,32,34,36])r(x,18,1,3,'#e6dfc4');r(27,21,1,2,'#e6dfc4');r(36,21,1,2,'#e6dfc4');
   r(14,22,3,13,'#8c7f98');r(48,22,3,13,'#8c7f98');for(const [x,y] of [[13,34],[16,34],[47,34],[50,34]])path(`M${x} ${y}l1-4 1 4Z`,'#e6dfc4');
  },
  'Wight':()=>{
   path('M32 13 13 17l-4 19h46l-4-19Z','#2a3342');for(let x=10;x<55;x+=6)path(`M${x} 36l3-5 3 5Z`,'#2a3342');path('M32 14 22 22v14h21V22Z','#1d2530');
   path('M23 22h19l-2 13H25Z','#58626e');for(const [x,y] of [[27,25],[35,30],[30,32]])r(x,y,3,2,'#8a5a3a');r(30,22,5,2,'#7fd8ff');
   r(17,21,7,4,'#6f7a86');r(41,21,7,4,'#6f7a86');r(24,19,17,3,'#59626d');
   path('M24 3h16l2 6v6h-4l-2 3h-8l-2-3h-4V9Z','#6f7a86');r(31,6,3,10,'#4c5560');r(27,10,4,2,'#7fd8ff');r(34,10,4,2,'#7fd8ff');r(27,16,10,3,'#2f343c');
   path('M24 3l-3-2 3 7Zm16 0 3-2-3 7Z','#8a949f');
   r(47,6,3,25,'#aab6bf');r(48,4,1,3,'#dfe9ee');r(44,30,9,2,'#6a5a3a');r(47,32,3,4,'#4a3a28');path('M47 14h-2l2 3Z','#2a3342');
  },
  'Wraith':()=>{
   path('M32 2c-7 0-12 5-12 12 0 3-2 5-6 8l7-1-3 6 7-3 0 7 4-4 3 8 3-8 4 4 0-7 7 3-3-6 7 1c-4-3-6-5-6-8 0-7-5-12-12-12Z','#6f97aa');
   path('M32 5c-5 0-9 4-9 9 0 3-1 5-4 7l6-1-2 5 5-2 0 6 3-3 2 6 2-6 3 3 0-6 5 2-2-5 6 1c-3-2-4-4-4-7 0-5-4-9-9-9Z','#4d7488');
   path('M26 8h12l2 8-4 4h-8l-4-4Z','#0c1620');r(27,12,4,2,'#c8fff4');r(34,12,4,2,'#c8fff4');r(29,17,7,1,'#274456');
   path('M16 17l-6 2 3 2-2 3 5-1 4-3Z','#b9d8e4');for(const x of [10,12,14])r(x,22,1,3,'#dcd6bc');
   path('M48 17l6 2-3 2 2 3-5-1-4-3Z','#b9d8e4');for(const x of [49,51,53])r(x,22,1,3,'#dcd6bc');
   for(const [x,y] of [[8,28],[12,31],[53,29],[56,32]])r(x,y,2,2,'#9ab8c6');
  }
 };
 if(c.ct==='Undead'&&undeadArt[c.name]){undeadArt[c.name]();return a}
 function tool(kind,x=43){
  if(kind==='bow'){path(`M${x} 8l8 6v14l-8 7 4-10V18Z`,p.gold);r(x,10,1,23,p.light);r(x-5,21,16,1,p.light)}
  else if(['staff','spear','pike','banner','lantern','candle'].includes(kind)){
   r(x,kind==='pike'?4:9,2,27,p.gold);
   if(kind==='spear'||kind==='pike')path(`M${x+1} 2l4 8h-8Z`,p.light);
   if(kind==='staff'){r(x-2,7,6,6,accent);r(x,8,2,2,p.white)}
   if(kind==='banner'){r(x+2,6,9,14,col);path(`M${x+2} 20h9l-4 5-5-3Z`,accent)}
   if(kind==='lantern'){r(x-4,12,10,12,p.gold);r(x-2,14,6,8,'#ffb74c');r(x,16,2,5,p.white)}
   if(kind==='candle'){r(x-2,18,6,12,p.white);r(x,12,2,5,p.gold);r(x-4,30,10,2,p.gold)}
  }else if(kind==='book'){r(x-5,19,12,13,accent);r(x-3,20,8,10,p.light);r(x+1,20,1,10,p.gold)}
  else if(kind==='orb'){r(x-4,15,11,10,accent);r(x-2,13,7,14,accent);r(x,16,3,3,p.white)}
  else if(kind==='axe'||kind==='hammer'){r(x,12,2,23,p.gold);r(x-5,10,12,kind==='hammer'?7:10,p.stone);r(x-5,10,3,8,p.light)}
  else if(kind==='key'){r(x-3,18,8,7,p.gold);r(x,23,2,11,p.gold);r(x+2,30,4,2,p.gold)}
  else if(kind==='rope'){path(`M${x-4} 17h10v15h-10Zm2 2v11h6V19Z`,p.gold)}
  else if(kind==='wand'){path(`M${x-3} 33l8-20 2 1-8 20Z`,'#98603a');cross(x+1,7,p.gold)}
  else if(kind==='flute'){path(`M${x-9} 30l16-15 2 3-16 15Z`,p.gold);for(let i=0;i<3;i++)r(x-4+i*4,25-i*4,2,2,p.dark)}
  else if(kind==='map'){path(`M${x-5} 17l11-3 3 3v15l-11 3-3-3Z`,p.light);path(`M${x-3} 21l4 2 4-4v3l-4 4-4-2Z`,p.red)}
  else if(kind==='purse'){path(`M${x-4} 23h9l2 9H${x-6}Z`,'#98603a');r(x-3,21,6,3,p.gold);r(x-1,26,3,2,p.light)}
  else if(kind==='bomb'){path(`M${x-5} 24l3-4h7l3 4v7l-4 3h-7l-3-3Z`,p.dark);r(x,17,2,4,p.gold);r(x+3,15,3,3,p.red)}
  else if(kind==='paw'){path(`M${x-6} 27l3-7 4 2 4-3 3 8-3 5H${x-3}Z`,p.green);r(x-3,25,2,2,p.ink);r(x+3,25,2,2,p.ink)}
  else if(kind==='herbs'||kind==='leaves'){r(x,16,2,18,p.green);path(`M${x+1} 22l-7-6 2 7 5 2Zm1 5 7-7-2 7-5 3Z`,p.green);if(kind==='herbs')r(x+4,17,3,3,p.white)}
  else if(kind==='mirrors'){path(`M${x-5} 16l5-5 6 5-1 12-5 4-5-4Z`,p.stone);path(`M${x-3} 17l3-3 4 3-1 9-3 3-3-3Z`,p.blue)}
  else if(kind==='shield'){path(`M${x-5} 20l5-3 6 3v8l-6 5-5-5Z`,p.stone);r(x-1,21,2,8,p.gold)}
  else if(kind==='bell'){path(`M${x-4} 25l2-7h5l2 7 2 3h-13Z`,p.gold);r(x,15,2,3,p.stone);r(x-1,29,3,2,p.light)}
  else if(kind==='shears'){path(`M${x-7} 11l9 12-1 2-10-10Zm14 0-9 12 1 2 10-10Z`,p.light);path(`M${x-3} 25l-4 3v5h5l3-4Zm6 0 4 3v5h-5l-3-4Z`,p.gold)}
  else{
   const short=kind==='knife',y=short?22:10;
   r(x,y,3,short?8:18,p.light);r(x-3,y+(short?8:18),9,2,accent);r(x+1,y+(short?10:20),2,5,p.gold);
   if(kind==='twins'){r(16,16,3,15,p.light);r(14,29,7,2,accent)}
  }
 }
 function person(){
  const [hat,weapon,detail]=figures[c.name]||[c.cls==='W'?'point':'hood',c.cls==='R'?'bow':'staff','robe'];
  const dwarf=/Dwarf/.test(c.name),goblin=detail==='goblin',x=dwarf?24:26,w=dwarf?17:13,skin=goblin?p.green:shade;
  r(x+1,10,w-2,10,skin);r(x+3,14,2,2,p.ink);r(x+w-5,14,2,2,p.ink);
  if(c.cls==='W')path(`M${x} 20h${w}l5 15H${x-5}Z`,col);
  else if(c.cls==='C')path(`M${x} 20h${w}l3 15H${x-3}Z`,col);
  else if(c.cls==='T')path(`M${x} 20h${w}l2 9-5 4-3-4-4 4-5-4Z`,col);
  else if(c.cls==='R'){path(`M${x+2} 19h${w-4}l6 14H${x-5}Z`,'#325b43');path(`M${x} 21h${w}v10H${x}Z`,col)}
  else path(`M${x} 20h${w}l4 4-2 8H${x-2}l-2-8Z`,col);
  r(x-3,22,4,8,skin);r(x+w,22,4,8,skin);
  if(c.cls==='F'){path(`M${x-3} 21l5-3 3 5-4 4h-4Zm${w+6} 0-5-3-3 5 4 4h4Z`,p.stone);r(x+2,23,w-4,5,p.stone)}
  if(c.cls==='W'){r(x+2,22,2,10,accent);r(x+w-4,22,2,10,accent)}
  if(c.cls==='C')cross(x+2,23,p.gold);
  if(c.cls==='T'){path(`M${x} 20l${w} 9v3L${x} 23Z`,p.dark);r(x+2,28,4,4,p.gold)}
  if(c.cls!=='W'&&c.cls!=='C'){r(x,32,5,4,p.stone);r(x+w-5,32,5,4,p.stone)}
  r(x,29,w,2,accent);
  if(hat==='helm'||hat==='crest'){r(x-1,7,w+2,5,p.stone);r(x-2,11,3,7,p.stone);if(hat==='crest')r(x+5,3,3,6,p.red)}
  else if(hat==='point'){path(`M${x-3} 10l10-9 7 9Z`,col);r(x-3,10,w+6,2,accent)}
  else if(hat==='crown'){r(x,6,w,4,p.gold);for(let i=0;i<3;i++)r(x+i*5,3,2,4,p.gold)}
  else if(hat==='antlers'){path(`M${x+2} 11l-7-8h3l5 4 2-5h2v9Zm8 0 7-8h-3l-5 4-2-5h-2v9Z`,p.gold)}
  else if(hat==='horns'){r(x,6,w,5,p.stone);r(x-3,4,4,7,p.light);r(x+w-1,4,4,7,p.light)}
  else{r(x-1,7,w+2,4,hat==='hair'?accent:col);if(hat==='hood'||hat==='veil'){r(x-2,10,3,12,col);r(x+w-1,10,3,12,col)}}
  if(detail==='beard')path(`M${x+1} 17h${w-2}l-3 9h-5Z`,p.light);
  if(detail==='mask')r(x,16,w,4,p.dark);
  if(detail==='ears'||goblin){path(`M${x} 12l-5-3 2 7h3Zm${w} 0 5-3-2 7h-3Z`,skin)}
  if(detail==='shield'){r(16,21,8,12,p.stone);r(18,23,4,7,accent)}
  if(detail==='sun')cross(x+3,21,p.gold);
  if(detail==='flame')path(`M${x+3} 29l-1-5 3 2 2-6 4 9Z`,'#ffb74c');
  if(detail==='sash')path(`M${x} 21h3l${w-3} 9h-3Z`,accent);
  if(detail==='mail')for(let j=0;j<3;j++)for(let i=0;i<3;i++)r(x+2+i*4,22+j*3,2,1,p.light);
  if(['runes','stars','mirrors'].includes(detail))for(let i=0;i<3;i++){r(16,8+i*7,3,3,accent);r(x+3+i*3,23,1,4,p.light)}
  if(detail==='map'){r(16,21,9,9,p.light);r(18,23,5,1,p.red);r(20,24,1,4,p.red)}
  if(detail==='book'){r(15,21,9,10,p.gold);r(17,22,6,8,p.light);r(20,22,1,8,p.blue)}
  if(detail==='purse'){r(16,25,8,8,p.gold);r(18,23,4,2,p.gold)}
  if(detail==='quiver'){r(18,18,5,14,p.gold);r(18,12,1,9,p.light);r(21,11,1,9,p.light)}
  if(detail==='leaves'){r(16,22,6,6,p.green);r(14,19,3,3,p.green);r(20,18,3,3,p.green)}
  if(detail==='paw'){path('M14 25l3-4 5 1 2 5-3 4h-6Z',p.gold);r(15,18,2,3,p.gold);r(19,17,2,3,p.gold);r(23,19,2,3,p.gold)}
  if(detail==='wings'){path('M24 23 12 11l2 12 8 7Zm16 0 12-12-2 12-8 7Z',p.blue)}
  if(detail==='lantern'){r(14,22,10,9,p.gold);r(16,24,6,5,p.white)}
  if(detail==='herbs'){path('M17 31v-9l-5-4 2 6 3 2 5-7-1 7-4 3Z',p.green)}
  if(detail==='bell'){path('M15 27l3-8h4l3 8v3H15Z',p.gold);r(19,16,2,3,p.light)}
  if(detail==='veil'){path('M24 12l-7 9 2 12h5l2-12Zm15 0 7 9-2 12h-5l-2-12Z',p.light)}
  if(detail==='tusks'){r(x+2,17,2,4,p.light);r(x+w-4,17,2,4,p.light)}
  tool(weapon);
  switch(c.name){
   case 'Squire': path('M17 23l4-3 4 3v7l-4 3-4-3Z',p.blue);r(20,23,2,7,p.gold);break;
   case 'Town Guard': r(25,6,15,2,p.gold);path('M17 21h7v10l-3 3-4-3Z',p.blue);r(20,23,2,7,p.light);break;
   case 'Tusk Raider': path('M21 21l-7-5 2 9 5 3Zm21 0 7-5-2 9-5 3Z',p.red);r(28,18,3,4,p.light);r(35,18,3,4,p.light);break;
   case 'Pikeman': path('M21 23l-5 3v8h8v-8Zm22 0 5 3v8h-8v-8Z',p.stone);r(29,25,7,3,p.gold);break;
   case 'Dwarf Fighter': path('M26 18h14l-2 10-5 4-5-4Z',p.light);r(30,26,2,6,p.gold);r(35,26,2,6,p.gold);break;
   case 'Paladin': path('M24 19l8 3 8-3 4 15-12 3-12-3Z',p.light);cross(28,23,p.gold);break;
   case 'Bladedancer': path('M25 25l-9 4 7 3 5-4Zm13 0 10 5-8 2-5-4Z',p.red);r(24,7,3,12,p.gold);break;
   case 'Emberguard Knight': path('M21 21l-5-8 2 12Zm22 0 5-8-2 12Z',p.red);path('M29 30l-1-5 3 2 2-7 4 10Z',p.gold);break;
   case 'Apprentice': r(16,23,9,10,p.blue);r(17,24,7,8,p.light);r(20,24,1,8,p.gold);break;
   case 'Illusionist': path('M13 16l5-7 5 7-5 7Zm28-6 6-7 5 7-5 7Z',p.blue);r(17,15,2,3,p.white);r(46,9,2,3,p.white);break;
   case 'Evoker': path('M16 20l-3-7 4 2 2-7 4 12Z',p.red);path('M17 20l2-7 2 7Z',p.gold);break;
   case 'Archmage': cross(15,9,p.gold);cross(43,3,p.light);r(29,24,2,2,p.white);r(35,28,2,2,p.white);break;
   case 'Battle Mage': path('M20 20l5-4 4 5-3 4Zm24 0-5-4-4 5 3 4Z',p.stone);bolt(29,20,p.gold);break;
   case 'Acolyte': path('M23 11l-5 10 5 11h4l-3-11 3-10Z',p.light);r(28,24,7,9,p.dark);break;
   case 'Priest': r(24,6,17,3,p.gold);path('M27 21h10l3 13H24Z',p.light);cross(28,22,p.gold);break;
   case 'War Cleric': path('M16 21h9v10l-4 4-5-4Z',p.stone);cross(17,22,p.gold);break;
   case 'High Priestess': path('M24 10l-6 9 2 15h5l2-20Zm15 0 6 9-2 15h-5l-2-20Z',p.light);r(30,4,4,3,p.blue);break;
   case 'Cutpurse': path('M23 23l-6 3 2 7h6l2-7Z','#98603a');r(19,24,4,3,p.gold);break;
   case 'Goblin Skulker': path('M25 13l-9-5 3 10h6Zm14 0 9-5-3 10h-6Z',p.green);r(30,16,2,2,p.red);break;
   case 'Cat Burglar': path('M25 9l2-7 5 5 5-5 3 7Z',p.dark);r(29,16,2,2,p.gold);r(35,16,2,2,p.gold);break;
   case 'Assassin': path('M23 20l9 8 9-8-2 8-7 5-7-5Z',p.dark);r(28,18,9,2,p.red);break;
   case 'Woodsman': path('M23 21l-6 3 2 9h6Zm18 0 6 3-2 9h-6Z','#98603a');r(28,19,9,6,p.light);break;
   case 'Hunter': path('M19 11h5v20h-5Z','#98603a');for(let i=0;i<3;i++)r(19+i*2,8,1,9,p.light);break;
   case 'Elven Ranger': path('M26 13l-8-5 4 9h4Zm13 0 8-5-4 9h-4Z',p.light);path('M25 21l7 6 7-6-2 9-5 3-5-3Z',p.green);break;
   case 'Beastmaster': path('M13 28l4-6 6 1 3 5-3 5h-8Z','#926a49');r(17,25,2,2,p.ink);r(22,25,2,2,p.ink);break;
   case 'Druid': path('M27 21l-8 9 5 2 8-8 8 8 5-2-8-9Z',p.green);r(15,9,5,4,p.green);r(45,8,5,4,p.green);break;
   case 'Sister Cera, Last Candle': path('M24 10l-6 11 2 13h5l1-20Zm16 0 6 11-2 13h-5l-1-20Z',p.white);cross(28,23,p.gold);path('M14 29h9v4h-9Z',p.gold);r(16,18,5,11,p.white);path('M16 16l2-7 3 7-2 2Z',p.gold);break;
   case 'Nim, Gatemarket Guide': r(14,22,10,9,p.light);path('M15 27l3-3 3 4 2-3',p.red);r(19,25,1,4,p.blue);break;
   case 'Ashen Road Escort': path('M23 20l-8-4-4 16 11 4 5-8Z',p.dark);path('M22 20l4 2 13 9-4 2-13-9Z',p.red);r(26,7,12,2,p.gold);path('M45 8h9l-3 4 3 4h-9Z',p.red);break;
   case 'Hollow Seal Scribe': r(14,21,10,11,p.light);r(16,23,6,1,p.blue);r(16,26,6,1,p.blue);r(18,29,3,2,p.red);break;
   case 'Gloamwood Lookout': path('M23 20l-7 6 5 7 6-8Zm18 0 7 6-5 7-6-8Z',p.green);r(18,15,3,3,p.green);break;
   case 'Rustfang Runner': path('M26 13l-9-5 3 10h6Zm13 0 9-5-3 10h-6Z',p.green);path('M25 23l7 4 7-4-2 5-5 3-5-3Z',p.red);break;
   case 'Ashen Standard-Bearer': path('M46 7h9v12l-4 4-5-4Z',p.red);cross(46,9,p.gold);break;
   case 'Lanternbound Adept': r(14,13,9,12,p.gold);r(16,15,5,8,p.white);r(30,25,4,4,p.blue);break;
   case 'Emberheart Confessor': path('M22 11l-4 11 3 12h5l-2-13 3-10Zm20 0 4 11-3 12h-5l2-13-3-10Z',p.red);path('M29 30l3-9 4 9Z',p.gold);break;
   case 'Vaultstep Infiltrator': r(26,16,13,4,p.dark);path('M15 25h8v7h-8Zm2 2v3h4v-3Z',p.gold);r(20,30,2,5,p.gold);break;
   case 'Embertrail Archer': path('M17 15l3-8 3 8Zm-1 5 4-4 4 4Z',p.red);r(19,11,2,8,p.gold);break;
   case 'Candlelit Acolyte': path('M14 15l3-7 3 7-3 3Z',p.gold);r(15,18,4,8,p.white);break;
   case 'Foundry Apprentice': path('M11 24h11v9H11Z',p.light);r(13,26,7,1,p.blue);r(16,27,1,4,p.blue);break;
   case 'Furnace Mechanic': path('M13 18h8v3l3 2v6l-3 2v3h-8v-3l-3-2v-6l3-2Z',p.stone);r(15,23,4,4,p.gold);break;
   case 'Drumtrail Scout': r(11,24,11,8,'#98603a');r(10,22,13,3,p.gold);r(10,32,13,2,p.gold);path('M12 26l3 5 3-5 3 5',p.light);break;
   case 'Basilisk Watcher': path('M10 19l7-3 7 3v9l-7 6-7-6Z',p.stone);path('M12 23l5-3 5 3-5 4Z',p.gold);r(16,21,2,5,p.dark);break;
   case 'Herdway Ranger': path('M19 11 12 4l2-2 6 5 2-6h2l-1 10Zm19 0 7-7-2-2-6 5-2-6h-2l1 10Z',p.gold);break;
   case 'Briarpath Escort': path('M10 30l4-16 5 5 4-10 2 3-5 12-4-4-3 12Z',p.green);r(10,13,5,4,p.green);break;
   case 'Briar Court Envoy': path('M23 23 10 12l3 11 8 7Zm17 0 13-11-3 11-8 7Z','#8aaf90');break;
   case 'Elder of the Green Court': path('M23 31l-9-3-5 5 10 1 4-2Zm18 0 9-3 5 5-10 1-4-2Z',p.green);path('M24 7 15 3l2 7 7 3Zm16 0 9-4-2 7-7 3Z',p.green);break;
   case 'Groveheart Envoy': path('M14 30q-5-8 2-12l7 6-2 8Z',p.green);path('M16 28l5-6',p.light);r(13,15,5,4,p.gold);break;
   case 'Ilyra, Voice of the Grove': path('M22 30l-11-7 2 10 10 3Zm20 0 11-7-2 10-10 3Z','#598c66');path('M24 7l-6-5 2 9 5 2Zm16 0 6-5-2 9-5 2Z',p.green);break;
   case 'Wardroad Sentinel': path('M11 18l7-4 7 4v11l-7 5-7-5Z',p.stone);r(16,19,3,11,p.blue);break;
   case 'Emberroad Warden': path('M12 30l3-10 3 4 3-8 4 14Z',p.red);path('M15 30l3-7 3 7Z',p.gold);break;
   case 'Vigil Shieldbearer': path('M10 19l7-4 8 4v10l-8 6-7-6Z',p.blue);path('M13 24h9v3h-9Z',p.gold);break;
   case 'Duskbridge Sentinel': path('M10 29v-7l6-6 6 6v7h-3v-6l-3-3-3 3v6Z',p.stone);path('M10 30h14v3H10Z',p.gold);break;
   case 'Accord Guardian': path('M12 18l5-7 7 4v15l-6 5-7-5Z',p.stone);path('M14 22l4-4 4 4-4 4Z',p.blue);break;
   case 'Accord Roadkeeper': r(11,10,3,24,p.gold);path('M14 12h10l4 4-4 4H14Z',p.blue);r(17,15,6,2,p.light);break;
   case 'Wardline Commander': path('M11 13h12v10l-6-2-6 3Z',p.red);r(11,11,2,23,p.gold);break;
   case 'Ironmaw Peacemaker': path('M25 10 19 3l2 9Zm14 0 6-7-2 9Z',p.light);path('M11 27l5-8 6 8-2 6h-7Z',p.stone);break;
   case 'Gloomthread Cutter': path('M12 20l5 4 5-4-4 6 4 7-5-5-5 5 4-7Z',p.stone);r(16,24,3,3,p.gold);break;
   case 'Gatemarket Lookout': path('M11 21l6-4 6 4v9l-6 4-6-4Z',p.gold);r(15,23,4,7,p.light);break;
   case 'Vaultmark Informant': path('M11 19h12v13H11Z',p.light);r(13,21,8,1,p.blue);r(13,25,6,1,p.blue);r(16,28,5,2,p.red);break;
   case 'Colossus Pathfinder': path('M11 29l4-12 5-6 4 6-3 12Z',p.stone);r(16,19,2,2,p.gold);r(21,19,2,2,p.gold);break;
   case 'Tidewatch Diver': path('M24 9l8-5 8 5 2 8-3 5H25l-3-5Z',p.stone);path('M27 11h10v7H27Z',p.blue);r(30,13,4,3,p.white);break;
   case 'Reefway Diver': path('M13 17l5-7 5 7-2 10-3 6-3-6Z',p.blue);path('M18 11v17m-3-7 6 0',p.light);break;
   case 'Tempest Guide': path('M11 14h12v2H11Zm-2 5h14v2H9Zm3 5h11v2H12Z',p.light);path('M15 27l5-5-2 6h4l-7 7 2-6h-4Z',p.gold);break;
   case 'Boundary Gardener': path('M11 31l4-12 4 4 4-9 2 2-5 12-4-4-3 9Z',p.green);r(11,16,5,4,p.green);r(20,12,5,4,p.green);break;
   case 'Wildsong Player': path('M10 15h3v10h-3Zm3 0 5 2v3l-5-2Zm4 11h3v7h-3Zm3 0 4 2v3l-4-1Z',p.gold);break;
   case 'Versekeeper': path('M11 15h3v10h-3Zm3 0 5 2v3l-5-2Z',p.blue);r(10,24,5,3,p.gold);break;
   case 'Sealway Negotiator': r(16,14,2,15,p.gold);path('M10 17h14v2H10Zm1 2-3 5h6Zm12 0-3 5h6Z',p.stone);break;
   case 'Cloister Shadow': path('M23 20l-12-9 3 12-4 9 14-4Zm18 0 12-9-3 12 4 9-14-4Z',p.dark);break;
   case 'Dawnward Witness': path('M11 20l6-8 7 8-7 8Z',p.gold);path('M17 7v5m-8 2 4 3m12-3-4 3m-11 13 3-3m12 3-3-3',p.gold);break;
   case 'Gatehold Captain': r(11,9,3,26,p.gold);path('M14 10h12v10l-6-3-6 4Z',p.blue);path('M16 12h8v2h-8Z',p.light);break;
   case 'Bellroad Messenger': path('M11 25l3-9h7l3 9 2 3H9Z',p.gold);r(16,12,3,4,p.stone);r(15,29,5,3,p.light);break;
   case 'Legion Remembrancer': path('M11 11h12v14l-6-3-6 3Z',p.dark);r(11,9,2,25,p.stone);path('M14 15h6v6h-6Z',p.light);break;
   case 'Ruinshield Veteran': path('M10 19l7-5 8 5-2 10-6 6-7-6Z',p.stone);path('M14 20l6 8m-6 0 6-8',p.dark);path('M26 8l5-6 3 5 5-4v6Z',p.gold);break;
   case 'Oathroad Witness': path('M10 11h7v7h-3v-4h-4Zm7 7h7v8h-4v-4h-3Zm-7 8h7v6h-7Z',p.stone);break;
   case 'Silkroad Courier': path('M10 13l8-5 7 5-2 15-5 5-6-5Z',p.light);path('M13 16l9 8m-9 0 9-8',p.blue);break;
   case 'Sera, Gate Warden': path('M23 19 11 8l2 14 8 7Zm18 0L53 8l-2 14-8 7Z',p.stone);path('M11 13l5 8 4 1Zm42 0-5 8-4 1Z',p.gold);break;
   case 'Breachseal Automaton': path('M24 7l8-5 8 5 2 12-10 5-10-5Z',p.stone);r(26,12,4,3,p.blue);r(35,12,4,3,p.blue);path('M10 24l5-7 8 3-2 11-7 3Z',p.stone);break;
   case 'Roost Tender': path('M10 27l5-6 6 2 4 7-5 4h-8Z','#a58266');path('M12 25l-3-7 7 5 4-5 2 7Z',p.green);r(15,27,2,2,p.gold);break;
   case 'Wildward Tracker': path('M11 24l4-9 5-3 4 8-3 9-6 4Z',p.green);path('M14 21l5-4 3 5-4 5Z',p.light);break;
  }
 }
 function monster(){
  const n=c.name;
  if(n==='Ashrift Imp'){
   path('M26 23 14 12l3 9-5 5 13 3Zm12 0 12-11-3 9 5 5-13 3Z','#88475a');
   path('M25 14l-3-8 7 4 3-5 4 5 7-4-3 8 3 8-5 8-6 4-6-4-5-8Z','#ae5146');
   path('M27 27l5 4 5-4 3 7h-5l-3-3-3 3h-5Z','#8a3c39');
   r(27,16,3,2,p.gold);r(35,16,3,2,p.gold);path('M39 31l9 2 4-5 2 3-5 5-10-2Z','#ae5146');
  }else if(n==='Veilbound Demon'){
   path('M25 22 9 9l2 13-5 5 16 4Zm14 0L55 9l-2 13 5 5-16 4Z','#4a374f');
   path('M24 13 17 4l10 5 5-4 5 4 10-5-7 9 3 10-4 9-7 4-7-4-4-9Z','#704153');
   path('M26 14l6-3 6 3 2 7-4 5h-8l-4-5Z','#b76563');
   r(26,17,4,2,p.gold);r(35,17,4,2,p.gold);path('M28 24h9l-2 3h-5Z',p.light);
   path('M24 28l-8 4 2 4 9-3Zm16 0 8 4-2 4-9-3Z','#704153');
  }else if(n==='Cinderveil Temptress'){
   path('M26 23 14 12l1 11-5 3 14 4Zm12 0 12-11-1 11 5 3-14 4Z','#71384b');
   path('M24 13l-4-7 8 4 4-5 4 5 8-4-4 7 3 10-5 6-6 4-6-4-5-6Z','#b24f56');
   path('M25 25l7 5 7-5 4 10H21Z','#4a3044');
   r(27,17,3,2,p.gold);r(35,17,3,2,p.gold);
   path('M39 31l9 1 4-5 2 4-5 5-10-2Z','#b24f56');
  }else if(n==='Bramblehide Boar'){
   path('M18 22l6-8 15 1 7 7 2 8-4 4h-5l-1-5h-9l-2 5h-5l1-6-7-1-4-4Z','#785747');
   path('M22 16l2-7 4 5 3-7 3 7 5-5 1 8Z',p.green);
   path('M17 23l-5 1 1 5 7 2 4-4Z','#ad8265');r(17,22,2,2,p.gold);path('M14 27l-3 3 5-1Z',p.light);
  }else if(n==='Hollowfang Wolf'){
   path('M14 24l5-6 1-9 5 6 5-6 3 8 12 3 4 7-4 6h-5l-2-6-8 1-3 6h-5l1-7-8 1-4-2Z','#566b78');
   path('M15 23l8-3 4 4-5 3-10 1Z','#bdc8c0');r(20,21,2,2,p.gold);path('M45 21l8-8-1 10-5 4Z','#566b78');
  }else if(n==='Mireback Crocodile'){
   path('M12 25l10-4 4-4h16l7 5 5-2-3 6-8 3H25l-4 4h-5l2-5-7 1Z','#527d57');
   path('M23 20l3-6 3 4 3-5 3 5 3-4 3 6Z',p.green);path('M11 25l10 1-2 3h-8Z',p.light);r(18,23,2,2,p.gold);
  }else if(n==='Ridgehorn Stag'){
   path('M22 19h17l5 8-3 3-2 6h-3l1-8-9 1-3 7h-3l1-9-5-5Z','#a77b54');
   path('M20 20l-4-7 3-4 6 2 2 8-3 5Z','#b99468');r(20,14,2,2,p.ink);
   path('M19 11l-5-6 2-1 5 4 1-6h2l-1 9Zm5 0 6-7 2 1-5 6Z',p.gold);
  }else if(n==='Gloomwing Moth'){
   path('M30 17 20 7 11 8l2 10 9 5-8 4 3 8 11-5 4-8Zm4 0L44 7l9 1-2 10-9 5 8 4-3 8-11-5-4-8Z','#76638d');
   path('M30 17l2-5 3 5v12l-3 5-3-5Z',p.dark);path('M30 13l-4-7m8 7 4-7',p.gold);
   r(17,12,4,4,p.gold);r(43,12,4,4,p.gold);r(20,27,3,3,p.blue);r(41,27,3,3,p.blue);
  }else if(n==='Shardclaw Basilisk'){
   path('M15 25l7-7 16 1 7 7-3 7h-7l-2-5-7 1-3 5h-5l2-7Z','#657b52');
   path('M21 19l-2-8 5 4 4-8 2 8 5-6 1 9Z',p.stone);path('M14 22l-5 2 3 5 10 1 3-5Z','#809765');
   path('M43 25l8-5 3 3-5 6-7 1Z','#657b52');r(17,23,2,2,p.gold);
  }else if(n==='Gravelmaw Burrower'){
   path('M13 29l5-10 8-5 14 2 8 7 3 9-7 2-5-6-7 2-6-4-6 7Z','#806e58');
   path('M18 22l5-9 6 6 5-9 6 10-7 8H23Z',p.stone);
   path('M21 24l5-4 5 4-2 6h-6Z',p.dark);path('M22 24h7l-2 4h-3Z',p.light);r(36,20,2,2,p.gold);
  }else if(n==='Mirecoil Serpent'){
   path('M17 29q0-9 12-9h9q8 0 8-7 0-5-5-6l-4 4 1 6-5 1-2-8 4-7 8 1 6 6-1 9q-3 6-12 6h-8q-5 0-5 4 0 3 5 3h11v4H28q-11 0-11-7Z','#4d8c74');
   path('M39 8l5-2 2 4-2 4-6-1Z','#83b795');r(42,9,2,2,p.gold);
  }else if(n==='Cairnback Manticore'){
   path('M26 23 15 8l2 13-5 4 13 3Zm8 0L48 7l-2 13 6 4-15 4Z','#8d765b');
   path('M22 24l5-7 11 2 6 8-3 7h-5l-2-5h-6l-2 5h-5Z','#b39165');
   path('M19 20l5-6 7 3 1 7-5 4-8-2Z','#8d6849');r(22,20,2,2,p.gold);
   path('M42 27l7-1 3-8 3 3-3 9-9 2Z','#8d6849');path('M51 18l3-5 2 5-2 3Z',p.light);
  }else if(n==='Blackfen Hydra'){
   path('M21 30l4-9 14-1 5 10-4 5H25Z','#4f805e');
   path('M26 25l-7-5-2-9 4-5 5 3-2 3 2 7 5 3Zm6-3-2-12 4-7 5 4-2 3 2 11Zm6 1 4-8-1-7 5-3 4 5-3 2 1 5-5 9Z','#639d70');
   r(19,9,2,2,p.gold);r(33,6,2,2,p.gold);r(45,8,2,2,p.gold);
  }else if(n==='Gloamreef Lurker'){
   path('M12 25l8-8 15-2 10 6 7 1-5 5-10 1-8 7-3-6-8 1Z','#426e79');
   path('M24 17l5-8 3 7 5-6 1 7Z',p.blue);path('M13 24l8 1-3 4-6-1Z',p.light);
   path('M39 20l9-7-3 9 8 2-8 3Z','#6797a1');r(20,22,2,2,p.gold);
  }else if(n==='Dustveil Wisp'){
   path('M32 5l6 7 5 3-3 5 5 4-8 2-5 9-5-9-8-2 5-4-3-5 5-3Z','#a5c9d0');
   path('M32 11l5 7-2 8-3 5-3-5-2-8Z',p.white);r(16,12,2,2,p.blue);r(47,25,2,2,p.gold);
  }else if(n==='Riftstone Colossus'){
   path('M23 14l5-7 9 1 5 6 7 6-3 12-7 3-3-8h-7l-3 8-8-3-3-12Z','#6e777f');
   path('M27 8l5-5 6 5-1 9H27Z',p.stone);path('M28 20l4-3 4 3-4 5Z',p.blue);
   path('M17 20l-5 6 3 7 6-3Zm30 0 5 6-3 7-6-3Z',p.stone);r(29,12,2,2,p.gold);r(35,12,2,2,p.gold);
  }else if(n==='Cairn Giant'){
   path('M23 18l-7 5-3 12h8l5-9 3 9h7l3-9 5 9h8l-4-12-8-5Z','#ae8d70');
   path('M25 8l5-5h7l5 5-1 10-5 4h-8l-4-4Z','#cba786');r(28,12,2,2,p.ink);r(36,12,2,2,p.ink);
   path('M13 20l8-7 4 8-5 6-7-2Zm37 0-8-7-4 8 5 6 7-2Z',p.stone);r(28,26,10,3,p.gold);
  }else if(/Spider/.test(n)){
   r(25,16,15,15,'#744a85');r(28,10,9,8,p.dark);
   for(let i=0;i<4;i++){path(`M26 ${17+i*3}l-10 ${i*3-6}h-4v3h3l11 6Zm13 0 10 ${i*3-6}h4v3h-3l-11 6Z`,p.stone)}
   r(29,12,2,2,p.red);r(34,12,2,2,p.red);
  }else if(/Cube/.test(n)){
   r(19,8,28,27,'#459b9b');r(21,10,24,23,'#75c6b0');r(24,14,2,17,p.white);r(29,20,9,2,p.light);r(33,16,2,10,p.light);r(39,12,3,3,p.white);
  }else if(/Treant|Briar/.test(n)){
   const k=n.includes('Briar')?'#45935a':'#806344';
   path('M25 35V20l-10-8 3-3 10 5 1-10h8l2 11 10-8 3 4-12 12 3 12h-8l-3-10-1 10Z',k);
   for(let i=0;i<5;i++)r(18+i*6,7+(i%2)*4,8,5,p.green);
   r(29,17,2,2,p.gold);r(35,17,2,2,p.gold);
  }else if(/Elemental/.test(n)){
   if(n.startsWith('Fire')){
    path('M18 35l-5-11 7 3-3-13 9 6 4-15 6 14 8-9-1 14 7-3-5 14Z','#a8281f');
    path('M22 35l-2-9 6 3 0-11 6 7 3-12 4 12 5-4-1 9 3 5Z',p.red);
    path('M26 35l1-8 5 4 2-9 4 8 4-4-1 9Z','#f08a2a');
    path('M30 35l2-6 3 3 2-5 2 8Z',p.gold);
    r(24,6,2,3,p.gold);r(41,9,2,2,p.gold);r(15,14,2,2,'#f08a2a');
   }
   if(n.startsWith('Air')){
    path('M17 31q-6-4 0-9t12-3q-6-6 1-11t13 2q-5 1-4 5t8 3q3 5-2 9t-9 2q-3 4-8 3t-11-1Z','#8fb7d6');
    path('M20 28q-4-3 1-6t9-2q-4-4 1-7t9 1q-3 1-2 4t6 2q1 3-2 6t-7 1q-3 3-7 3t-8-1Z','#d4ebf7');
    for(let i=0;i<4;i++){r(15+i*4,36+(i%2)*2,12-i*2,1,p.light)}
    path('M12 17h9v2h-9Zm30 17h9v2h-9Z',p.white);r(24,11,2,2,p.white);r(40,14,2,2,p.white);
   }
   if(n.startsWith('Earth')){
    path('M17 35l-4-13 6-6-2-9 11-4 6 3 8-2 6 9-2 8 6 11-4 3Z','#5f5a52');
    path('M20 33l-3-10 5-5-1-7 9-3 5 3 6-2 4 7-2 7 5 9Z',p.stone);
    path('M24 13l7-3 4 3-5 4Zm10 11 7-2 3 6-8 2Z','#a99d86');
    path('M22 26l4-2 2 5-5 2Zm-5-6 3-1 1 3-3 1Z','#7d7566');
    path('M21 34l3-6 4 3 5-4 5 5 5-5 3 7Z','#454139');
    r(46,9,3,3,p.light);r(14,29,3,3,'#454139');
   }
   if(n==='Stormglass Elemental'){
    path('M17 33l4-13-5-5 10 1 6-13 5 10 10-2-5 10 5 12-11-3-4 6-5-6Z','#668aa7');
    path('M24 28l4-8-4-4 7 1 3-9 4 9 6-2-5 8 2 6-8-3-4 6Z','#a7d6dd');
    path('M32 10l-4 10h4l-3 9 8-12h-4l3-7Z',p.gold);
   }
   if(n==='Mirewater Elemental'){
    path('M16 33l5-8-3-9 8 3 6-13 6 12 8-2-3 9 6 8-9-2-8 5-8-5Z','#438d88');
    path('M20 28q5-7 11 0t13 0v5q-7-3-13 2t-11-2Z','#82c4aa');
    path('M22 18l-5-5 8 2 3-5 2 8Zm18 0 5-5-8 2-3-5-2 8Z',p.green);
   }
   r(28,19,2,2,p.white);r(35,19,2,2,p.white);
  }else if(n==='Harpy'){
   path('M25 21 12 7v15l13 8Zm14 0L52 7v15l-13 8Z','#9b6789');
   r(27,8,11,11,shade);r(26,6,13,5,'#734957');r(29,12,2,2,p.ink);r(34,12,2,2,p.ink);
   path('M27 21h11l3 10H24Z','#9b6789');r(26,30,3,5,p.gold);r(35,30,3,5,p.gold);r(23,35,7,1,p.gold);r(35,35,7,1,p.gold);
  }else if(c.ct==='Beast'||c.ct==='Dragon'){
   if(n==='Giant Rat'){
    path('M17 25l4-7 11-2 10 5 3 7-5 5H25l-5-3-7 1-3-3Z','#9b7e72');
    path('M41 25l9-1 5 4-2 5-3-1 2-3-4-2-7 1Z',p.red);
    path('M17 23l-2-8 7 3 3 5Z',p.red);r(16,24,2,2,p.white);r(13,28,5,1,p.light);
    r(25,31,4,3,p.stone);r(37,31,4,3,p.stone);
   }else if(n==='Dire Wolf'){
    path('M12 24l5-5 2-10 6 6 4-5 5 7 11 2 4 7-3 7h-5l-2-6-4 1-3 6h-5l1-8-7-1-5 2Z','#72889b');
    path('M18 19l9 1-4 5-10 2 2-4Z','#b4c3c4');r(20,19,2,2,p.gold);path('M45 21l8-6-2 9-5 3Z','#72889b');
   }else if(n==='Owlbear'){
    path('M19 34l-2-12 4-9 5-4 12 2 7 9 2 14h-8l-1-7h-9l-2 7Z','#926a49');
    path('M22 14l2-7 5 4 5-1 5-4 2 9-2 9-7 4-8-4Z','#e0d1a5');
    r(25,16,3,3,p.ink);r(34,16,3,3,p.ink);path('M29 20h5l-2 5Z',p.gold);
    path('M18 23l-5 6 3 4 5-3Zm27 0 5 6-3 4-5-3Z',p.light);
   }else if(n==='Griffon'){
    path('M26 23l-9-18 10 5 7 11 11 2 4 7-5 4h-5l-1-6-8 1-2 5h-5Z','#b9984e');
    path('M26 22 21 9l8 6 7 10Z','#e4d8b6');
    path('M23 20l-7-7-5 1-2 6 5 6 9 1Z',p.light);path('M10 19l-5 3 7 2Z',p.gold);
    r(15,18,2,2,p.ink);path('M47 25l6-5 2 2-5 7Z','#b9984e');
   }else if(n==='Pseudodragon'){
    path('M27 21 19 9l9 4 5 8 7 2 2 5-6 2-6-3-6 3-5-2 4-5Z','#9d83c7');
    path('M29 21l-5-9 9 5 2 6Z','#d4b8db');path('M39 26l9-3 5 5-4 5-5-1 5-3-3-2-6 2Z','#9d83c7');
    path('M24 22l-5-5-4 2 2 6 7 1Z','#9d83c7');r(18,20,2,2,p.gold);r(16,15,2,4,p.light);
   }else if(n==='Wyvern'){
    path('M28 22 14 5l3 13-7 4 15 5Zm8 0L49 4l-2 13 7 5-16 5Z','#6e986c');
    path('M27 22l-5-10 7 5 3 8Zm11 0 6-10-8 5-3 8Z','#b3c58b');
    path('M27 15l4-5-2-5 5 4 4 5-2 12-4 7-4-7Z','#526e57');
    path('M34 28l7 3 8-3 1-5 4 4-4 6-9 2-8-3Z','#526e57');path('M50 23l1-6 4 6Z',p.gold);
    r(31,15,2,2,p.gold);
   }else if(n==='Riftwing Drake'){
    path('M26 23 13 9l2 12-5 4 15 4Zm12 0L51 9l-2 12 5 4-15 4Z','#537fa3');
    path('M25 25 18 13l8 6 3 8Zm14 0 7-12-8 6-3 8Z','#a0c6d4');
    path('M27 29l-2-8 4-8 3-5 4 5 4 8-2 8-6 5Z','#426786');
    path('M27 16l5-3 5 3-1 6-4 3-4-3Z','#82aebb');
    r(28,17,2,2,p.gold);r(34,17,2,2,p.gold);
    path('M36 29l8 2 7-5 3 3-8 6-10-2Z','#426786');
   }else if(n==='Vhalra, the Breachwyrm'){
    path('M26 22 8 6l3 15-6 5 19 5Zm12 0L56 6l-3 15 6 5-19 5Z','#365e4e');
    path('M24 25 15 11l10 7 4 10Zm16 0 9-14-10 7-4 10Z','#89ad7b');
    path('M24 32l-1-10 5-9-3-7 6 4 2-7 4 8 4 5-1 12 5 6h-9l-3-4-3 4Z','#4a795d');
    path('M27 15l5-3 7 3-1 7-6 4-5-4Z','#82a76e');
    r(29,17,2,2,p.gold);r(35,17,2,2,p.gold);
    path('M37 29l8 2 8-5 3 3-10 6-9-2Z','#4a795d');
   }else if(n==='Red Dragon'){
    path('M26 23 10 4l2 15-6 5 18 6Zm12 0L54 4l-2 15 6 5-18 6Z','#a53431');
    path('M25 25 15 10l2 11-5 2 13 4Zm14 0L49 10l-2 11 5 2-13 4Z','#d36a43');
    path('M25 31l-2-9 5-8-3-6 5 3 3-8 3 9 5 3-1 12 5 7h-9l-3-5-3 5h-8Z','#b23b32');
    path('M27 15l5-3 7 3-1 7-6 4-5-4Z','#d65d42');r(29,17,2,2,p.gold);r(35,17,2,2,p.gold);
    path('M36 29l8 2 8-4 3 2-9 6-9-2Z','#b23b32');
   }else{
    path('M20 20h22l4 10-5 5h-6l-2-7-6 1-2 6h-6Z',col);
    path('M22 21l-6-8-5 5 2 8 10 2Z',col);r(16,19,2,2,p.white);
   }
  }else if(c.ct==='Undead'){
   const k=n==='Zombie'?'#86a66c':n==='Ghoul'?'#8f779f':p.light;
   if(n==='Shadow'){
    path('M17 33l4-8-4-5 7-6 2-8 9 2 4 7 8 3-4 5 5 10-10-4-6 6-5-7Z','#554968');
    r(27,15,2,2,p.gold);r(35,15,2,2,p.gold);
   }else if(n==='Wraith'){
    path('M32 3l8 5 3 10 8 5-5 4 5 8-11-3-7 5-7-5-12 3 5-8-5-4 8-5 3-10Z','#9db9ca');
    path('M27 9h10l4 10-4 9-5 3-5-3-4-9Z',p.dark);r(27,15,2,3,p.gold);r(35,15,2,3,p.gold);
   }
   else{r(26,8,13,12,k);r(28,12,3,3,p.ink);r(34,12,3,3,p.ink);r(29,18,7,2,p.ink);
    if(n==='Skeleton'){r(31,20,3,12,k);for(let i=0;i<3;i++)r(26,22+i*3,13,1,k);r(26,32,3,4,k);r(36,32,3,4,k);tool('sword')}
    else{path('M25 21h15l5 14H20Z',n==='Vampire Spawn'?'#8e3b58':col);r(19,23,6,5,k);r(40,23,6,5,k);
     if(n==='Zombie'){path('M21 21l-8 5 2 4 9-3Zm20 2 9 3-1 4-9-2Z',k);r(24,28,5,5,p.dark);r(35,31,4,4,p.dark)}
     if(n==='Lich'){path('M23 7l2-5 4 4 3-5 3 5 4-4 2 5Z',p.gold);path('M20 23l-5 10 8-2Zm25 0 5 10-8-2Z',p.dark);tool('staff')}
     if(n==='Wight'){path('M24 7l3-4h11l3 4v5l-4-2H28l-4 2Z',p.stone);r(26,22,12,8,p.stone);tool('sword')}
     if(n==='Vampire Spawn'){r(29,17,2,4,p.white);r(35,17,2,4,p.white);path('M24 21l-9-5 5 19h5Zm16 0 9-5-5 19h-5Z',p.red)}
     if(n==='Ghoul'){r(16,26,8,2,k);r(43,26,8,2,k);r(17,28,2,5,k);r(48,28,2,5,k)}
    }
   }
  }else{
   const k=n==='Troll'?'#6c9a60':n==='Clay Golem'?'#b47754':n==='Gargoyle'?p.stone:'#b89b72';
   if(n==='Troll'){
    path('M25 17l-7 5-4 12h6l6-9 2 5-4 6h7l3-7 4 7h7l-4-8 2-6-5-5Z',k);
    path('M25 6l5 2 3-4 3 4 5-2-2 12H27Z',k);
   }else if(n==='Clay Golem'){
    const lt='#cf9468',dk='#8a5a3e',cr='#4e301f';
    r(23,30,8,7,dk);r(34,30,8,7,dk);r(22,35,10,3,k);r(33,35,10,3,k);
    path('M20 16h25l3 6-2 10H19l-2-10Z',k);r(19,28,27,3,dk);r(22,18,9,6,lt);r(34,18,9,6,lt);r(22,24,9,3,dk);r(34,24,9,3,dk);
    r(31,19,3,10,cr);r(30,21,1,2,cr);r(34,25,1,2,cr);r(25,19,1,4,cr);r(40,27,1,2,cr);
    r(26,6,13,10,k);r(25,5,15,3,lt);r(26,9,13,2,cr);r(30,14,5,2,dk);
    r(15,15,8,5,lt);r(42,15,8,5,lt);r(13,19,6,12,k);r(46,19,6,12,k);r(11,29,10,8,lt);r(44,29,10,8,lt);r(12,32,8,2,cr);r(45,32,8,2,cr);
   }else if(n==='Gargoyle'){
    path('M24 21 4 6l2 13-4 6 9 1-2 7 11-3Z',p.dark);path('M41 21 61 6l-2 13 4 6-9 1 2 7-11-3Z',p.dark);
    path('M24 21 7 9l1 3 16 10Zm-1 4-17 2 1 2 16-1Zm-1 5-9 5 2 1 8-3Z',p.light);path('M41 21 58 9l-1 3-16 10Zm1 4 17 2-1 2-16-1Zm1 5 9 5-2 1-8-3Z',p.light);
    r(16,36,34,3,p.dark);r(19,34,28,3,p.stone);
    path('M24 20h17l4 11-4 4H24l-4-4Z',k);path('M27 22h11l2 8H25Z',p.light);
    r(25,8,15,12,k);path('M25 9l-5-8 8 4Zm15 0 5-8-8 4Z',p.dark);path('M25 13l-4 3 4 1Zm15 0 4 3-4 1Z',k);
    r(26,11,5,3,p.dark);r(34,11,5,3,p.dark);path('M30 18h5l-1 4h-3Z',p.dark);
    r(17,23,7,5,k);r(41,23,7,5,k);r(19,27,4,8,k);r(43,27,4,8,k);r(18,34,6,2,p.white);r(42,34,6,2,p.white);
    r(24,35,8,3,k);r(34,35,8,3,k);
   }else{
    path('M23 18h19l4 13H19Z',k);r(25,7,15,13,k);r(17,21,6,12,k);r(42,21,6,12,k);r(23,31,7,5,k);r(36,31,7,5,k);
   }
   if(n==='Cyclops')r(29,12,7,4,p.white);else{r(28,12,2,2,p.ink);r(35,12,2,2,p.ink)}
   if(n==='Ogre'){tool('hammer');r(28,18,2,4,p.light)}
   if(n==='Hill Giant'){r(12,23,12,10,p.stone);r(14,21,8,2,p.stone)}
   if(n==='Troll'){r(29,17,7,5,p.light);r(15,30,10,2,p.light)}
   if(n==='Gargoyle'){r(27,12,3,2,p.red);r(35,12,3,2,p.red);r(28,13,1,1,p.white);r(36,13,1,1,p.white);r(30,18,1,3,p.white);r(34,18,1,3,p.white)}
   if(n==='Clay Golem'){r(27,12,4,2,p.gold);r(34,12,4,2,p.gold);r(29,21,2,1,p.gold);r(35,21,2,1,p.gold);r(32,22,1,3,p.gold)}
  }
 }
 function magic(){
  const eventScenes={
   'Hold the Passage':['gate','shield'],'Courtly Challenge':['leaf','sword'],
   'Measure the Breach':['crystal','eye'],'Shelter the Brood':['wing','shield'],
   'Carry the Warning':['bell','road'],'Answering Stone':['stone','sound'],
   'Open the Ledger':['key','book'],'Preserve the Names':['book','heart'],
   'Beacon Through Fog':['lantern','wind'],'Recover the Stones':['gem','bag'],
   'Guide the Wardlight':['leaf','crystal'],'Clear the Spring':['water','leaf'],
   'Names Remembered':['music','heart'],'Release the Watch':['chain','heart'],
   'Revise the Design':['gear','book'],'Halt the Engine':['gear','lightning'],
   'Show the Ledger':['book','eye'],'Divert the Surge':['lightning','wind'],
   'Both Sides Speak':['wing','people'],'Stand in Its Place':['shield','people'],
   'Count the Toll':['coin','key'],'Share the Rations':['bag','people'],
   'Silence the Roar':['drum','sound'],'Unravel the Binding':['chain','star'],
   'Rekindle the Chapel':['flame','bell'],'Break the Hunger-Oath':['chain','sword'],
   'Set the Waystone':['stone','hammer'],'Untie the Bargain':['key','spider'],
   'Cool the Engines':['gear','water'],'Lower the Standard':['banner','heart'],
   'Quench the Fire Bowls':['flame','water'],'Face the Ancient':['dragon','eye'],
   'Unstitch the Names':['thread','book'],'Open Every Cage':['gate','key'],
   'File the Truth':['scroll','book'],'Still the Echo':['shell','sound'],
   'Remember the Light':['crown','star'],'Turn the Herd':['leaf','people'],
   'Name the Sacrifice':['star','heart'],'End the Bargain':['crown','chain'],
   'Gather the Lights':['lantern','wing'],'Cross the Mire':['water','boat'],
   'Reach the Wounded':['heart','road'],'Calm the Herd':['music','leaf'],
   'Cool the Glyphs':['crystal','water'],'Light the Depths':['lantern','water'],
   'Guide the Crossing':['eye','shield'],'Chart the Fracture':['book','crystal'],
   'Gather the Court':['crown','leaf'],'Meet at the Gate':['gate','people'],
   'Rift Spark':['crystal','lightning'],'Sealflare':['crystal','flame'],
   'Glass Lightning':['lightning','crystal'],'Wardfall Burst':['shield','star'],
   'Veil of Stillness':['shield','wind'],'Read the Fracture':['book','gem'],
   'Sever the Seal':['sword','crystal'],'Breachstorm':['lightning','stone'],
   'Lantern Blessing':['lantern','heart'],'Balm of the Road':['road','heart'],
   'Sanctuary Chorus':['music','shield'],'Cairnlight Rebuke':['stone','lightning'],
   'Bell of Returning':['bell','heart'],'Wardkeeper Benediction':['shield','heart'],
   'Sun Through the Breach':['star','flame'],'Bramble Snare':['leaf','chain'],
   'Sap of Renewal':['leaf','heart'],'Groveheart Growth':['leaf','shield'],
   'Rootbound Surge':['leaf','lightning'],'Rain on the Ruins':['water','stone'],
   'Song of the Far Road':['music','road'],'Courage in Chorus':['music','sword'],
   'Ballad of Awakening':['music','star'],'Echo of the Bell':['bell','sound'],
   'Last Verse of Dawn':['music','flame'],'Flask of Mirefire':['potion','flame'],
   'Tonic of the Watch':['potion','shield'],'Vial of Swiftstep':['potion','wing'],
   'Mender’s Draught':['potion','heart']
  };
  const scene=eventScenes[c.name];
  if(scene){
   function icon(kind,x,y){
    a+=`<g transform="translate(${x} ${y})">`;
    if(kind==='gate'){path('M1 19V5L10 1l9 4v14h-5V9H6v10Z',p.stone);r(3,5,14,2,p.gold)}
    else if(kind==='shield'){path('M2 4l8-3 8 3v9l-3 5-5 3-5-3-3-5Z',p.blue);cross(5,5,p.gold)}
    else if(kind==='leaf'){path('M2 18Q2 3 19 1q-1 16-17 17Z',p.green);path('M2 19 16 5 7 15Z',p.light)}
    else if(kind==='sword'){path('M10 1l3 4v9l-3 3-3-3V5Z',p.light);r(3,15,14,2,p.gold);r(9,17,2,4,p.gold)}
    else if(kind==='crystal'||kind==='gem'){path('M10 1l7 6-2 10-5 4-5-4L3 7Z',kind==='gem'?p.red:p.blue);path('M10 2v17l4-3 1-9Z',p.light)}
    else if(kind==='eye'){path('M1 10l5-6h8l5 6-5 6H6Z',p.light);r(7,6,6,8,p.blue);r(9,7,2,6,p.dark)}
    else if(kind==='wing'){path('M2 17 1 4l7 4 2-6 2 7 7-5-3 10-8 5Z',p.blue);path('M3 15l12-6-5 7Z',p.light)}
    else if(kind==='bell'){path('M6 5h8v4l4 8H2l4-8Z',p.gold);r(8,1,4,4,p.stone);r(8,18,4,2,p.light)}
    else if(kind==='road'){path('M7 1h6l6 19H1Z',p.stone);r(9,3,2,4,p.light);r(9,10,2,6,p.light)}
    else if(kind==='stone'){path('M2 17 4 6l6-5 7 4 2 12-6 3H7Z',p.stone);path('M6 8l4-4 4 3-2 7-6 1Z',p.light)}
    else if(kind==='sound'){path('M3 9h3v7H3Zm4-4h3v15H7Zm4 3h3v9h-3Zm4-6h3v18h-3Z',p.gold)}
    else if(kind==='key'){path('M4 3h8l3 3v5l-3 3H9v6H6v-6l-2-3Zm3 3v4h5V6Z',p.gold);r(9,16,5,2,p.gold)}
    else if(kind==='book'||kind==='scroll'){path('M1 3l8 2 2 2 2-2 6-2v14l-7 2-2-2-2 2-7-2Z',p.gold);path('M3 5l6 2v9l-6-1Zm14 0-5 2v9l5-1Z',p.light);if(kind==='scroll')r(7,9,7,2,p.blue)}
    else if(kind==='heart'){path('M10 19 2 11Q-1 5 4 3q4-1 6 3 2-4 6-3 5 2 2 8Z',p.red);cross(5,6,p.white)}
    else if(kind==='lantern'){r(6,1,8,3,p.gold);path('M4 5h12l2 14H2Z',p.gold);r(7,7,6,9,'#ffb74c');r(9,8,2,7,p.white)}
    else if(kind==='wind'){path('M1 5h13q5 0 3-4l-2 2H1Zm2 5h13q5 0 3 5l-2-3H3Zm-2 5h10v3H1Z',p.light)}
    else if(kind==='bag'){path('M3 8h14l2 12H1Z','#98603a');path('M5 7q5-8 10 0Z',p.gold);r(8,11,4,3,p.light)}
    else if(kind==='water'){path('M10 1l7 10q4 8-7 9-11-1-7-9Z',p.blue);path('M4 14q3-4 6 0t6 0v3H4Z',p.light)}
    else if(kind==='music'){r(12,2,3,13,p.gold);path('M15 2l4 2v3l-4-1Z',p.gold);path('M4 14q0-3 5-3t5 3-5 4-5-4Z',p.blue)}
    else if(kind==='chain'){path('M3 2h7v4H6v5H3Zm7 7h7v9h-7v-4h4v-3h-4Zm-5 2h5v4H5Z',p.stone)}
    else if(kind==='gear'){path('M7 1h6l1 3 3 1v3l3 1v5l-3 1-1 3-3 1-1 2H7l-1-3-3-1-1-3-2-1V8l3-1 1-3 3-1Z',p.stone);r(7,7,6,6,p.gold)}
    else if(kind==='lightning'){path('M11 1H5L2 11h6L5 20l13-13h-6Z',p.gold)}
    else if(kind==='people'){for(const x of [1,8,15]){r(x,4,4,4,p.light);path(`M${x} 9h4l2 10H${x-2}Z`,p.green)}}
    else if(kind==='coin'){path('M5 2h10l4 4v9l-4 4H5l-4-4V6Z',p.gold);r(8,5,4,10,p.light)}
    else if(kind==='drum'){r(2,5,16,11,'#98603a');r(1,3,18,3,p.gold);r(1,16,18,3,p.gold);path('M3 7l4 7 3-7 3 7 4-7Z',p.light)}
    else if(kind==='star'){path('M10 1l2 6h7l-5 4 2 7-6-4-6 4 2-7-5-4h7Z',p.gold)}
    else if(kind==='flame'){path('M2 18l2-8 3 2 3-11 4 10 4-3 1 10Z',p.red);path('M6 18l4-9 4 9Z',p.gold)}
    else if(kind==='hammer'){r(9,7,3,13,'#98603a');path('M2 2h16v7H2Z',p.stone);r(4,3,12,2,p.light)}
    else if(kind==='spider'){r(6,7,8,8,p.dark);r(8,3,4,5,p.stone);path('M7 9 1 4v3l5 4Zm6 0 6-5v3l-5 4Zm-7 4-5 5v-3l5-4Zm8 0 5 5v-3l-5-4Z',p.stone)}
    else if(kind==='banner'){r(2,1,3,19,p.gold);path('M5 2h13v11l-5-2-4 3-4-2Z',p.blue)}
    else if(kind==='dragon'){path('M7 11 1 2l1 9-2 2 7 3Zm6 0 6-9-1 9 2 2-7 3Z',p.green);path('M7 7l3-5 4 5-1 10-3 3-3-3Z',p.green);r(8,8,2,2,p.gold)}
    else if(kind==='thread'){path('M9 1h2v19H9Z',p.gold);path('M3 7l7-4 7 4-7 7Z',p.light);r(3,16,14,2,p.blue)}
    else if(kind==='shell'){path('M2 15 5 5l8-4 5 5 1 8-5 5H7Z',p.light);path('M6 14l5-8 5 4-2 5-4 2-2-3 3-3',p.blue)}
    else if(kind==='crown'){path('M2 17 1 4l5 4 4-7 4 7 5-4-1 13Z',p.gold);r(4,13,12,3,p.blue)}
    else if(kind==='boat'){path('M1 12h18l-3 6H4Z','#98603a');r(9,2,2,10,p.gold);path('M11 3v8h6Z',p.light)}
    else if(kind==='potion'){r(7,1,6,5,p.gold);path('M6 6h8l4 5-2 8H4l-2-8Z',p.blue);path('M5 12q5-3 10 0v5H5Z',p.green)}
    a+='</g>';
   }
   icon(scene[0],10,10);icon(scene[1],34,10);
   return;
  }
  const wards={
   'Rift Spark':'Magic Missile','Sealflare':'Fireball','Glass Lightning':'Lightning Bolt',
   'Wardfall Burst':'Meteor Swarm','Veil of Stillness':'Sleep','Read the Fracture':'Arcane Insight',
   'Sever the Seal':'Disintegrate','Breachstorm':'Meteor Swarm','Lantern Blessing':'Bless',
   'Balm of the Road':'Cure Light Wounds','Sanctuary Chorus':'Mass Cure Wounds',
   'Cairnlight Rebuke':'Smite','Bell of Returning':'Mass Cure Wounds',
   'Wardkeeper Benediction':'Bless','Sun Through the Breach':'Turn Undead',
   'Bramble Snare':'Hold Person','Sap of Renewal':'Cure Serious Wounds',
   'Groveheart Growth':'Bless','Rootbound Surge':'Fireball','Rain on the Ruins':'Mass Cure Wounds',
   'Song of the Far Road':'Lantern Study','Courage in Chorus':'Bless',
   'Ballad of Awakening':'Potion of Speed','Echo of the Bell':'Arcane Insight',
   'Last Verse of Dawn':'Mass Cure Wounds','Flask of Mirefire':'Potion of Heroism',
   'Tonic of the Watch':'Potion of Heroism','Vial of Swiftstep':'Potion of Speed',
   'Bottled Riftlight':'Mana Potion','Mender’s Draught':'Potion of Healing'
  };
  const n=wards[c.name]||c.name;
  if(c.name==='Cinderwake'){
   path('M15 30l7-9-2-7 7 3 5-11 5 11 7-3-2 7 7 9Z',p.red);
   path('M23 29l3-9 4 3 3-9 4 9 4-3 2 9Z',p.gold);
   path('M28 31l4-7 5 7Z',p.white);
   path('M10 15h8v2h-8Zm-1 5h9v2H9Zm1 5h7v2h-7Z',p.light);
  }else if(c.name==='Mireward Renewal'){
   path('M32 5l8 9 4 9-4 8-8 4-8-4-4-8 4-9Z','#549985');
   path('M24 24q8-5 16 0v5l-8 4-8-4Z',p.blue);
   cross(28,13,p.white);
  }else if(c.name==='Bottled Riftlight'){
   r(28,5,8,4,p.gold);r(29,9,6,6,p.light);
   path('M28 14h8l8 9-4 12H24l-4-12Z','#438f82');
   path('M32 17l-5 8h4l-2 7 9-10h-4l2-5Z',p.white);
  }else if(n.startsWith('Potion')||n==='Mana Potion'){
   if(n==='Mana Potion'){
    r(28,5,8,4,p.gold);r(29,9,6,6,p.light);path('M29 14 19 24l4 10h18l4-10-10-10Z',p.blue);
    path('M25 25l7-7 7 7-7 7Z',p.white);r(24,22,2,3,p.light);
   }else if(n==='Potion of Healing'){
    r(29,6,6,4,p.gold);r(28,10,8,5,p.light);path('M28 15h8l6 6v11l-4 3H26l-4-3V21Z',p.red);
    path('M32 29l-7-6 2-4 5 3 5-3 2 4Z',p.white);
   }else if(n==='Potion of Heroism'){
    r(26,5,12,4,p.gold);r(28,9,8,5,p.light);path('M27 14h10l6 5-2 15H23l-2-15Z',p.gold);
    path('M25 20l7-4 7 4-2 8-5 4-5-4Z',p.red);r(31,20,2,8,p.white);
   }else{
    r(29,4,6,4,p.gold);r(29,8,6,6,p.light);path('M28 14h8l3 5v15H25V19Z',p.green);
    bolt(27,14,p.white);path('M15 22h7v2h-7Zm-3 5h10v2H12Zm30-5h7v2h-7Z',p.light);
   }
  }else if(n==='Wand of Lightning'){tool('wand',26);bolt(36,5,p.gold)}
  else if(/Lightning|Reprisal/.test(n)){bolt(19,5,p.gold);if(n==='Chain Lightning'||n==='Ashen Reprisal')bolt(39,13,n==='Ashen Reprisal'?p.red:p.blue)}
  else if(n==='Fireball'||n==='Meteor Swarm'||n==='Burning Hands'){
   const points=n==='Meteor Swarm'?[[18,16],[34,8],[42,25]]:[[32,23]];
   for(const [x,y] of points){path(`M${x-6} ${y+7}l-3-7 14-14-4 14 2 7Z`,p.red);r(x-4,y-3,8,9,p.gold);r(x-2,y,4,4,p.white)}
   if(n==='Burning Hands'){r(17,24,10,9,shade);r(38,24,10,9,shade)}
  }else if(n==='Cone of Cold'){path('M16 20 47 5v30Z',p.blue);for(let i=0;i<3;i++){cross(29+i*6,11+i*4,p.white)}}
  else if(n==='Sleep'){path('M34 5h10L32 20h12v3H27v-3L39 8H34Z',p.blue);r(19,27,22,6,p.light)}
  else if(n==='Hold Person'){r(27,12,10,10,shade);r(25,23,14,12,col);for(let i=0;i<5;i++)r(18+i*6,7,3,28,p.stone)}
  else if(/Insight|Study/.test(n)){r(18,13,28,20,p.gold);r(20,15,11,16,p.light);r(33,15,11,16,p.white);for(let i=0;i<3;i++)r(22,18+i*4,6,1,p.blue);if(n==='Lantern Study')tool('lantern',49);else r(29,6,7,5,p.blue)}
  else if(n==='Magic Missile'){for(let i=0;i<3;i++){r(18+i*9,8+i*7,12,3,p.blue);r(28+i*9,7+i*7,4,5,p.white)}}
  else if(n==='Disintegrate'){r(17,18,27,3,p.green);for(let i=0;i<8;i++)r(41+(i*3)%11,8+i*3,2,2,p.green)}
  else{
   if(n==='Cure Light Wounds'){
    path('M13 28l7-7 8 4 4 6-7 3-5-4-5 3Zm38 0-7-7-8 4-4 6 7 3 5-4 5 3Z',shade);
    cross(28,9,p.green);r(19,11,3,3,p.white);r(42,14,3,3,p.white);
   }else if(n==='Cure Serious Wounds'){
    path('M14 30l8-8 6 3 4 5 4-5 6-3 8 8-5 4-6-4-7 5-7-5-6 4Z',shade);
    path('M32 8l-7-4-6 5 2 8 11 8 11-8 2-8-6-5Z',p.red);cross(28,8,p.white);
   }else if(n==='Mass Cure Wounds'){
    for(const x of [18,30,42]){r(x,18,5,5,shade);path(`M${x-2} 25h9l2 9H${x-4}Z`,p.green)}
    cross(27,4,p.white);r(18,12,2,2,p.gold);r(45,12,2,2,p.gold);
   }else if(n==='Turn Undead'){
    path('M16 16l3-7h10l3 7-3 8H19Z',p.light);r(19,15,3,3,p.ink);r(25,15,3,3,p.ink);r(20,22,8,2,p.dark);
    bolt(36,5,p.gold);path('M15 29h15v3H15Z',p.stone);
   }else if(n==='Bless'){
    path('M17 13l5-6 10-3 10 3 5 6-4 2-3-4-8-2-8 2-3 4Z',p.gold);
    path('M26 27l-5-8 4-3 7 5 7-5 4 3-5 8-6 6Z',shade);cross(28,12,p.white);
   }else if(n==='Smite'){
    bolt(15,4,p.gold);tool('sword',42);path('M32 28l6-3-2 5 7 2-8 2Z',p.white);
   }else if(n==='Emberwatch Vigil'){
    tool('lantern',18);tool('lantern',45);path('M24 33l8-15 8 15Z',p.red);path('M29 33l3-9 4 9Z',p.gold);
   }else if(n==='Hearthward Prayer'){
    path('M14 20 32 5l18 15-3 3-3-2v14H20V21l-3 2Z',p.red);
    r(23,20,18,15,'#af764e');r(28,24,8,11,p.dark);path('M30 33l2-7 3 7Z',p.gold);
   }
  }
 }
 function gear(){
  const eventItems={
   'Gatewatch Lantern':'lantern','Envoy’s Thornring':'ring','Neris’s Lens':'lens',
   'Wyrmkeeper Scale':'scale','Ravel’s Handbell':'bell','Waystone Hammer':'hammer',
   'Tamsin’s Keyring':'key','Archive Docket':'book','Mara’s Hooded Lamp':'lamp',
   'Silent Vaultblade':'blade','Ilyra’s Rootstaff':'staff','Mirewater Flask':'flask',
   'Orin’s Songbook':'songbook','Broken Oathblade':'brokenblade','Reforging Wrench':'wrench',
   'Stonebreaker Wedge':'wedge','Magister’s Key':'key','Glasswind Charm':'charm',
   'Herald’s Feather':'feather','First Warden’s Signet':'ring','Nim’s Coinpouch':'pouch',
   'Company Standard':'banner','Gutterband Drum':'drum','Apprentice’s Grimoire':'grimoire',
   'Confessor’s Censer':'censer','Warchief’s Horn':'horn','Cairn-King’s Maul':'maul',
   'Spiderthrone Key':'key','Cogwright Regulator':'regulator','Marshal’s Shield':'shield',
   'Broodscale Mantle':'mantle','Duskward Buckler':'buckler','Weaver’s Spindle':'spindle',
   'Champion’s Broken Crown':'broken-crown','Quellon’s Docket':'book','Tidecaller’s Conch':'conch',
   'Queen’s Thorncrown':'thorn-crown','Antlered Horn':'horn','Herald’s Crown':'crown',
   'Undying Crown':'crown','Mothfire Lantern':'moth-lantern','Smuggler’s Satchel':'satchel',
   'Cairnroad Kit':'kit','Reedbound Flute':'flute','Researcher’s Lens':'lens',
   'Gloamreef Harpoon':'harpoon','Shardclaw Mantle':'mantle','Farseeing Lens':'lens',
   'Elder’s Root Pendant':'charm','Accord Waymark':'waymark'
  };
  const subject=eventItems[c.name];
  if(subject){
   if(['lantern','lamp','moth-lantern'].includes(subject)){
    r(25,6,14,3,p.gold);r(28,3,8,3,p.stone);
    path('M24 10h16l3 21H21Z',p.gold);path('M27 13h10v15H27Z','#ffb74c');
    r(31,15,2,11,p.white);
    if(subject==='lamp')path('M20 11l4-7h16l4 7Z',p.dark);
    if(subject==='moth-lantern')path('M22 18 12 10l3 12 7 3Zm20 0 10-8-3 12-7 3Z',p.blue);
   }else if(subject==='lens'){
    if(c.name==='Neris’s Lens'){
     path('M15 17l5-9 12-5 12 5 5 9-5 10-12 5-12-5Z',p.gold);
     path('M22 17l4-6 6-2 6 2 4 6-4 6-6 2-6-2Z',p.blue);cross(28,12,p.white);
     path('M31 2h2v5h-2Zm0 26h2v7h-2ZM12 16h6v2h-6Zm34 0h6v2h-6Z',p.stone);
    }else if(c.name==='Researcher’s Lens'){
     path('M23 7l7-4 10 4 4 9-4 8-10 3-7-4-3-7Z',p.gold);
     path('M26 10l6-3 6 3 2 6-3 6-7 1-5-5Z',p.blue);bolt(27,8,p.white);
     path('M30 26h4v4l8 5h-5l-5-3-5 3h-5l8-5Z',p.stone);
    }else{
     path('M14 19l10-10h16l10 10-10 10H24Z',p.gold);
     path('M19 19l8-6h10l8 6-8 6H27Z',p.light);r(28,13,8,12,p.blue);r(31,15,2,8,p.dark);
     path('M32 29v5m-6 0h12',p.gold);
    }
   }else if(subject==='key'){
    path('M20 8h12l4 4v7l-4 4h-4v9h5v3h-9V23l-4-4Zm4 4v6h8v-6Z',p.gold);
    if(c.name==='Tamsin’s Keyring')path('M36 8h8l4 5-4 5h-7v-3h5l2-2-2-2h-6Z',p.stone);
    else if(c.name==='Spiderthrone Key')path('M17 7l-5-3 2 7-5 3 7 1Zm20 0 5-3-2 7 5 3-7 1Z',p.dark);
    else r(25,26,10,2,p.blue);
   }else if(['ring','crown','broken-crown','thorn-crown'].includes(subject)){
    if(subject==='ring'){
     path('M24 13h16l5 5v10l-5 6H24l-5-6V18Zm4 5-3 3v5l3 3h8l3-3v-5l-3-3Z',p.gold);
     if(c.name==='Envoy’s Thornring')path('M21 12l-5-6 8 3 3-6 5 5 5-5 3 6 8-3-5 6Z',p.green);
     else path('M28 9l4-5 4 5-4 5Z',p.blue);
    }else if(subject==='broken-crown'){
     path('M17 29l-2-17 8 5 5-11 3 12-3 4 2 7Z',p.gold);
     path('M33 21l4-7 9-5-3 20h-8l-3-4Z',p.gold);path('M29 17l-2 7 3-2-1 7',p.dark);
    }else if(c.name==='Herald’s Crown'){
     path('M19 30l-3-17 8 4 8-14 8 14 8-4-3 17Z',p.gold);
     path('M32 6l-4 12h8Z',p.blue);path('M14 8l-3-5m39 5 3-5M31 3V1',p.light);
    }else if(c.name==='Undying Crown'){
     path('M20 30l-4-17 9 4 7-11 7 11 9-4-4 17Z',p.gold);
     path('M26 19h12v8l-6 4-6-4Z',p.light);r(28,21,3,3,p.dark);r(34,21,3,3,p.dark);
     path('M18 11l-5-6 2 9Zm28 0 5-6-2 9Z',p.dark);
    }else{
     path('M20 29l-4-19 9 6 7-11 7 11 9-6-4 19Z',subject==='thorn-crown'?p.green:p.gold);
     if(subject==='thorn-crown')path('M20 10l-5-6 8 3 3-5 3 8Zm24 0 5-6-8 3-3-5-3 8Z',p.green);
    }
   }else if(['book','songbook','grimoire'].includes(subject)){
    if(subject==='songbook'){
     path('M20 7l20-2 5 3v25l-20 2-5-3Z',p.blue);path('M24 10l17-2v23l-17 2Z',p.light);
     path('M32 13v13l-4 2-3-2 3-3 2 1V13Z',p.gold);r(45,5,2,8,p.gold);r(42,11,5,3,p.gold);
    }else if(subject==='grimoire'){
     path('M18 10l6-5 20 2v26l-20 2-6-4Z',p.dark);path('M22 10l18 1v20l-18 1Z',p.stone);
     path('M26 21l6-6 6 6-6 6Z',p.red);r(17,15,4,3,p.gold);r(17,25,4,3,p.gold);
    }else if(c.name==='Quellon’s Docket'){
     path('M19 8q-5 0-5 4v3h5v15q0 4 5 4h22v-4h-3V12q0-4-5-4Z',p.light);
     path('M22 14h16v2H22Zm0 5h13v2H22Zm0 5h15v2H22Z',p.blue);path('M45 8l7-5-3 10-5 7-2-2Z',p.gold);
    }else{
     path('M17 10l13 3 3 3 3-3 11-3v22l-12 3-3-2-3 2-12-3Z',p.gold);
     path('M20 13l9 2 2 2v14l-11-2Zm24 0-9 2-2 2v14l11-2Z',p.light);
     r(22,18,6,1,p.dark);r(35,18,6,1,p.dark);r(13,14,4,4,p.blue);r(13,22,4,4,p.red);r(13,29,4,4,p.green);
    }
   }else if(['scale','shield','buckler','mantle'].includes(subject)){
    if(subject==='mantle'){
     if(c.name==='Broodscale Mantle')path('M25 8h14l4-5 7 11-5 4 5 16H14l5-16-5-4 7-11Z','#9b4e45');
     else path('M24 8h16l4-6 3 8 6 8-6 3 2 13H15l2-13-6-3 6-8 3-8Z','#667b67');
     for(let y=13;y<30;y+=6)for(let x=23;x<41;x+=6)path(`M${x} ${y}h5l-2 4Z`,p.light);
    }else if(subject==='buckler'){
     path('M32 5l9 4 5 10-5 10-9 5-9-5-5-10 5-10Z',p.dark);
     path('M34 10l-7 3-3 6 3 7 7 3-4-6 1-7Z',p.gold);r(39,12,2,2,p.white);
    }else{
     path('M21 8l11-4 11 4v15l-4 8-7 5-7-5-4-8Z',p.stone);
     path('M25 12l7-3 7 3v10l-3 6-4 3-4-3-3-6Z',subject==='scale'?'#a9534a':p.blue);
     if(subject==='scale')for(let y=15;y<26;y+=5)path(`M27 ${y}h10l-5 4Z`,p.gold);
     else cross(28,15,p.gold);
    }
   }else if(['hammer','maul','wrench','wedge','blade','brokenblade','staff','harpoon'].includes(subject)){
    if(subject==='staff'||subject==='harpoon'){
     r(30,10,4,26,'#98603a');path(subject==='harpoon'?'M32 3l5 9-5 4-5-4Zm5 8 5-3-3 8-4 2Z':'M32 12q-10-2-8-8l5 4 3-5 3 5 5-4q2 6-8 8Z',subject==='staff'?p.green:p.light);
    }else if(subject==='blade'||subject==='brokenblade'){
     path(subject==='blade'?'M17 9l8-3 17 13 1 6-7 1-11-11Z':'M31 8l5-4v10l-3 2 3 3v6l-4 3-4-3V12Z',p.light);
     r(24,26,16,3,p.gold);r(30,29,4,6,p.dark);
    }else if(subject==='wedge'){
     path('M16 31 39 5l8 7-22 23Z',p.stone);path('M20 30 39 9l3 3-19 20Z',p.light);
    }else{
     r(30,13,4,22,'#98603a');
     if(subject==='wrench')path('M25 6l-3-4 7 2 3 5 3-5 7-2-3 4 2 7-9 5-9-5Z',p.stone);
     else if(subject==='maul')path('M15 9l8-6 9 4 9-4 8 6-3 12-8-3-6 4-6-4-8 3Z',p.dark);
     else path('M19 6h26l2 9-6 5H23l-6-5Z',p.stone);
     r(24,8,16,3,p.light);
    }
   }else if(subject==='kit'){
    path('M17 15h30v19H17Z',p.green);path('M24 15v-5h16v5h-3v-2H27v2Z',p.gold);cross(28,20,p.white);
   }else if(['pouch','satchel'].includes(subject)){
    path('M21 16h22l3 18H18Z',subject==='kit'?p.green:'#98603a');
    path('M23 14h18l2 7H21Z',p.gold);r(30,19,4,5,p.light);
    if(subject==='satchel')path('M24 14q8-11 16 0',p.dark);
   }else if(['flute','horn','conch','bell','drum','spindle'].includes(subject)){
    if(subject==='flute'){path('M16 28 42 7l4 4-26 21Z',p.gold);for(let i=0;i<4;i++)r(24+i*4,24-i*3,2,2,p.dark)}
    else if(subject==='bell'){path('M27 9h10v5l5 14H22l5-14Z',p.gold);r(30,5,4,5,p.stone);r(30,29,4,4,p.light)}
    else if(subject==='drum'){r(20,14,24,17,'#98603a');r(18,12,28,4,p.gold);r(18,30,28,4,p.gold);path('M22 17l5 11 5-11 5 11 5-11Z',p.light)}
    else if(subject==='spindle'){path('M31 4h3v27h-3Z',p.gold);path('M21 15l11-5 11 5-11 10Z',p.light);path('M23 17l18 5m-18 0 18-5',p.blue)}
    else if(subject==='conch'){path('M17 25l5-12 12-6 13 5 4 12-8 9H27Z',p.light);path('M25 23l8-10 10 4-2 9-7 4-5-3 3-5',p.blue)}
    else if(c.name==='Antlered Horn'){path('M16 26q14 4 24-12l8 4q-12 19-30 15Z',p.gold);path('M40 14l-4-9 3 3 2-6 2 7 5-5-2 9Z',p.green)}
    else{path('M14 24q14 7 24-11l10 2q-10 23-32 19Z',p.gold);path('M38 12l8-4 4 9-7 3Z',p.stone);r(20,28,4,3,p.red)}
   }else if(subject==='feather'){
    path('M18 32Q18 12 45 4q-2 22-27 28Z',p.light);path('M17 35 42 9 27 24Z',p.blue);
   }else if(subject==='banner'||subject==='waymark'){
    r(20,5,3,30,p.gold);path(subject==='banner'?'M23 7h22v17l-7-3-7 5-8-4Z':'M23 10h20l6 5-6 5H23Z',p.blue);cross(29,10,p.light);
   }else if(subject==='flask'){
    r(28,7,8,7,p.gold);path('M28 14h8l7 9-3 11H24l-3-11Z',p.green);path('M25 26q7-4 14 0v5H25Z',p.blue);
   }else if(subject==='censer'){
    path('M32 4v10m-8-5 4 7m12-7-4 7',p.gold);path('M22 18h20l-3 13-7 4-7-4Z',p.stone);r(25,20,14,3,p.gold);
   }else if(subject==='regulator'){
    path('M26 5h12l2 5 5 2v12l-5 2-2 7H26l-2-7-5-2V12l5-2Z',p.stone);r(27,13,10,10,p.gold);r(30,16,4,4,p.blue);
   }else{
    path('M24 6v8l8 6 8-6V6h-3v6l-5 4-5-4V6Z',p.gold);
    path('M25 22l7-5 7 5-2 10-5 4-5-4Z',subject==='charm'?p.green:p.blue);
    if(c.name==='Elder’s Root Pendant')path('M32 20v13m-5-9 5 4 5-4',p.gold);
   }
   return;
  }
  const wards={
   'Wardroad Blade':'Long Sword','Thornwood Spear':'Spear','Sealbreaker Axe':'Halberd',
   'Riftglass Knife':'Assassin Knife','Mirefang Dagger':'Poisoned Dagger',
   'Longwatch Bow':'Longbow','Cairnwarden Hammer':'War Hammer','Briarhook Staff':'Halberd',
   'Duskfang Twinblades':'Twin Axes','Sword of the Broken Seal':'Vorpal Blade',
   'Wardroad Cloak':'Leather Armor','Oakbound Buckler':'Buckler','Scale of the Marsh':'Dragonscale Mail',
   'Breachwatch Mail':'Chain Mail','Thornmantle':'Spiked Mail','Lanternward Robe':'Warding Robes',
   'Cairnplate':'Plate Armor','Runeshell Guard':'Shield','Shield of the Last Gate':'Tower Shield',
   'Breachwyrm Scale':'Dragonscale Mail','Lantern of Farseeing':'Eye of Keenness',
   'Rootbound Charm':'Amulet of Health','Wayfinder Boots':'Boots of Speed',
   'Bellkeeper’s Token':'Deep Anvil Charm','Wildsong Flute':'Staff of Striking',
   'Wispglass Amulet':'Amulet of Warding','Riftstrider Sandals':'Winged Boots',
   'Thornheart Pendant':'Amulet of Health','Ring of Old Roots':'Ring of Regeneration',
   'Seal of the Green Court':'Amulet of Warding'
  };
  const n=wards[c.name]||c.name;
  if(c.slot==='P'){
   if(c.name==='Wardroad Blade'){
    path('M32 3l5 8-2 14-3 3-3-3-2-14Z',p.light);
    path('M32 6v19l3-3 1-11Z',p.blue);path('M22 25l10 3 10-3-2 5H24Z',p.gold);
    r(30,30,4,5,p.dark);r(30,14,4,4,p.gold);
   }else if(c.name==='Thornwood Spear'){
    r(30,12,4,24,'#83573d');path('M32 2l5 9-5 5-5-5Z',p.light);
    path('M31 19l-7-5 2 7 5 3Zm2 7 7-5-2 7-5 3Z',p.green);
   }else if(c.name==='Sealbreaker Axe'){
    r(30,11,4,25,'#83573d');
    path('M31 10 16 6l3 9-3 8 15-5Zm2 0 15-4-3 9 3 8-15-5Z',p.stone);
    path('M20 9l8 3v5l-8 3 2-5Zm24 0-8 3v5l8 3-2-5Z',p.light);r(30,11,4,5,p.blue);
   }else if(c.name==='Riftglass Knife'){
    path('M18 9l8-2 19 13-2 6-7-1-12-11Z',p.blue);
    path('M21 10l5-1 16 11-13-7Z',p.white);r(40,25,4,9,p.dark);
   }else if(c.name==='Mirefang Dagger'){
    path('M32 5l5 7-2 12-3 4-4-4-1-12Z',p.green);
    path('M29 12l3 4 3-4-3 12Z',p.light);path('M23 25h18v3H23Z',p.gold);r(30,28,4,7,p.dark);
    path('M41 14l3 5-3 3-3-3Z',p.green);
   }else if(c.name==='Longwatch Bow'){
    path('M18 5q20 13 0 30l4-10V15Z','#75513c');path('M18 5l12 15-12 15 9-15Z',p.light);
    path('M13 18h28l7 2-7 2H13Z',p.gold);path('M18 5l-4 5 6-2Zm0 30-4-5 6 2Z',p.green);
   }else if(c.name==='Cairnwarden Hammer'){
    r(30,16,4,19,'#83573d');path('M15 12l6-8 13 2 5 4 10-3-4 12-9 3-17-2Z',p.stone);
    path('M21 9l7-2 4 4-5 5-8-1Z',p.light);path('M37 12l5-2-2 6-4 1Z',p.blue);
   }else if(c.name==='Sword of the Broken Seal'){
    path('M32 2l6 8-3 5 4 4-5 8-2 2-2-2-5-8 4-4-3-5Z',p.blue);
    path('M32 5l2 8-3 3 4 4-3 6-3-6 4-4-3-3Z',p.white);
    path('M17 25l10 1 5 3 5-3 10-1-4 6H21Z',p.gold);r(30,30,4,5,p.dark);
   }else if(c.name==='Cinderthorn Spear'){
    r(30,12,4,24,'#83573d');path('M32 2l6 10-6 5-6-5Z',p.red);
    path('M30 7l2-4 3 8-3 3-3-3Z',p.gold);
    path('M30 21l-5-4 2 8 3 2Zm4 5 5-4-2 8-3 2Z',p.green);
   }else if(c.name==='Briarhook Staff'){
    path('M29 12h4v23h-4Z','#83573d');
    path('M31 14Q20 11 22 5l5-3-1 5 5 3 5-3-1-5 5 3q2 6-9 9Z',p.green);
    path('M31 12 27 6l4 2 4-2Z',p.gold);
   }else if(c.name==='Duskfang Twinblades'){
    for(const x of [23,39]){path(`M${x} 4l3 6-1 14-2 3-2-3-1-14Z`,p.light);r(x-4,25,9,2,p.blue);r(x-1,27,3,8,p.dark)}
    path('M28 8l4-4 4 4-4 4Z',p.red);
   }else if(n==='Dagger'||n==='Poisoned Dagger'){
    path('M30 7l4 4 2 12-4 5-4-5 1-12Z',n==='Poisoned Dagger'?p.green:p.light);
    path('M25 25h14v3H25Z',p.gold);r(30,28,4,7,'#83573d');r(29,34,6,2,p.gold);
    if(n==='Poisoned Dagger'){path('M38 12l3 5-3 3-2-3Z',p.green);r(41,23,2,3,p.green)}
   }else if(n==='Assassin Knife'){
    path('M18 10l8-3 15 11 2 6-7 1-10-10Z',p.stone);path('M20 10l7-1 13 10-12-6Z',p.light);
    path('M37 24l5-3 5 8-4 3Z',p.dark);r(43,30,4,3,p.gold);
   }else if(n==='Club'){
    path('M24 7l11-2 4 11-4 8-2 11-5-1 2-12-7-5Z','#98603a');
    r(26,9,2,9,p.gold);r(31,13,2,7,p.gold);path('M29 27l5 1-1 3-5-1Z',p.light);
   }else if(n==='Spear'||n==='Halberd'){
    path('M30 12h3v24h-3Z','#98603a');path('M31 2l5 9-4 4-4-4Z',p.light);
    if(n==='Halberd'){path('M33 10l12-3-3 8-9 5Z',p.stone);path('M42 8l-1 5-7 3Z',p.light);path('M29 14l-6-4 2 7 4 2Z',p.stone)}
   }else if(n==='Longbow'){
    path('M22 4q20 13 0 32l3-10V14Z','#b88b4d');path('M22 4l10 16-10 16 8-16Z',p.light);
    r(20,19,25,1,p.white);path('M45 17l5 3-5 3Z',p.stone);path('M20 18l-4-2 2 4-2 4 4-3Z',p.red);
   }else if(n==='War Hammer'){
    path('M30 15h4v21h-4Z','#83573d');path('M18 6h25l3 6-5 7H20l-4-6Z',p.stone);
    path('M20 8h20v4H20Z',p.light);r(30,14,4,4,p.gold);r(29,33,6,3,p.gold);
   }else if(n==='Twin Axes'){
    path('M22 13h3v23h-3Zm16 0h3v23h-3Z','#83573d');
    path('M23 8 12 5l3 8-3 8 11-4Zm17 0 11-3-3 8 3 8-11-4Z',p.stone);
    path('M13 6l4 7-4 7 7-4v-7Zm37 0-4 7 4 7-7-4V9Z',p.light);
   }else if(n==='Rapier'){
    path('M31 3l2 19-1 4-2-4Z',p.white);path('M25 23q7 9 14 0l-2 6-5 3-5-3Z',p.gold);r(30,29,4,6,p.dark);
   }else if(n==='Long Sword'){
    path('M32 3l4 7v15l-4 3-4-3V10Z',p.light);path('M32 6v20l3-2V10Z',p.stone);
    path('M23 26h18v3H23Z',p.gold);r(30,29,4,6,'#83573d');r(29,34,6,2,p.gold);
   }else if(n==='Vampiric Blade'){
    path('M32 3l7 8-3 13-4 4-4-4-3-13Z','#a33d4b');path('M32 7l3 5-3 13-3-13Z',p.light);
    path('M20 24l8 3 4-2 4 2 8-3-3 6-9 2-9-2Z',p.dark);r(30,30,4,5,p.red);
   }else if(n==='Flame Tongue'){
    path('M26 26l-6-5 4-1-2-8 6 4 4-12 4 12 6-4-2 8 4 1-6 5Z',p.red);
    path('M27 24l-3-6 4 2 4-12 4 12 4-2-3 6Z',p.gold);
    path('M32 4l3 6v14l-3 3-3-3V10Z',p.light);path('M32 7v17l2-2V11Z',p.white);
    path('M23 26h18v3H23Z',p.stone);r(30,29,4,6,'#83573d');r(29,34,6,2,p.gold);
   }else if(n==='Vorpal Blade'){
    path('M32 2l6 8-1 13-5 5-5-5-1-13Z',p.blue);path('M32 4l2 19-2 3-2-3Z',p.white);
    path('M21 25l8 3h6l8-3-3 5H24Z',p.gold);r(30,30,4,5,p.dark);r(20,10,2,2,p.blue);r(42,17,2,2,p.blue);
   }
  }else if(c.slot==='A'){
   if(c.name==='Wardroad Cloak'){
    path('M24 7h16l10 28H14Z','#526d5b');path('M26 8h12l3 8-9 5-9-5Z',p.dark);
    path('M30 20h4v11h-4Z',p.gold);path('M26 25l6-4 6 4-6 5Z',p.blue);
   }else if(c.name==='Lanternward Robe'){
    path('M27 5h10l4 4 9 8-4 4-5-3 5 17H18l5-17-5 3-4-4 9-8Z','#586b89');
    path('M27 9l5 6 5-6 2 17 3 9H22l3-9Z','#93a8ba');r(28,21,8,10,p.gold);r(30,23,4,6,p.white);
   }else if(c.name==='Shield of the Last Gate'){
    path('M18 8l14-5 14 5v21l-14 7-14-7Z',p.stone);path('M21 10l11-4 11 4v17l-11 5-11-5Z',p.blue);
    path('M25 27V15l7-5 7 5v12h-4v-8h-6v8Z',p.gold);path('M15 12l-4 5 4 5Zm34 0 4 5-4 5Z',p.light);
   }else if(c.name==='Runeshell Guard'){
    path('M24 6h16l7 8v12l-7 8H24l-7-8V14Z',p.stone);path('M25 9h14l5 7v8l-5 7H25l-5-7v-8Z',p.blue);
    path('M32 11l5 5-2 7-6 3-4-6 2-6Z',p.gold);r(30,17,4,4,p.white);
   }else if(c.name==='Breachwyrm Scale'){
    path('M24 8h16l7-5 5 13-7 5v13H19V21l-7-5 5-13Z','#784e4e');
    path('M22 18l10-5 10 5v12l-10 4-10-4Z','#a96855');for(let y=18;y<30;y+=5)for(let x=25;x<40;x+=5)path(`M${x} ${y}h4l-2 4Z`,p.gold);
    path('M17 8l5 8-6-2Zm30 0-5 8 6-2Z',p.light);
   }else if(c.name==='Scale of the Marsh'){
    path('M26 6h12l10 9-5 5-2 14H23l-2-14-5-5Z','#557d67');
    path('M24 14l8-5 8 5v16l-8 4-8-4Z','#91aa78');for(let y=17;y<30;y+=5)path(`M26 ${y}h12l-6 4Z`,p.green);
    path('M20 20l-7-4 3 8 5 2Zm24 0 7-4-3 8-5 2Z',p.green);
   }else if(c.name==='Thornmantle'){
    path('M24 8h16l8 7-4 6 5 13H15l5-13-4-6Z','#56735a');
    path('M19 16l-5-8 8 4 3-8 4 8h6l4-8 3 8 8-4-5 8Z',p.green);
    path('M26 18l6 4 6-4-2 13h-8Z',p.stone);path('M19 27l-6-4 3 7Zm26 0 6-4-3 7Z',p.green);
   }else if(c.name==='Cairnplate'){
    path('M25 7h14l5-5 6 10-4 8-4-3v14l-10 5-10-5V17l-4 3-4-8 6-10Z',p.stone);
    path('M25 14l7-5 7 5v12l-7 5-7-5Z',p.light);path('M31 11l-3 8 4 2-2 7 6-10-4-2 2-5Z',p.blue);
   }else if(c.name==='Breachwatch Mail'){
    path('M23 8l9-4 9 4 8 8-5 5-3-3 2 15-11 3-11-3 2-15-3 3-5-5Z',p.stone);
    path('M27 9l5 5 5-5-1 6h-8Z',p.dark);for(let y=17;y<31;y+=4)for(let x=26;x<39;x+=4)r(x,y,2,2,p.light);
    path('M21 27l7-3-2 3 5 1-6 3Z',p.gold);
   }else if(c.name==='Oakbound Buckler'){
    path('M27 8h10l7 7v11l-7 7H27l-7-7V15Z','#83573d');
    path('M29 12h6l5 5v7l-5 5h-6l-5-5v-7Z',p.green);
    path('M31 14h2v13h-2Zm1 5-5-4v3l5 4 5-4v-3Z',p.gold);
   }else if(n==='Shield'){
    path('M21 9l11-4 11 4v13l-4 8-7 5-7-5-4-8Z',p.stone);path('M24 11l8-3 8 3v10l-3 6-5 4-5-4-3-6Z',col);cross(28,15,p.gold);
   }else if(n==='Buckler'){
    path('M27 10h10l6 6v9l-6 6H27l-6-6v-9Z','#9a7953');path('M29 13h6l5 5v5l-5 5h-6l-5-5v-5Z',p.stone);r(29,17,6,7,p.gold);
   }else if(n==='Tower Shield'){
    path('M19 5h26v27l-13 4-13-4Z',p.stone);path('M22 8h20v22l-10 3-10-3Z',col);r(30,9,4,22,p.gold);path('M24 19h16v3H24Z',p.gold);
   }
   else{
    if(n==='Leather Armor'){
     path('M25 7h14l7 7-5 5-1 16H24l-1-16-5-5Z','#98603a');path('M25 11l7 5 7-5-2 17H27Z','#c28a55');r(25,27,14,3,p.gold);
    }else if(n==='Warding Robes'){
     path('M25 7h14l8 8-4 5-4-4 7 19H18l7-19-4 4-4-5Z','#63528d');
     path('M26 10l6 7 6-7-2 14 5 11H23l5-11Z','#9279ad');cross(28,19,p.gold);
    }else if(n==='Plate Armor'){
     path('M25 6h14l8 5-3 10-4-3v12l-8 5-8-5V18l-4 3-3-10Z',p.stone);
     path('M26 10h12l3 5-2 10-7 4-7-4-2-10Z',p.light);r(30,11,4,17,p.gold);
     path('M17 11l6-3 3 6-5 6-4-2Zm30 0-6-3-3 6 5 6 4-2Z',p.stone);
    }else if(n==='Dragonscale Mail'){
     path('M23 7h18l8 8-5 6-3-3v16H23V18l-3 3-5-6Z','#993f3a');
     for(let y=12;y<31;y+=5)for(let x=25;x<40;x+=5)path(`M${x} ${y}h4l-2 4Z`,y%2?p.gold:'#df7657');
     path('M17 12l5-8 3 9-4 5Zm30 0-5-8-3 9 4 5Z',p.gold);
    }else if(n==='Mithril Shirt'){
     path('M26 7h12l10 5-3 5-5-2v12l3 5-6 3-5-3-5 3-6-3 3-5V15l-5 2-3-5Z','#b9d1df');
     path('M26 8l6 5 6-5-2 8h-8Z',p.blue);
     path('M24 28l8 3 8-3 2 4-5 2-5-3-5 3-5-2Z',p.white);
     for(let y=17;y<27;y+=4)for(let x=27;x<38;x+=4)r(x,y,2,2,p.white);
    }else{
     const spiked=n==='Spiked Mail';
     path('M23 8h18l8 8-5 6-3-3v15H23V19l-3 3-5-6Z',p.stone);
     for(let y=13;y<31;y+=4)for(let x=26;x<39;x+=4)r(x,y,2,2,p.light);
     if(spiked){for(let x=19;x<46;x+=6)path(`M${x} 15l2-8 3 8Z`,p.light);r(27,25,10,3,p.red)}
    }
   }
  }else if(c.name==='Rootbound Charm'){
   path('M23 4v8l9 9 9-9V4h-3v7l-6 6-6-6V4Z',p.gold);
   path('M32 19l8 5-3 9-5 3-5-3-3-9Z',p.green);path('M32 22v11m-5-8 5 4 5-4',p.gold);
   path('M26 20l-7-5 3 8 5 3Zm12 0 7-5-3 8-5 3Z',p.green);
  }else if(c.name==='Riftstrider Sandals'){
   path('M18 25l7-7 13 1 6 8-3 6H20Z','#a8784f');path('M22 23l8 5 8-6-2 7h-8Z',p.gold);
   path('M17 18l-6-5 2 7 5 3Zm28 3 7-5-3 8-5 2Z',p.light);r(31,13,3,7,p.blue);
  }else if(c.name==='Ring of Old Roots'){
   path('M23 14l9-6 9 6 4 8-4 9-9 4-9-4-4-9Zm4 5-3 4 3 5 5 3 5-3 3-5-3-4-5-3Z',p.gold);
   path('M24 15l-8-9 9 5 3-8 4 7 5-7 3 8 8-5-7 9Z',p.green);path('M20 27l-7-3 4 8 5-1Zm24 0 7-3-4 8-5-1Z',p.green);
  }else if(c.name==='Lantern of Farseeing'){
   r(26,5,12,3,p.gold);r(29,2,6,3,p.stone);path('M24 9h16l3 24H21Z',p.gold);
   r(27,12,10,17,p.blue);path('M27 20l5-4 5 4-5 4Z',p.white);r(31,18,2,5,p.dark);
  }else if(c.name==='Bellkeeper’s Token'){
   path('M27 9h10v5l5 14H22l5-14Z',p.gold);r(30,5,4,5,p.stone);r(30,29,4,4,p.light);
   path('M17 18l-3 3 3 3m30-6 3 3-3 3',p.blue);
  }else if(c.name==='Emberveil Pendant'){
   path('M23 6v8l9 7 9-7V6h-3v6l-6 5-6-5V6Z',p.gold);
   path('M24 24l8-6 8 6-2 8-6 4-6-4Z','#984e54');
   path('M28 30l4-9 4 9-4 3Z',p.gold);
  }else if(c.name==='Wildsong Flute'){
   path('M16 28 42 7l4 4-26 21Z','#b88b4d');
   path('M18 28 43 9l2 2-25 19Z',p.gold);
   for(let i=0;i<4;i++)r(24+i*4,24-i*3,2,2,p.dark);
   path('M15 13h3v7h-3zm3 0 4 2v3l-4-1zm26 9h3v7h-3zm3 0 4 2v3l-4-1Z',p.green);
  }else if(/Boots/.test(n)){r(21,14,8,19,p.gold);r(35,14,8,19,p.gold);r(17,28,12,6,col);r(35,28,12,6,col);if(n==='Winged Boots'){path('M21 19 12 9v13l9 5Zm22 0 9-10v13l-9 5Z',p.light)}else bolt(28,5,p.blue)}
  else if(n==='Ring of Protection'){
   path('M20 14l12-5 12 5v13l-12 9-12-9Zm5 3v8l7 6 7-6v-8l-7-3Z',p.gold);
   path('M27 8l5-5 5 5-5 7Z',p.blue);path('M32 5v8l3-5Z',p.white);
  }else if(n==='Ring of Regeneration'){
   path('M25 14h14l6 6v9l-6 6H25l-6-6v-9Zm2 5-3 3v5l3 3h10l3-3v-5l-3-3Z',p.gold);
   path('M22 12l5-6 5 4 5-4 5 6-10 6Z',p.green);cross(28,7,p.white);
   path('M19 18l-6-5 2 7 4 3Zm26 0 6-5-2 7-4 3Z',p.green);
  }
  else if(/Cloak/.test(n)){path('M25 7h14l10 28H15Z',p.green);r(27,8,10,8,p.dark);r(31,19,2,13,p.gold)}
  else if(/Staff|Rod/.test(n)){tool('staff',30);if(n==='Rod of Reaching'){r(22,10,20,2,p.light);r(20,8,3,6,p.gold);r(42,8,3,6,p.gold)}}
  else if(/Bracers|Gauntlets/.test(n)){r(19,14,11,20,p.stone);r(35,14,11,20,p.stone);r(19,18,11,3,p.gold);r(35,18,11,3,p.gold);if(n==='Gauntlets of Ogre Power'){r(18,10,13,8,p.green);r(34,10,13,8,p.green)}}
  else if(n==='Eye of Keenness'){path('M15 21l10-9h14l10 9-10 9H25Z',p.light);r(27,15,10,13,p.blue);r(31,17,3,9,p.ink)}
  else if(n==='Orb of Dragonkind'){r(23,11,18,20,p.red);path('M25 25l4-10 8-2-3 8 5 7Z',p.gold)}
  else if(n==='Deep Anvil Charm'){r(23,8,18,2,p.gold);path('M18 16h28v6H35v7h6v5H23v-5h6v-7H18Z',p.stone)}
  else{path('M22 6v8l10 9 10-9V6h-2v7l-8 7-8-7V6Z',p.gold);r(27,21,11,12,n==='Amulet of Health'?p.red:p.blue);cross(28,21,p.white)}
 }
 if(c.t==='s')magic();
 else if(c.t==='i')gear();
 else if(figures[c.name]||c.ct==='Humanoid')person();
 else monster();
 switch(c.name){
  case 'Giant Spider': path('M26 22l-10 5-4 8h4l3-6 7-3Zm13 0 10 5 4 8h-4l-3-6-7-3Z',p.dark);r(28,19,3,3,p.red);r(34,19,3,3,p.red);break;
  case 'Gelatinous Cube': path('M22 30h18v2H22Z',p.white);r(25,13,3,7,p.light);r(37,23,4,4,p.gold);break;
  case 'Ancient Treant': path('M27 15l-6-6 2-2 7 6Zm10 0 6-7 3 2-8 9Z','#806344');path('M28 27l4 4 5-4-1 5h-7Z',p.dark);break;
  case 'Fire Elemental': path('M19 30l-5-7 1-7 5 6 3-10 4 12Zm24 0 5-7-1-7-5 6-3-10-4 12Z',p.red);r(29,20,2,2,p.white);r(35,20,2,2,p.white);break;
  case 'Air Elemental': path('M16 14l-5 4 5 3h7v-2h-6l-2-1 2-2h8v-2Zm26 10h8l3 3-4 3H38v-2h10l2-1-2-1h-6Z',p.white);break;
  case 'Earth Elemental': path('M18 22l-6 4 4 8 8-2 3-6Zm28 0 6 4-4 8-8-2-3-6Z',p.stone);path('M24 25l5-3 3 5-4 5Zm10-12 5 2-3 5-5-2Z',p.light);break;
  case 'Briar Elemental': path('M24 26l-8 4 3-6-6-2 10-1Zm17 0 8 4-3-6 6-2-10-1Z',p.green);path('M27 21l4 3 4-3-1 5h-6Z',p.gold);break;
  case 'Ogre': path('M20 24l5-4 6 5 8-5 5 4-3 10H23Z','#765342');r(28,28,8,2,p.gold);break;
  case 'Hill Giant': path('M20 20l5 4 7-3 7 3 5-4-2 15H22Z','#806344');path('M12 23l4-4 9 2-2 11-9 1-3-5Z',p.stone);break;
  case 'Cyclops': path('M24 20h17l4 14H20Z','#806344');r(30,12,5,4,p.white);r(32,13,2,2,p.ink);path('M25 25l7 4 7-4-2 7H27Z',p.stone);break;
  case 'Gargoyle': break;
  case 'Magic Missile': path('M15 12l6-3-2 5Zm9 7 6-3-2 5Zm9 7 6-3-2 5Z',p.white);break;
  case 'Burning Hands': path('M17 31v-9l2-5 2 1-1 5 2-7 2 1-1 7 2-4 2 2-3 9Zm30 0v-9l-2-5-2 1 1 5-2-7-2 1 1 7-2-4-2 2 3 9Z',shade);break;
  case 'Lightning Bolt': path('M32 5l-4 12h5l-6 18 15-21h-6l3-9Z',p.white);break;
  case 'Fireball': path('M23 27l-6-5 6 1-1-8 6 4 5-11 4 10 6-4-1 9 5-1-5 6Z',p.red);path('M27 27l2-9 4 4 3-5 3 10Z',p.gold);break;
  case 'Cone of Cold': path('M15 19l9-4v10l-9-4Z',p.white);cross(38,17,p.light);break;
  case 'Chain Lightning': path('M15 29l5-5-2-4 8-4 3 2-7 4 2 3-7 6Zm29-15 5-4-2-3 4-3',p.white);break;
  case 'Meteor Swarm': path('M14 8l7 7-2 2-7-7Zm16-4 7 7-2 2-7-7Zm12 13 7 7-2 2-7-7Z',p.gold);break;
  case 'Sleep': path('M16 29l5-5 8 2 3 5-3 3H17Z',shade);r(19,27,3,2,p.dark);r(44,8,3,2,p.white);break;
  case 'Hold Person': path('M19 18h26v3H19Zm0 8h26v3H19Z',p.gold);r(30,19,5,6,p.dark);break;
  case 'Arcane Insight': path('M26 10l6-5 6 5-6 5Z',p.blue);r(31,8,2,5,p.white);break;
  case 'Disintegrate': path('M18 16l-5-4 1 6-3 4 7-2Z',p.gold);r(44,12,3,3,p.light);r(48,27,2,2,p.white);break;
  case 'Potion of Speed': path('M13 18h9v2h-9Zm-2 6h11v2H11Zm2 6h9v2h-9Z',p.white);break;
  case 'Wand of Lightning': path('M37 9l-4 8h4l-3 8 10-12h-4l2-4Z',p.white);break;
  case 'Lantern Study': r(16,12,3,20,p.stone);r(45,12,3,20,p.stone);r(28,19,8,2,p.blue);break;
  case 'Ashen Reprisal': path('M26 28l5-10-1 8 7-3-6 10Z',p.red);r(14,11,3,3,p.gold);break;
  case 'Boots of Speed': path('M19 19l-7-4 3 6-4 3 8-1Zm26 0 7-4-3 6 4 3-8-1Z',p.blue);break;
  case 'Cloak of Elvenkind': path('M23 16l9 6 9-6-3 12-6 5-6-5Z','#325b43');r(30,13,4,4,p.gold);break;
  case 'Amulet of Health': path('M27 21l5-3 5 3v7l-5 5-5-5Z',p.red);cross(28,21,p.white);break;
  case 'Amulet of Warding': path('M26 20l6-3 6 3v7l-6 6-6-6Z',p.blue);path('M29 22h6v5l-3 3-3-3Z',p.white);break;
  case 'Eye of Keenness': path('M15 21l10-9h14l10 9-10 9H25Z',p.light);r(27,15,10,13,p.blue);r(31,16,3,10,p.ink);r(34,17,2,2,p.white);break;
  case 'Rod of Reaching': path('M15 12h34v3H15Z',p.light);path('M15 9l-5 5 5 5Zm34 0 5 5-5 5Z',p.gold);break;
  case 'Bracers of Defense': path('M19 15h11v18H19Zm16 0h11v18H35Z',p.stone);path('M21 19h7v8l-3 4-4-4Zm16 0h7v8l-3 4-4-4Z',p.blue);break;
  case 'Gauntlets of Ogre Power': path('M18 11h13v20l-4 4h-9Zm16 0h13v24h-9l-4-4Z',p.green);for(let i=0;i<3;i++){r(19+i*4,11,2,7,p.light);r(35+i*4,11,2,7,p.light)}break;
  case 'Staff of Striking': path('M29 8h5v27h-5Z','#98603a');path('M24 10l7-7 8 7-8 8Z',p.blue);bolt(27,7,p.white);break;
  case 'Winged Boots': path('M21 19 11 9l2 9-3 3 11 6Zm22 0L53 9l-2 9 3 3-11 6Z',p.white);break;
  case 'Orb of Dragonkind': path('M21 20l6-8 9-3 7 6-4 4-5-3-5 3 5 3 7-2-2 8-9 4-8-4Z',p.red);path('M25 20l5-5 8-2-4 6 6 3-5 1-5-2Z',p.gold);break;
  case 'Deep Anvil Charm': path('M17 15h30l-3 7h-8v7h6v5H22v-5h6v-7h-8Z',p.stone);path('M20 16h24l-2 3H22Z',p.light);break;
 }
  if(c.set==='broken-wards'){
   for(let i=0;i<2;i++){
    const x=9+((h>>>(i*7))%7)*6,y=2+((h>>>(i*11+4))%5)*6,k=[p.green,'#a9d894',p.gold,p.blue][(h>>>(i*5+17))%4],shape=(h>>>(i*9+23))%4;
    if(shape===0)path(`M${x+2} ${y}l3 3-3 3-3-3Z`,k);
    else if(shape===1)path(`M${x} ${y}h5v1h-2v4h-1v-4h-2Z`,k);
    else if(shape===2)path(`M${x} ${y}h4v1h-3v2h2v1h-3Z`,k);
    else path(`M${x+2} ${y}v2m-2 1h4m-3 1h2`,k);
   }
  }
 return a;
}
function eventBackdrop(id){
 const E=root.DelversEventArt||(typeof require==='function'?require('./event-art.js'):null),s=E&&E.scenes[id];
 if(!s)return '';
 return `<rect width="64" height="40" fill="#10141c"/><ellipse cx="32" cy="26" rx="30" ry="18" fill="${s[0]}" opacity=".4"/><g transform="translate(2 1) scale(.25)"><path d="${s[1]}" fill="${s[0]}" opacity=".6"/><path d="${s[2]}" fill="none" stroke="#f3e5bd" stroke-width="2.4" opacity=".8"/></g>`;
}
function art(c,cls='art'){
 const unit=cls==='unitSprite',E=root.DelversEpicArt||(typeof require==='function'?require('./epic-art.js'):null),la=c.look?.art||'';
 let body=sprite(c,unit);
 if(!unit&&E){
  if(/^event:/.test(la)&&E.eventScene(la.slice(6)))body=E.legend(c.name,sprite(c,true),c.t,{event:la.slice(6)});
  else if(c.rar===3&&la!=='beyond')body=E.legend(c.name,sprite(c,true),c.t);
  else if(/^event:/.test(la)){const sc=E.eventScene(la.slice(6));if(sc)body=sc.back+E.hero(sprite(c,true),sc.glow,{scale:1.08,cy:30,aura:.45,ar:14})+E.frame(sc.glow,3)}
  else if(c.set==='broken-wards'&&la!=='beyond'){const sc=E.cardScene(c.name,c.rar||0);body=sc.back+E.hero(sprite(c,true),sc.glow,c.t==='s'?{scale:1.4,cy:22,aura:.35,ar:16}:{scale:1.12,cy:34,aura:.2+.08*(c.rar||0)})+E.frame(sc.glow,c.rar||0)}
 }
 return `<svg class="${cls}" viewBox="${unit?'8 0 48 38':'0 0 64 40'}" shape-rendering="crispEdges" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${c.name.replace(/["&<>]/g,'')} fantasy illustration">${body}</svg>`}
function scene(seed,colors){
 const h=hash(String(seed)),p=palette,a=colors||[p.ink,p.dark,p.stone];let s=rect(0,0,128,64,a[0])+rect(0,28,128,36,a[1]);
 for(let i=0;i<20;i++)s+=rect((h+i*23)%128,(h+i*7)%26,1,1,p.light);
 s+=rect(95,8,10,10,'#8fa3c4')+rect(92,11,16,4,'#8fa3c4');
 for(let i=0;i<16;i++){const y=30+(h+i*13)%14;s+=rect(i*8,y,8,64-y,a[2]);s+=rect(i*8+2,y-4,4,4,a[2])}
 const name=String(seed).toLowerCase();
 if(/road|underhall|warren/.test(name))s+=`<path d="M56 64h25L67 34h-6Z" fill="${p.stone}"/>`;
 if(/anvil|foundry/.test(name)){s+=rect(48,34,32,8,p.gold)+rect(55,42,18,6,p.gold)+rect(60,48,8,8,p.stone)}
 if(/archive|coast/.test(name))for(let i=0;i<4;i++)s+=rect(i*32,50+i%2*4,25,2,p.blue);
 if(/wood|grove/.test(name))for(let i=0;i<5;i++){s+=rect(i*27+6,25,4,39,p.ink)+rect(i*27,28,16,16,p.ink)}
 if(/throne|court|seal/.test(name))s+=rect(54,20,20,35,p.ink)+rect(49,33,30,6,p.gold)+rect(58,14,4,7,p.gold)+rect(66,14,4,7,p.gold);
 return `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 64" shape-rendering="crispEdges">${s}</svg>`).replace(/'/g,'%27')}')`;
}
function hubScene(){
 const p=palette;let s=rect(0,0,128,64,'#0d1324')+rect(0,14,128,14,'#131c33')+rect(0,28,128,12,'#1b2745')+rect(0,40,128,24,'#222f50');
 for(let i=0;i<34;i++)s+=rect((i*37+11)%128,(i*19)%30,1,1,i%5?p.light:p.white);
 s+=rect(60,6,9,9,'#b9c8e4')+rect(58,8,13,5,'#b9c8e4')+rect(63,8,3,3,'#8fa3c4');
 for(let i=0;i<16;i++){const x=i*8,h=6+(i*7)%9+(i%4==2?5:0);s+=rect(x,44-h,8,h+20,'#1a2440')}
 for(let i=0;i<10;i++){const x=i*14,h=4+(i*5)%7;s+=rect(x,50-h,14,h+14,'#151d35')}
 s+=rect(88,20,14,44,'#0c1120')+rect(85,26,20,38,'#0c1120')+rect(91,10,8,12,'#0c1120')+rect(93,4,4,8,'#0c1120')+rect(92,13,6,2,'#0c1120');
 s+=rect(94,2,1,4,p.red)+rect(95,2,5,3,p.red)+rect(90,32,1,2,'#d9a441')+rect(98,32,1,2,'#d9a441')+rect(94,40,1,2,'#d9a441')+rect(93,16,1,2,'#d9a441')+rect(89,48,1,2,'#d9a441')+rect(99,48,1,2,'#d9a441');
 s+=rect(70,36,10,28,'#0c1120')+rect(68,34,3,3,'#0c1120')+rect(72,34,3,3,'#0c1120')+rect(77,34,3,3,'#0c1120')+rect(74,42,1,2,'#d9a441');
 s+=rect(106,38,12,26,'#0c1120')+rect(106,36,3,3,'#0c1120')+rect(112,36,3,3,'#0c1120')+rect(110,45,1,2,'#d9a441');
 s+=rect(0,54,128,10,'#0a0e1a');for(let i=0;i<16;i++)s+=rect(i*8+1,51,5,4,'#0a0e1a');
 s+=rect(8,44,2,12,'#2a1f1a')+rect(8,41,2,2,'#ff8a3a')+rect(112,44,2,12,'#2a1f1a')+rect(112,41,2,2,'#ff8a3a');
 s+=`<path d="M52 64h24L68 54h-8Z" fill="#1a2440"/>`;
 return `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 64" shape-rendering="crispEdges" preserveAspectRatio="xMidYMax slice">${s}</svg>`).replace(/'/g,'%27')}')`;
}
function illustratedScene(seed,colors,details=''){
 const h=hash(String(seed)),[sky,horizon,ground]=colors;
 let s=`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".7" stop-color="${horizon}"/><stop offset="1" stop-color="${ground}"/></linearGradient><radialGradient id="glow"><stop stop-color="${horizon}" stop-opacity=".5"/><stop offset="1" stop-color="${horizon}" stop-opacity="0"/></radialGradient><radialGradient id="shade"><stop offset=".4" stop-color="#05070c" stop-opacity="0"/><stop offset="1" stop-color="#05070c" stop-opacity=".66"/></radialGradient></defs>`;
 s+=rect(0,0,400,800,'url(#sky)')+`<circle cx="${100+(h%200)}" cy="${180+(h%120)}" r="220" fill="url(#glow)"/>`;
 for(let i=0;i<42;i++){const x=(h+i*97)%400,y=(h*3+i*53)%360;s+=rect(x,y,i%7?2:3,i%7?2:3,i%4?'#dce4ef':'#ffc879')}
 s+=`<path d="M0 520Q95 475 190 525t210-8V800H0Z" fill="${ground}" opacity=".72"/><path d="M0 635Q120 590 230 640t170-12V800H0Z" fill="#060a10" opacity=".34"/>`;
 s+=details;
 for(let i=0;i<12;i++){const x=i*36+(h%19),y=675+(h+i*17)%90;s+=rect(x,y,18,2,'#d7c7a2')}
 s+=`<rect width="400" height="800" fill="url(#shade)"/>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges">${s}</svg>`;
 return `url('data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g,'%27')}')`;
}
function storyForeground(c,stage){
 const emblems=[
  '<path d="M66 420v-95l18-16 18 16v95m-28-70h20m-11-30v75" fill="none" stroke="#d4bd86" stroke-width="5"/>',
  '<path d="M70 430V300m0 8 55 15-55 18" fill="#b46e4c" stroke="#d4bd86" stroke-width="5"/>',
  '<path d="M60 425V330q0-110 140-110t140 110v95M72 425V330q0-95 128-95t128 95v95" fill="none" stroke="#d4bd86" stroke-width="6"/>'
 ];
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges"><ellipse cx="200" cy="340" rx="155" ry="130" fill="#080d12" opacity=".58"/><g opacity=".65">${emblems[stage]}</g><g transform="translate(40 240) scale(5)" opacity=".92">${sprite(c,true)}</g></svg>`;
 return `url('data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g,'%27')}')`;
}
function portrait(id,bg='#334b91',fg='#a8d7ff'){
 const art={
  oathkeeper:'<path d="M7 49V36l10-7h14l10 7v13Z" fill="#8d3730"/><path d="M13 14l6-8h12l6 8v17l-7 8H19l-6-8Z" fill="#8795af"/><path d="M14 13l-4-8 10 5 5-8 4 8 10-5-4 10Z" fill="#f3ca69"/><path d="M16 20h18v7H16Z" fill="#242b40"/><path d="M18 22h5v2h-5Zm10 0h4v2h-4Z" fill="#ffba63"/><path d="M22 49l-4-9 5 2 2-9 5 8 4-3-3 11Z" fill="#f3ca69"/><path d="M24 49l2-7 3 7Z" fill="#f1eedb"/>',
  riftwarden:'<path d="M6 50V37l11-8h15l11 9v12Z" fill="#31533e"/><path d="M14 16 21 6h12l7 12-4 17-10 8-11-8Z" fill="#c79b75"/><path d="M9 18 18 6l7 8 8-11 9 16-9-5-8 7-8-6Z" fill="#496d58"/><path d="M17 22h6v3h-6Zm11 0h6v3h-6Z" fill="#14231f"/><path d="M21 32h10l-5 4Z" fill="#5b3e39"/><path d="M9 40h12v3H9Zm22 0h12v3H31Z" fill="#b9dd91"/><path d="M24 12h6v6h-6Zm3 0v6m-3-3h6" stroke="#d7f0a2" stroke-width="1"/>',
  'gate-seer':'<path d="M5 50V38l13-9h14l13 9v12Z" fill="#244951"/><path d="M9 22 15 8l11-5 12 5 5 14-7-3-3-7H19l-3 7Z" fill="#16383e"/><path d="M15 19h21v13l-10 9-11-9Z" fill="#c39373"/><path d="M17 24h6v3h-6Zm11 0h6v3h-6Z" fill="#122b30"/><path d="M22 33h8l-4 3Z" fill="#5e3b35"/><path d="M8 42l10-6 8 8 8-8 10 6" fill="none" stroke="#8bd6cc" stroke-width="2"/><path d="M26 7l4 4-4 4-4-4Z" fill="#a5e8dd"/>',
  anvilthane:'<path d="M5 49V37h38v12Z" fill="#6c4a35"/><path d="M9 17 14 7h20l6 10v10H9Z" fill="#a5a58b"/><path d="M13 21h23v13H13Z" fill="#d39a72"/><path d="M14 30h21l-2 12-9 7-9-7Z" fill="#e1c49b"/><path d="M16 23h5v3h-5Zm12 0h5v3h-5Zm-5 10h3v11h-3Z" fill="#372f31"/><path d="M8 16h33v4H8Zm13-8h6v10h-6Z" fill="#cfaa68"/><path d="M37 30h4v18h-4Zm-4-3h12v8H33Z" fill="#a8b7c8"/>',
  mosskeeper:'<path d="M12 49 15 16l8-8 12 8 3 33Z" fill="#806344"/><path d="m18 18-11-8 2-6 13 10 2-12h5l2 13L43 5l2 5-12 12Z" fill="#8f744c"/><path d="M5 10h13v7H5Zm24-3h14v8H29ZM12 3h12v6H12Z" fill="#529c74"/><path d="M18 25h5v3h-5Zm10 0h5v3h-5Z" fill="#d7efa4"/><path d="m20 35 5 3 6-4-2 7h-7Z" fill="#322f28"/><path d="m15 40-7 9h11l5-8 5 8h13l-8-10Z" fill="#3c6544"/>',
  tideoracle:'<path d="M7 49V37l12-7h14l10 9v10Z" fill="#326e87"/><path d="M15 14h20v19l-10 9-10-9Z" fill="#8bc3c6"/><path d="m12 30-4-13 9-12 7 3 8-5 9 10-3 23-5-8V15l-8 5-8-5v16Z" fill="#164c69"/><path d="M18 24h5v3h-5Zm10 0h5v3h-5Z" fill="#f1eedb"/><path d="M21 34h9v2h-9Z" fill="#46668b"/><path d="m17 11 7-9 7 9-7 5Z" fill="#b9e8df"/><path d="M5 41h9v3H5Zm29 3h10v3H34Z" fill="#a6e9e9"/>',
  foxblade:'<path d="M7 31 5 4l16 12h8L43 4l-3 27-9 11H17Z" fill="#c46e39"/><path d="m9 10 9 10H9Zm30 0-9 10h8Z" fill="#f1d8b7"/><path d="M12 25h9v3h-9Zm15 0h9v3h-9Z" fill="#262b37"/><path d="m14 30 10 4 11-4-6 11H20Z" fill="#f1d8b7"/><path d="M21 32h7v4h-7Z" fill="#262b37"/><path d="M8 49V40l9-4 7 9 8-9 8 4v9Z" fill="#385a50"/><path d="m35 36 3-2 8 14-4 2Z" fill="#c4cfec"/>',
  ravenknight:'<path d="M5 49V37l13-8h15l11 9v11Z" fill="#343a58"/><path d="M13 14 21 5h10l8 13-7 18-12-2-8-10Z" fill="#596178"/><path d="m19 17 12-3 6 8 8 8-13 1-4-6-10 2Z" fill="#202738"/><path d="M23 20h8v3h-8Z" fill="#9fe7ff"/><path d="m21 10-8-7 1 11-9-3 9 12Z" fill="#111625"/><path d="M8 40h8v4H8Zm25 0h9v4h-9Z" fill="#8795af"/><path d="M22 35h5v14h-5Z" fill="#c3a45e"/>',
  sunlion:'<path d="m6 22 3-12 11-6 13 1 10 10-1 20-9 13H16L6 36Z" fill="#ac682e"/><path d="m13 19 5-7h14l6 8-3 17-11 7-10-9Z" fill="#e4b46c"/><path d="M14 23h8v3h-8Zm13 0h8v3h-8Z" fill="#382c23"/><path d="m18 30 6-3 7 3-3 9h-8Z" fill="#f1d8b7"/><path d="M21 30h7v4h-7Zm2 4h3v6h-3Z" fill="#382c23"/><path d="m13 12 3-9 8 5 8-5 4 10Z" fill="#f3ca69"/><path d="M22 9h5v6h-5Z" fill="#f1eedb"/>',
  crystalheart:'<path d="m24 3 14 10 6 20-12 16H17L5 31l8-19Z" fill="#8969b3"/><path d="m24 3-3 20-8-11Zm-3 20 17-10 6 20-13-3Zm0 0-4 26L5 31Zm10 7 1 19-15 0 4-26Z" fill="#c9a6e8"/><path d="m15 23 8-2-3 6-5 1Zm13 0 8-2-3 6-5 1Z" fill="#f1eedb"/><path d="m19 34 6-4 6 4-6 8Z" fill="#704ea0"/><path d="m23 32 4 1-2 6-3-4Z" fill="#e8f7ff"/>',
  vanguard:'<path d="M8 49V36l6-8h20l6 8v13Z" fill="#873d31"/><path d="M14 31 16 15l8-8 9 8 2 17-5 5H18Z" fill="#b9c9d6"/><path d="M14 19 16 9l8-5 10 5 2 10-10-4Z" fill="#e1c47b"/><path d="M20 21h3v3h-3Zm8 0h3v3h-3Z" fill="#111625"/><path d="M17 31h15l-4 6h-7Z" fill="#71879b"/><path d="M23 27h5v2h-5Z" fill="#e8e1cf"/>',
  arcanist:'<path d="M7 17 20 3h7l14 15-7-3-7-4-7 5Z" fill="#302754"/><path d="M14 17h21v5H14Zm5 4h13v13l-6 7-7-7Z" fill="#d3a875"/><path d="M17 28h4v3h-4Zm10 0h4v3h-4Z" fill="#111625"/><path d="M18 37h15l8 12H8Z" fill="#314c87"/><circle cx="36" cy="12" r="4" fill="#9fe7ff"/><path d="M18 34h14v3H18Z" fill="#f3ca69"/>',
  warden:'<path d="M8 18 18 5h14l11 15-8-4-5-5H19l-7 9Z" fill="#244932"/><path d="M15 19h19v12l-8 8-11-8Z" fill="#c99568"/><path d="M17 25h5v3h-5Zm10 0h5v3h-5Z" fill="#111625"/><path d="M9 49V37l8-6 9 5 10-5 5 7v11Z" fill="#385a3b"/><path d="M5 31 21 17l2 2L8 35Zm25-9 3-3 10 18-3 2Z" fill="#cfaa68"/><path d="M18 42h17" stroke="#8dc78a" stroke-width="2"/>',
  cleric:'<path d="M10 19 17 7h15l8 12-8-3H17Z" fill="#9a702c"/><path d="M15 19h19v12l-9 8-10-8Z" fill="#e6c590"/><path d="M17 25h5v3h-5Zm10 0h5v3h-5Z" fill="#24202a"/><path d="M8 49V38l8-7 10 6 10-6 5 7v11Z" fill="#6b5429"/><circle cx="25" cy="13" r="5" fill="#fff0a8"/><path d="M24 33h3v10h-3Zm-3 3h9v3h-9Z" fill="#fff0a8"/>',
  rogue:'<path d="M8 23 14 8l11 7 11-7 6 15-8-5H16Z" fill="#49345d"/><path d="M15 21h20v10l-10 8-10-8Z" fill="#b77b64"/><path d="M16 24h7v3h-7Zm11 0h7v3h-7Z" fill="#e4d7bf"/><path d="M8 49V37l9-7 8 7 9-7 8 7v12Z" fill="#49345d"/><path d="M20 32h12v4H20Z" fill="#202032"/><path d="m8 34 3-2 7 12-3 2Zm27-2 3 2-7 12-3-2Z" fill="#bcc5d0"/>',
  beast:'<path d="M7 25 5 5l13 9h12L43 5l-3 23-5 15-11 6-12-7Z" fill="#79563a"/><path d="m8 10 8 8H9Zm31 0-8 8h7Z" fill="#c49a68"/><path d="M12 24h9v5h-9Zm15 0h9v5h-9Z" fill="#efcb66"/><path d="M16 24h3v6h-3Zm13 0h3v6h-3Z" fill="#17212b"/><path d="m16 32 8-6 9 6-3 10H19Z" fill="#c49a68"/><path d="M20 32h9v5h-9Zm3 5h3v6h-3Z" fill="#30272a"/><path d="m12 35 6 4-2 4-6-3Zm24 0-6 4 2 4 6-3Z" fill="#e1c49b"/>',
  undead:'<path d="M8 50 10 18l7-12h14l8 13 3 31-10-5-8 6-8-6Z" fill="#33384e"/><path d="M16 15h17l4 7-3 12-5 3H19l-5-5-2-11Z" fill="#d2d3c7"/><path d="M16 22h7v7h-7Zm11 0h7v7h-7Zm-3 7h3v5h-3Z" fill="#18202c"/><path d="M18 35h14v7H18Z" fill="#a4aea7"/><path d="M20 35v6m4-6v7m4-7v6" stroke="#343a58" stroke-width="2"/><path d="M17 11h15v3H17Zm1-3V4h3v4Zm9 0V3h3v5Z" fill="#c3a45e"/><path d="M18 24h3v2h-3Zm11 0h3v2h-3Z" fill="#8ce5c1"/>',
  dragon:'<path d="M8 44 5 30l7-11-3-13 12 9 9-9 4 13 10 8-4 13-13 9Z" fill="#973c43"/><path d="m12 15-3-9 10 8Zm17-2 1-7 4 13Z" fill="#e5c28a"/><path d="m15 22 17-3 8 8-9 5-16-2Z" fill="#d37a5d"/><path d="m15 23 10-2-3 6-6 1Z" fill="#f3c26b"/><path d="M20 22h2v5h-2Z" fill="#321b25"/><path d="M29 30h14v8H29l-9-5Z" fill="#b85c48"/><path d="M32 31h3v2h-3Zm6 0h3v2h-3Zm-12 6h15v2H26Z" fill="#321b25"/><path d="m28 37 2 5 2-5m3 0 2 5 2-5" fill="#f1eedb"/><path d="m12 29 4 5-5 4 4 5m5-4 4 4-4 4" stroke="#f0a27a" fill="none" stroke-width="2"/>',
  elemental:'<path d="M8 42 13 29 10 22 17 17 16 8 25 14 33 7 32 19 41 23 35 31 39 42 29 38 23 46 18 38Z" fill="#47b8bf"/><path d="m15 23 8-7 10 6-2 14-7 6-8-7Z" fill="#9ce8e7"/><path d="m18 25 6-3-2 5h-4Zm10 0 6-3-2 5h-4Z" fill="#153348"/><path d="m22 34 4-3 4 3-4 4Z" fill="#e8f7e9"/><path d="m9 12 4 4m24 13 5 2M8 39l4-4" stroke="#d4ffff" stroke-width="2"/>',
  construct:'<path d="M11 17h26v20H11Z" fill="#68777a"/><path d="M16 11h16l5 8-5 4H16l-5-4Z" fill="#a5a58b"/><path d="M17 24h5v5h-5Zm10 0h5v5h-5Z" fill="#73e0df"/><path d="M21 33h7v3h-7Z" fill="#36434a"/><path d="M7 49V39l9-5h17l8 5v10Z" fill="#4c5c61"/><circle cx="24" cy="19" r="14" fill="none" stroke="#c3a45e" stroke-width="2"/><path d="M21 4h6v5h-6Zm-16 13h7v5H5Zm33 0h6v5h-6Z" fill="#c3a45e"/>',
  phoenix:'<path d="m24 48-7-8L3 16l12 8L10 6l12 14 2-17 4 17L39 6l-4 19 10-9-7 23-12 9Z" fill="#b8482d"/><path d="m24 44-9-13L8 21l13 8 4-18 5 14 8-10-6 20Z" fill="#f0a13c"/><path d="M23 18h10l4 5-9 5-5 12-4-10Z" fill="#ffd46a"/><path d="m32 22 12 4-13 3Z" fill="#e6c590"/><path d="M28 21h3v3h-3Z" fill="#332128"/><path d="m20 38-5 10 10-5 7 6-4-12Z" fill="#ffd46a"/>',
  moonseer:'<path d="M8 49V19L18 6h14l9 15v28Z" fill="#343b70"/><path d="M14 17h21v14l-10 10-11-10Z" fill="#c99d83"/><path d="M11 13h8v30l-9 6V21Zm22 0h5l4 36-8-8Z" fill="#d8dced"/><path d="M15 23h19v6H15Z" fill="#242b54"/><path d="M18 25h4v1h-4Zm9 0h4v1h-4Z" fill="#d4e4ff"/><path d="M21 34h8v2h-8Z" fill="#8d5968"/><path d="M23 5h7v3h-7v7h7v3h-10l-3-6 2-5Z" fill="#e4e6ff"/><path d="M16 43h19v3H16Z" fill="#a9b5ef"/><path d="M22 18h5v3h-5Z" fill="#e4e6ff"/>',
  stormcaller:'<path d="M5 49V38l13-8h14l12 8v11Z" fill="#1e5968"/><path d="M15 13h19v17l-9 10-10-10Z" fill="#b98166"/><path d="m10 18 3-12 6 5 5-8 6 8 9-4-3 13-7-7-7 5-6-4Z" fill="#d2dce4"/><path d="M18 24h4v3h-4Zm9 0h4v3h-4Z" fill="#b7f4ff"/><path d="m18 31 7 5 8-5-2 12-6 5-7-8Z" fill="#d2dce4"/><path d="M7 28h3v19H7Z" fill="#cfaa68"/><path d="m9 13-6 10h5l-4 10 11-15H9l5-8Z" fill="#b7f4ff"/><path d="M17 39h4v8h-4Zm13 0h4v8h-4Z" fill="#176873"/>',
  wyrmkin:'<path d="M9 49V37l8-6h15l9 8v10Z" fill="#593052"/><path d="M12 15 8 5l10 5 7-5 10 8 5-7-1 17-5 13-10 7-12-13Z" fill="#763b67"/><path d="m12 14-4-9 9 8m16 0 7-7-2 12" fill="#e8c39c"/><path d="M16 22h7v3h-7Zm11 0h7v3h-7Z" fill="#f0c3a0"/><path d="M20 21h2v5h-2Zm8 0h2v5h-2Z" fill="#332239"/><path d="m18 28 7-3 9 5-4 7H20Z" fill="#b47794"/><path d="M22 29h2v2h-2Zm6 0h2v2h-2Zm-7 5h10v2H21Z" fill="#332239"/><path d="m15 18 3-3 3 3m9 0 3-3 3 3m-20 11 3 2m12-2 3 2" stroke="#f2bcdb" fill="none" stroke-width="2"/>'
 };
 const silhouette=art[id]||art.vanguard;
 const svg=`<svg viewBox="0 0 48 52" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><rect width="48" height="52" fill="${bg}"/><path d="M0 0h48v52H0Z" fill="url(#portraitBg)"/><defs><linearGradient id="portraitBg" x2="0" y2="1"><stop stop-color="${fg}" stop-opacity=".34"/><stop offset="1" stop-color="${bg}"/></linearGradient></defs><path d="M0 44 14 30h20l14 14v8H0Z" fill="#0b1018" opacity=".5"/>${silhouette}<path d="M2 2h44v48H2Z" fill="none" stroke="${fg}" stroke-opacity=".45" stroke-width="1"/></svg>`;
 return svg;
}
root.DelversArt={art,scene,hubScene,illustratedScene,storyForeground,portrait,palette};
})(typeof self!=='undefined'?self:globalThis);
