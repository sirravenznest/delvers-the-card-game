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
 assert.deepEqual(await page.evaluate(()=>{
  const saved=S;try{S=freshSave();const initial=pristine();S.packs.wards2=1;const veteran=pristine();S.packs.wards2=0;S.packs.wards3=1;return [initial,veteran,pristine()]}finally{S=saved}
 }),[true,false,false],'earned second-set packs make a save non-pristine for cloud sync');
 await page.evaluate(()=>{
  S.sp='done';S.tutorialMenus.stage='done';S.gold=500;
  S.packs={std:2,t2:1,t3:1};S=clean(S);V.v='store';sv();render();
 });
 assert.deepEqual(await page.evaluate(()=>S.packs),{std:2,t2:1,t3:1,wards:0,wards2:0,wards3:0},'legacy pack inventory migrates without losses');
 await page.click('[data-a="packset"][data-k="broken-wards"]');
 await page.click('[data-a="buy"]');
 assert.deepEqual(await page.evaluate(()=>S.packs),{std:2,t2:1,t3:1,wards:1,wards2:0,wards3:0});
 await page.reload();await page.locator('.titleActions .pri').click();
 assert.deepEqual(await page.evaluate(()=>S.packs),{std:2,t2:1,t3:1,wards:1,wards2:0,wards3:0},'separate inventories survive reload');
 await page.evaluate(()=>{V.v='packs';render()});
 await page.click('[data-a="packset"][data-k="broken-wards"]');
 await page.click('[data-a="rates"]');
 assert.match(await page.locator('#app').innerText(),/Veteran ★★ pack/);
 assert.match(await page.locator('#app').innerText(),/Legendary ★★★ pack/);
 assert.match(await page.locator('.packCardPool').first().textContent(),/Riftlight Researcher/);
 assert.doesNotMatch(await page.locator('.packCardPool').first().textContent(),/\bSquire\b/);
 assert(await page.evaluate(()=>Array.from({length:500},()=>packRoll(1,'first')).flat().every(c=>c.set==='first')));
 assert(await page.evaluate(()=>Array.from({length:500},()=>packRoll(1,'broken-wards')).flat().every(c=>c.set==='broken-wards')));
 await page.click('[data-a="open"]');
 assert(await page.evaluate(()=>V.rev.length===5&&V.rev.every(c=>c.set==='broken-wards')));
 assert.equal(await page.locator('.wardPack').count(),1);
 assert.deepEqual(await page.evaluate(()=>S.packs),{std:2,t2:1,t3:1,wards:0,wards2:0,wards3:0});
 await page.click('[data-a="pks"]');await page.click('[data-a="packreviewclose"]');
 await page.click('[data-a="packset"][data-k="first"]');await page.click('[data-a="open"]');
 assert(await page.evaluate(()=>V.rev.length===5&&V.rev.every(c=>c.set==='first')));
 assert.deepEqual(await page.evaluate(()=>S.packs),{std:2,t2:1,t3:0,wards:0,wards2:0,wards3:0});
 await page.click('[data-a="pks"]');await page.click('[data-a="packreviewclose"]');
 await page.evaluate(()=>{
  S.packs.wards=1;S.packs.wards2=1;S.packs.wards3=1;sv();V.v='packs';V.packSet='broken-wards';render();
  window.packTiers=[];window.cosmeticTiers=[];window.originalRoll=packRoll;window.originalGrant=CF.grantPack;
  packRoll=(tier,set)=>{window.packTiers.push({tier,set});return window.originalRoll(tier,set)};
  CF.grantPack=(s,id,tier)=>{window.cosmeticTiers.push(tier);return window.originalGrant(s,id,tier)};
 });
 assert.match(await page.locator('#app').innerText(),/1 ★★★, 1 ★★, 1 standard/);
 await page.click('[data-a="openall"]');
 assert.deepEqual(await page.evaluate(()=>window.packTiers),[{tier:3,set:'broken-wards'},{tier:2,set:'broken-wards'},{tier:1,set:'broken-wards'}]);
 assert.deepEqual(await page.evaluate(()=>window.cosmeticTiers),[...Array(5).fill(3),...Array(5).fill(2),...Array(5).fill(1)]);
 assert(await page.evaluate(()=>V.rev.length===15&&V.rev.every(c=>c.set==='broken-wards'&&!eventCardNames.has(c.name))));
 assert.deepEqual(await page.evaluate(()=>S.packs),{std:2,t2:1,t3:0,wards:0,wards2:0,wards3:0});
 await page.evaluate(()=>{packRoll=window.originalRoll;CF.grantPack=window.originalGrant});
 await page.click('[data-a="pks"]');await page.click('[data-a="packreviewclose"]');
 await page.reload();await page.locator('.titleActions .pri').click();
 assert.deepEqual(await page.evaluate(()=>S.packs),{std:2,t2:1,t3:0,wards:0,wards2:0,wards3:0},'mixed pack openings survive reload');
 const failed=await page.evaluate(()=>{
  S.packs.wards3=1;V.packSet='broken-wards';const before=JSON.stringify(S),set=Storage.prototype.setItem;
  try{
   Storage.prototype.setItem=function(key,value){if(key===SAVE_KEY)throw new Error('test storage full');return set.call(this,key,value)};
   return {opened:openPacks(1),unchanged:JSON.stringify(S)===before,message:V.saveMsg};
  }finally{Storage.prototype.setItem=set}
 });
 assert.equal(failed.opened,false);assert(failed.unchanged);assert.match(failed.message,/Progress could not be saved/);
 assert.deepEqual(errors,[]);
 console.log('PASS separate set pack inventory, migration, purchase, odds and opening');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
