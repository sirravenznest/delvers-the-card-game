(function(root){
'use strict';
const Catalog=typeof require!=='undefined'?require('./event-catalog.js'):root.DelversEventCatalog;
const MISSIONS=[
 {id:'fight-1',event:'fight',target:1,tokens:10},
 {id:'fight-3',event:'fight',target:3,tokens:15},
 {id:'fight-6',event:'fight',target:6,tokens:20},
 {id:'win-1',event:'win',target:1,tokens:10},
 {id:'win-3',event:'win',target:3,tokens:15},
 {id:'play-20',event:'play',target:20,tokens:10},
 {id:'play-50',event:'play',target:50,tokens:20}
];
const BATTLE_TOKENS={win:10,loss:5};
const MISSION_TOTAL=MISSIONS.reduce((sum,m)=>sum+m.tokens,0);
const FARM_LIMIT=Number.MAX_SAFE_INTEGER-MISSION_TOTAL;
const count=(n,max)=>Number.isSafeInteger(n)&&n>=0?Math.min(n,max):0;
const validBattleId=id=>typeof id==='string'&&id.length>0&&id.length<=128&&id.trim()===id;
const earned=state=>state.farmed+MISSIONS.reduce((sum,m)=>sum+(state.missions.includes(m.id)?m.tokens:0),0);
function eventRewards(state){
 const event=Catalog.eventForWeek(state.week);
 if(event.id!==state.id)throw new Error('That event is not active in this cycle.');
 return event.rewards;
}
function balance(state){
 const rewards=eventRewards(state);
 const spent=state.rewards.reduce((sum,key)=>sum+rewards.find(r=>r.key===key).cost,0);
 return earned(state)-spent;
}
function redemptionStatus(state,reward,owned){
 const purchases=state.rewards.filter(key=>key===reward.key).length,limit=reward.kind==='card'?3:1;
 let ownedLimit=limit;
 if(reward.kind==='card'){
  if(!Number.isSafeInteger(owned)||owned<0)throw new Error('Current card ownership is required.');
  ownedLimit=Math.max(0,3-owned);
 }else if(!['gold','dust'].includes(reward.kind)){
  if(typeof owned!=='boolean')throw new Error('Current cosmetic ownership is required.');
  ownedLimit=owned?0:1;
 }
 return {purchases,limit,remaining:Math.min(Math.max(0,limit-purchases),ownedLimit)};
}
function clean(value,week){
 const event=Catalog.eventForWeek(week);
 if(value&&Number.isSafeInteger(value.week)&&value.week>week)throw new Error('The device clock is earlier than the saved event week.');
 const saved=value?.week===week&&value?.id===event.id?value:{};
 const battles=[],seen=new Set();let farmed=0,wins=0;
 for(const result of Array.isArray(saved.battles)?saved.battles:[]){
  if(!result||!validBattleId(result.id)||seen.has(result.id)||!Object.prototype.hasOwnProperty.call(BATTLE_TOKENS,result.outcome))continue;
  const tokens=BATTLE_TOKENS[result.outcome];
  if(farmed>FARM_LIMIT-tokens)break;
  battles.push({id:result.id,outcome:result.outcome});seen.add(result.id);farmed+=tokens;
  if(result.outcome==='win')wins++;
 }
 const progress={fight:Math.min(battles.length,6),win:Math.min(wins,3),play:count(saved.progress?.play,50)};
 const missions=MISSIONS.filter(m=>progress[m.event]>=m.target&&Array.isArray(saved.missions)&&saved.missions.includes(m.id)).map(m=>m.id);
 const state={week,id:event.id,progress,missions,battles,farmed,rewards:[]};
 let remaining=earned(state);
 for(const key of Array.isArray(saved.rewards)?saved.rewards:[]){
  const reward=event.rewards.find(r=>r.key===key);
  const limit=reward?.kind==='card'?3:1;
  if(reward&&state.rewards.filter(k=>k===key).length<limit&&reward.cost<=remaining){state.rewards.push(key);remaining-=reward.cost}
 }
 return state;
}
function record(state,event,n=1){
 if(event!=='play'||!Number.isSafeInteger(n)||n<1)throw new Error('Invalid event mission progress.');
 const max=Math.max(...MISSIONS.filter(m=>m.event===event).map(m=>m.target));
 const next=Math.min(max,state.progress[event]+n);
 state.progress[event]=next;
}
function recordBattle(state,id,outcome){
 eventRewards(state);
 if(!validBattleId(id))throw new Error('A valid event battle ID is required.');
 if(!Object.prototype.hasOwnProperty.call(BATTLE_TOKENS,outcome))throw new Error('Invalid event battle outcome.');
 if(state.battles.some(result=>result.id===id))throw new Error('That event battle was already recorded.');
 const tokens=BATTLE_TOKENS[outcome];
 if(state.farmed>FARM_LIMIT-tokens)throw new Error('Event token balance is too large to record this battle.');
 state.battles.push({id,outcome});
 state.progress.fight=Math.min(6,state.progress.fight+1);
 if(outcome==='win')state.progress.win=Math.min(3,state.progress.win+1);
 state.farmed+=tokens;
 return tokens;
}
function claimMission(state,id){
 const mission=MISSIONS.find(m=>m.id===id);
 if(!mission)throw new Error('That event mission is unavailable.');
 if(state.missions.includes(id))throw new Error('That event mission was already claimed.');
 if(state.progress[mission.event]<mission.target)throw new Error('Complete that event mission first.');
 state.missions.push(id);return mission;
}
function claimReward(state,key,owned){
 const reward=eventRewards(state).find(r=>r.key===key);
 if(!reward)throw new Error('That event reward is unavailable.');
 if(!redemptionStatus(state,reward,owned).remaining)throw new Error('That event reward is already owned or its weekly limit was reached.');
 if(balance(state)<reward.cost)throw new Error('Earn more event tokens first.');
 state.rewards.push(key);return reward;
}
function rewardProgress(state,key,owned){
 const reward=eventRewards(state).find(r=>r.key===key);
 if(!reward)throw new Error('That event reward is unavailable.');
 const tokens=balance(state),status=redemptionStatus(state,reward,owned);
 return {tokens,cost:reward.cost,percent:Math.floor(100*Math.min(tokens,reward.cost)/reward.cost),...status};
}
const api={MISSIONS,BATTLE_TOKENS,earned,balance,clean,record,recordBattle,claimMission,claimReward,rewardProgress};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversEventProgress=api;
})(typeof self!=='undefined'?self:globalThis);
