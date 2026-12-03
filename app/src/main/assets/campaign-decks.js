(function(root){
'use strict';
const C=typeof require!=='undefined'?require('./cards.js'):root.DelversCards;
// One faction per boss group; each group's two skirmishes favour a different arm.
const rows=[
 ['Rustfang tollkeepers',['T','R','B'],['Giant Rat','Goblin Skulker','Cutpurse','Rustfang Runner'],['Potion of Speed','Potion of Healing','Potion of Heroism'],['Dagger','Poisoned Dagger']],
 ['Ashen Road deserters',['F','T','R'],['Town Guard','Squire','Ashen Road Escort','Cat Burglar'],['Potion of Healing','Potion of Heroism','Potion of Speed'],['Shield','Long Sword']],
 ['Gutterband pack',['T','B','F'],['Goblin Skulker','Dire Wolf','Giant Rat','Ogre'],['Potion of Heroism','Potion of Speed','Potion of Healing'],['Club','Leather Armor']],
 ['Pale Court servants',['U','W'],['Zombie','Skeleton','Ghoul','Apprentice'],['Magic Missile','Sleep','Arcane Insight','Lantern Study','Disintegrate'],['Dagger','Warding Robes']],
 ['Ashen congregation',['C','U'],['Acolyte','Zombie','Wraith','Priest','Emberheart Confessor'],['Bless','Cure Light Wounds','Hearthward Prayer','Emberwatch Vigil','Turn Undead'],['Shield','Amulet of Health']],
 ['Ironmaw host',['F','G','B'],['Tusk Raider','Ogre','Dire Wolf','Emberguard Knight'],['Potion of Heroism','Potion of Healing','Potion of Speed'],['Club','Twin Axes']],
 ['Cairn oathkeepers',['B','G','K'],['Gargoyle','Earth Elemental','Ogre','Hill Giant'],['Potion of Healing','Potion of Heroism'],['Leather Armor','Tower Shield']],
 ['Spiderthrone hunters',['T','B','W'],['Giant Spider','Assassin','Illusionist','Cat Burglar'],['Sleep','Hold Person','Magic Missile','Arcane Insight'],['Poisoned Dagger','Dagger']],
 ['Cogwright engines',['K','E','W'],['Gargoyle','Clay Golem','Fire Elemental','Apprentice'],['Magic Missile','Lightning Bolt','Arcane Insight','Fireball'],['Warding Robes','Amulet of Warding']],
 ['Hollow legion',['U','F'],['Skeleton','Zombie','Wight','Emberguard Knight'],['Potion of Heroism','Potion of Healing','Potion of Speed'],['Shield','Long Sword']],
 ['Cinder brood',['D','W','F'],['Pseudodragon','Wyvern','Red Dragon','Evoker'],['Burning Hands','Fireball','Ashen Reprisal','Magic Missile','Meteor Swarm'],['Dagger','Flame Tongue']],
 ['Dusk-drake brood',['D','E','G'],['Pseudodragon','Wyvern','Red Dragon','Air Elemental'],['Burning Hands','Cone of Cold','Magic Missile','Meteor Swarm'],['Leather Armor','Amulet of Health']],
 ['Gloom-weavers',['T','U','W'],['Shadow','Wraith','Illusionist','Hollow Seal Scribe'],['Sleep','Hold Person','Arcane Insight','Magic Missile'],['Dagger','Cloak of Elvenkind']],
 ['Marrow pit champions',['G','B','F'],['Ogre','Troll','Dire Wolf','Tusk Raider'],['Potion of Heroism','Potion of Healing','Potion of Speed'],['Club','War Hammer']],
 ['Drowned archivists',['K','W','E'],['Clay Golem','Gargoyle','Hollow Seal Scribe','Air Elemental'],['Arcane Insight','Lantern Study','Cone of Cold','Magic Missile','Disintegrate'],['Warding Robes','Amulet of Warding']],
 ['Tidebound host',['E','D','B'],['Air Elemental','Pseudodragon','Wyvern','Harpy'],['Cone of Cold','Lightning Bolt','Magic Missile','Potion of Healing'],['Leather Armor','Rod of Reaching']],
 ['Thorn court',['R','E','B'],['Briar Elemental','Druid','Gloamwood Lookout','Embertrail Archer','Giant Spider'],['Cure Light Wounds','Hearthward Prayer','Bless','Potion of Healing','Emberwatch Vigil'],['Leather Armor','Longbow']],
 ['Antlered hunt',['B','R','G'],['Dire Wolf','Beastmaster','Ancient Treant','Elven Ranger'],['Potion of Speed','Potion of Heroism','Potion of Healing'],['Leather Armor','Longbow']],
 ['Starless court',['U','W','D'],['Shadow','Wraith','Lich','Pseudodragon'],['Sleep','Magic Missile','Arcane Insight','Disintegrate'],['Dagger','Amulet of Warding']],
 ['Undying throne',['F','C','W','D'],['Emberguard Knight','Paladin','Archmage','Red Dragon'],['Bless','Cure Light Wounds','Magic Missile','Meteor Swarm'],['Shield','Long Sword']],
 ['Last Gate wardens',['F','C','K'],['Wardroad Sentinel','Breachwall Pikewarden','Sera, Gate Warden','Breachseal Automaton'],['Lantern Blessing','Balm of the Road','Sanctuary Chorus'],['Wardroad Blade','Oakbound Buckler','Shield of the Last Gate']],
 ['Green Court',['H','N','B'],['Dustveil Wisp','Briar Court Envoy','Thorncrown Trickster','Bramblehide Boar'],['Bramble Snare','Sap of Renewal','Groveheart Growth'],['Thornwood Spear','Wardroad Cloak','Thornheart Pendant']],
 ['Sealkeepers',['W','K','E'],['Riftlight Researcher','Glyphbreak Apprentice','Breachseal Automaton','Neris, Sealkeeper'],['Rift Spark','Sealflare','Read the Fracture'],['Wardroad Blade','Lantern of Farseeing','Runeshell Guard']],
 ['Breachwyrm brood',['D','M','E'],['Riftwing Drake','Mirecoil Serpent','Vhalra, the Breachwyrm','Stormglass Elemental'],['Rift Spark','Sealflare','Wardfall Burst'],['Thornwood Spear','Wardroad Cloak','Breachwyrm Scale']],
 ['Bellroad keepers',['C','F','K'],['Covenant Healer','Wardroad Sentinel','Vigil Bell Priest','Ravel, the Bell Unbroken'],['Lantern Blessing','Balm of the Road','Sanctuary Chorus'],['Wardroad Blade','Oakbound Buckler']],
 ['High cairn guardians',['G','K','B'],['Cairn Giant','Runeshell Guardian','Gravelmaw Burrower','Riftstone Colossus'],['Balm of the Road','Sap of Renewal','Groveheart Growth'],['Oakbound Buckler','Thornwood Spear']],
 ['Keykeepers',['T','R','W'],['Tamsin, Keeper of Keys','Ruinway Guide','Riftlight Researcher','Wildward Tracker'],['Rift Spark','Sealflare','Read the Fracture'],['Wardroad Blade','Lantern of Farseeing']],
 ['Ledger sentinels',['K','W','E'],['Breachseal Automaton','Runeshell Guardian','Riftlight Researcher','Stormglass Elemental'],['Rift Spark','Sealflare','Read the Fracture'],['Lantern of Farseeing','Runeshell Guard']],
 ['Far Lantern caravan',['R','F','T'],['Mara, the Far Lantern','Breachland Pathfinder','Wardroad Sentinel','Ruinway Guide'],['Lantern Blessing','Balm of the Road','Groveheart Growth'],['Wardroad Blade','Wardroad Cloak']],
 ['Vaultmark saboteurs',['T','W','K'],['Vaultmark Saboteur','Breachway Cutthroat','Glyphbreak Apprentice','Breachseal Automaton'],['Rift Spark','Sealflare','Read the Fracture'],['Wardroad Blade','Lantern of Farseeing']],
 ['Living boundary',['N','H','B'],['Ilyra, Voice of the Grove','Thorncircle Tender','Briar Court Envoy','Bramblehide Boar'],['Bramble Snare','Sap of Renewal','Groveheart Growth'],['Thornwood Spear','Wardroad Cloak']],
 ['Blackfen creatures',['M','B','N'],['Blackfen Hydra','Mirecoil Serpent','Mireback Crocodile','Grovebind Druid'],['Bramble Snare','Sap of Renewal','Groveheart Growth'],['Thornwood Spear','Wardroad Cloak']],
 ['Unforgotten singers',['J','C','U'],['Orin, the Unforgotten Verse','Hearthsong Wanderer','Riftway Storysinger','Cairn Lantern Wraith'],['Lantern Blessing','Balm of the Road','Sanctuary Chorus'],['Wardroad Blade','Oakbound Buckler']],
 ['Oathroad guardians',['U','F','C'],['Hollow Oath Revenant','Gravebound Watcher','Wardroad Sentinel','Cairnroad Medic'],['Lantern Blessing','Balm of the Road','Sanctuary Chorus'],['Wardroad Blade','Oakbound Buckler']],
 ['Reforged foundry',['W','K','E'],['Riftlight Researcher','Breachseal Automaton','Runeshell Guardian','Stormglass Elemental'],['Rift Spark','Sealflare','Read the Fracture'],['Lantern of Farseeing','Runeshell Guard']],
 ['Riftstone host',['K','E','G','F'],['Riftstone Colossus','Breachseal Automaton','Stormglass Elemental','Cairn Giant','Wardroad Sentinel'],['Rift Spark','Sealflare','Wardfall Burst'],['Wardroad Blade','Runeshell Guard']],
 ['First sealkeepers',['W','K','F'],['Sealkeeper Magus','Breachseal Automaton','Wardroad Sentinel','Ruinshield Veteran'],['Rift Spark','Sealflare','Read the Fracture'],['Wardroad Blade','Runeshell Guard']],
 ['Stormglass tempest',['E','D','M'],['Stormglass Elemental','Riftwing Drake','Mirecoil Serpent','Gravelmaw Burrower'],['Rift Spark','Sealflare','Wardfall Burst'],['Thornwood Spear','Wardroad Cloak']],
 ['Veilwing emissaries',['H','N','J'],['Veilwing Herald','Briar Court Envoy','Thorncircle Tender','Riftway Storysinger'],['Bramble Snare','Sap of Renewal','Groveheart Growth'],['Thornwood Spear','Wardroad Cloak']],
 ['First Warden',['K','F','E'],['Riftstone Colossus','Breachseal Automaton','Wardroad Sentinel','Stormglass Elemental'],['Rift Spark','Sealflare','Wardfall Burst'],['Wardroad Blade','Runeshell Guard']]
];
const THEMES=rows.map(([name,classes,signature,spells,gear])=>({name,classes,signature,spells,gear}));
function build(encounter,rarity,random=Math.random,composition={creatures:24,spells:4,gear:2}){
 if(!Number.isInteger(encounter)||encounter<0||encounter>=THEMES.length*3||!Number.isInteger(rarity)||rarity<0||rarity>3)throw new Error('Invalid campaign deck parameters.');
 if(!composition||!['creatures','spells','gear'].every(k=>Number.isInteger(composition[k])&&composition[k]>=0)||composition.creatures<18||composition.creatures+composition.spells+composition.gear!==30)throw new Error('Invalid campaign deck composition.');
 const theme=THEMES[Math.floor(encounter/3)],arm=encounter%3,pool=C.CR.filter(c=>!c.promo&&c.rar<=rarity&&(theme.classes.includes(c.cls)||theme.signature.includes(c.name)));
 const deck=[],counts={};
 function choose(list){
  if(!list.length)throw new Error('Campaign theme has no eligible cards: '+theme.name);
  const weights=list.map(c=>(theme.signature.includes(c.name)?2:1)*(arm<2&&c.cls===theme.classes[arm]?2:1)*(1+1.2*(c.rar||0))/(1+(counts[c.name]||0)));
  let roll=random()*weights.reduce((n,w)=>n+w,0),selected=list[list.length-1];
  for(let i=0;i<list.length;i++)if((roll-=weights[i])<0){selected=list[i];break}
  deck.push(selected.name);counts[selected.name]=(counts[selected.name]||0)+1;
 }
 // Keep the previous ~80% creature mix, but guarantee early plays and limit top-heavy hands.
 for(let i=0;i<composition.creatures;i++){
  const cheap=encounter<10?10:10;
  const band=pool.filter(c=>i<cheap?c.cost<=2:i<composition.creatures-4?c.cost>=3&&c.cost<=4:c.cost>=5);
  choose(band.length?band:pool);
 }
 const spells=theme.spells.map(n=>C.BN[n]).filter(c=>c&&c.rar<=rarity);
 const gear=theme.gear.map(n=>C.BN[n]).filter(c=>c&&c.rar<=rarity);
 for(let i=0;i<composition.spells;i++)choose(spells);
 for(let i=0;i<composition.gear;i++)choose(gear);
 for(let i=deck.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 return deck;
}
const api={THEMES,build};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversCampaignDecks=api;
})(typeof self!=='undefined'?self:globalThis);
