const test=require('node:test');
const assert=require('node:assert/strict');
const P=require('../app/src/main/assets/progression.js');
const C=require('../app/src/main/assets/cards.js');
const F=require('../app/src/main/assets/card-cosmetics.js');
const D=require('../app/src/main/assets/dice.js');
const B=require('../app/src/main/assets/card-backs.js');
const PVP=require('../app/src/main/assets/pvp.js');
const EM=require('../app/src/main/assets/emotes.js');
const fresh=()=>({gold:150,dust:0,packs:{std:0,t2:0,t3:0,wards:0,wards2:0,wards3:0},cosmetics:{avatars:[],...D.clean(null),...B.clean(null)},progression:P.clean(null)});
test('15 permanent starter missions award exactly 1500 gold, never repeat and survive normalization',()=>{
 const s=fresh();
 assert.equal(P.STARTER.length,15);
 assert.throws(()=>P.claimStarter(s,P.STARTER[0].id),/Complete/);
 for(const event of ['fight','win','play','open','creature','spell','gear'])P.record(s,event,1000);
 for(const m of P.STARTER)P.claimStarter(s,m.id);
 assert.equal(s.gold,1650);
 s.progression=P.clean(JSON.parse(JSON.stringify(s.progression)));
 const before=JSON.stringify(s);
 for(const m of P.STARTER)assert.throws(()=>P.claimStarter(s,m.id),/already/);
 assert.equal(JSON.stringify(s),before);
 assert.equal(s.progression.starter.c.length,15);
});
test('tier XP boundaries, mission XP, all 100 tier claims and reward ownership',()=>{
 const s=fresh(),def=P.pass(P.CURRENT);
 assert.throws(()=>P.claimTier(s,def.id,1),/more season XP/);
 P.record(s,'fight',3);assert.equal(P.tier(s.progression.passes[def.id]),0);
 P.record(s,'fight');assert.equal(P.tier(s.progression.passes[def.id]),1);
 P.claimTier(s,def.id,1);assert.equal(s.gold,250);
 assert.throws(()=>P.claimTier(s,def.id,1),/already/);
 P.record(s,'win',3);P.claimMission(s,def.id,'win-3');
 assert.equal(s.progression.passes[def.id].xp,275);
 assert.throws(()=>P.claimMission(s,def.id,'win-3'),/already/);
 assert.throws(()=>P.claimMission(s,def.id,'win-10'),/Complete/);
 P.record(s,'fight',10000);
 assert.equal(s.progression.passes[def.id].xp,10000);
 for(const reward of def.rewards.slice(1))P.claimTier(s,def.id,reward.tier);
 assert(s.gold>250&&s.dust>0&&s.packs.wards>0&&s.packs.wards2>0&&s.packs.wards3>0);
 assert.equal(s.packs.std+s.packs.t2+s.packs.t3,0,'Broken Wards pass grants no First Adventures packs');
 assert.deepEqual(s.cosmetics.avatars,['riftwarden']);
 assert.deepEqual(s.cosmetics.backs,['broken-wards']);assert.deepEqual(s.cosmetics.dice,['riftlight']);
 assert.equal(P.ownsArt(s,'Vhalra, the Breachwyrm'),true);assert.equal(P.ownsArt(s,'Sera, Gate Warden'),true);
 assert.equal(def.rewards.filter(r=>r.kind==='back').length,1);
 assert.equal(def.rewards.filter(r=>r.kind==='die').length,1);
 assert.equal(def.rewards.filter(r=>r.kind==='avatar').length,1);
 assert.throws(()=>P.claimTier(s,def.id,101),/unavailable/);
 assert.throws(()=>P.claimTier(s,'__proto__',1),/unavailable/);
});
test('each season pass grants its own set at every pack tier',()=>{
 const s=fresh();
 for(const [id,keys] of [['emberheart',['std','t2','t3']],['broken-wards',['wards','wards2','wards3']]]){
  const pass=P.pass(id);s.progression.passes[id].xp=10000;
  for(const reward of pass.rewards.filter(r=>r.kind==='pack')){
   assert(keys.includes(reward.id),id+' tier '+reward.tier);
   const before=s.packs[reward.id];P.claimTier(s,id,reward.tier);
   assert.equal(s.packs[reward.id],before+reward.amount);
   assert.throws(()=>P.claimTier(s,id,reward.tier),/already/);
  }
  for(const key of keys)assert(s.packs[key]>0,id+' missing '+key);
 }
});
test('only the selected pass progresses; archived progress, claims and starter completion remain',()=>{
 const s=fresh(),first=P.pass(P.CURRENT),next={...first,id:'next-set',name:'Next set'};
 P.PASSES.push(next);
 try{
  s.progression=P.clean(s.progression);
  P.record(s,'win',3);P.claimMission(s,first.id,'win-3');
  P.select(s,next.id);const before=JSON.stringify(s.progression.passes[first.id]);
  const playerBefore=s.progression.player.xp;
  P.record(s,'win',10);
  assert.equal(JSON.stringify(s.progression.passes[first.id]),before);
  assert.equal(s.progression.player.xp,playerBefore+250,'player XP is independent of pass selection');
  assert.equal(s.progression.passes[next.id].p['win-10'],10);
  P.select(s,first.id);P.record(s,'fight');
  assert.equal(s.progression.passes[first.id].xp,200);
  P.claimTier(s,first.id,1);
  s.progression=P.clean(JSON.parse(JSON.stringify(s.progression)));
  assert.deepEqual(s.progression.passes[first.id].tiers,[1]);
  assert.deepEqual(s.progression.passes[first.id].c,['win-3']);
  assert.throws(()=>P.select(s,'missing'),/unavailable/);
 }finally{P.PASSES.pop()}
});
test('permanent player levels grant battle XP and claimable gold through level 100',()=>{
 const s=fresh();
 assert.equal(P.playerLevel(s.progression.player),1);
 assert.throws(()=>P.claimLevel(s,1),/unavailable/);
 assert.throws(()=>P.claimLevel(s,2),/more player XP/);
 P.record(s,'fight',3);assert.equal(s.progression.player.xp,75);
 P.record(s,'win');assert.equal(P.playerLevel(s.progression.player),2);
 assert(P.levelReady(s));P.claimLevel(s,2);assert.equal(s.gold,160);
 assert(!P.levelReady(s));assert.throws(()=>P.claimLevel(s,2),/already/);
 P.record(s,'play',100);assert.equal(s.progression.player.xp,100);
 P.record(s,'fight',10000);
 assert.equal(s.progression.player.xp,9900);assert.equal(P.playerLevel(s.progression.player),100);
 for(let n=3;n<=100;n++)P.claimLevel(s,n);
 assert.equal(s.gold,150+990);assert(!P.levelReady(s));
 assert.throws(()=>P.claimLevel(s,101),/unavailable/);
 s.progression=P.clean(JSON.parse(JSON.stringify(s.progression)));
 assert.equal(s.progression.player.claimed.length,99);
 assert.throws(()=>P.claimLevel(s,100),/already/);
});
test('player level migration and normalization preserve only earned unique claims',()=>{
 const old=P.clean({version:1,passes:{[P.CURRENT]:{xp:200}}});
 assert.equal(old.version,2);assert.deepEqual(old.player,{xp:0,claimed:[]});
 assert.equal(old.passes[P.CURRENT].xp,200);
 const x=P.clean({version:2,player:{xp:150,claimed:[2,2,3,1,'2',-1,1001]}});
 assert.deepEqual(x.player,{xp:150,claimed:[2]});
 assert.deepEqual(P.clean({player:{xp:-1,claimed:[2]}}).player,{xp:0,claimed:[]});
 const legacy=fresh();
 legacy.progression=P.clean({player:{xp:50000,claimed:[2,100,101,501]}});
 assert.deepEqual(legacy.progression.player,{xp:50000,claimed:[2,100,101,501]});
 assert.equal(P.playerLevel(legacy.progression.player),100);
 P.record(legacy,'fight');
 assert.equal(legacy.progression.player.xp,50000,'legacy XP must not decrease');
 assert.deepEqual(P.clean(legacy.progression).player.claimed,[2,100,101,501]);
});
test('season cosmetics are locked until earned and cannot be purchased for zero gold',()=>{
 const s=fresh(),before=JSON.stringify(s);
 assert.throws(()=>D.equip(s,'riftlight'),/Unlock/);
 assert.throws(()=>D.buy(s,'riftlight'),/not available/);
 assert.throws(()=>B.equip(s,'broken-wards'),/Unlock/);
 assert.throws(()=>B.buy(s,'broken-wards'),/unavailable/);
 assert.throws(()=>P.equipArt(s,'Vhalra, the Breachwyrm',true),/Unlock/);
 assert.equal(JSON.stringify(s),before);
 P.record(s,'fight',1000);
 P.claimTier(s,P.CURRENT,20);P.claimTier(s,P.CURRENT,40);
 D.equip(s,'riftlight');B.equip(s,'broken-wards');
 assert.equal(D.clean(s.cosmetics).die,'riftlight');
 assert.equal(B.clean(s.cosmetics).back,'broken-wards');
});
test('season emotes are bonuses, earned through tier claims including existing saves',()=>{
 const s=fresh();
 for(const pass of P.PASSES){
  const bonuses=pass.rewards.filter(r=>r.emote);
  assert.deepEqual(bonuses.map(r=>r.tier),[25,50,75]);
  for(const reward of bonuses){
   assert(EM.byId[reward.emote]?.pass);
   assert.equal(P.ownsEmote(s,reward.emote),false);
  }
  s.progression.passes[pass.id].xp=10000;
  for(const reward of bonuses){
   const before=JSON.stringify({gold:s.gold,dust:s.dust,packs:s.packs});
   P.claimTier(s,pass.id,reward.tier);
   assert(P.ownsEmote(s,reward.emote));
   assert.notEqual(JSON.stringify({gold:s.gold,dust:s.dust,packs:s.packs}),before,'the original tier reward is still granted');
   assert.throws(()=>P.claimTier(s,pass.id,reward.tier),/already/);
  }
 }
 s.progression=P.clean(JSON.parse(JSON.stringify(s.progression)));
 for(const pass of P.PASSES)for(const reward of pass.rewards.filter(r=>r.emote))assert(P.ownsEmote(s,reward.emote));
 assert.equal(P.ownsEmote(s,'missing'),false);assert.equal(P.ownsEmote(s,undefined),false);
});
test('art selection is name-specific, cosmetic-only and transmitted in sanitized looks',()=>{
 const s=fresh();s.col=Object.fromEntries(C.ALL.map(c=>[c.name,1]));s.deck=['Vhalra, the Breachwyrm','Sera, Gate Warden'];s.builds=[];
 F.normalize(s);P.record(s,'fight',1000);
 P.claimTier(s,P.CURRENT,80);P.equipArt(s,'Vhalra, the Breachwyrm',true);
 assert.equal(F.styled(s,'Vhalra, the Breachwyrm').look.art,'beyond');
 assert.equal(F.styled(s,'Sera, Gate Warden').look.art,undefined);
 assert.deepEqual(F.cleanLook({art:'beyond',frame:'gold',invalid:'x'}),{frame:'gold',art:'beyond'});
 assert.deepEqual(F.cleanLook({art:'unknown'}),{});
 const card=F.styled(s,'Vhalra, the Breachwyrm');
 assert.equal(card.atk,C.BN['Vhalra, the Breachwyrm'].atk);assert.equal(card.cls,C.BN['Vhalra, the Breachwyrm'].cls);assert.equal(card.ct,C.BN['Vhalra, the Breachwyrm'].ct);
 s.progression=P.clean(JSON.parse(JSON.stringify(s.progression)));
 assert.equal(F.styled(s,'Vhalra, the Breachwyrm').look.art,'beyond');
 P.equipArt(s,'Vhalra, the Breachwyrm',false);assert.equal(F.styled(s,'Vhalra, the Breachwyrm').look.art,undefined);
 const deck=C.STARTERS[0].list,plain=PVP.newMatch(81,deck,deck),dressed=PVP.newMatch(81,deck,deck,{looksP:deck.map(()=>({art:'fearsome',foil:'foil'}))});
 assert.equal(PVP.hash(plain),PVP.hash(dressed),'alternate art cannot change game state, RNG or replay hashes');
});
test('normalization rejects impossible claims and invalid event amounts',()=>{
 const x=P.clean({starter:{c:P.STARTER.map(m=>m.id)},passes:{[P.CURRENT]:{xp:-1,tiers:[1,20,100]}}});
 assert.deepEqual(x.starter.c,[]);assert.deepEqual(x.passes[P.CURRENT].tiers,[]);
 const s=fresh(),before=JSON.stringify(s);
 for(const n of [-1,0,Infinity,1.5,NaN])assert.throws(()=>P.record(s,'win',n),/Invalid/);
 assert.equal(JSON.stringify(s),before);
 assert.throws(()=>P.clean({version:3}),/newer app/);
});

