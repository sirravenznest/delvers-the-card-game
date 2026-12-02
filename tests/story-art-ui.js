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
 const scenes=await page.evaluate(async()=>{
  const seen=new Set(),problems=[];
  for(let i=0;i<CAMP.length;i++){
   const value=storySceneFor(i),layers=[...value.matchAll(/url\('data:image\/svg\+xml,([^']+)'\)/g)];
   if(layers.length!==1){problems.push('Missing location artwork for '+i);continue}
   const canvas=document.createElement('canvas');canvas.width=200;canvas.height=100;
   const ctx=canvas.getContext('2d');
   for(const layer of layers.reverse()){
    const image=new Image();image.src='data:image/svg+xml,'+layer[1];await image.decode();ctx.drawImage(image,0,0,200,100);
   }
   const signature=canvas.toDataURL();
   if(seen.has(signature))problems.push('Duplicate rendered scene '+i);
   seen.add(signature);
  }
  return {count:seen.size,problems};
 });
 assert.deepEqual(scenes.problems,[]);assert.equal(scenes.count,120);
 const places=await page.evaluate(()=>[0,24,27,42,60,72,81,114,117].map(i=>DelversStoryScenes.scenes[i/3].name));
 assert.deepEqual(places,['Gatemarket underhalls','Cogwright Conclave','The Hollow Seal','Drowned Archive','The Last Gate','The Bellroad','Drowned Ledger','The Open Accord','The First Warden’s Gate']);
 const state=await page.evaluate(()=>{
  S.sp='done';S.prog=60;S.cosmetics.scene='story';V.v='duel';V.storyBook='wards';render();
  const book=document.querySelector('.bookArt').style.backgroundImage,expected=storySceneFor(60);
  newGame(60,1);
  const intro=document.querySelector('#intro').style.getPropertyValue('--intro-bg');
  const battle=document.documentElement.style.getPropertyValue('--bgb');
  S.cosmetics.scene='riftlight-marsh';render();
  return {book,expected,intro,battle,custom:sceneFor(60),skin:skinUrl('riftlight-marsh')};
 });
 assert(state.book.includes('data:image/svg+xml'),'story book displays illustrated artwork');
 assert.equal(state.intro,state.expected,'story opening uses encounter artwork');
 assert.equal(state.battle,state.expected,'story battlefield uses encounter artwork');
 assert.equal(state.custom,state.skin,'equipped battlefield backgrounds still override story art');
 assert.deepEqual(errors,[]);
 console.log('PASS 120 distinct lore-based story scenes, book, battle opening and cosmetic background override');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
