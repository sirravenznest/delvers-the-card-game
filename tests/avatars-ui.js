const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage({hasTouch:true}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html');
 await page.locator('.titleActions .pri').click();await page.click('[data-a="tutskipmenu"]');
 const distinct=await page.evaluate(async()=>{
  const seen=new Set();
  for(const avatar of AVATARS.filter(a=>!a.event)){
   const art=avatar.storyIndex==null?DelversArt.portrait(avatar.id,'#111625','#ffffff'):DelversStoryCosmetics.portrait(avatar.storyIndex);
   const image=new Image();image.src='data:image/svg+xml,'+encodeURIComponent(art);await image.decode();
   const canvas=document.createElement('canvas');canvas.width=48;canvas.height=52;
   const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0,48,52);seen.add(canvas.toDataURL());
  }
  return seen.size===AVATARS.filter(a=>!a.event).length;
 });
 assert(distinct,'every portrait has unique pixels even with identical background colours');
 const catalogue=await page.evaluate(()=>({free:AVATARS.filter(a=>!a.price&&!a.pass&&!a.event).length,store:AVATARS.filter(a=>a.price).length,pass:AVATARS.filter(a=>a.pass).length}));
 assert.deepEqual(catalogue,{free:10,store:52,pass:2});
 await page.evaluate(()=>{S.gold=5000;V.v='profile';render()});
 assert.equal(await page.locator('[data-a="avatar"][data-k="gate-seer"]').count(),0,'new portrait is locked before purchase');
 await page.evaluate(()=>{V.v='store';render()});
 await page.locator('[data-a="storecategory"][data-k="cosmetics"]').click();
 await page.locator('[data-a="buycos"][data-k="avatar:gate-seer"]').click();
 assert(await page.evaluate(()=>S.cosmetics.avatars.includes('gate-seer')),'gold purchase unlocks the portrait');
 assert.equal(await page.evaluate(()=>S.gold),4550);
 await page.evaluate(()=>{V.v='profile';render()});
 await page.locator('[data-a="avatar"][data-k="gate-seer"]').click();
 await page.reload();await page.locator('.titleActions .pri').click();
 assert(await page.evaluate(()=>S.avatar==='gate-seer'&&S.cosmetics.avatars.includes('gate-seer')),'new ownership and selection survive reload');
 await page.evaluate(()=>{S.cosmetics.avatars=AVATARS.filter(a=>a.price).map(a=>a.id);V.v='profile';render()});
 for(const [width,height] of [[568,320],[844,390],[1280,720]]){
  await page.setViewportSize({width,height});
  assert(await page.locator('.avatarChoice').evaluateAll(elements=>elements.every(e=>{
   const s=e.querySelector('svg').getBoundingClientRect(),r=e.getBoundingClientRect();
   return s.width>0&&s.height>0&&s.left>=r.left&&s.right<=r.right+1&&s.top>=r.top&&s.bottom<=r.bottom+1;
  })),'portrait artwork stays inside existing choices');
 }
 for(const [id,name] of [['dragon','Dragon'],['undead','Lich']]){
  await page.locator(`[data-a="avatar"][data-k="${id}"]`).click();
  assert.equal(await page.evaluate(()=>S.avatar),id);
  assert.equal(await page.locator(`[data-k="${id}"].avatarChoice`).getAttribute('aria-pressed'),'true');
  await page.reload();await page.locator('.titleActions .pri').click();
  assert.equal(await page.evaluate(()=>S.avatar),id,'saved selection survives reload');
  await page.evaluate(()=>{V.v='profile';render()});
  assert.equal(await page.locator('.profileHead .portrait').getAttribute('aria-label'),name+' portrait');
 }
 assert.deepEqual(errors,[]);
 console.log('PASS distinct avatar pixels, existing layout, Dragon/Lich selection and persistence');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
