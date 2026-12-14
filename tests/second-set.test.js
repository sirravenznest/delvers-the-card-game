const test=require('node:test');
const assert=require('node:assert/strict');
const C=require('../app/src/main/assets/cards.js');
const E=require('../app/src/main/assets/engine.js');
const P=require('../app/src/main/assets/pvp.js');
const B=require('../app/src/main/assets/ranked-bots.js');
const Events=require('../app/src/main/assets/event-catalog.js');
const isNew=c=>c.set==='broken-wards'||c.promo===true;

function state(){
 return {rs:123,turn:'p',log:[],b:Array(C.NT).fill(null),
  p:{hp:20,mx:20,mp:10,max:10,hand:[],deck:[E.mk(C.BN.Squire)]},
  e:{hp:20,mx:20,mp:10,max:10,hand:[],deck:[E.mk(C.BN.Squire)]}};
}
test('event spell targeting and descriptions match their effects',()=>{
 for(const event of Events.bySet["broken-wards"]){
  const card=C.BN[event.cards[1]];
  if(card.kind==='splash')assert.equal(card.n2,1,event.id);
  if(card.kind==='aoe')assert.equal(card.tg,'none',event.id);
  if(card.kind==='haste')assert.equal(card.tg,'allyC',event.id);
  if(['slow','weaken','push'].includes(card.kind))assert.equal(card.tg,'enemyC',event.id);
  if(card.kind==='scatter')assert.equal(card.tg,'none',event.id);
  if(card.bonus.guard||card.bonus.targetKw)assert.equal(card.tg,'allyC',event.id);
  if(card.bonus.draw)assert.match(card.txt,/Draw 1 card\./,event.id);
  if(card.bonus.heroHeal)assert.match(card.txt,new RegExp(`Heal your hero for ${card.bonus.heroHeal}\\.`),event.id);
 }
});
test('second set has 138 pack cards; all 150 event-built cards are promos outside packs',()=>{
 const names=new Set(Events.bySet['broken-wards'].flatMap(event=>event.cards));
 assert.equal(names.size,150);
 assert.equal(C.ALL.filter(c=>c.set==='broken-wards'&&!c.promo).length,138);
 assert.equal(C.ALL.filter(c=>c.set==='broken-wards'&&c.promo).length,150);
 assert.ok([...names].every(n=>C.BN[n].promo));
});
test('first set has 78 promos from its 26 events, outside packs, with matching spell text',()=>{
 const names=new Set(Events.rotation.first.flatMap(event=>event.cards));
 assert.equal(names.size,78);
 for(const name of names){
  const card=C.BN[name];
  assert.ok(card&&card.promo&&card.set==='first',name);
 }
 assert.equal(C.ALL.filter(c=>c.set==='first'&&c.promo&&!names.has(c.name)).length,0);
 for(const event of Events.rotation.first)for(const name of event.cards){
  const card=C.BN[name];
  if(card.t!=='s')continue;
  if(card.kind==='aoe'||card.kind==='scatter')assert.equal(card.tg,'none',name);
  if(['slow','weaken','push'].includes(card.kind))assert.equal(card.tg,'enemyC',name);
  if(card.bonus.guard||card.bonus.targetKw)assert.equal(card.tg,'allyC',name);
  if(card.bonus.draw&&card.kind!=='draw')assert.match(card.txt,/Draw 1 card\./,name);
  if(card.bonus.heroHeal)assert.match(card.txt,new RegExp(`Heal your hero for ${card.bonus.heroHeal}\\.`),name);
 }
});
test('new cards do not duplicate another card effect',()=>{
 const signature=c=>JSON.stringify(c.t==='c'
  ?[c.t,c.cls,c.ct,c.atk,c.hp,c.thac0,c.ac,c.init,c.save,c.kw,c.rch,c.k2]
  :c.t==='s'
   ?[c.t,c.tg,c.kind,c.n,c.n2,Object.entries(c.bonus||{}).sort()]
   :[c.t,c.slot,Object.entries(c.d).sort()]);
 const seen=new Map();
 for(const card of C.ALL){
  const key=signature(card),previous=seen.get(key);
  if(previous&&(isNew(card)||isNew(previous)))
   assert.fail(`${card.name} duplicates ${previous.name}`);
  seen.set(key,card);
 }
});
test('new cards do not directly outclass comparable first-set cards at the same or lower cost',()=>{
 const first=C.ALL.filter(c=>c.set==='first'&&!c.promo);
 const keywords=c=>[c.kw,...(c.k2||'').split(' ')].filter(Boolean);
 const dominates=(a,b)=>{
  if(a.t!==b.t||a.cost>b.cost)return false;
  if(a.t==='c')return a.cls===b.cls&&a.ct===b.ct&&a.atk>=b.atk&&a.hp>=b.hp&&
   a.thac0<=b.thac0&&a.ac<=b.ac&&a.init>=b.init&&a.save<=b.save&&a.rch>=b.rch&&
   keywords(b).every(k=>keywords(a).includes(k));
  if(a.t==='i')return a.slot===b.slot&&
   ['atk','hp','init','rch'].every(k=>(a.d[k]||0)>=(b.d[k]||0))&&
   ['ac','thac0','save'].every(k=>(a.d[k]||0)<=(b.d[k]||0))&&
   (!b.d.kw||a.d.kw===b.d.kw);
  const targets=a.tg===b.tg||(a.tg==='any'&&b.tg==='enemyC')||(a.tg==='ally'&&b.tg==='allyC');
  return targets&&a.kind===b.kind&&a.n>=b.n&&
   (!['splash','blast'].includes(a.kind)||(a.n2??a.n)>=(b.n2??b.n));
 };
 for(const card of C.ALL.filter(isNew)){
  const old=first.find(other=>dominates(card,other));
  assert(!old,`${card.name} directly outclasses ${old?.name}`);
 }
});
test('new creatures and equipment are not strictly inferior copies',()=>{
 const keywords=c=>[c.kw,...(c.k2||'').split(' ')].filter(Boolean).sort().join(' ');
 const superior=(a,b)=>{
  if(a.name===b.name||a.t!==b.t||a.cost>b.cost)return false;
  if(a.t==='c')return a.cls===b.cls&&a.ct===b.ct&&keywords(a)===keywords(b)&&
   a.atk>=b.atk&&a.hp>=b.hp&&a.thac0<=b.thac0&&a.ac<=b.ac&&
   a.init>=b.init&&a.save<=b.save&&a.rch>=b.rch;
  if(a.t==='i')return a.slot===b.slot&&a.d.kw===b.d.kw&&
   ['atk','hp','init','rch'].every(k=>(a.d[k]||0)>=(b.d[k]||0))&&
   ['ac','thac0','save'].every(k=>(a.d[k]||0)<=(b.d[k]||0));
  return false;
 };
 for(const card of C.ALL.filter(c=>isNew(c)&&(c.t==='c'||c.t==='i'))){
  const better=C.ALL.find(other=>superior(other,card));
  assert(!better,`${card.name} is strictly inferior to ${better?.name}`);
 }
});
test('new equipment does not repeat another equipment effect with only numeric changes',()=>{
 const seen=new Map();
 for(const card of C.ALL.filter(c=>c.t==='i')){
  const signature=JSON.stringify([card.slot,Object.keys(card.d).sort(),card.d.kw||'']);
  const previous=seen.get(signature);
  if(previous&&(isNew(card)||isNew(previous)))
   assert.fail(`${card.name} repeats ${previous.name}`);
  seen.set(signature,card);
 }
});
test('new creatures have distinct ability profiles within their class and reach',()=>{
 const seen=new Map();
 for(const card of C.ALL.filter(c=>c.t==='c')){
  const abilities=[card.kw,...(card.k2||'').split(' ')].filter(Boolean).sort();
  const signature=JSON.stringify([card.cls,card.ct,card.rch>1,abilities]);
  const previous=seen.get(signature);
  if(previous&&(isNew(card)||isNew(previous)))
   assert.fail(`${card.name} shares an ability profile with ${previous.name}`);
  seen.set(signature,card);
 }
});
test('event characters and equipment follow their intended roles',()=>{
 for(const [name,type] of [
  ['Lantern Caravaner','Humanoid'],['Blackfen Tender','Humanoid'],
  ['Sealflare Technician','Humanoid'],['Accord Guardian','Construct']
 ])assert.equal(C.BN[name].ct,type,name);
 for(const [name,slot] of [
  ['Gatewatch Lantern','I'],['Wyrmkeeper Scale','A'],['Waystone Hammer','P'],
  ['Ilyra’s Rootstaff','P'],['Orin’s Songbook','I'],['Marshal’s Shield','A']
 ])assert.equal(C.BN[name].slot,slot,name);
});
test('new demons are distinct second-set creatures and Vhalra differs from Red Dragon',()=>{
 const names=['Ashrift Imp','Veilbound Demon','Cinderveil Temptress'];
 const demons=names.map(name=>C.BN[name]);
 assert(demons.every(c=>c.set==='broken-wards'&&c.t==='c'&&c.ct==='Demon'));
 assert.deepEqual(demons.map(c=>[c.kw,c.k2]),[['haste',undefined],['drain','thorns'],['lifelink',undefined]]);
 const red=C.BN['Red Dragon'],vhalra=C.BN['Vhalra, the Breachwyrm'];
 assert.notEqual(vhalra.atk,red.atk);
 assert(E.has(vhalra,'dbl'));assert(!E.has(red,'dbl'));
});
test('secondary effects resolve for either player without modifying base cards',()=>{
 for(const side of ['p','e']){
  const enemy=E.opp(side),g=state();
  g[side].hp=12;g[side].mp=5;
  const target={...E.mk(C.BN.Squire),o:side,hp:1};
  g.b[side==='p'?16:3]=target;
  E.use(g);
  E.cast(side,C.BN['Shelter the Brood'],{side,c:target});
  assert.equal(target.atk,2);assert.equal(target.mhp,3);assert(E.has(target,'hide'));
  E.cast(side,C.BN['Release the Watch'],{side,c:target});
  assert.equal(target.ac,C.BN.Squire.ac-1);
  const hand=g[side].hand.length;
  E.cast(side,C.BN['Light the Depths'],{side:enemy,c:null});
  assert.equal(g[enemy].hp,17);assert.equal(g[side].hand.length,hand+1);
  E.cast(side,C.BN['Beacon Through Fog'],null);
  assert.equal(g[side].hp,13);assert.equal(g[side].mp,6);
  assert.equal(C.BN.Squire.k2,undefined);
 }
});
test('new support grants Haste to a fresh ally and mass Ward only to allies',()=>{
 for(const side of ['p','e']){
  const enemy=E.opp(side),g=state();
  const fresh={...E.mk(C.BN.Hunter),o:side,fresh:1,ready:false,mv:0};
  const warded={...E.mk(C.BN['Sealkeeper Magus']),o:side,hp:1};
  const foe={...E.mk(C.BN.Squire),o:enemy};
  g.b[5]=fresh;g.b[6]=warded;g.b[7]=foe;E.use(g);
  E.cast(side,C.BN['Guide the Crossing'],{side,c:fresh});
  assert(E.has(fresh,'haste'));assert(fresh.ready);assert.equal(fresh.mv,fresh.init);
  E.cast(side,C.BN['Rain on the Ruins'],null);
  assert(E.has(fresh,'ward'));assert(E.has(warded,'ward'));assert(!E.has(foe,'ward'));
  assert.equal((warded.k2||'').split(' ').filter(k=>k==='ward').length,0,'existing keyword is not duplicated');
 }
});
test('a spell blocked by magic resistance still grants its stated independent bonus',()=>{
 const spell=C.BN['Light the Depths'];
 let blocked=false;
 for(let seed=1;seed<100&&!blocked;seed++){
  const g=state(),target={...E.mk(C.BN.Squire),o:'e',kw:'mr',hp:30,mhp:30};
  g.rs=seed;g.b[4]=target;E.use(g);
  E.cast('p',spell,{side:'e',c:target});
  if(target.hp===30){blocked=true;assert.equal(g.p.hand.length,1)}
 }
 assert(blocked,'a magic-resistance block was exercised');
});
test('ranked bot avoids a lethal bonus draw on an empty deck',()=>{
 const deck=C.STARTERS[0].list,g=P.newMatch(17,deck,deck),side=g.turn;
 g[side].hp=2;g[side].mp=10;g[side].deck=[];g[side].hand=[E.mk(C.BN['Light the Depths'])];
 assert.equal(B.chooseAction(g,side,5,()=>0).a,'end');
});
test('event support helps creatures from both sets and requires an allied target',()=>{
 for(const [spell,keyword,units] of [
  ['Measure the Breach','keen',['Hunter','Breachland Pathfinder']],
  ['Carry the Warning','evasion',['Acolyte','Cairnroad Medic']],
  ['Cross the Mire','charge',['Cutpurse','Mireglass Smuggler']],
  ['Open the Ledger','blink',['Goblin Skulker','Ruinway Guide']]
 ]){
  for(const name of units)for(const side of ['p','e']){
   const deck=C.STARTERS[0].list,g=P.newMatch(17,deck,deck),enemy=E.opp(side);
   g.turn=side;g[side].mp=10;g[side].hand=[E.mk(C.BN[spell])];
   const target={...E.mk(C.BN[name]),o:side},foe={...E.mk(C.BN.Squire),o:enemy};
   g.b[5]=target;g.b[6]=foe;
   assert.equal(P.act(g,side,{a:'cast',h:0}).ok,false);
   assert.equal(P.act(g,side,{a:'cast',h:0,t:{side:enemy,i:6}}).ok,false);
   const before=g[side].deck.length,hash=P.hash(g);
   assert(P.act(g,side,{a:'cast',h:0,t:{side,i:5}}).ok);
   assert(E.has(target,keyword),`${spell} supports ${name}`);
   assert.equal(g[side].deck.length,before-C.BN[spell].n);
   const after=P.hash(g);target.k2='';assert.notEqual(P.hash(g),after);
   assert.notEqual(after,hash);
  }
 }
});
test('Lower the Standard refreshes an ally and cannot target an enemy',()=>{
 for(const side of ['p','e']){
  const enemy=E.opp(side),deck=C.STARTERS[0].list,g=P.newMatch(17,deck,deck);
  g.turn=side;g[side].mp=10;g[side].hand=[E.mk(C.BN['Lower the Standard'])];
  const ally={...E.mk(C.BN.Squire),o:side,fresh:1,ready:false,mv:0};
  const foe={...E.mk(C.BN.Squire),o:enemy,fresh:1,ready:false,mv:0};
  g.b[5]=ally;g.b[6]=foe;
  assert.equal(P.act(g,side,{a:'cast',h:0,t:{side:enemy,i:6}}).ok,false);
  const hand=g[side].hand.length;
  assert(P.act(g,side,{a:'cast',h:0,t:{side,i:5}}).ok);
  assert(ally.ready);assert.equal(ally.mv,ally.init);assert(!foe.ready);
  assert.equal(g[side].hand.length,hand,'casting draws one replacement');
 }
});
test('new equipment grants its support keywords to creatures from either set',()=>{
 for(const [gear,keyword] of [
  ['Scale of the Marsh','regen'],['Wyrmkeeper Scale','hide'],
  ['Waystone Hammer','sunder'],['Gloamreef Harpoon','poison']
 ])for(const creature of ['Hunter','Breachland Pathfinder'])for(const side of ['p','e']){
  const g=state(),ally={...E.mk(C.BN[creature]),o:side};
  g.b[5]=ally;E.use(g);E.cast(side,C.BN[gear],{side,c:ally});
  assert(E.has(ally,keyword),`${gear} on ${creature}`);
 }
});
test('event support protects creatures from both sets in defender and dragon decks',()=>{
 for(const side of ['p','e']){
  for(const name of ['Squire','Wardroad Sentinel']){
   const g=state(),target={...E.mk(C.BN[name]),o:side};
   g.b[5]=target;E.use(g);
   const guard=target.ac,deck=g[side].deck.length;
   E.cast(side,C.BN['Chart the Fracture'],{side,c:target});
   assert.equal(target.ac,guard-1);assert.equal(g[side].deck.length,deck-1);
  }
  for(const name of ['Wyvern','Riftwing Drake']){
   const g=state(),target={...E.mk(C.BN[name]),o:side,hp:1};
   g.b[5]=target;E.use(g);
   E.cast(side,C.BN['Quench the Fire Bowls'],{side,c:target});
   assert(target.hp>1);assert(E.has(target,'tough'));
  }
 }
});
test('ranked bot targets an ally with event draw support and avoids fatal draws',()=>{
 for(const side of ['p','e']){
  const deck=C.STARTERS[0].list,g=P.newMatch(17,deck,deck);
  g.turn=side;g[side].mp=10;g[side].hand=[E.mk(C.BN['Measure the Breach'])];
  const target={...E.mk(C.BN.Hunter),o:side};g.b[5]=target;
  const action=B.chooseAction(g,side,5,()=>0);
  assert.deepEqual(action,{a:'cast',h:0,t:{side,i:5}});
  assert(P.act(g,side,action).ok);assert(E.has(target,'keen'));
  g[side].hand=[E.mk(C.BN['Measure the Breach'])];g[side].deck=[];g[side].hp=2;
  assert.notEqual(B.chooseAction(g,side,5,()=>0).a,'cast');
 }
});
test('new spells are not number-only variants of other spell effects',()=>{
 const signature=c=>JSON.stringify([c.kind,c.tg,Object.keys(c.bonus||{}).sort(),c.bonus?.targetKw,c.bonus?.allKw]);
 const seen=new Map();
 for(const card of C.SP){
  const key=signature(card),previous=seen.get(key);
  if(previous&&(isNew(card)||isNew(previous)))
   assert.fail(`${card.name} only varies numbers from ${previous.name}`);
  seen.set(key,card);
 }
});
test('slowing limits movement for one turn without preventing attacks or being bypassed by Speed',()=>{
 for(const side of ['p','e']){
  const enemy=E.opp(side),g=state(),target={...E.mk(C.BN.Hunter),o:enemy,init:3,save:21};
  g.b[5]=target;E.use(g);
  E.cast(side,C.BN['Bramble Snare'],{side:enemy,c:target});
  assert.equal(target.slowPending,1);
  E.cast(side,C.BN['Bramble Snare'],{side:enemy,c:target});
  assert.equal(target.slowPending,1,'slowing effects do not stack');
  E.startTurn(enemy);
  assert.equal(target.mv,2);assert.equal(target.ready,true);assert.equal(target.slowPending,0);
  target.mv=0;target.ready=false;
  E.cast(enemy,C.BN['Potion of Speed'],{side:enemy,c:target});
  assert.equal(target.mv,2);assert.equal(target.ready,true);
  E.startTurn(side);assert.equal(target.slowActive,0);
  E.startTurn(enemy);assert.equal(target.mv,3);assert.equal(target.ready,true);
 }
});
test('slow respects saves and resistance, while event support draws even when resisted',()=>{
 for(const side of ['p','e']){
  const enemy=E.opp(side),g=state(),target={...E.mk(C.BN.Squire),o:enemy,save:1};
  g.b[5]=target;E.use(g);
  E.cast(side,C.BN['Count the Toll'],{side:enemy,c:target});
  assert.equal(target.slowPending,undefined);assert.equal(g[side].hand.length,1);
  let blocked=false;
  for(let seed=1;seed<100&&!blocked;seed++){
   const trial=state(),resistant={...E.mk(C.BN.Squire),o:enemy,save:21,kw:'mr'};
   trial.rs=seed;trial.b[5]=resistant;E.use(trial);
   E.cast(side,C.BN['Bramble Snare'],{side:enemy,c:resistant});
   blocked=!resistant.slowPending;
  }
  assert(blocked,'magic resistance can block slowing');
 }
});
test('ranked bots use slow against mobile enemies without targeting allies',()=>{
 for(const side of ['p','e']){
  const enemy=E.opp(side),deck=C.STARTERS[0].list,g=P.newMatch(17,deck,deck);
  g.turn=side;g[side].mp=10;g[side].hand=[E.mk(C.BN['Bramble Snare'])];
  g.b[5]={...E.mk(C.BN.Hunter),o:enemy};
  const action=B.chooseAction(g,side,5,()=>0);
  assert.deepEqual(action,{a:'cast',h:0,t:{side:enemy,i:5}});
  assert(P.act(g,side,action).ok);
 }
});
test('knockback damages and pushes toward the target home without changing its actions',()=>{
 for(const side of ['p','e']){
  const enemy=E.opp(side),from=side==='p'?5:13,to=side==='p'?1:17;
  for(const mode of ['open','blocked','save','lethal']){
   const g=state(),target={...E.mk(C.BN.Hunter),o:enemy,hp:mode==='lethal'?1:4,save:mode==='save'?1:21,mv:1,ready:true};
   g.b[from]=target;
   if(mode==='blocked')g.b[to]={...E.mk(C.BN.Squire),o:enemy};
   E.use(g);E.cast(side,C.BN.Cinderwake,{side:enemy,c:target});
   if(mode==='lethal')assert.equal(g.b[from],null);
   else{
    assert.equal(target.hp,mode==='save'?3:2);
    assert.equal(target.mv,1);assert.equal(target.ready,true);
    assert.equal(g.b[mode==='open'?to:from],target);
   }
  }
 }
});
test('ranked bots target a creature with knockback',()=>{
 for(const side of ['p','e']){
  const enemy=E.opp(side),deck=C.STARTERS[0].list,g=P.newMatch(17,deck,deck);
  g.turn=side;g[side].mp=10;g[side].hand=[E.mk(C.BN.Cinderwake)];
  g.b[side==='p'?5:13]={...E.mk(C.BN.Hunter),o:enemy};
  const action=B.chooseAction(g,side,5,()=>0);
  assert.deepEqual(action,{a:'cast',h:0,t:{side:enemy,i:side==='p'?5:13}});
  assert(P.act(g,side,action).ok);
 }
});
test('weakening respects saves and never reduces attack below zero',()=>{
 for(const side of ['p','e']){
  const enemy=E.opp(side),g=state(),target={...E.mk(C.BN.Squire),o:enemy,atk:1,save:21};
  g.b[5]=target;E.use(g);
  E.cast(side,C.BN['Break the Hunger-Oath'],{side:enemy,c:target});
  assert.equal(target.atk,0);
  E.cast(side,C.BN['Break the Hunger-Oath'],{side:enemy,c:target});
  assert.equal(target.atk,0);
  target.atk=3;target.save=1;
  E.cast(side,C.BN['Halt the Engine'],{side:enemy,c:target});
  assert.equal(target.atk,3);
 }
});
test('scatter moves the backmost enemy first and stops at occupied edges',()=>{
 for(const side of ['p','e']){
  const enemy=E.opp(side),g=state(),rear=side==='p'?5:14,front=side==='p'?9:10,dest=side==='p'?1:18;
  const first={...E.mk(C.BN.Squire),o:enemy,save:21},second={...E.mk(C.BN.Hunter),o:enemy,save:21};
  g.b[rear]=first;g.b[front]=second;E.use(g);
  E.cast(side,C.BN['Turn the Herd'],null);
  assert.equal(g.b[dest],first);assert.equal(g.b[rear],second);assert.equal(g.b[front],null);
  E.cast(side,C.BN['Turn the Herd'],null);
  assert.equal(g.b[dest],first);assert.equal(g.b[rear],second);
 }
});
test('Rally affects only orthogonally adjacent allies on summon',()=>{
 for(const side of ['p','e']){
  const g=state(),foe=E.opp(side),summon=E.mk(C.BN['Gatehold Captain']);
  g[side].hand=[summon];
  for(const [pos,owner] of [[4,side],[6,side],[1,side],[9,side],[0,side],[10,foe]]){
   g.b[pos]={...E.mk(C.BN.Squire),o:owner};
  }
  E.use(g);E.play(side,summon,null,5);
  for(const pos of [4,6,1,9])assert.equal(g.b[pos].atk,2);
  for(const pos of [0,10])assert.equal(g.b[pos].atk,1);
  assert.equal(g.b[5].atk,C.BN['Gatehold Captain'].atk);
 }
});
test('Scout draws once, honors hand capacity and uses existing fatigue rules',()=>{
 for(const [deck,handSize,hp,expectedHp,expectedHand] of [[1,0,20,20,1],[1,7,20,20,7],[0,0,2,0,0]]){
  const g=state(),unit=E.mk(C.BN['Riftlight Researcher']);
  g.p.hp=hp;g.p.deck=deck?[E.mk(C.BN.Squire)]:[];
  g.p.hand=[...Array.from({length:handSize},()=>E.mk(C.BN.Squire)),unit];
  E.use(g);E.play('p',unit,null,16);
  assert.equal(g.p.hand.length,expectedHand);assert.equal(g.p.hp,expectedHp);
  assert.equal(g.p.deck.length,0);
  assert.equal(g.over,expectedHp===0?'e':undefined);
 }
});
test('an event creature can Rally and Scout on the same summon',()=>{
 for(const side of ['p','e']){
  const g=state(),unit=E.mk({...C.BN['Drumtrail Scout'],kw:'rally',k2:'scout'});
  const ally={...E.mk(C.BN.Squire),o:side};
  g.b[4]=ally;g[side].hand=[unit];E.use(g);
  E.play(side,unit,null,5);
  assert.equal(ally.atk,2);
  assert.equal(g[side].hand.length,1);
  assert.equal(g[side].deck.length,0);
 }
});
test('ranked bot avoids a lethal empty-deck Scout summon',()=>{
 const deck=C.STARTERS[0].list,G=P.newMatch(17,deck,deck),side=G.turn;
 G[side].hp=2;G[side].mp=10;G[side].deck=[];G[side].hand=[E.mk(C.BN['Riftlight Researcher'])];
 assert.equal(B.chooseAction(G,side,5,()=>0).a,'end');
});
test('new ranked bot decks play deterministic legal PvP turns',()=>{
 for(const theme of ['wardens','wildcourt','breachbeasts','riftmages']){
  const deck=B.deckFor('Gold',theme),opponent=B.deckFor('Gold','iron');
  const run=()=>{
   const g=P.newMatch(187,deck,opponent),actions=[];
   for(let turn=0;turn<16&&!g.over;turn++){
    const side=g.turn,before=g.n;
    actions.push(...B.playTurn(g,side,2).map(action=>[side,action]));
    assert(g.n>before||g.over,`${theme} turn must progress`);
   }
   return {hash:P.hash(g),actions};
  };
  assert.deepEqual(run(),run(),`${theme} reproduces the same game`);
 }
});

