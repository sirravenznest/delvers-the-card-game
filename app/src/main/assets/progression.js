(function(root){
'use strict';
const XP_PER_TIER=100,TIERS=100,CURRENT='broken-wards';
const LEVEL_XP=100,MAX_LEVEL=100,LEVEL_GOLD=10,MAX_PLAYER_XP=(MAX_LEVEL-1)*LEVEL_XP,LEGACY_MAX_LEVEL=1000;
const goals=(event,counts,title)=>counts.map(target=>({id:event+'-'+target,event,target,title:title(target)}));
const STARTER=[
 ...goals('fight',[1,3,5],n=>'Finish '+n+' battle'+(n===1?'':'s')),
 ...goals('win',[1,3,5],n=>'Win '+n+' battle'+(n===1?'':'s')),
 ...goals('play',[5,10,20,40],n=>'Play '+n+' cards'),
 ...goals('open',[1,3],n=>'Open '+n+' pack'+(n===1?'':'s')),
 ...goals('creature',[10],n=>'Summon '+n+' creatures'),
 ...goals('spell',[5],n=>'Cast '+n+' spells'),
 ...goals('gear',[5],n=>'Play '+n+' equipment cards')
].map(m=>({...m,gold:100}));
const MISSIONS=[
 ...goals('win',[3,10,25,50,100],n=>'Win '+n+' battles'),
 ...goals('fight',[5,15,40,80,150],n=>'Finish '+n+' battles'),
 ...goals('play',[25,100,250,500,1000],n=>'Play '+n+' cards'),
 ...goals('open',[3,10,25],n=>'Open '+n+' packs')
].map((m,i)=>({...m,xp:(i%5+1)*100}));
const special={
 20:{kind:'back',id:'ember-oath',name:'Ember Oath sleeve'},
 40:{kind:'die',id:'ember-oath',name:'Ember Oath d20'},
 60:{kind:'avatar',id:'oathkeeper',name:'Ember Oathkeeper portrait'},
 80:{kind:'art',id:'Lich',name:'Dread Sovereign Lich art'},
 100:{kind:'art',id:'Red Dragon',name:'Dreadfire Red Dragon art'}
};
const makeRewards=(special,packIds,emotes)=>Array.from({length:TIERS},(_,i)=>{
 const tier=i+1;
 return {tier,...(special[tier]||(tier%10===0?{kind:'pack',id:packIds[tier===90?2:tier>=50?1:0],amount:1}:tier%3===0?{kind:'dust',amount:25}:{kind:'gold',amount:100})),...(emotes[tier]?{emote:emotes[tier]}:{})};
});
const wardsSpecial={
 20:{kind:'back',id:'broken-wards',name:'Broken Wards sleeve'},
 40:{kind:'die',id:'riftlight',name:'Riftlight d20'},
 45:{kind:'background',id:'riftlight-marsh',name:'Riftlight Marsh background'},
 60:{kind:'avatar',id:'riftwarden',name:'Riftwarden portrait'},
 80:{kind:'art',id:'Vhalra, the Breachwyrm',style:'beyond',name:'Breachwyrm alternate art'},
 100:{kind:'art',id:'Sera, Gate Warden',style:'beyond',name:'Last Gate alternate art'}
};
const PASSES=[
 {id:'emberheart',name:'Emberheart Oath',set:'The Emberheart',missions:MISSIONS,rewards:makeRewards(special,['std','t2','t3'],{25:'oath-lantern',50:'oath-crown',75:'oath-dragon'})},
 {id:CURRENT,name:'Beyond the Broken Wards',set:'Beyond the Broken Wards',missions:MISSIONS,rewards:makeRewards(wardsSpecial,['wards','wards2','wards3'],{25:'wards-seal',50:'wards-sprout',75:'wards-gate'})}
];
const pass=id=>PASSES.find(p=>p.id===id);
const count=(n,max=1000000)=>Number.isSafeInteger(n)&&n>=0?Math.min(n,max):0;
const tier=p=>Math.min(TIERS,Math.floor(count(p?.xp)/XP_PER_TIER));
const playerLevel=player=>1+Math.floor(count(player?.xp,MAX_PLAYER_XP)/LEVEL_XP);
function cleanTrack(value,missions){
 const p={},c=[];
 for(const m of missions)p[m.id]=count(value?.p?.[m.id],m.target);
 for(const m of missions)if(p[m.id]>=m.target&&Array.isArray(value?.c)&&value.c.includes(m.id))c.push(m.id);
 return {p,c};
}
function clean(value,eventArt){
 if(value?.version>2)throw new Error('This progression requires a newer app version.');
 const player={xp:count(value?.player?.xp,(LEGACY_MAX_LEVEL-1)*LEVEL_XP),claimed:[]},claimed=new Set(Array.isArray(value?.player?.claimed)?value.player.claimed:[]);
 // Preserve earned legacy XP and receipts even though the displayed level is capped.
 const earnedLevel=1+Math.floor(player.xp/LEVEL_XP);
 for(let n=2;n<=earnedLevel;n++)if(claimed.has(n))player.claimed.push(n);
 const result={version:2,player,starter:cleanTrack(value?.starter,STARTER),active:pass(value?.active)?value.active:CURRENT,passes:{},art:{}};
 for(const def of PASSES){
  const saved=value?.passes?.[def.id],track=cleanTrack(saved,def.missions);
  track.xp=count(saved?.xp,TIERS*XP_PER_TIER);
  track.tiers=def.rewards.filter(r=>r.tier<=tier(track)&&Array.isArray(saved?.tiers)&&saved.tiers.includes(r.tier)).map(r=>r.tier);
  result.passes[def.id]=track;
 }
 for(const def of PASSES)for(const reward of def.rewards)if(reward.kind==='art'&&value?.art?.[reward.id]&&ownsArt({progression:result},reward.id))result.art[reward.id]=true;
 for(const name of Object.keys(eventArt||{}))if(value?.art?.[name])result.art[name]=true;
 return result;
}
const state=s=>s.progression||(s.progression=clean(null));
function ownsArt(s,name){
 return !!s.cosmetics?.eventArt?.[name]||PASSES.some(def=>def.rewards.some(r=>r.kind==='art'&&r.id===name&&s.progression?.passes?.[def.id]?.tiers.includes(r.tier)));
}
function ownsEmote(s,id){
 return typeof id==='string'&&PASSES.some(def=>def.rewards.some(r=>r.emote===id&&s.progression?.passes?.[def.id]?.tiers.includes(r.tier)));
}
function artStyle(s,name){
 for(const def of PASSES)for(const r of def.rewards)if(r.kind==='art'&&r.id===name&&s.progression?.passes?.[def.id]?.tiers.includes(r.tier))return r.style||'fearsome';
 return s.cosmetics?.eventArt?.[name]?'event:'+s.cosmetics.eventArt[name]:null;
}
function record(s,event,n=1){
 if(!['fight','win','play','open','creature','spell','gear'].includes(event)||!Number.isSafeInteger(n)||n<1)throw new Error('Invalid progression event.');
 const progress=state(s),def=pass(progress.active),track=progress.passes[def.id];
 for(const [x,missions] of [[progress.starter,STARTER],[track,def.missions]])for(const m of missions)if(m.event===event)x.p[m.id]=Math.min(m.target,(x.p[m.id]||0)+n);
 if(event==='fight'||event==='win'){
  track.xp=Math.min(TIERS*XP_PER_TIER,track.xp+25*n);
  if(progress.player.xp<MAX_PLAYER_XP)progress.player.xp=Math.min(MAX_PLAYER_XP,progress.player.xp+25*n);
 }
}
function select(s,id){
 if(!pass(id))throw new Error('That season pass is unavailable.');
 state(s).active=id;
}
function claimStarter(s,id){
 const track=state(s).starter,m=STARTER.find(x=>x.id===id);
 if(!m)throw new Error('That new-player mission is unavailable.');
 if(track.c.includes(id))throw new Error('That mission reward was already claimed.');
 if(track.p[id]<m.target)throw new Error('Complete that mission before claiming its reward.');
 track.c.push(id);s.gold+=m.gold;return m;
}
function claimLevel(s,number){
 const player=state(s).player;
 if(!Number.isInteger(number)||number<2||number>MAX_LEVEL)throw new Error('That level reward is unavailable.');
 if(player.claimed.includes(number))throw new Error('That level reward was already claimed.');
 if(number>playerLevel(player))throw new Error('Earn more player XP to unlock that level.');
 player.claimed.push(number);s.gold+=LEVEL_GOLD;
}
function autoClaimLevels(s){
 const player=state(s).player,level=playerLevel(player);let n=0;
 for(let i=2;i<=level;i++)if(!player.claimed.includes(i)){player.claimed.push(i);n++}
 s.gold+=n*LEVEL_GOLD;return {levels:n,gold:n*LEVEL_GOLD};
}
function claimMission(s,id,missionId){
 const def=pass(id),track=state(s).passes[id],m=def?.missions.find(x=>x.id===missionId);
 if(!m||!track)throw new Error('That seasonal mission is unavailable.');
 if(track.c.includes(m.id))throw new Error('That mission XP was already claimed.');
 if(track.p[m.id]<m.target)throw new Error('Complete that mission before claiming its XP.');
 track.c.push(m.id);track.xp=Math.min(TIERS*XP_PER_TIER,track.xp+m.xp);return m;
}
function claimTier(s,id,number){
 const def=pass(id),track=state(s).passes[id],reward=def?.rewards.find(r=>r.tier===number);
 if(!reward||!track)throw new Error('That tier is unavailable.');
 if(track.tiers.includes(number))throw new Error('That tier reward was already claimed.');
 if(tier(track)<number)throw new Error('Earn more season XP to unlock that tier.');
 if(reward.kind==='gold'||reward.kind==='dust')s[reward.kind]+=reward.amount;
 else if(reward.kind==='pack')s.packs[reward.id]+=reward.amount;
 else if(reward.kind!=='art'){
  const key={back:'backs',die:'dice',avatar:'avatars',background:'backgrounds'}[reward.kind];
  const list=s.cosmetics[key]||(s.cosmetics[key]=[]);
  if(!list.includes(reward.id))list.push(reward.id);
 }
 track.tiers.push(number);return reward;
}
function equipArt(s,name,on){
 if(!ownsArt(s,name))throw new Error('Unlock that alternate art in the season pass first.');
 if(on)state(s).art[name]=true;else delete state(s).art[name];
}
function starterReady(s){
 const track=state(s).starter;
 return STARTER.some(m=>track.p[m.id]>=m.target&&!track.c.includes(m.id));
}
function seasonReady(s){
 const progress=state(s);
 return PASSES.some(def=>{
  const track=progress.passes[def.id];
  return def.missions.some(m=>track.p[m.id]>=m.target&&!track.c.includes(m.id))||def.rewards.some(r=>r.tier<=tier(track)&&!track.tiers.includes(r.tier));
 });
}
const levelReady=s=>{const player=state(s).player;return Array.from({length:playerLevel(player)-1},(_,i)=>i+2).some(n=>!player.claimed.includes(n))};
const ready=s=>starterReady(s)||seasonReady(s)||levelReady(s);
// Grants cosmetic rewards for tiers claimed before the reward existed (e.g. the tier 45 background).
function grantOwned(s){
 const t=s.progression?.passes;if(!t||!s.cosmetics)return;
 const keys={back:'backs',die:'dice',avatar:'avatars',background:'backgrounds'};
 for(const def of PASSES)for(const r of def.rewards){const k=keys[r.kind];
  if(k&&t[def.id]?.tiers.includes(r.tier)){const l=s.cosmetics[k]||(s.cosmetics[k]=[]);if(!l.includes(r.id))l.push(r.id)}}
}
const api={grantOwned,XP_PER_TIER,TIERS,CURRENT,LEVEL_XP,MAX_LEVEL,LEVEL_GOLD,STARTER,PASSES,pass,tier,playerLevel,clean,record,select,claimStarter,claimLevel,autoClaimLevels,claimMission,claimTier,ownsArt,ownsEmote,artStyle,equipArt,starterReady,seasonReady,levelReady,ready};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversProgression=api;
})(typeof self!=='undefined'?self:globalThis);
