(function(root){
'use strict';
const EventCatalog=typeof require!=='undefined'?require('./event-catalog.js'):root.DelversEventCatalog;
// name, class, cost, attack, health, aim, guard, movement, save, rarity, alignment, ability, reach, second ability
const creatures=[
 ['Wardroad Sentinel','F',2,2,3,19,6,1,14,0,'LG','tough'],
 ['Breachwall Pikewarden','F',3,2,4,18,6,1,14,0,'LN','rally',2],
 ['Ruinshield Veteran','F',4,3,5,17,4,1,12,1,'LN','tough'],
 ['Gatehold Captain','F',5,4,5,15,3,1,11,2,'LG','rally'],
 ['Sera, Warden of the Last Gate','F',6,4,7,14,2,1,9,3,'LG','rally',1,'tough'],
 ['Vaultblade Sellsword','F',3,3,3,17,6,2,14,0,'N',''],
 ['Mirehold Shieldbearer','F',4,2,6,18,4,1,12,1,'NG','tough'],
 ['Breachland Duelist','F',4,3,3,15,5,2,12,1,'CN','dbl'],
 ['Ashen Wall Recruit','F',1,1,2,20,8,1,16,0,'LG',''],
 ['Wardline Commander','F',6,4,6,15,3,1,10,2,'LN','rally',2],
 ['Riftlight Researcher','W',2,1,2,19,8,1,12,0,'N','scout'],
 ['Glyphbreak Apprentice','W',1,1,1,20,9,1,14,0,'N',''],
 ['Sealkeeper Magus','W',4,2,4,17,6,1,9,1,'LG','ward',2],
 ['Veilglass Enchanter','W',4,2,3,17,6,1,10,1,'N','para',2],
 ['Mothfire Arcanist','W',5,4,3,16,7,1,10,2,'CN','keen',2],
 ['Neris, Keeper of the Broken Seal','W',7,4,6,13,3,1,7,3,'NG','mr',2,'scout'],
 ['Lantern Archive Scholar','W',3,2,2,18,7,1,11,0,'NG','scout'],
 ['Covenant Healer','C',2,1,3,19,7,1,12,0,'LG','heal'],
 ['Shrineway Protector','C',3,2,4,18,5,1,11,1,'LG','ward'],
 ['Vigil Bell Priest','C',4,2,5,18,5,1,10,1,'NG','heal'],
 ['Oathfire Exorcist','C',5,4,4,16,4,1,9,2,'LG','lifelink'],
 ['Ravel, the Bell Unbroken','C',6,3,7,15,3,1,8,3,'LG','heal',1,'ward'],
 ['Cairnroad Medic','C',3,1,4,19,6,1,12,0,'NG','heal'],
 ['Breachway Cutthroat','T',2,2,2,18,7,2,14,0,'CN','back'],
 ['Ruinway Guide','T',2,1,2,19,7,3,14,0,'N','scout'],
 ['Cloister Shadow','T',3,3,2,17,6,3,12,1,'N','back'],
 ['Mireglass Smuggler','T',3,2,3,18,6,3,13,1,'CN','haste'],
 ['Vaultmark Saboteur','T',4,4,2,16,5,3,11,2,'CN','back'],
 ['Tamsin, Keeper of Keys','T',5,3,4,15,5,3,10,3,'CG','scout',1,'back'],
 ['Wildward Tracker','R',2,2,2,18,7,2,14,0,'NG','keen',2],
 ['Thornpath Stalker','R',3,3,2,17,6,2,13,1,'N','back',2],
 ['Hollowwood Beastfriend','R',4,2,5,18,6,2,12,1,'NG','rally'],
 ['Breachland Pathfinder','R',3,2,3,18,6,2,13,0,'N','scout',2],
 ['Mara, the Far Lantern','R',6,4,5,14,3,2,9,3,'CG','keen',2,'scout'],
 ['Thorncircle Tender','N',2,1,3,19,7,1,13,0,'N','heal'],
 ['Grovebind Druid','N',3,2,4,18,6,1,12,1,'N','thorns'],
 ['Oldroot Shaper','N',5,3,6,17,5,1,10,2,'N','regen'],
 ['Ilyra, Voice of the Grove','N',6,3,7,15,4,1,8,3,'N','regen',1,'rally'],
 ['Hearthsong Wanderer','J',2,1,2,19,7,2,13,0,'CG','rally'],
 ['Riftway Storysinger','J',3,2,3,18,6,2,12,1,'CN','scout'],
 ['Bellcourt Minstrel','J',4,2,4,17,5,2,11,1,'NG','rally',2],
 ['Orin, the Unforgotten Verse','J',6,3,5,15,4,2,9,3,'CG','rally',2,'ward'],
 ['Bramblehide Boar','B',2,2,3,19,7,2,15,0,'N','thorns'],
 ['Hollowfang Wolf','B',3,3,2,17,6,3,14,0,'N','haste'],
 ['Mireback Crocodile','B',4,4,4,17,5,1,13,1,'N',''],
 ['Ridgehorn Stag','B',4,3,4,17,5,3,13,1,'N','haste'],
 ['Gloomwing Moth','B',2,1,3,19,7,3,13,0,'N','ward'],
 ['Shardclaw Basilisk','M',5,4,5,16,4,1,11,2,'N','para'],
 ['Gravelmaw Burrower','M',4,4,4,17,5,1,13,1,'N','tough'],
 ['Mirecoil Serpent','M',3,2,3,18,6,2,13,0,'N','poison'],
 ['Cairnback Manticore','M',6,5,5,15,4,2,10,2,'CE','',2],
 ['Blackfen Hydra','M',7,5,8,15,4,1,10,3,'N','regen',1,'dbl'],
 ['Gloamreef Lurker','M',3,3,3,18,6,2,13,1,'N','back'],
 ['Dustveil Wisp','H',2,1,2,19,5,3,11,0,'N','ward'],
 ['Briar Court Envoy','H',3,2,3,18,6,2,11,1,'N','rally'],
 ['Thorncrown Trickster','H',4,2,4,17,5,3,10,1,'CN','para'],
 ['Elder of the Green Court','H',6,3,6,15,3,2,8,2,'N','mr',2],
 ['Veilwing Herald','H',5,3,4,16,5,3,9,2,'CG','scout',2],
 ['Gravebound Watcher','U',2,2,2,19,7,1,15,0,'NE',''],
 ['Cairn Lantern Wraith','U',4,3,3,17,5,2,11,1,'NE','lifelink'],
 ['Hollow Oath Revenant','U',5,4,5,16,4,1,10,2,'LE','drain'],
 ['Cryptjaw Bonecaller','U',6,4,6,15,4,1,9,2,'NE','rally'],
 ['Riftstone Colossus','K',7,6,8,15,2,1,9,3,'N','tough'],
 ['Breachseal Automaton','K',3,2,4,18,5,1,12,1,'N','ward'],
 ['Runeshell Guardian','K',5,3,7,17,3,1,10,2,'N','tough'],
 ['Stormglass Elemental','E',4,3,4,17,5,2,11,1,'N','keen',2],
 ['Mirewater Elemental','E',5,4,6,16,4,1,11,2,'N','regen'],
 ['Cairn Giant','G',6,5,7,16,4,1,11,2,'N','tough'],
 ['Riftwing Drake','D',5,4,5,15,4,3,10,2,'N','mr',2],
 ['Vhalra, the Breachwyrm','D',8,7,8,11,-1,3,6,3,'CE','mr',2,'thorns']
];
// name, class, cost, rarity, target, effect, amount, description, secondary amount
const spells=[
 ['Rift Spark','W',1,0,'any','dmg',2,'2 damage. Save halves.'],
 ['Sealflare','W',2,0,'any','splash',2,'2 damage to a creature and 1 to each touching enemy. Save halves.',1],
 ['Glass Lightning','W',3,1,'any','col',3,'3 damage to enemies in the same column. Save halves.'],
 ['Wardfall Burst','W',4,2,'any','blast',5,'5 damage to a creature and 2 to nearby enemies. Save halves.',2],
 ['Veil of Stillness','W',2,1,'enemyC','sleep',1,'A creature skips its next turn. Save negates.'],
 ['Read the Fracture','W',3,1,'none','draw',2,'Draw 2 cards.'],
 ['Sever the Seal','W',5,2,'enemyC','dmg',8,'8 damage to a creature. Save halves.'],
 ['Breachstorm','W',8,3,'none','aoe',7,'7 damage to all enemy creatures. Save halves.'],
 ['Lantern Blessing','C',1,0,'allyC','bless',1,'An allied creature gets +1 attack and +1 health.'],
 ['Balm of the Road','C',2,0,'ally','heal',6,'Heal 6.'],
 ['Sanctuary Chorus','C',4,1,'none','mheal',2,'Heal 2 to your hero and all your creatures.'],
 ['Cairnlight Rebuke','C',3,1,'enemyC','dmg',4,'4 damage to a creature. Save halves.'],
 ['Bell of Returning','C',5,2,'none','mheal',4,'Heal 4 to your hero and all your creatures.'],
 ['Wardkeeper Benediction','C',3,1,'allyC','bless',2,'An allied creature gets +2 attack and +2 health.'],
 ['Sun Through the Breach','C',6,3,'none','turn',8,'8 damage to enemy Undead. No Save or magic resistance.'],
 ['Bramble Snare','N',2,0,'enemyC','sleep',1,'A creature skips its next turn. Save negates.'],
 ['Sap of Renewal','N',2,0,'ally','heal',5,'Heal 5.'],
 ['Groveheart Growth','N',3,1,'allyC','bless',2,'An allied creature gets +2 attack and +2 health.'],
 ['Rootbound Surge','N',4,2,'any','splash',4,'4 damage to a creature and 2 to each touching enemy. Save halves.',2],
 ['Rain on the Ruins','N',5,2,'none','mheal',3,'Heal 3 to your hero and all your creatures.'],
 ['Song of the Far Road','J',2,0,'none','draw',1,'Draw 1 card.'],
 ['Courage in Chorus','J',2,1,'allyC','bless',1,'An allied creature gets +1 attack and +1 health.'],
 ['Ballad of Awakening','J',3,1,'allyC','haste',0,'Refresh an allied creature so it can move and attack again.'],
 ['Echo of the Bell','J',4,2,'none','draw',3,'Draw 3 cards.'],
 ['Last Verse of Dawn','J',5,2,'none','mheal',3,'Heal 3 to your hero and all your creatures.'],
 ['Flask of Mirefire','I',2,0,'any','dmg',3,'3 damage. Save halves.'],
 ['Tonic of the Watch','I',2,1,'allyC','bless',2,'An allied creature gets +2 attack and +2 health.'],
 ['Vial of Swiftstep','I',2,1,'allyC','haste',0,'Refresh an allied creature so it can move and attack again.'],
 ['Bottled Riftlight','I',1,1,'none','mana',1,'Gain 1 Mana this turn.'],
 ['Mender’s Draught','I',2,0,'ally','heal',6,'Heal 6.']
];
// name, slot, cost, rarity, effects
const gear=[
 ['Wardroad Blade','P',1,0,{atk:1}],
 ['Thornwood Spear','P',2,0,{atk:1,rch:1}],
 ['Sealbreaker Axe','P',3,1,{atk:2,thac0:-1}],
 ['Riftglass Knife','P',2,1,{atk:1,kw:'back'}],
 ['Mirefang Dagger','P',2,1,{atk:1,kw:'poison'}],
 ['Longwatch Bow','P',3,1,{atk:1,thac0:-2,rch:1}],
 ['Cairnwarden Hammer','P',3,2,{atk:3}],
 ['Briarhook Staff','P',3,2,{atk:2,rch:1}],
 ['Duskfang Twinblades','P',4,2,{atk:1,kw:'dbl'}],
 ['Sword of the Broken Seal','P',5,3,{atk:4,thac0:-2}],
 ['Wardroad Cloak','A',1,0,{ac:-1,hp:1}],
 ['Oakbound Buckler','A',1,0,{ac:-2}],
 ['Scale of the Marsh','A',2,1,{ac:-2,hp:1}],
 ['Breachwatch Mail','A',2,1,{ac:-3}],
 ['Thornmantle','A',3,1,{ac:-2,kw:'thorns'}],
 ['Lanternward Robe','A',2,1,{ac:-1,save:-3}],
 ['Cairnplate','A',4,2,{ac:-4,hp:1}],
 ['Runeshell Guard','A',3,2,{ac:-2,kw:'ward'}],
 ['Shield of the Last Gate','A',4,2,{ac:-2,hp:2,kw:'tough'}],
 ['Breachwyrm Scale','A',5,3,{ac:-4,hp:2,kw:'thorns'}],
 ['Lantern of Farseeing','I',2,0,{thac0:-1}],
 ['Rootbound Charm','I',2,1,{hp:2,save:-1}],
 ['Wayfinder Boots','I',2,1,{init:1}],
 ['Bellkeeper’s Token','I',2,1,{hp:1,kw:'ward'}],
 ['Wildsong Flute','I',3,1,{hp:2,kw:'heal'}],
 ['Wispglass Amulet','I',3,2,{save:-2,kw:'mr'}],
 ['Riftstrider Sandals','I',3,2,{init:1,kw:'haste'}],
 ['Thornheart Pendant','I',3,2,{hp:2,kw:'thorns'}],
 ['Ring of Old Roots','I',5,3,{hp:2,kw:'regen'}],
 ['Seal of the Green Court','I',5,3,{atk:2,hp:2,save:-2}]
];
if(EventCatalog){
 const creatureClasses=['F','W','C','T','R','N','J','B','U','H','M','K'];
 const spellKinds=['dmg','draw','heal','bless','sleep','chain','splash','aoe','mana','mheal'];
 const gearEffects=[
  {atk:1},{thac0:-1},{hp:2},{ac:-1},{init:1},{kw:'haste'},
  {atk:2,thac0:-1},{hp:2,save:-1},{kw:'mr',save:-2},{ac:-2,kw:'thorns'}
 ];
 EventCatalog.EVENTS.forEach((event,index)=>{
  const [creatureName,spellName,gearName]=event.cards;
  const cls=creatureClasses[index%creatureClasses.length];
  creatures.push([
   creatureName,cls,2+(index%5),1+(index%4),2+(index%5),18-(index%6),
   7-(index%3),1+(index%3)%3,13-(index%4),index%4,'N',
   ['rally','scout','heal','haste','back','ward','regen','tough','keen','thorns'][index%10]
  ]);
  const kind=spellKinds[index%spellKinds.length],amount=1+(index%6);
  const target=['dmg','splash','chain','aoe'].includes(kind)?'any':kind==='mana'||kind==='draw'||kind==='mheal'?'none':kind==='bless'||kind==='heal'?'allyC':'enemyC';
  const text={
   dmg:`${amount} damage. Save halves.`,
   draw:`Draw ${amount} card${amount===1?'':'s'}.`,
   heal:`Heal ${amount}.`,
   bless:`An allied creature gets +${amount} attack and +${amount} health.`,
   sleep:'A creature skips its next turn. Save negates.',
   chain:`${amount} damage to a creature, then it leaps to the nearest foe for less damage.`,
   splash:`${amount} damage to a creature and 1 to each touching enemy.`,
   aoe:`${amount} damage to all enemy creatures. Save halves.`,
   mana:'Gain 1 Mana this turn.',
   mheal:`Heal ${amount} to your hero and all your creatures.`
  }[kind];
  spells.push([spellName,['W','C','N','J','T','R','I'][index%7],1+(index%5),index%4,target,kind,amount,text]);
  const effects=gearEffects[index%gearEffects.length];
  gear.push([gearName,['P','A','I'][index%3],1+(index%4),index%4,effects]);
 });
}
const api={id:'broken-wards',name:'Beyond the Broken Wards',creatures,spells,gear};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversSecondSet=api;
})(typeof self!=='undefined'?self:globalThis);