test('Rally, Scout and Ward behave as described',()=>{
 const rallyCard=C.ALL.find(c=>c.t==='c'&&c.kw==='rally'),scoutCard=C.ALL.find(c=>c.t==='c'&&c.kw==='scout'),wardCard=C.ALL.find(c=>c.t==='c'&&c.kw==='ward');
 const g=state();E.use(g);
 const ally=E.mk(C.BN.Squire),far=E.mk(C.BN.Squire);ally.o=far.o='p';g.b[16]=ally;g.b[19]=far;
 const r=E.mk(rallyCard);g.p.hand=[r];E.play('p',r,null,17);
 assert.equal(ally.atk,C.BN.Squire.atk+1,'adjacent ally gains 1 attack');
 assert.equal(far.atk,C.BN.Squire.atk,'distant ally is unchanged');
 assert.equal(r.atk,rallyCard.atk,'the rallier itself is unchanged');
 const sc=E.mk(scoutCard),before=g.p.hand.length;g.p.hand=[sc];g.p.deck=[E.mk(C.BN.Squire),E.mk(C.BN.Squire)];E.play('p',sc,null,12);
 assert.equal(g.p.hand.length,1,'scout draws exactly one card after leaving the hand');assert.equal(g.p.deck.length,1);
 const w=E.mk(wardCard);assert.equal(E.spellDamage(w,1),1,'minimum 1');assert.equal(E.spellDamage(w,3),1,'minimum 1');assert.equal(E.spellDamage(w,4),2);
 assert.equal(E.spellDamage(E.mk(C.BN.Squire),4),4);
});
test('Set 2 creatures with the same ability are not stat clones',()=>{
 const seen=new Map();
 for(const c of C.ALL.filter(c=>c.set==='broken-wards'&&c.t==='c')){
  const key=[c.cost,c.atk,c.hp,c.kw,c.k2,c.cls].join('/');
  assert(!seen.has(key),`${c.name} duplicates ${seen.get(key)}`);seen.set(key,c.name);
 }
});

