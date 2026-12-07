(function(root){
const SECOND=typeof require!=='undefined'?require('./second-set.js'):root.DelversSecondSet;
const PROMO=typeof require!=='undefined'?require('./first-promos.js'):root.DelversFirstPromos;
const COLS=4,ROWS=5,NT=COLS*ROWS,BACK=[...Array(COLS).keys()].map(i=>(ROWS-1)*COLS+i),FOEB=[...Array(COLS).keys()];
const KW={heal:'Healing: heals your hero 1 each turn',regen:'Regeneration: restores 2 health each turn',keen:'Keen: attacks hit 1 easier',haste:'Haste: can act when summoned',dbl:'Double attack: attacks twice each turn',poison:'Poison: failed Save takes 2 extra damage',para:'Paralysis: failed Save loses its turn',drain:'Drain: foe loses 1 attack',back:'Backstab: +ATK damage vs unhurt foes',mr:'Magic Resistance: 25% chance to block spells',tough:'Tough: attacks deal 1 less',thorns:'Thorns: attackers take 1 on hit',lifelink:'Lifelink: heals your hero 1 per hit',ward:'Ward: spells deal 2 less',rally:'Rally: on summon, adjacent allies gain 1 attack',scout:'Scout: on summon, draw 1 card',cleave:'Cleave: a kill grants an extra attack',evasion:'Evasion: a passed Save negates spell damage',dread:'Dread: on summon, adjacent foes lose 1 move',blink:'Blink: the first attack on it each turn is 3 harder to land',charge:'Charge: +1 damage after it has moved this turn',sunder:'Sunder: a hit worsens the foe Guard by 1',wither:'Wither: a hit permanently cuts the foe max health by 1',hide:'Stonehide: ignores the first damage it takes each battle',rites:'Last Rites: when it falls, your hero heals 2',smite:'Smite: +2 damage against Undead and Demons'};
const imm=c=>c.cls=='U'||c.cls=='K';
const CL={F:['Fighter','#b3402a'],W:['Wizard','#3a62b8'],C:['Cleric','#b8921f'],T:['Thief','#7a4aa8'],R:['Ranger','#3b8a4a'],N:['Druid','#53843e'],J:['Bard','#ad5479'],B:['Beast','#7a6648'],U:['Undead','#5a5a7a'],G:['Giant','#8a5a2b'],D:['Dragon','#b02a4a'],E:['Elemental','#2a8aa0'],K:['Construct','#6b6b6b'],H:['Fey','#5c9a83'],M:['Monstrosity','#855d63'],Q:['Demon','#8c3d54'],P:['Weapon','#9a4a2a'],A:['Armour','#4a6a9a'],I:['Magic Item','#2f8f8f']};
const RN=['Common','Uncommon','Rare','Legendary'],RC=['#8a8a8a','#3b8a4a','#3a62b8','#c98a1a'];
const CLASS={F:'Fighter',W:'Wizard',C:'Cleric',T:'Thief',R:'Ranger',N:'Druid',J:'Bard'},CTYPE={F:'Humanoid',W:'Humanoid',C:'Humanoid',T:'Humanoid',R:'Humanoid',N:'Humanoid',J:'Humanoid',B:'Beast',U:'Undead',G:'Giant',D:'Dragon',E:'Elemental',K:'Construct',H:'Fey',M:'Monstrosity',Q:'Demon'};
// name,class,cost,attack,health,Aim,Guard,initiative (movement),save,rarity,alignment,keyword,reach (default 1)
const CR=[
['Squire','F',1,1,2,20,8,1,16,0,'LG'],['Town Guard','F',2,2,3,19,6,1,15,0,'LN','tough'],['Tusk Raider','F',2,3,1,18,6,2,16,0,'CE','haste'],['Pikeman','F',2,2,2,19,7,1,15,0,'LN','',2],['Dwarf Fighter','F',4,3,4,16,3,1,10,1,'LG','tough'],['Paladin','F',5,4,5,15,2,1,11,2,'LG','heal'],['Bladedancer','F',3,2,2,16,5,2,12,1,'CN','dbl'],['Emberguard Knight','F',4,3,4,16,3,1,11,1,'LG','tough'],
['Apprentice','W',1,1,1,20,9,1,13,0,'NG'],['Illusionist','W',3,2,3,19,8,2,11,1,'N','para'],['Evoker','W',4,3,2,18,8,1,10,1,'N','',2],['Archmage','W',6,4,5,13,4,1,7,2,'NG','mr',2],['Battle Mage','W',5,3,4,16,6,1,9,2,'N','keen',2],
['Acolyte','C',2,1,3,19,7,1,12,0,'LG','heal'],['Priest','C',4,2,5,18,5,1,10,1,'NG','heal'],['War Cleric','C',3,3,3,17,4,1,11,1,'LN','lifelink'],['High Priestess','C',6,3,6,16,4,1,8,2,'LG','heal'],
['Cutpurse','T',1,1,1,20,7,3,14,0,'CN'],['Goblin Skulker','T',1,1,1,19,6,2,15,0,'NE','haste'],['Cat Burglar','T',2,2,1,18,6,3,13,1,'CN','back'],['Assassin','T',4,4,2,15,5,3,12,2,'LE','back'],
['Woodsman','R',2,2,2,18,7,2,14,0,'NG'],['Hunter','R',2,2,2,19,7,2,14,0,'N','',2],['Elven Ranger','R',3,2,3,14,5,2,13,1,'CG','keen',2],['Beastmaster','R',5,3,4,15,5,2,11,2,'CG','',2],['Druid','R',3,2,3,17,6,2,11,1,'N','regen'],
['Giant Rat','B',1,1,1,20,7,2,15,0,'N'],['Harpy','B',2,2,1,18,6,3,14,1,'CE','drain'],['Dire Wolf','B',3,3,3,17,6,3,15,0,'N','haste'],['Giant Spider','B',4,3,3,16,4,2,12,1,'CE','poison'],['Owlbear','B',5,4,6,16,5,2,13,1,'N'],['Griffon','B',5,4,4,15,4,3,11,2,'N'],
['Skeleton','U',3,2,4,18,7,1,14,0,'NE'],['Zombie','U',2,2,3,19,8,1,16,0,'NE','tough'],['Shadow','U',3,2,2,17,4,3,12,1,'CE','back'],['Vampire Spawn','U',4,3,3,16,5,2,11,1,'CE','lifelink'],['Ghoul','U',4,3,4,17,6,2,13,1,'CE','para'],['Wight','U',5,4,5,15,5,2,10,2,'LE','drain'],['Wraith','U',6,4,4,14,2,2,8,2,'NE','lifelink'],['Lich','U',7,5,6,13,0,1,6,3,'LE','regen',2],
['Ogre','G',5,5,5,17,5,1,14,1,'CE'],['Hill Giant','G',6,5,6,16,4,1,12,2,'CE','',2],['Troll','G',6,5,6,15,4,1,12,2,'CE','regen'],['Ancient Treant','G',6,4,8,17,5,1,10,2,'N','thorns'],['Cyclops','G',7,6,7,14,3,1,10,2,'CN','',2],
['Pseudodragon','D',2,1,2,19,5,3,12,1,'NG','mr'],['Wyvern','D',4,3,4,16,4,3,11,2,'N','poison',2],['Red Dragon','D',8,7,8,11,-1,3,6,3,'CE','mr',2],
['Fire Elemental','E',4,4,3,16,5,2,12,1,'N','thorns'],['Air Elemental','E',4,3,3,16,3,3,12,1,'N','haste',2],['Earth Elemental','E',5,4,6,16,2,1,11,2,'N','tough'],['Briar Elemental','E',3,2,4,18,6,1,13,1,'N','thorns'],
['Gargoyle','K',3,2,3,17,4,2,13,1,'CE','tough'],['Gelatinous Cube','K',4,3,6,18,8,1,14,1,'N','para'],['Clay Golem','K',5,4,6,15,3,1,9,2,'N','mr'],
// Cheap legends have distinct utility but remain vulnerable to focused removal.
['Sister Cera, Last Candle','C',1,0,2,20,9,1,14,3,'LG','heal',1,'regen'],
['Nim, Gatemarket Guide','T',2,2,2,17,8,3,16,3,'CN','haste',1,'back'],
['Ashen Road Escort','F',3,2,4,19,7,1,15,0,'LN','',2],
['Hollow Seal Scribe','W',3,2,3,18,7,1,10,1,'N','mr',2],
['Gloamwood Lookout','R',3,3,2,18,7,2,14,1,'NG','keen',2],
['Rustfang Runner','T',2,1,2,18,7,3,14,0,'CN','haste'],
['Ashen Standard-Bearer','F',3,2,4,19,6,1,14,1,'LG','heal'],
['Lanternbound Adept','W',2,1,2,19,8,1,11,0,'NG','ward'],
['Emberheart Confessor','C',4,2,5,18,5,1,9,2,'LG','mr'],
['Vaultstep Infiltrator','T',3,2,3,18,7,2,14,1,'CN','back'],
['Embertrail Archer','R',3,2,3,17,7,2,13,0,'NG','',2]
].map(a=>({t:'c',name:a[0],cls:a[1],ct:CTYPE[a[1]],cost:a[2],atk:a[3],hp:a[4],thac0:a[5],ac:a[6],init:a[7],save:a[8],rar:a[9],al:a[10],kw:a[11]||'',rch:a[12]||1,...(a[13]?{k2:a[13]}:{}),...(a[14]?{st:a[14]}:{})}));
// name,class,cost,rarity,target,kind,amount,text
const SP=[
['Magic Missile','W',1,0,'any','dmg',3,'3 dmg, no attack roll. Save halves.'],['Burning Hands','W',2,0,'any','splash',3,'3 dmg to a creature and 2 to each creature touching it. Save halves.',2],['Lightning Bolt','W',3,1,'any','col',4,'4 dmg to a creature and every enemy behind or in front of it in the same column. Save halves.'],
['Fireball','W',4,2,'any','blast',4,'4 dmg to a creature and 2 to every enemy within 1 tile (diagonals too). Save halves.',2],['Cone of Cold','W',4,2,'any','rowl',3,'3 dmg to a creature and every enemy in the same row. Save halves.'],['Chain Lightning','W',5,2,'any','chain',6,'6 dmg to a creature, then it leaps to the nearest foe within 2 tiles for 4, then 2. Save halves.'],['Meteor Swarm','W',7,3,'none','aoe',6,'6 dmg to all enemy creatures. Save halves.'],
['Sleep','W',2,1,'enemyC','sleep',1,'Foe skips its next turn. Save negates.'],['Hold Person','W',3,2,'enemyC','sleep',2,'Foe skips its next 2 turns. Save negates.'],
['Cure Light Wounds','C',1,0,'ally','heal',4,'Heal 4.'],['Cure Serious Wounds','C',3,1,'ally','heal',8,'Heal 8.'],['Bless','C',2,0,'allyC','bless',1,'+1 attack, +1 health.'],['Smite','C',3,1,'enemyC','dmg',4,'4 dmg to a creature. Save halves.'],
['Arcane Insight','W',2,1,'none','draw',2,'Draw 2 cards.'],['Disintegrate','W',6,3,'enemyC','dmg',10,'10 dmg to a creature. Save halves.'],['Turn Undead','C',3,1,'none','turn',5,'5 dmg to enemy Undead. No Save or magic resistance.'],['Mass Cure Wounds','C',5,2,'none','mheal',3,'Heal 3 to your hero and all your creatures.'],['Mana Potion','I',0,1,'none','mana',1,'Gain 1 Mana this turn.'],['Potion of Healing','I',1,0,'ally','heal',5,'Heal 5.'],['Potion of Heroism','I',2,1,'allyC','bless',2,'+2 attack, +2 health.'],['Potion of Speed','I',2,1,'allyC','haste',0,'The creature refreshes: it may move and attack again this turn.'],['Wand of Lightning','I',4,2,'any','dmg',6,'6 dmg. Save halves.']
,['Emberwatch Vigil','C',3,1,'none','mheal',2,'Heal 2 to your hero and all your creatures.'],
['Lantern Study','W',1,0,'none','draw',1,'Draw 1 card.'],
['Hearthward Prayer','C',2,1,'allyC','heal',6,'Heal an allied creature for 6.'],
['Ashen Reprisal','W',4,2,'any','chain',5,'5 dmg to a creature, then leaps to the nearest foe within 2 tiles for 3, then 1. Save halves.']
].map(a=>({t:'s',name:a[0],cls:a[1],cost:a[2],rar:a[3],tg:a[4],kind:a[5],n:a[6],n2:a[8],txt:a[7],sub:a[1]=='I'?'Magic Item':'Spell'}));
const KN=k=>KW[k].split(':')[0];
const GT=d=>[d.atk&&`+${d.atk} attack`,d.thac0&&(d.thac0<0?`+${-d.thac0} to hit`:`${-d.thac0} to hit`),d.ac&&`Guard ${d.ac}`,d.hp&&`+${d.hp} health`,d.init&&`+${d.init} initiative`,d.rch&&`+${d.rch} reach`,d.save&&`Save ${d.save}`,d.kw&&KN(d.kw)].filter(Boolean).join(', ');
// name,class (P weapon, A armour, I magic),cost,rarity,effects. A creature carries one weapon and one armour.
const IT=[
['Dagger','P',1,0,{atk:1}],['Club','P',1,0,{atk:2,thac0:1}],['Spear','P',2,0,{atk:1,rch:1}],['Poisoned Dagger','P',2,1,{atk:1,kw:'poison'}],['Assassin Knife','P',2,1,{atk:1,kw:'back'}],['Rapier','P',2,1,{atk:1,thac0:-1,init:1}],['Long Sword','P',2,1,{atk:2,thac0:-1}],['Halberd','P',3,1,{atk:2,rch:1}],['Longbow','P',3,1,{atk:1,thac0:-2,rch:1}],['War Hammer','P',3,2,{atk:3}],['Twin Axes','P',3,2,{atk:1,kw:'dbl'}],['Vampiric Blade','P',3,2,{atk:2,kw:'lifelink'}],['Flame Tongue','P',4,2,{atk:3,thac0:-2}],['Vorpal Blade','P',5,3,{atk:4,thac0:-3}],
['Leather Armor','A',1,0,{ac:-1,hp:1}],['Shield','A',1,0,{ac:-2}],['Buckler','A',1,0,{ac:-1,init:1}],['Chain Mail','A',2,1,{ac:-3}],['Tower Shield','A',2,1,{ac:-1,hp:2,kw:'tough'}],['Warding Robes','A',2,1,{ac:-1,hp:1,save:-3}],['Spiked Mail','A',3,1,{ac:-2,kw:'thorns'}],['Mithril Shirt','A',3,2,{ac:-3,init:1}],['Plate Armor','A',4,2,{ac:-4,hp:1,kw:'tough'}],['Dragonscale Mail','A',5,3,{ac:-5,hp:2,save:-2,kw:'thorns'}],
['Boots of Speed','I',2,1,{init:1,kw:'haste'}],['Cloak of Elvenkind','I',2,1,{ac:-1,init:1}],['Amulet of Health','I',2,1,{hp:3}],['Eye of Keenness','I',2,1,{kw:'keen',atk:1}],['Rod of Reaching','I',2,1,{rch:1}],['Bracers of Defense','I',3,1,{ac:-2,save:-1}],['Ring of Protection','I',3,2,{ac:-1,save:-2}],['Amulet of Warding','I',3,2,{kw:'mr',save:-2}],['Gauntlets of Ogre Power','I',3,2,{atk:2}],['Staff of Striking','I',3,2,{atk:2,thac0:-1,rch:1}],['Winged Boots','I',4,2,{init:2}],['Ring of Regeneration','I',5,3,{hp:2,kw:'regen'}],['Orb of Dragonkind','I',6,3,{atk:3,hp:3,ac:-2}]
,['Deep Anvil Charm','I',2,1,{hp:1,save:-2,kw:'ward'}]
].map(a=>({t:'i',name:a[0],cls:a[1],cost:a[2],rar:a[3],tg:'allyC',kind:'gear',d:a[4],txt:GT(a[4]),sub:CL[a[1]][0],slot:a[1]}));
for(const c of [...CR,...SP,...IT])c.set='first';
CR.push(...PROMO.creatures.map(a=>({t:'c',name:a[0],cls:a[1],ct:CTYPE[a[1]],cost:a[2],atk:a[3],hp:a[4],thac0:a[5],ac:a[6],init:a[7],save:a[8],rar:a[9],al:a[10],kw:a[11]||'',rch:a[12]||1,...(a[13]?{k2:a[13]}:{}),...(a[14]?{st:a[14]}:{}),set:'first'})));
SP.push(...PROMO.spells.map(a=>({t:'s',name:a[0],cls:a[1],cost:a[2],rar:a[3],tg:a[4],kind:a[5],n:a[6],txt:a[7],n2:a[8],...(a[9]&&Object.keys(a[9]).length?{bonus:a[9]}:{}),sub:a[1]==='I'?'Magic Item':'Spell',set:'first'})));
IT.push(...PROMO.gear.map(a=>({t:'i',name:a[0],cls:a[1],cost:a[2],rar:a[3],tg:'allyC',kind:'gear',d:a[4],txt:GT(a[4]),sub:CL[a[1]][0],slot:a[1],set:'first'})));
CR.push(...SECOND.creatures.map(a=>({t:'c',name:a[0],cls:a[1],ct:CTYPE[a[1]],cost:a[2],atk:a[3],hp:a[4],thac0:a[5],ac:a[6],init:a[7],save:a[8],rar:a[9],al:a[10],kw:a[11]||'',rch:a[12]||1,...(a[13]?{k2:a[13]}:{}),...(a[14]?{st:a[14]}:{}),set:SECOND.id})));
SP.push(...SECOND.spells.map(a=>({t:'s',name:a[0],cls:a[1],cost:a[2],rar:a[3],tg:a[4],kind:a[5],n:a[6],txt:a[7],n2:a[8],...(a[9]?{bonus:a[9]}:{}),sub:a[1]==='I'?'Magic Item':'Spell',set:SECOND.id})));
IT.push(...SECOND.gear.map(a=>({t:'i',name:a[0],cls:a[1],cost:a[2],rar:a[3],tg:'allyC',kind:'gear',d:a[4],txt:GT(a[4]),sub:CL[a[1]][0],slot:a[1],set:SECOND.id})));
const EV=typeof require!=='undefined'?require('./event-catalog.js'):root.DelversEventCatalog;
const PROMOS=new Set(Object.values(EV.rotation).flatMap(r=>r.flatMap(e=>e.cards)));
// One wording for shared effects, so spell text reads the same in every set.
const TIDY=[[/\bdmg\b/g,'damage'],[/Heal (\d+) to your hero and all your creatures/g,'Heal your hero and all your creatures for $1'],
 [/(?:Refresh an allied creature so it can move and attack again|The creature refreshes: it may move and attack again this turn)/g,'An allied creature may move and attack again'],
 [/A failed Save also pushes it one tile toward its own side if empty; a successful Save halves damage/g,'Failed Save: pushed back 1 tile if empty. Save halves damage'],
 [/one tile toward its own side if empty/g,'back 1 tile if empty'],[/, then it leaps to/g,', then leaps to'],[/Keen aim/g,'Keen'],[/Its Guard improves by (\d+)/g,'It gets +$1 Guard'],[/loses (\d+) movement on its next turn/g,'gets -$1 movement next turn'],
 [/loses (\d+) attack for the battle, to a minimum of \d+/g,'gets -$1 attack for the battle'],[/\+(\d+) attack and \+(\d+) health and gains Keen/g,'+$1 attack, +$2 health, Keen'],
 [/\+(\d+) attack and \+(\d+) health/g,'+$1 attack, +$2 health'],[/The creature's Guard improves by (\d+)/g,'It gets +$1 Guard']];
const tidy=s=>TIDY.reduce((x,[r,v])=>x.replace(r,v),s);
// Creature subtypes: new sets can set one as the optional 15th creature field; otherwise this map applies. A race for Humanoids (Human unless listed), a kind for other creature types (generic names only).
const SUBTYPE={};
const subs=(t,names)=>names.split('|').forEach(n=>SUBTYPE[n]=t);
subs('Dwarf','Dwarf Fighter|Anvil Oathkeeper|Ruinshield Veteran|Pitgate Liberator|Ironmaw Peacemaker|Furnace Mechanic');
subs('Elf','Elven Ranger|Gloamwood Lookout|Embertrail Archer|Wildward Tracker|Thornpath Stalker|Archway Briar-Tender|Hollow-Oak Hearthkeeper|Thorncircle Tender|Ilyra, Voice of the Grove|Wildsong Player|Mothfire Arcanist|Mothlight Keeper|Bladedancer');
subs('Halfling','Nim, Gatemarket Guide|Cutpurse|Reformed Pickpocket|Roadside Herbalist|Tamsin, Keeper of Keys|Mireglass Smuggler|Hearthsong Wanderer|Silkroad Courier|Bellroad Messenger|Cat Burglar');
subs('Orc','Tusk Raider|Breachwall Pikewarden|Gatehold Captain|Wardline Commander|Ironmaw Peacemaker|Drumtrail Scout');
subs('Goblin','Goblin Skulker|Rustfang Runner|Gloomthread Cutter|Breachway Cutthroat|Vaultstep Infiltrator|Hushed Contractor|Cloister Shadow');
subs('Gnome','Lanternbound Adept|Foundry Apprentice|Sealflare Technician|Glyphbreak Apprentice|Ledger Conservator|Hollow Seal Scribe');
subs('Rodent','Giant Rat|Ropegnaw Packrat');subs('Bird','Harpy|Griffon');subs('Wolf','Dire Wolf|Hollowfang Wolf');
subs('Spider','Giant Spider|Webhush Lullaby-Weaver');subs('Bear','Owlbear');subs('Boar','Bramblehide Boar');subs('Reptile','Mireback Crocodile');subs('Deer','Ridgehorn Stag');subs('Insect','Gloomwing Moth');
subs('Skeleton','Skeleton|Cryptjaw Bonecaller');subs('Zombie','Zombie|Larder Gnawer');subs('Spirit','Shadow|Bedside Shade|Hearthbound Wraith|Cairn Lantern Wraith|Wraith|Gravebound Watcher');
subs('Vampire','Vampire Spawn|Pale Court Postmaster');subs('Ghoul','Ghoul');subs('Wight','Wight|Hourglass Wight|Hollow Oath Revenant');subs('Lich','Lich');
subs('Ogre','Ogre|Stumpbound Woodcutter');subs('Hill Giant','Hill Giant|Cairn Giant');subs('Troll','Troll');subs('Treant','Ancient Treant');subs('Cyclops','Cyclops');
subs('Drake','Pseudodragon|Beacon Pseudodragon|Wyvern|Postroad Wyvern|Riftwing Drake');subs('Dragon','Red Dragon|Vhalra, the Breachwyrm');
subs('Fire','Fire Elemental|Orrery Ember-Sprite');subs('Air','Air Elemental|Kiteflight Sylph');subs('Earth','Earth Elemental|Mossback Boulderling');subs('Water','Mirewater Elemental');subs('Plant','Briar Elemental');subs('Storm','Stormglass Elemental');
subs('Gargoyle','Gargoyle|Perchwarden Gargoyle');subs('Ooze','Gelatinous Cube');subs('Golem','Clay Golem|Lightning-Rod Golem|Riftstone Colossus|Runeshell Guardian|Accord Guardian');subs('Automaton','Breachseal Automaton');
subs('Reptile','Shardclaw Basilisk|Mirecoil Serpent');subs('Burrower','Gravelmaw Burrower');subs('Chimera','Cairnback Manticore');subs('Hydra','Blackfen Hydra');subs('Lurker','Gloamreef Lurker');
subs('Sprite','Dustveil Wisp|Veilwing Courier|Veilwing Herald');subs('Courtier','Briar Court Envoy|Groveheart Envoy|Elder of the Green Court');subs('Trickster','Thorncrown Trickster');
subs('Imp','Ashrift Imp');subs('Fiend','Veilbound Demon|Cinderveil Temptress');
const STFALL={Humanoid:'Human'};
const ALL=[...CR,...SP,...IT],BN={};ALL.forEach(c=>{if(c.t==='s'&&c.txt)c.txt=tidy(c.txt);if(BN[c.name])throw new Error('Duplicate card: '+c.name);BN[c.name]=c;if(PROMOS.has(c.name))c.promo=true;if(c.t==='c')c.st=c.st||SUBTYPE[c.name]||STFALL[c.ct]||c.ct});
// Starter decks: 30 cards, Common and Uncommon only, at most 3 copies each. Choosing one after the tutorial adds these cards to your collection.
const STARTERS=[
{id:'iron',name:'Ironwall Vanguard',icon:'🛡️',tag:'Tough fighters and armour. Easy to learn.',cards:{'Squire':3,'Town Guard':3,'Pikeman':3,'Tusk Raider':2,'Bladedancer':2,'Dwarf Fighter':2,'Emberguard Knight':2,'Ogre':1,'Gargoyle':1,'Shield':2,'Leather Armor':1,'Long Sword':2,'Chain Mail':1,'Spear':1,'Tower Shield':1,'Potion of Healing':2,'Bless':1}},
{id:'arcane',name:'Emberlight Mages',icon:'🔥',tag:'Spells that burn and heal behind sturdy casters.',cards:{'Apprentice':3,'Acolyte':2,'Illusionist':3,'Evoker':3,'Priest':2,'War Cleric':3,'Fire Elemental':2,'Pseudodragon':1,'Skeleton':3,'Magic Missile':3,'Burning Hands':2,'Lightning Bolt':1,'Air Elemental':1,'Smite':1}},
{id:'shadow',name:'Shadow Hunt',icon:'🏹',tag:'Fast hasty strikers and beasts. Hits first.',cards:{'Goblin Skulker':2,'Cutpurse':1,'Giant Rat':1,'Cat Burglar':3,'Hunter':3,'Woodsman':3,'Dire Wolf':3,'Elven Ranger':3,'Druid':2,'Harpy':2,'Giant Spider':2,'Owlbear':1,'Poisoned Dagger':1,'Longbow':1,'Magic Missile':1,'Potion of Healing':1}}
].map(d=>({...d,list:Object.entries(d.cards).flatMap(([n,k])=>Array(k).fill(n))}));
const STARTER_PRICE=400;
// Pack odds: percent chance of Common/Uncommon/Rare/Legendary per card, by pack tier. The last card of a pack is upgraded to at least PACK_MIN[t].
const PACK_W={1:[70,22,7,1],2:[50,30,16,4],3:[30,32,28,10]},PACK_MIN={1:1,2:1,3:2},PACK_SIZE=5,PACK_PRICE=100,SELL=[3,10,25,60];
// Index-aligned with three daily and FOUR weekly missions; zeros are pack-only rewards.
const MISSION_GOLD={daily:[15,10,10],weekly:[50,0,0,35]};
// Opening bases (12,16,40) pay 30+30+40; the first-clear floor never applies to farming.
function campaignGold(base,first,tier=1){return Math.round((first?Math.max(30,base):Math.max(3,base*.15))*([0,1,1.35,1.75][tier]||1))}
function lossGold(base){return Math.max(2,Math.round(base*.05))}
function packSlots(t){const w=PACK_W[t]||PACK_W[1],m=PACK_MIN[t]||1,last=w.slice();for(let k=0;k<m;k++){last[m]+=last[k];last[k]=0}
 return Array.from({length:PACK_SIZE},(_,i)=>i==PACK_SIZE-1?last:w)}
const hasSubtype=(c,t)=>!!c&&c.t==='c'&&c.st===t;
const SUBTYPES=[...new Set(ALL.filter(c=>c.t==='c').map(c=>c.st))].sort();
const api={hasSubtype,SUBTYPES,PACK_W,PACK_MIN,PACK_SIZE,PACK_PRICE,SELL,packSlots,campaignGold,lossGold,MISSION_GOLD,STARTERS,STARTER_PRICE,COLS,ROWS,NT,BACK,FOEB,KW,imm,CL,CLASS,CTYPE,RN,RC,CR,SP,IT,GT,ALL,BN};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversCards=api;
})(typeof self!=='undefined'?self:globalThis);
