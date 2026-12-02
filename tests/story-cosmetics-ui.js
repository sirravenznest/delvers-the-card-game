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
 const catalogue=await page.evaluate(async()=>{
  const opponents=DelversStoryCosmetics.opponents,avatars=AVATARS.filter(x=>x.storyIndex!=null),backgrounds=BG_SKIN_DEFS.filter(x=>x.storyIndex!=null),dice=DelversDice.CATALOG.filter(x=>x.storyIndex!=null);
  const portraits=new Set(),figures=new Set();
  for(const o of opponents){
   const image=new Image();image.src='data:image/svg+xml,'+encodeURIComponent(DelversStoryCosmetics.portrait(o.index));await image.decode();
   const canvas=document.createElement('canvas');canvas.width=48;canvas.height=52;canvas.getContext('2d').drawImage(image,0,0);portraits.add(canvas.toDataURL());
   figures.add(DelversStoryCosmetics.emblem(o.index).replaceAll(o.skin,'SKIN').replaceAll(o.accent,'ACC').replaceAll(o.dark,'DARK'));
  }
  return {counts:[opponents.length,avatars.length,backgrounds.length,dice.length],books:[avatars,backgrounds,dice].map(items=>['first','wards'].map(book=>items.filter(x=>x.book===book).length)),prices:[avatars,backgrounds,dice].every(items=>items.every(x=>x.price===450)),portraits:portraits.size,figures:figures.size,monsters:opponents.filter(x=>['dragon','hydra','stag','goblin'].includes(x.kind)).length};
 });
 assert.deepEqual(catalogue.counts,[40,40,40,40]);assert.deepEqual(catalogue.books,[[20,20],[20,20],[20,20]]);
 assert(catalogue.prices);assert.equal(catalogue.portraits,40);assert.equal(catalogue.figures,40);assert(catalogue.monsters>=7);
 const opponents=await page.evaluate(()=>{
  const problems=[];
  for(let i=0;i<120;i++){
   newGame(i,1);
   const o=DelversStoryCosmetics.opponents[Math.floor(i/3)];
   if(G.opp.avatar!==o.avatarId||G.dice.e!==o.dieId)problems.push(i);
  }
  G=null;V.intro=null;startPractice();
  return {problems,practice:G.opp.avatar};
 });
 assert.deepEqual(opponents.problems,[]);assert.equal(opponents.practice,'undead');
 await page.evaluate(()=>{G=null;V.intro=null;S.gold=6000;sv();V.v='store';V.storeTab='cosmetics';render()});
 for(const type of ['avatar','background']){
  for(const [book,id] of [['first','01'],['wards','21']]){
   const group=page.locator(`[data-a="shopstorytoggle"][data-k="${type}-${book}"]`);
   await group.click();
   assert(await group.locator('..').evaluate(e=>e.open));
   const button=page.locator(`[data-a="buycos"][data-k="${type}:story-${type==='avatar'?'avatar':'place'}-${id}"]`);
   assert.match(await button.innerText(),/450/);await button.click();
   assert(await group.locator('..').evaluate(e=>e.open),'group stays open after purchase');
   assert(await button.isDisabled());
  }
 }
 await page.evaluate(()=>{V.storeTab='dice';render()});
 for(const [book,id] of [['first','01'],['wards','21']]){
  const group=page.locator(`[data-a="shopstorytoggle"][data-k="die-${book}"]`);await group.click();
  assert(await group.locator('..').locator('.d20').evaluateAll(elements=>elements.every(e=>{
   const emblem=e.querySelector('.storyDieEmblem').getBoundingClientRect(),number=e.querySelector('strong').getBoundingClientRect();
   return emblem.bottom<=number.top+1;
  })),'die emblems leave rolled numbers unobscured');
  const button=page.locator(`[data-a="diebuy"][data-k="story-die-${id}"]`);
  assert.match(await button.innerText(),/450/);await button.click();
  assert(await group.locator('..').evaluate(e=>e.open));
 }
 assert.equal(await page.evaluate(()=>S.gold),3300);
 await page.evaluate(()=>{V.v='profile';render()});
 await page.locator('[data-a="avatar"][data-k="story-avatar-21"]').click();
 await page.locator('[data-a="scene"][data-k="story-place-21"]').click();
 await page.reload();await page.locator('[data-a="titlecontinue"]').click();
 assert.deepEqual(await page.evaluate(()=>({avatar:S.avatar,scene:S.cosmetics.scene,die:S.cosmetics.die,avatars:S.cosmetics.avatars.filter(x=>x.startsWith('story-')),backgrounds:S.cosmetics.backgrounds.filter(x=>x.startsWith('story-')),dice:S.cosmetics.dice.filter(x=>x.startsWith('story-'))})),{avatar:'story-avatar-21',scene:'story-place-21',die:'story-die-21',avatars:['story-avatar-01','story-avatar-21'],backgrounds:['story-place-01','story-place-21'],dice:['story-die-01','story-die-21']});
 const rollback=await page.evaluate(()=>{
  const results=[];
  for(const [tab,selector] of [['cosmetics','[data-k="avatar:story-avatar-02"]'],['cosmetics','[data-k="background:story-place-02"]'],['dice','[data-k="story-die-02"]']]){
   S.gold=1000;V.v='store';V.storeTab=tab;sv();render();
   const before=JSON.stringify(S),original=Storage.prototype.setItem;
   Storage.prototype.setItem=function(k,v){if(k===SAVE_KEY)throw new Error('test storage full');return original.call(this,k,v)};
   document.querySelector(selector).click();Storage.prototype.setItem=original;
   results.push({same:JSON.stringify(S)===before,message:tab==='dice'?V.diceMsg:V.shopMsg});
  }
  return results;
 });
 for(const result of rollback){assert(result.same);assert.match(result.message,/not saved/)}
 await page.evaluate(()=>{S.gold=0;V.storeTab='cosmetics';render()});
 assert(await page.locator('[data-k="avatar:story-avatar-02"]').isDisabled());
 assert(await page.locator('[data-k="background:story-place-02"]').isDisabled());
 await page.evaluate(()=>{V.storeTab='dice';render()});
 assert(await page.locator('[data-a="diebuy"][data-k="story-die-02"]').isDisabled());
 assert.deepEqual(errors,[]);
 console.log('PASS both books: 120 priced cosmetics, distinct art, enemy cosmetics, groups, purchase, save, rollback and affordability');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
