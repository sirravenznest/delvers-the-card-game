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
 const shown=()=>page.locator('.collectionWorkspace .main .card[data-z]').evaluateAll(cards=>cards.map(c=>c.dataset.z));
 let total=0;
 for(const [id,names,count] of [
  ['first',['Squire','Red Dragon'],130],
  ['broken-wards',['Wardroad Sentinel','Vhalra, the Breachwyrm'],210],
  ['promo',[],156]
 ]){
  await page.click(`[data-a="bsec"][data-k="${id}"]`);
  const found=await shown();
  for(const name of names)assert(found.includes(name),`${id} section includes ${name}`);
  assert.equal(found.length,count,`${id} binder section size`);
  assert.match(await page.locator('.binderTab.on').innerText(),new RegExp(count+'/'+count),'section shows collected count');
  total+=found.length;
 }
 assert.equal(total,496,'binder sections together contain every card');
 await page.click('[data-a="fopen"]');
 assert.equal(await page.locator('.dlgFilters [data-a="ftog"][data-g="set"] svg.setEmblem').count(),2,'each Set chip shows its emblem');
 await page.click('.dlg footer [data-a="fopen"]');
 await page.click('[data-a="bsec"][data-k="first"]');
 assert(await page.locator('.collectionWorkspace .cc .stp svg.setEmblem').count()>0,'collection tiles show the set emblem');
 await page.evaluate(()=>{V.v='deck';render()});
 await page.click('[data-a="fopen"]');
 assert.equal(await page.locator('.dlgFilters').count(),1,'deck filters open in a dialog');
 await page.click('[data-a="ftog"][data-g="set"][data-k="broken-wards"]');
 assert.match(await page.locator('.deckHint').textContent(),/210 of 496 cards/);
 const filtered=await page.locator('.deckCardGrid .card[data-z]').evaluateAll(cards=>cards.map(c=>c.dataset.z));
 assert(filtered.length>0&&await page.evaluate(names=>names.every(name=>DelversCards.BN[name].set==='broken-wards'),filtered));
 await page.click('.dlg [data-a="fclr"]');
 assert.match(await page.locator('.deckHint').textContent(),/496 of 496 cards/);
 await page.evaluate(()=>{V.v='deck';V.fs={};V.fd=false;V.un=false;V.fo=true;render()});
 await page.click('.dlg [data-a="ftog"][data-g="t"][data-k="s"]');await page.click('.dlg footer [data-a="fopen"]');
 await page.click('.dkbar [data-a="auto"]');
 assert(await page.evaluate(()=>S.deck.length>=20&&S.deck.filter(x=>cardFilter()(BN[x])).length>=10&&S.deck.some(x=>BN[x].t=='c')),'auto build uses the active filters from the filter dialog and keeps creatures');
 assert.match(await page.evaluate(()=>V.autoMsg),/Built from your filters/);
 assert.deepEqual(errors,[]);
 console.log('PASS set filters isolate first-set, expansion and event cards in collection and deck builders');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
