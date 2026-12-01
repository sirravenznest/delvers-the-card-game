const test=require('node:test');
const assert=require('node:assert/strict');
const C=require('../app/src/main/assets/cards.js');
const E=require('../app/src/main/assets/engine.js');
const P=require('../app/src/main/assets/pvp.js');
const B=require('../app/src/main/assets/ranked-bots.js');

function state(){
 return {rs:123,turn:'p',log:[],b:Array(C.NT).fill(null),
  p:{hp:20,mx:20,mp:10,max:10,hand:[],deck:[E.mk(C.BN.Squire)]},
  e:{hp:20,mx:20,mp:10,max:10,hand:[],deck:[E.mk(C.BN.Squire)]}};
}
test('Rally affects only orthogonally adjacent allies on summon',()=>{
 for(const side of ['p','e']){
  const g=state(),foe=E.opp(side),summon=E.mk(C.BN['Breachwall Pikewarden']);
  g[side].hand=[summon];
  for(const [pos,owner] of [[4,side],[6,side],[1,side],[9,side],[0,side],[10,foe]]){
   g.b[pos]={...E.mk(C.BN.Squire),o:owner};
  }
  E.use(g);E.play(side,summon,null,5);
  for(const pos of [4,6,1,9])assert.equal(g.b[pos].atk,2);
  for(const pos of [0,10])assert.equal(g.b[pos].atk,1);
  assert.equal(g.b[5].atk,C.BN['Breachwall Pikewarden'].atk);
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
