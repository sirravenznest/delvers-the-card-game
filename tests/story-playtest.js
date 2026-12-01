// Samples campaign-like matches with a heuristic player, not the live campaign AI.
const assert=require('node:assert/strict');
const C=require('../app/src/main/assets/cards.js');
const P=require('../app/src/main/assets/pvp.js');
const D=require('../app/src/main/assets/campaign-decks.js');
const B=require('../app/src/main/assets/ranked-bots.js');
const {lcg,turn}=require('./bot.js');
const seeds=Number(process.argv[2]||40);
assert(Number.isInteger(seeds)&&seeds>0);
const decks=['wardens','wildcourt','breachbeasts','riftmages'].map(theme=>B.deckFor('Gold',theme));
for(const tier of [1,2,3]){
 const results=[];
 for(const i of [59,...Array.from({length:60},(_,n)=>n+60)]){
  let wins=0,games=0;
  for(const deck of decks)for(let seed=1;seed<=seeds;seed++){
   const boss=i%3===2,baseRarity=Math.min(3,2+(boss?1:0))-1,rarity=Math.min(3,baseRarity+tier-1);
   const enemy=D.build(i,rarity,lcg(seed),{creatures:20,spells:7,gear:3});
   const game=P.newMatch(seed,deck,enemy);
   const baseHealth=Math.round((Math.round(29.6+(i-35)*.3)+(boss?1:0))*.9);
   game.e.hp=game.e.mx=Math.round(baseHealth*(1+.1*(tier-1)));
   game.e.max=game.turn==='e'?1:0;
   game.e.mp=game.turn==='e'?game.e.max:0;
   for(let n=0;n<400&&!game.over;n++)turn(game,game.turn);
   assert(game.over,`Encounter ${i}, tier ${tier}, seed ${seed} did not finish`);
   wins+=game.over==='p';games++;
  }
  results.push({i,wins,games});
 }
 console.log(`Tier ${tier}: `+results.map(r=>`${r.i+1} ${(100*r.wins/r.games).toFixed(1)}%`).join(' · '));
}
console.log(`PASS ${seeds} seeds per deck, four second-set decks, 60 new encounters and prior finale`);
console.log('Campaign setup follows the current late-story balance; heuristic outcomes are not live-AI or human balance proof.');
