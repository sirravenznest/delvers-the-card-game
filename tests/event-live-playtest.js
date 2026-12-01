// Prototype event profiles using the live campaign AI on both sides.
// Events are not yet integrated; automated results do not prove human balance.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html';
const seeds=Number(process.argv[2]||8);
assert(Number.isInteger(seeds)&&seeds>0);
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(url);await page.locator('.titleActions .pri').click();await page.click('[data-a="tutskipmenu"]');
 await page.addScriptTag({url:new URL('event-catalog.js',url).href});
 await page.addScriptTag({url:new URL('event-battles.js',url).href});
 const results=await page.evaluate(async seeds=>{
  render=()=>{};msnAdd=()=>{};window.setTimeout=(fn,ms,...args)=>{queueMicrotask(()=>fn(...args));return 0};
  const decks=[...STARTERS.map(d=>({name:d.name,list:d.list})),...['wardens','wildcourt','breachbeasts','riftmages'].map(theme=>({name:theme,list:DelversRankedBots.deckFor('Gold',theme)}))];
  const variants=[
   {id:'standard',health:def=>def.health,composition:def=>def.composition},
   {id:'less-health',health:def=>def.health-4,composition:def=>def.composition},
   {id:'more-pressure',health:def=>def.health+2,composition:()=>({creatures:24,spells:4,gear:2})}
  ];
  const results=[],originalBuild=DelversCampaignDecks.build;
  for(const deck of decks){
   for(const name of deck.list)S.col[name]=Math.max(3,S.col[name]||0);
   S.deck=deck.list.slice();CF.normalize(S);
   for(const variant of variants)for(const event of DelversEventCatalog.EVENTS){
    const def=DelversEventBattles.definition(event.id),oi=def.encounter;
    let wins=0,unfinished=0,turns=0;
    for(let seed=1;seed<=seeds;seed++){
     let rs=(seed*1000003+oi*97+11)>>>0;
     Math.random=()=>((rs=(Math.imul(rs,1664525)+1013904223)>>>0)/4294967296);
     const old=CAMP[oi].slice();
     try{
      const o=CAMP[oi];o[0]=def.opponent;o[1]=variant.health(def);o[2]=def.level;o[3]=def.rarity;o[5]=def.bonusMana;
      DelversCampaignDecks.build=(i,r,random)=>originalBuild(def.encounter,def.rarity,random,variant.composition(def));
      newGame(oi,1);G.fx=false;G.auto=true;V.intro=null;
      if(G.e.mx!==variant.health(def)||G.opp.n!==def.opponent||G.opp.lvl!==def.level)throw new Error('Event battle setup differs from its profile: '+event.id);
      let n=0;
      while(!G.over&&n<400){
       const side=G.turn;await aiPlay(side,side==='p'?2:G.opp.lvl);n++;
       if(!G.over){G.turn=side==='p'?'e':'p';startTurn(G.turn)}
      }
      if(!G.over)unfinished++;else if(G.over==='p')wins++;
      turns+=n;
     }finally{CAMP[oi]=old;DelversCampaignDecks.build=originalBuild}
    }
    results.push({event:event.id,variant:variant.id,deck:deck.name,wins,games:seeds,unfinished,turns});
   }
  }
  return results;
 },seeds);
 assert.deepEqual(errors,[]);
 assert.equal(results.length,50*3*7);
 assert(results.every(r=>!r.unfinished),'every sampled event battle must finish');
 if(process.env.DELVERS_BALANCE_JSON)fs.writeFileSync(process.env.DELVERS_BALANCE_JSON,JSON.stringify(results));
 const percent=rs=>{const w=rs.reduce((n,r)=>n+r.wins,0),g=rs.reduce((n,r)=>n+r.games,0);return `${w}/${g} (${(100*w/g).toFixed(1)}%)`};
 for(const variant of ['standard','less-health','more-pressure']){
  const rows=results.filter(r=>r.variant===variant);
  console.log(`${variant} overall: ${percent(rows)}`);
  const summary=[...new Set(rows.map(r=>r.event))].map(event=>({event,rows:rows.filter(r=>r.event===event)})).sort((a,b)=>a.rows.reduce((n,r)=>n+r.wins,0)-b.rows.reduce((n,r)=>n+r.wins,0)||a.event.localeCompare(b.event));
  for(const item of summary)console.log(`${item.event}: ${percent(item.rows)}`);
 }
 console.log(`PASS ${results.length*seeds} completed live-AI samples; ${seeds} seeds and seven decks. These are not human playtests.`);
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