test('levels are paid automatically exactly once',()=>{
 const s=fresh();s.gold=10;
 assert.deepEqual(P.autoClaimLevels(s),{levels:0,gold:0});
 s.progression.player.xp=P.LEVEL_XP*4;
 assert.deepEqual(P.autoClaimLevels(s),{levels:4,gold:4*P.LEVEL_GOLD});
 assert.equal(s.gold,10+4*P.LEVEL_GOLD);assert(!P.levelReady(s));
 assert.equal(P.autoClaimLevels(s).levels,0);assert.equal(s.gold,10+4*P.LEVEL_GOLD);
 s.progression.player.xp=P.LEVEL_XP*99;
 assert.equal(P.autoClaimLevels(s).levels,95);assert.equal(s.progression.player.claimed.length,99);
});
test('Season Pass 2 tier 45 grants the Riftlight Marsh background, including to earlier claims',()=>{
 const s=fresh();const pass=P.PASSES.find(p=>p.id==='broken-wards');
 const r=pass.rewards.find(x=>x.tier===45);
 assert.deepEqual([r.kind,r.id],['background','riftlight-marsh']);
 const old=fresh();old.progression.passes['broken-wards']={tiers:[45]};
 P.grantOwned(old);assert(old.cosmetics.backgrounds.includes('riftlight-marsh'));
 P.grantOwned(old);assert.equal(old.cosmetics.backgrounds.filter(x=>x==='riftlight-marsh').length,1);
});
