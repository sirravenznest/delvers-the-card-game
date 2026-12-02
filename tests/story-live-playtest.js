// Fixed-seed samples using the actual campaign setup and AI for both sides.
// The automatic player is not a substitute for human playtesting.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html';
const seeds=Number(process.argv[2]||4);
assert(Number.isInteger(seeds)&&seeds>0);
const filter=process.env.DELVERS_STORY_FILTER?.split(',').map(Number)||null;
assert(!filter||(filter.length>0&&new Set(filter).size===filter.length&&filter.every(n=>Number.isInteger(n)&&n>=1&&n<=120)),'story filter must contain distinct encounter numbers from 1 to 120');
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(url);await page.locator('.titleActions .pri').click();await page.click('[data-a="tutskipmenu"]');
 const results=await page.evaluate(async({seeds,filter})=>{
  render=()=>{};msnAdd=()=>{};window.setTimeout=(fn,ms,...args)=>{queueMicrotask(()=>fn(...args));return 0};
  const decks=[
   ...STARTERS.map(d=>({name:d.name,list:d.list})),
   ...['wardens','wildcourt','breachbeasts','riftmages'].map(theme=>({name:theme,list:DelversRankedBots.deckFor('Gold',theme)}))
  ];
  const results=[];
  for(const deck of decks){
   for(const name of deck.list)S.col[name]=Math.max(3,S.col[name]||0);
   S.deck=deck.list.slice();CF.normalize(S);
   for(let tier=1;tier<=3;tier++)for(let encounter=0;encounter<CAMP.length;encounter++){
    if(filter&&!filter.includes(encounter+1))continue;
    let wins=0,turns=0,unfinished=0;
    for(let seed=1;seed<=seeds;seed++){
     let rs=(seed*1000003+encounter*97+tier*11)>>>0;
     Math.random=()=>((rs=(Math.imul(rs,1664525)+1013904223)>>>0)/4294967296);
     newGame(encounter,tier);G.fx=false;G.auto=true;V.intro=null;
     let n=0;
     while(!G.over&&n<400){
      const side=G.turn;await aiPlay(side,side==='p'?2:G.opp.lvl);n++;
      if(!G.over){G.turn=side==='p'?'e':'p';startTurn(G.turn)}
     }
     if(!G.over)unfinished++;
     else if(G.over==='p')wins++;
     turns+=n;
    }
    results.push({deck:deck.name,tier,encounter:encounter+1,wins,games:seeds,turns,unfinished});
   }
  }
  return results;
 },{seeds,filter});
 assert.deepEqual(errors,[]);
 assert.equal(results.length,7*3*(filter?filter.length:120));
 assert(results.every(r=>!r.unfinished),'every sampled live-AI battle should terminate');
 for(const tier of [1,2,3]){
  for(const [name,start,end] of [['First Adventures',1,60],['Broken Wards',61,120]]){
   const group=results.filter(r=>r.tier===tier&&r.encounter>=start&&r.encounter<=end);
   if(!group.length)continue;
   const wins=group.reduce((n,r)=>n+r.wins,0),games=group.reduce((n,r)=>n+r.games,0);
   const byEncounter=[...new Set(group.map(r=>r.encounter))].map(encounter=>{
    const subset=group.filter(r=>r.encounter===encounter);
    return {encounter,wins:subset.reduce((n,r)=>n+r.wins,0),games:subset.reduce((n,r)=>n+r.games,0)};
   }).sort((a,b)=>a.wins-b.wins||a.encounter-b.encounter);
   console.log(`${name}, tier ${tier}: ${wins}/${games} wins (${(100*wins/games).toFixed(1)}%). Lowest encounters: ${byEncounter.slice(0,10).map(r=>`${r.encounter} ${r.wins}/${r.games}`).join(', ')}`);
   const decks=[...new Set(group.map(r=>r.deck))].map(deck=>{
    const subset=group.filter(r=>r.deck===deck),wins=subset.reduce((n,r)=>n+r.wins,0),games=subset.reduce((n,r)=>n+r.games,0);
    return `${deck} ${(100*wins/games).toFixed(1)}%`;
   });
   console.log(`  By deck: ${decks.join(' · ')}`);
  }
 }
 console.log(`PASS ${results.length*seeds} completed live campaign-AI samples; ${seeds} seeds, seven decks, ${filter?filter.length:120} encounters and three tiers.`);
 console.log('Automated player results are indicators, not proof of human difficulty or balance.');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
