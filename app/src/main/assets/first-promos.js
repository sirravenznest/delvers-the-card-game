(function(root){
'use strict';
// Set 1 promos: 78 cards earned only from the 26 Set 1 events (a creature, a spell and a piece of gear per event).
// They use Set 1 keywords only, never appear in packs, and each event's cards match its story.
const kwText={ward:'Warded',thorns:'Thorns',tough:'Tough',keen:'Keen',back:'Backstab',heal:'Healing (heals your hero for 1 each turn)',haste:'Haste (can act when summoned)',regen:'Regeneration (restores 2 health each turn)',mr:'Magic Resistance'};
// id: creature row, spell row, gear row.
// creature: name,class,cost,attack,health,keyword,second keyword,reach
// spell: name,class,cost,target,kind,amount,text,secondary,bonus
// gear: name,slot,cost,effects
const defs={
 'gnawed-toll-rope':[
  ['Ropegnaw Packrat','B',3,2,2,'thorns','haste',1],
  ['Tightened Tollrope','W',3,'enemyC','slow',1,'An enemy creature loses 1 movement on its next turn. It can still attack. Save negates. Draw 1 card. Heal your hero for 1.',,{draw:1,heroHeal:1}],
  ['Tollkeeper’s Hook','P',3,{atk:1,rch:1,init:1}]],
 'spilled-purse':[
  ['Reformed Pickpocket','T',3,2,2,'drain','haste',1],
  ['Return the Purse','I',2,'none','draw',1,'Draw 2 cards. Heal your hero for 2.',,{draw:1,heroHeal:2}],
  ['Honest Scales Pouch','I',4,{atk:1,hp:1,init:1}]],
 'muster-fire-truce':[
  ['Musterfire Sergeant','F',4,3,4,'tough','regen',1],
  ['Rekindled Muster','C',5,'none','mheal',2,'Heal 2 to your hero and all your creatures. Draw 1 card. Gain 1 Mana this turn.',,{draw:1,mana:1}],
  ['Muster Banner Pin','I',4,{atk:1,hp:1,thac0:-1}]],
 'sword-at-dawn':[
  ['Dawnbound Squire','F',2,2,3,'ward','',1],
  ['Dawn Oath','C',3,'allyC','bless',1,'An allied creature gets +1 attack and +1 health. Its Guard improves by 1. Gain 1 Mana this turn.',,{guard:1,mana:1}],
  ['Dawnforged Blade','P',3,{atk:2,hp:1,init:1}]],
 'last-letter-home':[
  ['Pale Court Postmaster','U',3,2,3,'para','drain',1],
  ['Unsent Words','W',3,'enemyC','weaken',2,'An enemy creature loses 2 attack for the battle, to a minimum of 0. Save negates. Heal your hero for 1.',,{heroHeal:1}],
  ['Letter-Case Satchel','A',1,{ac:-1,save:-2}]],
 'midnight-larder':[
  ['Larder Gnawer','U',4,3,3,'lifelink','regen',1],
  ['Cellar Offering','C',3,'allyC','heal',5,'Heal an allied creature for 5. Gain 1 Mana this turn.',,{mana:1}],
  ['Larder Cleaver','P',2,{atk:2,kw:'drain'}]],
 'ashen-pilgrimage':[
  ['Ashen Pilgrim','C',3,1,4,'heal','mr',1],
  ['Pilgrim’s Mercy','C',3,'allyC','heal',3,'Heal an allied creature for 3. Draw 1 card. Heal your hero for 1.',,{draw:1,heroHeal:1}],
  ['Pilgrim’s Staff','P',3,{atk:1,hp:1,kw:'heal'}]],
 'cold-hearth-vigil':[
  ['Hearthbound Wraith','U',4,3,3,'mr','',1],
  ['Hearthfire Rekindling','C',3,'allyC','haste',1,'Refresh an allied creature so it can move and attack again. Its Guard improves by 1.',,{guard:1}],
  ['Hearthstone Pendant','I',4,{hp:2,init:1,kw:'lifelink'}]],
 'twin-axe-stump':[
  ['Stumpbound Woodcutter','G',6,4,6,'dbl','',1],
  ['Timber Toppling','W',4,'enemyC','push',3,'3 damage to an enemy creature. A failed Save also pushes it one tile toward its own side if empty; a successful Save halves damage. Heal your hero for 2.',,{heroHeal:2}],
  ['Woodcutter’s Maul','P',4,{atk:3,hp:1}]],
 'gargoyles-perch':[
  ['Perchwarden Gargoyle','K',4,2,4,'ward','tough',1],
  ['Mend the Gargoyle','C',4,'allyC','heal',6,'Heal an allied creature for 6. The creature gains Thorns.',,{targetKw:'thorns'}],
  ['Perch Mortar Plates','A',3,{ac:-2,hp:1,init:1}]],
 'mossback-shieldwall':[
  ['Mossback Boulderling','E',5,3,6,'regen','tough',1],
  ['Hillside Settling','W',4,'none','scatter',0,'Push each enemy creature one tile toward its own side if empty. Save negates. Heal your hero for 2.',,{heroHeal:2}],
  ['Mossy Boulder Mantle','A',4,{ac:-1,hp:2,save:-1,kw:'regen'}]],
 'silk-lullaby':[
  ['Webhush Lullaby-Weaver','B',4,2,4,'para','poison',1],
  ['Brood-Web Lullaby','W',3,'enemyC','sleep',1,'An enemy creature skips its next turn. Save negates. Draw 1 card. Gain 1 Mana this turn.',,{draw:1,mana:1}],
  ['Webspun Cloak','A',2,{ac:-1,init:1,save:-1}]],
 'stilled-blade':[
  ['Hushed Contractor','T',3,3,2,'back','keen',1],
  ['Unsigned Contract','W',3,'enemyC','slow',2,'An enemy creature loses 2 movement on its next turn. It can still attack. Save negates. Draw 1 card. Gain 1 Mana this turn.',,{draw:1,mana:1}],
  ['Hushed Blade','P',3,{atk:1,init:1,kw:'poison'}]],
 'glass-masque':[
  ['Masquerade Illusionist','W',4,2,3,'mr','para',1],
  ['Mirror-Shard Volley','W',3,'any','blast',3,'3 damage to a creature and 1 to nearby enemies. Save halves. Draw 1 card. Gain 1 Mana this turn.',1,{draw:1,mana:1}],
  ['Masque of Mirrors','I',5,{ac:-1,thac0:-1,save:-2,kw:'mr'}]],
 'rod-and-clay':[
  ['Lightning-Rod Golem','K',6,4,6,'thorns','mr',1],
  ['Conducted Arc','W',4,'any','chain',4,'4 damage to a creature, then it leaps to up to two nearby foes for 2 less each time. Save halves. Heal your hero for 1. Gain 1 Mana this turn.',,{heroHeal:1,mana:1}],
  ['Lightning-Rod Spike','I',4,{atk:1,save:-2,rch:1}]],
 'ember-orrery':[
  ['Orrery Ember-Sprite','E',3,3,2,'keen','haste',1],
  ['Star-Brass Eruption','W',3,'none','aoe',2,'2 damage to all enemy creatures. Save halves. Gain 1 Mana this turn.',,{mana:1}],
  ['Brass Orrery Ring','I',3,{thac0:-2,rch:1}]],
 'barrow-hourglass':[
  ['Hourglass Wight','U',6,4,5,'drain','regen',1],
  ['Hourglass Turn','W',4,'none','draw',1,'Draw 2 cards. Gain 1 Mana this turn.',,{draw:1,mana:1}],
  ['Sandglass Charm','I',4,{init:1,hp:2,thac0:-1}]],
 'wyvern-post':[
  ['Postroad Wyvern','D',4,3,3,'haste','poison',2],
  ['Airmail Dive','W',4,'any','dmg',4,'4 damage. Save halves. Draw 1 card. Gain 1 Mana this turn.',,{draw:1,mana:1}],
  ['Mailbag Harness','A',2,{init:1,hp:1}]],
 'bedside-gloom':[
  ['Bedside Shade','U',3,2,2,'heal','back',1],
  ['Stitch Back the Shadow','C',3,'allyC','bless',1,'An allied creature gets +1 attack and +1 health. Draw 1 card. Heal your hero for 1.',,{draw:1,heroHeal:1}],
  ['Shadelace Mantle','A',3,{ac:-2,kw:'back'}]],
 'windwhistle-kite':[
  ['Kiteflight Sylph','E',3,2,2,'haste','tough',1],
  ['Kite-Wind Lift','W',3,'allyC','haste',1,'Refresh an allied creature so it can move and attack again. Draw 1 card. Heal your hero for 1.',,{draw:1,heroHeal:1}],
  ['Patchwork Kite Wing','I',3,{init:1,rch:1}]],
 'stormlit-beacon':[
  ['Beacon Pseudodragon','D',3,2,3,'keen','ward',1],
  ['Beacon Flare','W',3,'any','blast',3,'3 damage to a creature and 1 to nearby enemies. Save halves. Draw 1 card. Heal your hero for 1.',1,{draw:1,heroHeal:1}],
  ['Beacon Lantern','I',3,{atk:1,hp:1,kw:'ward'}]],
 'thornwreath-arch':[
  ['Archway Briar-Tender','N',4,2,4,'regen','thorns',1],
  ['Briar Boon','N',3,'allyC','bless',1,'An allied creature gets +1 attack and +1 health. The creature gains Warded.',,{targetKw:'ward'}],
  ['Thornhedge Gauntlets','A',3,{ac:-1,init:1,kw:'thorns'}]],
 'hollow-oak-hearth':[
  ['Hollow-Oak Hearthkeeper','N',5,3,5,'regen','heal',1],
  ['Hearthwood Warmth','N',3,'none','mheal',1,'Heal 1 to your hero and all your creatures. Heal your hero for 1. Gain 1 Mana this turn.',,{heroHeal:1,mana:1}],
  ['Hearthwood Totem','I',4,{hp:2,rch:1,save:-1}]],
 'stag-eye-target':[
  ['Stag-Eye Houndmaster','R',4,3,3,'keen','poison',2],
  ['Hound Release','R',3,'allyC','bless',1,'An allied creature gets +1 attack and +1 health. The creature gains Backstab.',,{targetKw:'back'}],
  ['Stag-Eye Quiver','P',4,{atk:1,rch:1,init:1,thac0:-1}]],
 'empty-throne-watch':[
  ['Rowan, Throne-Warden','F',6,5,6,'tough','lifelink',1],
  ['Undying Vigil','C',5,'ally','heal',6,'Heal a creature or your hero for 6. Heal your hero for 2. Draw 1 card.',,{heroHeal:2,draw:1}],
  ['Throne-Guard Aegis','A',5,{ac:-3,hp:1,init:1,kw:'tough'}]],
 'sundered-crown-mend':[
  ['Alaric, Crown-Mender','F',7,5,7,'heal','mr',1],
  ['Crownmend','C',6,'none','mheal',4,'Heal 4 to your hero and all your creatures. Your creatures gain Tough.',,{allKw:'tough'}],
  ['Crownshard Circlet','I',5,{atk:2,hp:2,init:1,save:-1}]]
};
const legendary=new Set(['empty-throne-watch','sundered-crown-mend']);
const creatureRarity=(id,cost)=>legendary.has(id)?3:cost<=3?0:cost<=5?1:2;
const supportRarity=(tier,cost)=>Math.max(0,Math.min(tier===3&&cost>=5?3:2,tier+(cost>=5?1:cost<=2?-1:0)));
const creatures=[],spells=[],gear=[],ids=Object.keys(defs);
for(const id of ids){
 const [c,s,g]=defs[id];
 const [name,cls,cost,atk,hp,kw,k2,reach]=c,tier=creatureRarity(id,cost);
 const aim=Math.max(13,20-Math.floor(cost*.7)),guard=Math.max(2,9-cost),save=Math.max(9,16-Math.floor(cost*.6)),mv='RTBDE'.includes(cls)?2:1;
 creatures.push([name,cls,cost,atk,hp,aim,guard,mv,save,tier,'N',kw,reach,k2||undefined]);
 const [sName,sCls,sCost,target,kind,amount,text,secondary,bonus]=s;
 spells.push([sName,sCls,sCost,supportRarity(tier,sCost),target,kind,amount,text,secondary,bonus]);
 const [gName,slot,gCost,effects]=g;
 gear.push([gName,slot,gCost,supportRarity(tier,gCost),effects]);
}
const api={id:'first',ids,creatures,spells,gear,kwText};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversFirstPromos=api;
})(typeof self!=='undefined'?self:globalThis);
