(function(root){
'use strict';
const FirstSet=typeof require==='function'&&typeof module!=='undefined'?require('./first-set-events.js'):root.DelversFirstSetEvents;
// id, event, character, boss, token, artwork subject, three exclusive support-card names, premise
const rows=[
 ['last-gate-vigil','Last Gate Vigil','Sera','Gatewatch Sentinel','Gate Seal','Sera, Gate Warden',['Vigil Shieldbearer','Hold the Passage','Gatewatch Lantern'],'Protect the shelters while the last gate is opened.'],
 ['court-of-briars','Court of Briars','Ilyra','Thorncrown Trickster','Briar Mark','Thorncrown Trickster',['Briarpath Escort','Courtly Challenge','Envoy’s Thornring'],'Earn the Green Court’s trust without closing its paths.'],
 ['riftlight-survey','Riftlight Survey','Neris','Marshglass Tempest','Survey Prism','Neris, Sealkeeper',['Marsh Surveyor','Measure the Breach','Neris’s Lens'],'Trace unstable wardlight through the marsh.'],
 ['breachwyrm-nest','Breachwyrm Nest','Vhalra','Riftwing Brood','Brood Scale','Vhalra, the Breachwyrm',['Roost Tender','Shelter the Brood','Wyrmkeeper Scale'],'Make a safe passage for a brood threatened by the breach.'],
 ['bellroad-warning','Bellroad Warning','Ravel','Cairn Giant','Bell Clapper','Ravel, the Bell Unbroken',['Bellroad Messenger','Carry the Warning','Ravel’s Handbell'],'Carry a shared warning to the isolated shelters.'],
 ['echoing-cairn','Echoing Cairn','Cairn Giant','Stonebound Watch','Cairn Echo','Cairn Giant',['Cairn Echo-Seeker','Answering Stone','Waystone Hammer'],'Discover why an ancient cairn answers the bell.'],
 ['keepers-key','Keeper’s Key','Tamsin','Ledger Sentinel','Archive Key','Tamsin, Keeper of Keys',['Keyward Scout','Open the Ledger','Tamsin’s Keyring'],'Open the Drowned Ledger without losing its names.'],
 ['drowned-ledger','Drowned Ledger','Quellon','Living Ink','Ink Seal','Hollow Seal Scribe',['Ledger Conservator','Preserve the Names','Archive Docket'],'Rescue records from the ink rising through the Archive.'],
 ['far-lantern-road','Far Lantern Road','Mara','Fogroad Saboteur','Lantern Glass','Mara, the Far Lantern',['Lantern Caravaner','Beacon Through Fog','Mara’s Hooded Lamp'],'Guide a caravan through a road of false lights.'],
 ['vaultmark-heist','Vaultmark Heist','Tamsin','Vaultmark Saboteur','Vaultmark Coin','Vaultmark Saboteur',['Vaultmark Informant','Recover the Stones','Silent Vaultblade'],'Recover stolen wardstones before they leave the vault.'],
 ['living-boundary','Living Boundary','Ilyra','Rootbound Watch','Root Knot','Ilyra, Voice of the Grove',['Boundary Gardener','Guide the Wardlight','Ilyra’s Rootstaff'],'Grow a boundary that welcomes neighbours on both sides.'],
 ['blackfen-spring','Blackfen Spring','Ilyra','Blackfen Hydra','Spring Pearl','Blackfen Hydra',['Blackfen Tender','Clear the Spring','Mirewater Flask'],'Free a spring from the surge that poisons it.'],
 ['unforgotten-verse','The Unforgotten Verse','Orin','Oathbound Watch','Verse Ribbon','Orin, the Unforgotten Verse',['Versekeeper','Names Remembered','Orin’s Songbook'],'Turn the names of the lost into a song of remembrance.'],
 ['broken-oath-road','Broken Oath Road','Orin','Hollow Oath Revenant','Oath Fragment','Hollow Oath Revenant',['Oathroad Witness','Release the Watch','Broken Oathblade'],'Help an ancient guardian lay down its impossible duty.'],
 ['reforged-foundry','Reforged Foundry','Neris','Foundry Architect','Foundry Rivet','Breachseal Automaton',['Foundry Apprentice','Revise the Design','Reforging Wrench'],'Change a dangerous design before the engine starts.'],
 ['colossus-march','Colossus March','Sera','Riftstone Colossus','Riftstone Shard','Riftstone Colossus',['Colossus Pathfinder','Halt the Engine','Stonebreaker Wedge'],'Stop a marching engine without destroying its keeper.'],
 ['first-seal-key','First Seal Key','Neris','Magister Cael','Seal Key','Sealkeeper Magus',['Sealway Negotiator','Show the Ledger','Magister’s Key'],'Convince a determined keeper to reconsider the old seal.'],
 ['stormglass-tempest','Stormglass Tempest','Vhalra','Stormglass Tempest','Stormglass Drop','Stormglass Elemental',['Tempest Guide','Divert the Surge','Glasswind Charm'],'Hold the breach while the wardlight finds a new course.'],
 ['veilwing-crossing','Veilwing Crossing','Veilwing Herald','Boundary Keepers','Veilwing Feather','Veilwing Herald',['Veilwing Courier','Both Sides Speak','Herald’s Feather'],'Carry an invitation across the old boundary.'],
 ['first-warden','First Warden','Sera','First Warden','Warden’s Signet','Runeshell Guardian',['Accord Guardian','Stand in Its Place','First Warden’s Signet'],'Offer the First Warden a purpose beyond closing the way.'],
 ['gatemarket-toll','Gatemarket Toll','Nim','Grik the Cutpurse','Rustfang Coin','Goblin Skulker',['Gatemarket Lookout','Count the Toll','Nim’s Coinpouch'],'Find the stolen tolls before they disappear below the market.'],
 ['ashen-company','Ashen Company','Mara Voss','Deserter Patrol','Company Badge','Ashen Road Escort',['Ashen Quartermaster','Share the Rations','Company Standard'],'Feed a stranded company without leaving travellers exposed.'],
 ['gutterband-drums','Gutterband Drums','Mara Voss','Gnarlfang','Drum Tooth','Dire Wolf',['Drumtrail Scout','Silence the Roar','Gutterband Drum'],'Break the rhythm driving a raid toward the road.'],
 ['pale-apprentice','Pale Apprentice','Sister Cera','Vorn','Bone Token','Skeleton',['Candlelit Acolyte','Unravel the Binding','Apprentice’s Grimoire'],'Recover a borrowed phylactery sketch from the Pale Court.'],
 ['chapel-of-embers','Chapel of Embers','Sister Cera','Brother Malachar','Chapel Candle','Sister Cera, Last Candle',['Chapel Lamplighter','Rekindle the Chapel','Confessor’s Censer'],'Return stolen light to an abandoned chapel.'],
 ['ironmaw-crossing','Ironmaw Crossing','Dugash','Bloodbound Raiders','Iron Oath','Tusk Raider',['Ironmaw Peacemaker','Break the Hunger-Oath','Warchief’s Horn'],'Keep a broken oath from becoming a new war.'],
 ['deep-anvil-oath','Deep Anvil Oath','Hrothgar','Cairn Sentinels','Anvil Rune','Hill Giant',['Anvil Oathkeeper','Set the Waystone','Cairn-King’s Maul'],'Restore the waystones leading to the Deep Anvil.'],
 ['spiderthrone-bargain','Spiderthrone Bargain','Sylra','Lowdeep Hunters','Silk Knot','Giant Spider',['Silkroad Courier','Untie the Bargain','Spiderthrone Key'],'Free a courier carrying a dangerous secret.'],
 ['cogwright-furnace','Cogwright Furnace','Zerrik','Brass Engines','Brass Gear','Clay Golem',['Furnace Mechanic','Cool the Engines','Cogwright Regulator'],'Stop a foundry from consuming its captive power.'],
 ['marshal-last-watch','Marshal’s Last Watch','Vexmoor','Hollow Legion','Marshal’s Seal','Wight',['Legion Remembrancer','Lower the Standard','Marshal’s Shield'],'End an old watch without erasing its memory.'],
 ['cinder-brood','Cinder Brood','Ignarra','Ember Cultists','Cinder Scale','Red Dragon',['Cinder Nestkeeper','Quench the Fire Bowls','Broodscale Mantle'],'Keep a nest safe from those who worship its fire.'],
 ['ancient-shadow','Ancient Shadow','Sera','Tharaxis','Dusk Ember','Wyvern',['Duskbridge Sentinel','Face the Ancient','Duskward Buckler'],'Hold a bridge against a shadow older than the throne.'],
 ['gloomwoven-names','Gloomwoven Names','Nyx','Stitched Soldiers','Shadow Thread','Shadow',['Gloomthread Cutter','Unstitch the Names','Weaver’s Spindle'],'Unbind shadows taken from their owners.'],
 ['marrow-pit-gates','Marrow Pit Gates','Gorrash','Pit Hounds','Pit Gate Ring','Ogre',['Pitgate Liberator','Open Every Cage','Champion’s Broken Crown'],'Open the arena gates for those trapped inside.'],
 ['archive-silence','Archive Silence','Quellon','Ink Elementals','Brass Docket','Gargoyle',['Archive Pagekeeper','File the Truth','Quellon’s Docket'],'Protect a record while living ink floods the shelves.'],
 ['tidecaller-conch','Tidecaller’s Conch','Kraalu','Sea-Wyrm Spawn','Conch Fragment','Air Elemental',['Tidewatch Diver','Still the Echo','Tidecaller’s Conch'],'Quiet the call that draws the sea-wyrms inland.'],
 ['thorn-queen-memory','Thorn-Queen’s Memory','Thessaly','Bramble Beasts','Thorn Blossom','Briar Elemental',['Thornwood Healer','Remember the Light','Queen’s Thorncrown'],'Help a guardian find her way out of the thorns.'],
 ['antlered-herd','Antlered Herd','Ashgrove','Antler Guard','Antler Ember','Ancient Treant',['Herdway Ranger','Turn the Herd','Antlered Horn'],'Turn a frightened herd away from the city road.'],
 ['starless-herald','Starless Herald','Vael','Hollow Choir','Fallen Star','Lich',['Starless Witness','Name the Sacrifice','Herald’s Crown'],'Recover the names hidden in the court’s song.'],
 ['throne-without-dawn','Throne Without Dawn','Vael','Aurelian','Throne Fragment','Archmage',['Dawnward Witness','End the Bargain','Undying Crown'],'Confront the cost of a throne that outlived its people.'],
 ['mothfire-lights','Mothfire Lights','Mothfire Arcanist','Gloomwing Moths','Moth Lantern','Gloomwing Moth',['Mothlight Keeper','Gather the Lights','Mothfire Lantern'],'Guide enchanted moths away from a collapsing ward.'],
 ['mireglass-smugglers','Mireglass Smugglers','Mireglass Smuggler','Mirecoil Serpent','Mireglass Bead','Mirecoil Serpent',['Mireglass Ferrier','Cross the Mire','Smuggler’s Satchel'],'Find a safe channel through the flooded smuggling routes.'],
 ['cairnroad-medicine','Cairnroad Medicine','Cairnroad Medic','Gravelmaw Burrower','Medic’s Knot','Cairnroad Medic',['Roadside Herbalist','Reach the Wounded','Cairnroad Kit'],'Deliver medicine past burrowers blocking the road.'],
 ['wildsong-flute','Wildsong Flute','Orin','Bramblehide Herd','Wildsong Reed','Bramblehide Boar',['Wildsong Player','Calm the Herd','Reedbound Flute'],'Use a song to guide a herd toward water.'],
 ['sealflare-laboratory','Sealflare Laboratory','Neris','Sealbound Automata','Sealflare Lens','Sealflare Technician',['Sealflare Technician','Cool the Glyphs','Researcher’s Lens'],'Protect a laboratory while its guardians follow obsolete orders.'],
 ['gloamreef-depths','Gloamreef Depths','Mara','Gloamreef Lurker','Reef Shell','Gloamreef Lurker',['Reefway Diver','Light the Depths','Gloamreef Harpoon'],'Find a lost lantern beneath the flooded reefs.'],
 ['shardclaw-watch','Shardclaw Watch','Wildward Tracker','Shardclaw Basilisk','Basilisk Shard','Shardclaw Basilisk',['Basilisk Watcher','Guide the Crossing','Shardclaw Mantle'],'Guide travellers around a basilisk’s nesting ground.'],
 ['lantern-archive','Lantern Archive','Tamsin','Lantern Archive Scholar','Lantern Page','Riftlight Researcher',['Archive Lamplighter','Chart the Fracture','Farseeing Lens'],'Read a fragile map before its ink fades.'],
 ['groveheart-gathering','Groveheart Gathering','Ilyra','Elder of the Green Court','Groveheart Seed','Elder of the Green Court',['Groveheart Envoy','Gather the Court','Elder’s Root Pendant'],'Bring rival branches of the Court to the same table.'],
 ['roads-of-the-accord','Roads of the Accord','Sera','Waystation Guardian','Accord Ribbon','Accord Roadkeeper',['Accord Roadkeeper','Meet at the Gate','Accord Waymark'],'Celebrate an open road while its keepers face a final trial.']
];
const primaryEmotes={
 'last-gate-vigil':['Vigil Shield','I’ll hold the line!'],
 'court-of-briars':['Thorncrown Grin','A delightful surprise.'],
 'riftlight-survey':['Survey Compass','Let’s chart a course.'],
 'breachwyrm-nest':['Broodscale Heart','Keep the nest safe.'],
 'bellroad-warning':['Warning Bell','Pass the word along!'],
 'echoing-cairn':['Cairn Listener','Did you hear that echo?'],
 'keepers-key':['Keeper’s Key','I have just the key.'],
 'drowned-ledger':['Ledger Seal','Every name has a place.'],
 'far-lantern-road':['Far Lantern','A beacon in the fog.'],
 'vaultmark-heist':['Vaultblade Feint','Quick hands!'],
 'living-boundary':['Living Branch','Let the boundary breathe.'],
 'blackfen-spring':['Spring Pearl','A fresh start.'],
 'unforgotten-verse':['Songbook Note','Let the song be heard.'],
 'broken-oath-road':['Broken Oathblade','Old promises can change.'],
 'reforged-foundry':['Reforging Wrench','Back to the workbench!'],
 'colossus-march':['Riftstone Footprint','That made an impression.'],
 'first-seal-key':['First Seal','Let’s open a dialogue.'],
 'stormglass-tempest':['Glasswind Swirl','Quite a gust!'],
 'veilwing-crossing':['Veilwing Feather','A little invitation.'],
 'first-warden':['First Warden’s Signet','A worthy new purpose.'],
 'gatemarket-toll':['Nim’s Coinpouch','Count me in!'],
 'ashen-company':['Company Standard','No one left behind.'],
 'gutterband-drums':['Gutterband Drum','Feel that beat!'],
 'pale-apprentice':['Apprentice’s Grimoire','I’m still learning.'],
 'chapel-of-embers':['Confessor’s Censer','A moment of peace.'],
 'ironmaw-crossing':['Iron Oath','Let’s break the cycle.'],
 'deep-anvil-oath':['Waystone Hammer','A promise set in stone.'],
 'spiderthrone-bargain':['Silkroad Thread','A thread of trust.'],
 'cogwright-furnace':['Cogwright Regulator','Time to cool things down.'],
 'marshal-last-watch':['Marshal’s Shield','The watch remembers.'],
 'cinder-brood':['Broodscale Mantle','A little warmth for you.'],
 'ancient-shadow':['Duskward Buckler','I’ve got your back.'],
 'gloomwoven-names':['Weaver’s Spindle','One thread at a time.'],
 'marrow-pit-gates':['Pit Gate Ring','Open the gates!'],
 'archive-silence':['Brass Docket','That goes in the record.'],
 'tidecaller-conch':['Tidecaller’s Conch','Listen to the tide.'],
 'thorn-queen-memory':['Queen’s Thorncrown','There is light beneath the thorns.'],
 'antlered-herd':['Antlered Horn','This way to water.'],
 'starless-herald':['Herald’s Crown','We remember the sacrifice.'],
 'throne-without-dawn':['Undying Crown','Some bargains must end.'],
 'mothfire-lights':['Mothfire Lantern','Follow the little lights.'],
 'mireglass-smugglers':['Smuggler’s Satchel','A passage through the mire.'],
 'cairnroad-medicine':['Cairnroad Kit','Help is on the way.'],
 'wildsong-flute':['Reedbound Flute','A tune to calm the road.'],
 'sealflare-laboratory':['Researcher’s Lens','Let’s take a closer look.'],
 'gloamreef-depths':['Gloamreef Shell','Greetings from the deep!'],
 'shardclaw-watch':['Shardclaw Mantle','Watch your step!'],
 'lantern-archive':['Farseeing Lens','The map is coming together.'],
 'groveheart-gathering':['Groveheart Seedling','The Court welcomes you.'],
 'roads-of-the-accord':['Accord Waymark','The road belongs to us all.']
};
const extraEmotes={
 'last-gate-vigil':['Gatekeeper’s Welcome','The gate is open to you.'],
 'court-of-briars':['Briar Bow','May our paths cross kindly.'],
 'riftlight-survey':['Prism Flash','Let’s see this from another angle.'],
 'breachwyrm-nest':['Brood Wave','The little ones say hello!'],
 'bellroad-warning':['Bellroad Ring','I hear you loud and clear!'],
 'echoing-cairn':['Cairn Reply','The stones answer back.'],
 'keepers-key':['Keykeeper’s Wink','There is always another door.'],
 'drowned-ledger':['Inkblot Nod','Not a name forgotten.'],
 'far-lantern-road':['Lantern Lift','I’ll light the way.'],
 'vaultmark-heist':['Vaultmark Flourish','A clever move indeed!'],
 'living-boundary':['Branch Greeting','There is room to grow.'],
 'blackfen-spring':['Spring Ripple','Clear waters ahead.'],
 'unforgotten-verse':['Verse Refrain','Your story carries on.'],
 'broken-oath-road':['Oath Released','Your watch is done.'],
 'reforged-foundry':['Foundry Salute','Let’s forge a better way.'],
 'colossus-march':['Colossus Step','Steady as stone!'],
 'first-seal-key':['Sealkeeper’s Key','We can unlock this together.'],
 'stormglass-tempest':['Stormglass Spark','What a brilliant turn!'],
 'veilwing-crossing':['Herald’s Flutter','A message from across the way.'],
 'first-warden':['Warden’s Accord','A new promise, freely made.'],
 'gatemarket-toll':['Market Coinflip','Fortune favors a fair trade.'],
 'ashen-company':['Company Rations','There’s enough to share.'],
 'gutterband-drums':['Drumbeat Cheer','That deserves a drumroll!'],
 'pale-apprentice':['Candlelit Study','An interesting discovery!'],
 'chapel-of-embers':['Chapel Candle','May your flame stay bright.'],
 'ironmaw-crossing':['Ironmaw Horn','We stand side by side.'],
 'deep-anvil-oath':['Anvil Strike','Strong work, Delver!'],
 'spiderthrone-bargain':['Silken Knot','A knot worth untying.'],
 'cogwright-furnace':['Cogwright Gear','A fine piece of work!'],
 'marshal-last-watch':['Marshal’s Rest','Rest easy, old friend.'],
 'cinder-brood':['Cinder Hatchling','A warm little hello!'],
 'ancient-shadow':['Duskward Shield','Together against the dark.'],
 'gloomwoven-names':['Gloomthread Wave','Every name matters.'],
 'marrow-pit-gates':['Open Cage','Everyone deserves a way out.'],
 'archive-silence':['Archive Page','For the record: well played!'],
 'tidecaller-conch':['Conch Call','The tide brings good company.'],
 'thorn-queen-memory':['Thorn Blossom','A memory worth keeping.'],
 'antlered-herd':['Herdway Antlers','We’ll find the safe path.'],
 'starless-herald':['Herald’s Star','Even a small star shines.'],
 'throne-without-dawn':['Dawnward Crown','Let’s make a brighter ending.'],
 'mothfire-lights':['Mothlight Flicker','A little light goes a long way.'],
 'mireglass-smugglers':['Mireglass Glint','A smooth crossing to you.'],
 'cairnroad-medicine':['Medic’s Bundle','Take care out there.'],
 'wildsong-flute':['Wildsong Tune','That calls for a song!'],
 'sealflare-laboratory':['Sealflare Lens','A promising result!'],
 'gloamreef-depths':['Reef Lantern','I see a light below.'],
 'shardclaw-watch':['Shardclaw Watch','A sharp eye and a kind heart.'],
 'lantern-archive':['Archive Lantern','Here’s to a clearer map.'],
 'groveheart-gathering':['Groveheart Seed','Good things begin together.'],
 'roads-of-the-accord':['Accord Ribbon','May every road stay open.']
};
const firstRows=FirstSet.events.map(e=>[e.id,e.name,e.character,e.boss,e.token,e.art,e.cards,e.premise]);
FirstSet.events.forEach(e=>{primaryEmotes[e.id]=e.emotes[0];extraEmotes[e.id]=e.emotes[1]});
const eventSets={};rows.forEach(r=>eventSets[r[0]]='broken-wards');firstRows.forEach(r=>eventSets[r[0]]='first');
const EVENTS=[...rows,...firstRows].map(([id,name,character,boss,token,art,cards,premise])=>({
 id,name,character,boss,token,tokenId:id+'-token',art,cards,premise,set:eventSets[id],
 rewards:[
  {cost:10,kind:'gold',amount:100},
  ...cards.map((card,i)=>({cost:20+i*10,kind:'card',id:card,name:card})),
  {cost:50,kind:'avatar',id:'event-'+id,name:character+' · '+name+' portrait'},
  {cost:60,kind:'die',id:'event-'+id,name:name+' d20'},
  {cost:70,kind:'back',id:'event-'+id,name:name+' sleeve'},
  {cost:80,kind:'background',id:'event-'+id,name:name+' battlefield'},
  {cost:90,kind:'emote',id:'event-'+id,name:primaryEmotes[id][0],text:primaryEmotes[id][1]},
  {cost:90,kind:'emote',id:'event-'+id+'-encore',name:extraEmotes[id][0],text:extraEmotes[id][1]},
  {cost:100,kind:'dust',amount:100}
 ].map(reward=>({...reward,key:reward.kind+':'+(reward.id||reward.kind)}))
}));
const byId=Object.fromEntries(EVENTS.map(e=>[e.id,e]));
const bySet={'broken-wards':EVENTS.filter(e=>e.set==='broken-wards'),first:EVENTS.filter(e=>e.set==='first')};
// 26 events per set alternate one-for-one, so 52 weeks never repeat inside a year; the rest stay defined so owned rewards still resolve.
const PER_SET=26,weakScenes=new Set(['moonrun-howl','cogspire-gutters','ashen-clutch','drakehide-fitting','frostfall-roost','stitchstone-bridge']);
const rotation={'broken-wards':bySet['broken-wards'].slice(0,PER_SET),first:[]};
// Active events never share character art; Set 1 events are taken in order and skip repeats and unfinished scenes.
const artTaken=new Set(rotation['broken-wards'].map(e=>e.art));
for(const e of bySet.first){if(rotation.first.length<PER_SET&&!weakScenes.has(e.id)&&!artTaken.has(e.art)){artTaken.add(e.art);rotation.first.push(e)}}
EVENTS.forEach(e=>{e.retired=!rotation[e.set].includes(e)});
function eventForWeek(week){
 if(!Number.isSafeInteger(week)||week<0)throw new Error('Invalid event week.');
 const list=rotation[week%2?'first':'broken-wards'];
 return list[Math.floor(week/2)%list.length];
}
const api={EVENTS,byId,bySet,rotation,PER_SET,eventForWeek,primaryEmotes,extraEmotes};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversEventCatalog=api;
})(typeof self!=='undefined'?self:globalThis);
