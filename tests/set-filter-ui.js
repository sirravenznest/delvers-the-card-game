const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html';
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(url);await page.locator('.titleActions .pri').click();await page.click('[data-a="tutskipmenu"]');
 await page.evaluate(()=>{S.sp='done';S.tutorialMenus.stage='done';for(const c of ALL)S.col[c.name]=1;CF.normalize(S);V.v='cards';render()});
 await page.click('[data-a="fopen"]');
 const all=await page.locator('.collectionWorkspace .main .card[data-z]').evaluateAll(cards=>cards.map(c=>c.dataset.z));
 for(const [id,names,count] of [
  ['first',['Squire','Red Dragon'],208],
  ['broken-wards',['Wardroad Sentinel','Vhalra, the Breachwyrm'],288]
 ]){
  await page.click(`[data-a="ftog"][data-g="set"][data-k="${id}"]`);
  const found=await page.locator('.collectionWorkspace .main .card[data-z]').evaluateAll(cards=>cards.map(c=>c.dataset.z));
  assert(found.length>0&&await page.evaluate(({names,set})=>names.every(name=>DelversCards.BN[name].set===set),{names:found,set:id}),`${id} collection filter`);
  for(const name of names)assert(found.includes(name),`${id} includes ${name}`);
  assert.equal(found.length,count);
  await page.click(`[data-a="ftog"][data-g="set"][data-k="${id}"]`);
 }
 assert.equal(await page.locator('[data-a="ftog"][data-g="set"] svg.setEmblem').count(),2,'each Set chip shows its emblem');
 assert(await page.locator('.collectionWorkspace .cc .stp svg.setEmblem').count()>0,'collection tiles show the set emblem');
 await page.click('[data-a="ftog"][data-g="p"][data-k="1"]');
 const promos=await page.locator('.collectionWorkspace .main .card[data-z]').evaluateAll(cards=>cards.map(c=>c.dataset.z));
 assert(promos.length>0&&promos.length<496&&await page.evaluate(names=>names.every(n=>Object.values(DelversEventCatalog.rotation).some(r=>r.some(e=>e.cards.includes(n)))||DelversProgression.PASSES.some(p=>p.rewards.some(r=>r.kind=='art'&&r.id==n))),promos)&&['Vhalra, the Breachwyrm','Red Dragon'].every(n=>promos.includes(n)),'Promos filter shows event and season-pass cards');
 await page.click('[data-a="fclr"]');
 assert.equal(all.length,496,'unfiltered collection contains both sets and event cards');
 await page.evaluate(()=>{V.v='deck';render()});
 assert.equal(await page.locator('[data-a="fopen"]').getAttribute('aria-expanded'),'true');
 await page.click('[data-a="ftog"][data-g="set"][data-k="broken-wards"]');
 assert.match(await page.locator('.deckHint').textContent(),/288 of 496 cards/);
 const filtered=await page.locator('.deckCardGrid .card[data-z]').evaluateAll(cards=>cards.map(c=>c.dataset.z));
 assert(filtered.length>0&&await page.evaluate(names=>names.every(name=>DelversCards.BN[name].set==='broken-wards'),filtered));
 await page.click('[data-a="fclr"]');
 assert.match(await page.locator('.deckHint').textContent(),/496 of 496 cards/);
 assert.deepEqual(errors,[]);
 console.log('PASS set filters isolate first-set, expansion and event cards in collection and deck builders');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
