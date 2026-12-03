const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('../app/src/main/assets/event-progress');
const C=require('../app/src/main/assets/event-catalog');

test('missions award bonus tokens once, while redemptions spend the balance',()=>{
 const state=E.clean(null,0),rewards=C.EVENTS[0].rewards;
 assert.equal(state.id,C.EVENTS[0].id);
 assert.throws(()=>E.claimReward(state,rewards[0].key),/tokens/);
 assert.throws(()=>E.claimMission(state,'fight-1'),/Complete/);
 for(let i=0;i<6;i++)E.recordBattle(state,'mission-'+i,i<3?'win':'loss');
 E.record(state,'play',50);
 for(const mission of E.MISSIONS)E.claimMission(state,mission.id);
 assert.equal(E.earned(state),145);
 assert.equal(E.balance(state),145);
 assert.throws(()=>E.claimMission(state,'fight-1'),/already/);
 assert.deepEqual(E.claimReward(state,rewards[2].key,0),rewards[2]);
 assert.equal(E.balance(state),115);
 assert.throws(()=>E.claimReward(state,rewards[2].key,3),/already/);
 E.claimReward(state,rewards[2].key,1);
 assert.equal(E.balance(state),85);
 assert.throws(()=>E.claimReward(state,rewards.find(r=>r.kind==='dust').key),/tokens/);
 assert.deepEqual(E.clean(JSON.parse(JSON.stringify(state)),0),state);
});

test('completed battles keep earning tokens after missions and update the reward bar',()=>{
 const state=E.clean(null,0),reward=C.EVENTS[0].rewards[2];
 assert.deepEqual(E.rewardProgress(state,reward.key,0),{tokens:0,cost:30,percent:0,purchases:0,limit:3,remaining:3});
 assert.equal(E.recordBattle(state,'loss-1','loss').tokens,5);
 assert.equal(E.recordBattle(state,'win-1','win').tokens,10);
 assert.deepEqual(E.rewardProgress(state,reward.key,0),{tokens:15,cost:30,percent:50,purchases:0,limit:3,remaining:3});
 for(let i=0;i<100;i++)E.recordBattle(state,'win-'+(i+2),'win');
 assert.equal(E.balance(state),1015);
 assert.deepEqual(E.rewardProgress(state,reward.key,0),{tokens:1015,cost:30,percent:100,purchases:0,limit:3,remaining:3});
 E.claimReward(state,reward.key,0);
 assert.deepEqual(E.rewardProgress(state,reward.key,1),{tokens:985,cost:30,percent:100,purchases:1,limit:3,remaining:2});
 const before=JSON.stringify(state);
 assert.throws(()=>E.recordBattle(state,'draw-1','draw'),/outcome/);
 assert.throws(()=>E.recordBattle(state,'win-1','win'),/already recorded/);
 assert.equal(JSON.stringify(state),before);
});

test('new rotations reset tokens and missions, including when an event returns',()=>{
 const old=E.clean(null,0);
 E.recordBattle(old,'battle-1','win');E.claimMission(old,'fight-1');E.claimReward(old,C.EVENTS[0].rewards[0].key);
 const next=E.clean(old,1),returning=E.clean(old,50);
 assert.equal(next.id,C.EVENTS[1].id);
 assert.equal(returning.id,old.id);
 for(const state of [next,returning]){
  assert.equal(E.earned(state),0);assert.equal(E.balance(state),0);
  assert.deepEqual(state.progress,{fight:0,win:0,play:0});
  assert.deepEqual(state.missions,[]);
  assert.deepEqual(state.rewards,[]);
 }
 assert.throws(()=>E.clean(E.clean(null,2),1),/clock/);
});

test('normalization rejects impossible mission and reward claims',()=>{
 const [gold,card]=C.EVENTS[0].rewards;
 const state=E.clean({week:0,id:C.EVENTS[0].id,battles:[{id:'one',outcome:'loss'}],progress:{fight:6,win:3,play:Infinity},missions:['fight-1','fight-6','unknown'],rewards:[gold.key,gold.key,card.key,'unknown']},0);
 assert.deepEqual(state.progress,{fight:1,win:0,play:0});
 assert.deepEqual(state.missions,['fight-1']);
 assert.deepEqual(state.rewards,[gold.key]);
 assert.equal(E.balance(state),5);
 assert.throws(()=>E.record(state,'fight',-1),/Invalid/);
 assert.throws(()=>E.record(state,'invalid'),/Invalid/);
 assert.throws(()=>E.claimReward(state,'unknown'),/unavailable/);
});

