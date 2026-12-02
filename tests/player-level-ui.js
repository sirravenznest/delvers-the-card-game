const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html';
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:568,height:320},hasTouch:true}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(url);await page.locator('.titleActions .pri').click();await page.click('[data-a="tutskipmenu"]');
 await page.evaluate(()=>{
  S.sp='done';S.tutorialMenus.stage='done';S.gold=777;
  S.progression.passes[DP.CURRENT].xp=200;S.progression.version=1;delete S.progression.player;
  localStorage.setItem(SAVE_KEY,JSON.stringify(S));
 });
 await page.reload();await page.click('[data-a="titlecontinue"]');
 assert.deepEqual(await page.evaluate(()=>({player:S.progression.player,gold:S.gold,season:S.progression.passes[DP.CURRENT].xp})),{player:{xp:0,claimed:[]},gold:777,season:200});
 assert.deepEqual(await page.evaluate(()=>{
  const saved=S;try{S=freshSave();const initial=pristine();S.progression.player.xp=25;return [initial,pristine()]}finally{S=saved}
 }),[true,false],'cloud conflict detection treats player XP as local progress');
 const battle=await page.evaluate(()=>{
  for(const outcome of ['p','e','p']){
   newGame(0,1);V.intro=null;G.over=outcome;render();const xp=S.progression.player.xp;
   render();if(S.progression.player.xp!==xp)throw new Error('battle XP duplicated on rerender');
   G=null;V.v='hub';render();
  }
  return {xp:S.progression.player.xp,level:DP.playerLevel(S.progression.player)};
 });
 assert.deepEqual(battle,{xp:125,level:2},'wins and losses award the correct player XP');
 await page.click('.profileShortcut');
 assert.match(await page.locator('.profileHead').innerText(),/Player level 2 \/ 100/);
 await page.click('.profileHead [data-a="levelopen"]');
 assert.match(await page.locator('#playerLevel').innerText(),/25 \/ 100 XP to level 3/);
 assert.equal(await page.locator('[data-a="levelclaim"][data-k="2"]').innerText(),'Claim');
 assert(await page.locator('[data-a="levelclaim"][data-k="3"]').isDisabled());
 await page.evaluate(()=>{window.realSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k===SAVE_KEY)throw new Error('test storage full');return window.realSet.call(this,k,v)}});
 const before=await page.evaluate(()=>S.gold);
 await page.click('[data-a="levelclaim"][data-k="2"]');
 assert.equal(await page.evaluate(()=>S.gold),before);
 assert.equal(await page.evaluate(()=>S.progression.player.claimed.length),0);
 assert.match(await page.locator('#playerLevel [role="status"]').innerText(),/not saved/);
 await page.evaluate(()=>{Storage.prototype.setItem=window.realSet;delete window.realSet;window.savedAuth=AU;window.savedCloud=V.cloud;AU={uid:'level-test'};V.cloud={...V.cloud,ready:true,conf:{cs:JSON.parse(JSON.stringify(S))}}});
 await page.click('[data-a="levelclaim"][data-k="2"]');
 assert.match(await page.locator('#playerLevel [role="status"]').innerText(),/Sync your cloud save/);
 assert.equal(await page.evaluate(()=>S.gold),before);
 await page.evaluate(()=>{AU=window.savedAuth;V.cloud=window.savedCloud;delete window.savedAuth;delete window.savedCloud});
 await page.click('[data-a="levelclaim"][data-k="2"]');
 assert.equal(await page.evaluate(()=>S.gold),before+10);
 assert.equal(await page.locator('[data-a="levelclaim"][data-k="2"]').innerText(),'Claimed');
 await page.reload();await page.click('[data-a="titlecontinue"]');
 assert.deepEqual(await page.evaluate(()=>S.progression.player),{xp:125,claimed:[2]});
 const online=await page.evaluate(()=>{
  const oldNet=NET,oldPv=V.pv,results=[];
  try{
   for(const [mid,winner] of [['level-win','e'],['level-loss','p']]){
    const g=DelversPvp.newMatch(1,Array(20).fill('Squire'),Array(20).fill('Squire'));
    g.over=winner;NET={G:g,seat:'e',meta:{p:'one',e:'two'},opp:{name:'Opponent'},timeLeft:()=>30000};
    V.pv={mid};G=pvView();DelversEngine.use(G);render();const xp=S.progression.player.xp;
    G=pvView();DelversEngine.use(G);render();results.push([xp,S.progression.player.xp]);
   }
  }finally{NET=oldNet;V.pv=oldPv;G=null;V.v='hub';render()}
  return results;
 });
 assert.deepEqual(online,[[175,175],[200,200]],'online wins and losses award XP once, including the second seat');
 await page.click('.profileShortcut');
 if(!await page.locator('#playerLevel').isVisible())await page.click('.profileHead [data-a="levelopen"]');
 await page.evaluate(()=>{S.progression.player.xp=9900;sv();render()});
 await page.selectOption('#levelPage','3');
 assert.match(await page.locator('#playerLevel').innerText(),/Player level 100 \/ 100/);
 assert.match(await page.locator('#playerLevel').innerText(),/Maximum level reached/);
 assert(await page.locator('[data-a="levelclaim"][data-k="100"]').isEnabled());
 await page.click('[data-a="levelclaim"][data-k="100"]');
 assert.equal(await page.locator('[data-a="levelclaim"][data-k="100"]').innerText(),'Claimed');
 for(const [width,height]of [[568,320],[844,390],[1024,600],[1280,720]]){
  await page.setViewportSize({width,height});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no page overflow '+width);
 }
 const tutorial=await page.evaluate(()=>{
  const before=JSON.stringify(S.progression.player);startPractice();G.over='p';render();
  return before===JSON.stringify(S.progression.player);
 });
 assert(tutorial,'practice does not grant player XP');
 assert.deepEqual(errors,[]);
 console.log('PASS player level migration, battles, profile navigation, level rewards, rollback, persistence and cap');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
