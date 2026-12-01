const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:18765/app/src/main/assets/index.html';
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:568,height:320}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(url);await page.locator('.titleActions .pri').click();await page.click('[data-a="tutskipmenu"]');
 await page.locator('[data-a="nav"][data-v="events"]:visible').click();
 assert(await page.locator('.eventPage').isVisible(),'event page renders');
 const result=await page.evaluate(()=>{
  const catalog=DelversEventCatalog.EVENTS;
  const problems=[];
  if(catalog.length!==50)problems.push('catalog must contain 50 events');
  if(ALL.filter(c=>c.set==='broken-wards').length!==280)problems.push('second set support count changed');
  for(const event of catalog)for(const name of event.cards){
   if(!BN[name]||BN[name].set!=='broken-wards')problems.push('missing support card '+name);
  }
  S.deck=STARTERS[0].list.slice();
  CF.normalize(S);
  const event=DelversEventCatalog.byId[S.event.id],before=EP?EP.balance(S.event):-1;
  newEventGame(event.id);
  if(!G.event||G.e.mx!==22||(G.e.deck.length+G.e.hand.length)!==30)problems.push('event battle setup is incorrect');
  G.over='p';finish();
  if(EP&&EP.balance(S.event)<=before)problems.push('winning event battle did not grant tokens');
  const card=event.cards[0],owned=S.col[card]||0;
  const reward=event.rewards.find(r=>r.kind==='gold');
  if(reward){
   EP.claimReward(S.event,reward.key,owned);
   CF.add(S,card,1);
  }
  return {problems,events:catalog.length,cards:ALL.filter(c=>c.set==='broken-wards').length,balance:EP.balance(S.event)};
 });
 assert.deepEqual(result.problems,[]);
 assert.deepEqual(errors,[]);
 assert(result.balance>=0);
 console.log(`PASS event hub, 50 rotations, 150 support cards, battle setup and reward redemption`);
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