test('battle progress is derived from unique completed battles after loading a save',()=>{
 const state=E.clean(null,0),gold=C.EVENTS[0].rewards[0];
 assert.throws(()=>E.record(state,'win'),/Invalid/);
 assert.equal(state.progress.win,0);
 E.recordBattle(state,'battle','win');
 assert.throws(()=>E.recordBattle(state,'battle','win'),/already recorded/);
 const restored=E.clean({week:0,id:C.EVENTS[0].id,battles:[{id:'battle',outcome:'win'},{id:'battle',outcome:'win'}],progress:{fight:1,win:3,play:0},missions:['win-1','win-3'],rewards:[gold.key]},0);
 assert.equal(restored.progress.win,1);
 assert.equal(restored.progress.fight,1);
 assert.equal(restored.farmed,10);
 assert.deepEqual(restored.missions,['win-1']);
 assert.deepEqual(restored.rewards,[gold.key]);
});

test('token overflow fails without changing battle progress',()=>{
 const state=E.clean(null,0);state.farmed=Number.MAX_SAFE_INTEGER-100;
 const before=JSON.stringify(state);
 assert.throws(()=>E.recordBattle(state,'overflow','win'),/too large/);
 assert.equal(JSON.stringify(state),before);
});

test('cards allow three copies in a week but never exceed the owned limit',()=>{
 const state=E.clean(null,0),card=C.EVENTS[0].rewards[1],cosmetic=C.EVENTS[0].rewards[4];
 for(let i=0;i<20;i++)E.recordBattle(state,'battle-'+i,'win');
 assert.throws(()=>E.claimReward(state,card.key),/ownership/);
 for(let owned=0;owned<3;owned++)E.claimReward(state,card.key,owned);
 assert.equal(E.balance(state),140);
 assert.throws(()=>E.claimReward(state,card.key,3),/already owned/);
 assert.throws(()=>E.claimReward(state,card.key,0),/weekly limit/);
 assert.deepEqual(E.clean(JSON.parse(JSON.stringify(state)),0),state);
 assert.throws(()=>E.claimReward(state,cosmetic.key,true),/already owned/);
 assert.equal(E.balance(state),140);
 E.claimReward(state,cosmetic.key,false);
 assert.throws(()=>E.claimReward(state,cosmetic.key,false),/weekly limit/);
 const returning=E.clean(state,50);
 for(let i=0;i<10;i++)E.recordBattle(returning,'battle-'+i,'win');
 assert.throws(()=>E.claimReward(returning,card.key,3),/already owned/);
 E.claimReward(returning,card.key,1);
 E.claimReward(returning,card.key,2);
 assert.throws(()=>E.claimReward(returning,card.key,3),/already owned/);
 assert.throws(()=>E.claimReward(returning,cosmetic.key,true),/already owned/);
});

test('all fifty events can redeem their complete reward catalog and reset on return',()=>{
 for(let week=0;week<C.EVENTS.length;week++){
  const state=E.clean(null,week);
  for(let i=0;i<72;i++)E.recordBattle(state,'battle-'+i,'win');
  E.record(state,'play',50);
  for(const mission of E.MISSIONS)E.claimMission(state,mission.id);
  assert.equal(E.balance(state),820);
  for(const reward of C.EVENTS[week].rewards){
   if(reward.kind==='card')for(let owned=0;owned<3;owned++)E.claimReward(state,reward.key,owned);
   else E.claimReward(state,reward.key,false);
  }
  assert.equal(E.balance(state),0);
  assert.deepEqual(E.clean(JSON.parse(JSON.stringify(state)),week),state);
  const returning=E.clean(state,week+C.EVENTS.length);
  assert.equal(returning.id,state.id);
  assert.equal(E.earned(returning),0);assert.equal(E.balance(returning),0);
  assert.deepEqual(returning.progress,{fight:0,win:0,play:0});
  assert.deepEqual(returning.missions,[]);
  assert.deepEqual(returning.rewards,[]);
 }
});

test('in-battle actions earn capped bonus tokens that survive a reload',()=>{
 const state=E.clean(null,0);
 const r=E.recordBattle(state,'b1','win',{crits:9,kills:2,spells:1,hp:20,mx:20,turns:8});
 assert.deepEqual(r.items.map(i=>i.key),['crits','kills','spells','untouched','swift']);
 assert.equal(r.bonus,4+2+1+5+3);assert.equal(r.tokens,10+r.bonus);
 assert.equal(E.recordBattle(state,'b2','loss',{crits:1,hp:0,mx:20,turns:30}).tokens,5+1);
 assert.equal(E.recordBattle(state,'b3','win',{hp:3,mx:20,turns:30}).bonus,3);
 const again=E.clean(JSON.parse(JSON.stringify(state)),0);
 assert.equal(again.farmed,state.farmed);
 const forged=E.clean({week:0,id:C.EVENTS[0].id,battles:[{id:'x',outcome:'win',bonus:1e9}]},0);
 assert.equal(forged.farmed,10+E.MAX_BONUS);
});
