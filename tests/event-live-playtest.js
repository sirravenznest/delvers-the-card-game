// Live event battles using the campaign AI on both sides.
// Automated results do not prove human balance.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html';
const seeds=Number(process.argv[2]||8);
assert(Number.isInteger(seeds)&&seeds>0);
const filter=process.env.DELVERS_EVENT_FILTER?.split(',').filter(Boolean)||null;
const selected=process.env.DELVERS_EVENT_VARIANTS?.split(',').filter(Boolean)||null;
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(url);await page.locator('.titleActions .pri').click();await page.click('[data-a="tutskipmenu"]');
 await page.addScriptTag({url:new URL('event-catalog.js',url).href});
 await page.addScriptTag({url:new URL('event-battles.js',url).href});
 const results=await page.evaluate(async ({seeds,filter,selected})=>{
  render=()=>{};msnAdd=()=>{};window.setTimeout=(fn,ms,...args)=>{queueMicrotask(()=>fn(...args));return 0};
  const decks=[...STARTERS.map(d=>({name:d.name,list:d.list})),...['wardens','wildcourt','breachbeasts','riftmages'].map(theme=>({name:theme,list:DelversRankedBots.deckFor('Gold',theme)}))];
  const variants=[
   {id:'standard',health:def=>def.health,level:def=>def.level,composition:def=>def.composition},
   {id:'less-health',health:def=>def.health-4,level:def=>def.level,composition:def=>def.composition},
   {id:'gentler-ai',health:def=>def.health,level:def=>Math.max(0,def.level-1),composition:def=>def.composition},
   {id:'gentler-health',health:def=>def.health-4,level:def=>Math.max(0,def.level-1),composition:def=>def.composition},
   {id:'novice-ai',health:def=>def.health,level:()=>0,composition:def=>def.composition},
   {id:'more-pressure',health:def=>def.health+2,level:def=>def.level,composition:()=>({creatures:24,spells:4,gear:2})}
  ];
  if(selected&&selected.some(id=>!variants.some(v=>v.id===id)))throw new Error('Unknown event difficulty variant');
  const active=selected?variants.filter(v=>selected.includes(v.id)):variants;
  const results=[],originalBuild=DelversCampaignDecks.build,originalDefinition=DelversEventBattles.definition;
  for(const deck of decks){
   for(const name of deck.list)S.col[name]=Math.max(3,S.col[name]||0);
   S.deck=deck.list.slice();CF.normalize(S);
   for(const variant of active)for(const [week,event] of DelversEventCatalog.EVENTS.entries()){
    if(filter&&!filter.includes(event.id))continue;
    const def=DelversEventBattles.definition(event.id),oi=def.encounter;
    Date.now=()=>week*604800000+1000;S.event=EP.clean(null,week);
    let wins=0,unfinished=0,turns=0;
    for(let seed=1;seed<=seeds;seed++){
     let rs=(seed*1000003+oi*97+11)>>>0;
     Math.random=()=>((rs=(Math.imul(rs,1664525)+1013904223)>>>0)/4294967296);
     try{
      DelversEventBattles.definition=id=>({...originalDefinition(id),health:variant.health(def),level:variant.level(def)});
      DelversCampaignDecks.build=(i,r,random)=>originalBuild(def.encounter,def.rarity,random,variant.composition(def));
      newEventGame(event.id);G.fx=false;G.auto=true;V.intro=null;
      if(G.e.mx!==variant.health(def)||G.opp.n!==def.opponent||G.opp.lvl!==variant.level(def))throw new Error('Event battle setup differs from its profile: '+event.id);
      let n=0;
      while(!G.over&&n<400){
       const side=G.turn;await aiPlay(side,side==='p'?2:G.opp.lvl);n++;
       if(!G.over){G.turn=side==='p'?'e':'p';startTurn(G.turn)}
      }
      if(!G.over)unfinished++;else if(G.over==='p')wins++;
      turns+=n;
     }finally{DelversEventBattles.definition=originalDefinition;DelversCampaignDecks.build=originalBuild}
    }
    results.push({event:event.id,variant:variant.id,deck:deck.name,wins,games:seeds,unfinished,turns});
   }
  }
  return results;
 },{seeds,filter,selected});
 assert.deepEqual(errors,[]);
 assert.equal(results.length,(filter?filter.length:50)*(selected?new Set(selected).size:6)*7);
 assert(results.every(r=>!r.unfinished),'every sampled event battle must finish');
 if(process.env.DELVERS_BALANCE_JSON)fs.writeFileSync(process.env.DELVERS_BALANCE_JSON,JSON.stringify(results));
 const percent=rs=>{const w=rs.reduce((n,r)=>n+r.wins,0),g=rs.reduce((n,r)=>n+r.games,0);return `${w}/${g} (${(100*w/g).toFixed(1)}%)`};
 for(const variant of ['standard','less-health','gentler-ai','gentler-health','novice-ai','more-pressure']){
  const rows=results.filter(r=>r.variant===variant);
  if(!rows.length)continue;
  console.log(`${variant} overall: ${percent(rows)}`);
  const summary=[...new Set(rows.map(r=>r.event))].map(event=>({event,rows:rows.filter(r=>r.event===event)})).sort((a,b)=>a.rows.reduce((n,r)=>n+r.wins,0)-b.rows.reduce((n,r)=>n+r.wins,0)||a.event.localeCompare(b.event));
  for(const item of summary)console.log(`${item.event}: ${percent(item.rows)}`);
 }
 console.log(`PASS ${results.length*seeds} completed live-AI samples; ${seeds} seeds and seven decks. These are not human playtests.`);
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
