// Real single-player turns; shorten presentation delays, not game rules.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const p=await browser.newPage({viewport:{width:568,height:320},hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await p.goto(process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html');
 await p.locator('.titleActions .pri').click();
 await p.click('[data-a="tutskipmenu"]');
 await p.evaluate(()=>{const timeout=window.setTimeout.bind(window);window.setTimeout=(fn,ms,...a)=>timeout(fn,Math.min(ms,2),...a);S.sp='done';S.deck=STARTERS[0].list.slice();for(const n of S.deck)S.col[n]=Math.max(3,S.col[n]||0);CF.normalize(S);for(const id of S.deckCopies){const {copy}=CF.find(S,id);copy.look={frame:'red',lettering:'gold',background:'gold-holographic',foil:'foil'};for(const slot of CF.SLOTS)copy.unlocked[slot]=[copy.look[slot]];copy.purchased=true}});
 for(const [oi,tier] of [[0,1],[2,1],[20,2],[29,3],[59,1]]){
  const before=await p.evaluate(({oi,tier})=>{S.prog=oi;S.stars[oi]=tier-1;newGame(oi,tier);return{gold:S.gold,levels:S.progression.player.claimed.length,win:rew(CAMP[oi],oi,tier),loss:Math.round(lossG(CAMP[oi])*TM[tier])}},{oi,tier});
  assert.equal(await p.locator('.hand .card.cc-frame-red.cc-foil-foil.cc-background-gold-holographic').count(),await p.evaluate(()=>G.p.hand.length),'every campaign hand uses chosen copy finishes at every difficulty');
  await p.click('[data-a="diceroll"]');await p.click('[data-a="battleintro"]');
  await p.waitForFunction(()=>!G.busy&&G.turn==='p'||G.over);
  await p.click('[data-a="auto"]',{force:true});
  await p.waitForFunction(()=>G&&G.over&&G.fin,{timeout:60000});
  const after=await p.evaluate(()=>({winner:G.over,gold:S.gold,levels:S.progression.player.claimed.length,ms:JSON.stringify(S.ms),result:G.res}));
  assert.equal(await p.locator('.tile.u.p.cc-frame-red.cc-lettering-gold.cc-background-gold-holographic.cc-foil-foil').count(),await p.evaluate(()=>units('p').length),'campaign units retain cosmetics after actual movement and combat');
  assert.equal(after.gold,before.gold+(after.winner=='p'?before.win:before.loss)+(after.levels-before.levels)*10,'actual battle pays exact reward');
  await p.evaluate(()=>{for(let i=0;i<5;i++)render()});
  assert.deepEqual(await p.evaluate(()=>({gold:S.gold,ms:JSON.stringify(S.ms)})),{gold:after.gold,ms:after.ms},'result renders never repeat rewards');
  if(after.winner=='e'){await p.click('[data-a="retry"]',{force:true});assert.deepEqual(await p.evaluate(()=>({oi:G.oi,tier:G.tier,over:G.over,gold:S.gold})),{oi,tier,over:null,gold:after.gold})}
  console.log('PASS actual campaign battle and persistent rewards',oi,tier,after.winner);
 }
 assert.deepEqual(errors,[]);await browser.close();
})().catch(async e=>{console.error(e);if(browser)await browser.close();process.exitCode=1});