test('rarity rises with cost for pack and event cards, and legendaries stay rare',()=>{
 const events=new Set(Events.EVENTS.flatMap(e=>e.cards));
 for(const set of ['first','broken-wards'])for(const t of ['c','s','i']){
  const cards=C.ALL.filter(c=>c.set===set&&c.t===t&&(set==='first'||!events.has(c.name)));
  const avg=r=>{const g=cards.filter(c=>c.rar===r);return g.length?g.reduce((n,c)=>n+c.cost,0)/g.length:null};
  const levels=[0,1,2].map(avg).filter(x=>x!==null);
  assert(levels.every((x,i)=>!i||x>=levels[i-1]-0.3),`${set}/${t} commons→epics must not get cheaper: ${levels}`);
 }
 const wards=C.ALL.filter(c=>c.set==='broken-wards'),share=wards.filter(c=>c.rar===3).length/wards.length;
 assert(share>=0.06&&share<=0.12,`Set 2 legendary share ${share}`);
 for(const c of wards.filter(c=>events.has(c.name)&&c.t==='c'&&c.rar===0))assert(c.cost<5,`${c.name} is too costly for a common`);
});

// Fixed dice: every d20 returns n, so keyword effects can be checked without luck.
function dice(n,fn){const old=Math.random;Math.random=()=>(n-.5)/20;try{return fn()}finally{Math.random=old}}
function duel(a={},f={}){
 const g=state();delete g.rs;
 const base={thac0:5,ac:5,save:20,atk:2,hp:10,mhp:10};
 const atk=E.mk({...C.BN.Squire,...base,...a}),foe=E.mk({...C.BN.Squire,...base,atk:0,...f});
 atk.o='p';foe.o='e';g.b[13]=atk;g.b[9]=foe;atk.ready=true;E.use(g);
 return {g,atk,foe,hit:()=>dice(11,()=>E.attack('p',atk,{side:'e',c:foe}))};
}
test('Cleave grants one extra attack after a kill, once per turn',()=>{
 const d=duel({kw:'cleave'},{hp:1,mhp:1});d.hit();
 assert(d.atk.ready,'ready again after the kill');
 const second=E.mk({...C.BN.Squire,thac0:5,ac:5,hp:1,mhp:1,atk:0});second.o='e';d.g.b[8]=second;
 dice(11,()=>E.attack('p',d.atk,{side:'e',c:second}));
 assert(!d.atk.ready,'the second kill does not chain again');
 const plain=duel({},{hp:1,mhp:1});plain.hit();assert(!plain.atk.ready);
});
test('Evasion turns a successful Save into no spell damage',()=>{
 const spell=C.ALL.find(c=>c.t==='s'&&c.kind==='dmg'&&c.n>=4);
 for(const kw of ['','evasion']){
  const d=duel({},{kw,save:2});
  dice(11,()=>E.cast('p',E.mk(spell),{side:'e',c:d.foe}));
  assert.equal(d.foe.hp,kw?10:10-(spell.n>>1),`kw=${kw||'none'}`);
 }
});
test('Dread slows only adjacent foes when summoned',()=>{
 const d=duel({},{});const dread=E.mk({...C.BN.Squire,kw:'dread'});dread.o='p';d.g.p.hand=[dread];
 const far=E.mk({...C.BN.Squire});far.o='e';d.g.b[0]=far;
 E.play('p',dread,null,5);
 assert.equal(d.foe.slowPending,1);assert(!far.slowPending);
});
test('Blink makes only the first attack each turn harder to land',()=>{
 const d=duel({thac0:12},{kw:'blink'});
 dice(8,()=>E.attack('p',d.atk,{side:'e',c:d.foe}));assert.equal(d.foe.hp,10,'first attack misses');
 d.atk.ready=true;dice(8,()=>E.attack('p',d.atk,{side:'e',c:d.foe}));assert(d.foe.hp<10,'second attack lands');
});
test('Charge adds 1 damage only after moving',()=>{
 const still=duel({kw:'charge'});still.hit();
 const moved=duel({kw:'charge'});moved.atk.moved=1;moved.hit();
 assert.equal(still.foe.hp,8);assert.equal(moved.foe.hp,7);
});
test('Sunder worsens Guard to a cap of 10, and Wither cuts max health to a floor of 1',()=>{
 const s=duel({kw:'sunder'});s.hit();assert.equal(s.foe.ac,6);
 const capped=duel({kw:'sunder'},{ac:10});capped.hit();assert.equal(capped.foe.ac,10);
 const w=duel({kw:'wither'});w.hit();assert.equal(w.foe.mhp,9);assert(w.foe.hp<=9);
 const one=duel({kw:'wither',atk:0},{hp:1});one.hit();assert.equal(one.foe.mhp,1);
});
test('Stonehide ignores only the first damage, and Last Rites heals the hero when it falls',()=>{
 const d=duel({},{kw:'hide'});E.dmg('e',d.foe,3);assert.equal(d.foe.hp,10);E.dmg('e',d.foe,3);assert.equal(d.foe.hp,7);
 const r=duel({kw:'rites'});r.g.p.hp=10;E.dmg('p',r.atk,99);assert.equal(r.g.p.hp,12);assert.equal(r.g.b[13],null);
 const plain=duel();plain.g.p.hp=10;E.dmg('p',plain.atk,99);assert.equal(plain.g.p.hp,10);
});
test('Smite adds 2 damage against Undead and Demons only',()=>{
 for(const [cls,extra] of [['U',2],['Q',2],['F',0]]){
  const d=duel({kw:'smite'},{cls});d.hit();assert.equal(d.foe.hp,10-2-extra,cls);
 }
});
test('every ability has icon, name, rules text and a glossary entry',()=>{
 const html=require('fs').readFileSync(__dirname+'/../app/src/main/assets/index.html','utf8');
 for(const k of Object.keys(C.KW).slice(13)){
  assert((html.match(new RegExp(`\\b${k}:'`,'g'))||[]).length>=2,`${k} needs an icon and a name`);
  const name=(html.match(new RegExp(`\\b${k}:'([^']+)'`,'g'))||[]).pop().split("'")[1];
  assert(html.includes(`['${name} (keyword)'`)||html.includes(`<b>${name}:</b>`),`${k} needs a glossary or guide entry`);
 }
});
