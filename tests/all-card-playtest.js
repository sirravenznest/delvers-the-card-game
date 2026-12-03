// Fixed-seed heuristic samples, not a substitute for human or optimal-play testing.
const assert=require('node:assert/strict');
const C=require('../app/src/main/assets/cards.js');
const E=require('../app/src/main/assets/engine.js');
const P=require('../app/src/main/assets/pvp.js');
const {turn,play}=require('./bot.js');

function exercise(c,side){
 const foe=E.opp(side),deck=C.STARTERS[0].list;
 const g=P.newMatch(917,deck,deck);
 g.turn=side;g.b=Array(C.NT).fill(null);g[side].mp=9;
 g[side].hp=15;g[foe].hp=20;g[side].hand=[E.mk(c)];
 g[side].deck=[E.mk(C.BN.Squire),E.mk(C.BN.Squire),E.mk(C.BN.Squire),E.mk(C.BN.Squire)];
 const allyPos=side==='p'?13:5,enemyPos=side==='p'?5:13,undeadPos=side==='p'?6:14;
 const ally={...E.mk(C.BN.Squire),o:side,hp:1,ready:false,mv:0};
 const enemy={...E.mk(C.BN.Squire),o:foe,hp:30,mhp:30,save:21};
 const undead={...E.mk(C.BN.Skeleton),o:foe,hp:30,mhp:30,save:21};
 g.b[allyPos]=ally;g.b[enemyPos]=enemy;g.b[undeadPos]=undead;
 const action=c.t==='c'?{a:'summon',h:0,pos:P.HOME[side][0]}:
  {a:'cast',h:0,...(c.tg==='none'?{}:{t:{side:c.tg==='any'||c.tg==='enemyC'?foe:side,i:c.tg==='any'||c.tg==='enemyC'?enemyPos:allyPos}})};
 const result=P.act(g,side,action);
 assert(result.ok,`${side} ${c.name}: ${result.err}`);
 assert.equal(g.n,1,`${side} ${c.name}: action recorded`);
 if(c.t==='c')assert.equal(g.b[action.pos].name,c.name);
 else if(c.kind==='gear')assert.equal(ally.gear[c.slot],c.name);
 else if(['dmg',...Object.keys(E.AREA)].includes(c.kind))assert(enemy.hp<30,c.name+' deals damage');
 else if(c.kind==='aoe')assert(enemy.hp<30&&undead.hp<30,c.name+' damages enemies');
 else if(c.kind==='turn')assert(undead.hp<30&&enemy.hp===30,c.name+' affects undead only');
 else if(c.kind==='heal')assert(ally.hp>1,c.name+' heals');
 else if(c.kind==='mheal')assert(g[side].hp>15&&ally.hp>1,c.name+' heals allies');
 else if(c.kind==='bless')assert(ally.atk>1&&ally.mhp>2,c.name+' buffs');
 else if(c.kind==='sleep')assert(enemy.sleep>0,c.name+' applies sleep');
 else if(c.kind==='slow')assert(enemy.slowPending>0,c.name+' slows the next turn');
 else if(c.kind==='weaken')assert(enemy.atk<C.BN.Squire.atk,c.name+' weakens');
 else if(c.kind==='push')assert(enemy.hp<30&&g.b[enemyPos]!==enemy,c.name+' damages and pushes');
 else if(c.kind==='scatter')assert(g.b[enemyPos]!==enemy,c.name+' scatters');
 else if(c.kind==='haste')assert(ally.ready&&ally.mv===ally.init,c.name+' refreshes');
 else if(c.kind==='draw')assert.equal(g[side].hand.length,c.n+((c.bonus&&c.bonus.draw)||0),c.name+' draws');
 else if(c.kind==='mana')assert.equal(g[side].mp,Math.min(10,9-c.cost+c.n),c.name+' restores mana');
 else assert.fail('Unhandled card effect: '+c.name+' '+c.kind);
 for(let i=0;i<4&&!g.over;i++)turn(g,g.turn);
 assert(g.over||g.n>1,`${side} ${c.name}: match continues`);
}

for(const c of C.ALL)for(const side of ['p','e'])exercise(c,side);
console.log(`PASS exercised all ${C.ALL.length} cards in both seats and continued each match`);

const seeds=Number(process.argv[2]||8);
assert(Number.isInteger(seeds)&&seeds>0);
const baselines=new Map(),results=[];
for(const c of C.ALL){
 const starter=C.STARTERS.find(s=>!s.list.includes(c.name)&&s.list.filter(n=>C.BN[n].t===c.t).length>=3)
  ||C.STARTERS.find(s=>s.list.filter(n=>C.BN[n].t===c.t).length>=3);
 assert(starter,`No comparable starter for ${c.name}`);
 const base=starter.list.slice();
 for(let i=0;i<base.length;i++)if(base[i]===c.name){
  const replacement=C.ALL.filter(x=>x.set==='first'&&x.t===c.t&&x.name!==c.name&&base.filter(n=>n===x.name).length<3)
   .sort((a,b)=>Math.abs(a.cost-c.cost)-Math.abs(b.cost-c.cost)||a.name.localeCompare(b.name))[0];
  assert(replacement,`No baseline replacement for ${c.name}`);
  base[i]=replacement.name;
 }
 assert(P.validRanked(base));
 for(const copies of [1,3]){
  const deck=base.slice();
  const indices=deck.map((n,i)=>({i,card:C.BN[n]})).filter(x=>x.card.t===c.t)
   .sort((a,b)=>Math.abs(a.card.cost-c.cost)-Math.abs(b.card.cost-c.cost)||a.i-b.i)
   .slice(0,copies).map(x=>x.i);
  for(const i of indices)deck[i]=c.name;
  assert(P.validRanked(deck));
  let wins=0,baseWins=0,games=0;
  for(const opponent of C.STARTERS)for(let seed=1;seed<=seeds;seed++)for(const seat of ['p','e']){
   const key=[base.join(','),opponent.id,seed,seat].join(':');
   if(!baselines.has(key)){
    const game=seat==='p'?play(seed,base,opponent.list):play(seed,opponent.list,base);
    assert(game.over,`Baseline unfinished: ${key}`);
    baselines.set(key,game.over===seat);
   }
   const g=seat==='p'?play(seed,deck,opponent.list):play(seed,opponent.list,deck);
   assert(g.over,`${c.name}: sampled match unfinished`);
   wins+=g.over===seat;baseWins+=baselines.get(key);games++;
  }
  results.push({name:c.name,copies,delta:(wins-baseWins)/games,games});
 }
}
results.sort((a,b)=>a.delta-b.delta);
const format=r=>`${r.name} x${r.copies}: ${(r.delta*100).toFixed(1)}pp (${r.games} matches)`;
console.log(`PASS ${results.length} paired starter substitutions; ${seeds} seeds, three opponents, both seats`);
console.log('Lowest samples:',results.slice(0,5).map(format).join('; '));
console.log('Highest samples:',results.slice(-5).reverse().map(format).join('; '));
console.log('These small heuristic samples flag candidates for further study; they do not establish balance.');
