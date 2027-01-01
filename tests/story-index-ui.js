// Local browser fixtures only; never connects to production services.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html';
let browser;
async function assertStablePage(p){
 const result=await p.evaluate(async()=>{
  const page=document.querySelector('.bookPages'),positions=[],animation=getComputedStyle(page).animationName;
  await new Promise(resolve=>{
   let start;
   function sample(time){
    if(start===undefined)start=time;
    const r=page.getBoundingClientRect();positions.push([r.right,r.bottom]);
    if(time-start<300)requestAnimationFrame(sample);else resolve();
   }
   requestAnimationFrame(sample);
  });
  return {animation,drift:Math.max(...positions.map(([x,y])=>Math.max(Math.abs(x-positions[0][0]),Math.abs(y-positions[0][1]))))};
 });
 assert.equal(result.animation,'none','opening a book must not animate the page corner');
 assert(result.drift<0.5,'the bottom-right corner stays in place');
}
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const p=await browser.newPage({viewport:{width:568,height:320},hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await p.goto(url);await p.locator('.titleActions .pri').click();await p.click('[data-a="tutskipmenu"]');
 await p.evaluate(()=>{S.sp='done';S.prog=17;S.stars={0:3,15:1,16:2};V.v='duel';V.storyBook=null;render()});
 assert.equal(await p.locator('[data-a="openbook"]').count(),2);
 assert(await p.locator('[data-a="openbook"][data-k="wards"]').isDisabled(),'second book requires the first story');
 await p.click('[data-a="openbook"][data-k="first"]');
 await assertStablePage(p);
 const bookContrast=await p.evaluate(()=>{
  const paper=[239,222,180],linear=c=>{const x=c/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4},luminance=rgb=>{const m=rgb.match(/\d+/g).map(Number);return .2126*linear(m[0])+.7152*linear(m[1])+.0722*linear(m[2])},back=luminance(`rgb(${paper.join(',')})`);
  return ['.bookChapter h2','.bookChapter p','.bookPages h3','.bookPages .op b','.bookPages .op small','.bookPages .pageFolio span'].map(selector=>{const e=document.querySelector(selector),color=getComputedStyle(e).color,L=luminance(color);return{selector,color,contrast:(Math.max(back,L)+.05)/(Math.min(back,L)+.05)}});
 });
 assert(bookContrast.every(x=>x.contrast>=4.5),`story text has readable contrast on parchment: ${JSON.stringify(bookContrast)}`);
 const chapters=await p.evaluate(()=>storyChapters(selectedStoryBook()));
 for(const [width,height] of [[568,320],[640,360],[740,360],[844,390],[915,412],[1024,600],[1280,720]]){
  await p.setViewportSize({width,height});await p.click('[data-a="bookindex"]');
  assert.equal(await p.locator('.indexEntry').count(),9,'original book chapters appear');
  assert.equal(await p.locator('.indexEntry[aria-current="location"]').count(),1,'one current chapter');
  assert(await p.locator('.indexEntry[aria-current="location"]').textContent().then(s=>s.includes('Continue here')));
  const layout=await p.evaluate(()=>{
   const book=document.querySelector('.storyIndex'),r=book.getBoundingClientRect(),scroll=document.querySelector('.indexChapters');
   return{fits:r.top>=0&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1,
    horizontal:scroll.scrollWidth<=scroll.clientWidth+1,
    singleScroll:book.querySelectorAll('.sc.v').length===1,
    text:[...book.querySelectorAll('.indexTitle,.indexEntry,.pageFolio')].every(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1)};
  });
  assert.deepEqual(layout,{fits:true,horizontal:true,singleScroll:true,text:true},`index ${width}x${height}`);
  for(let i=0;i<chapters.length;i++){
   await p.locator(`.indexEntry[data-i="${i}"]`).click();
   assert.equal(await p.locator('.bookChapter h2').textContent(),chapters[i]);
   assert(await p.evaluate(()=>[...document.querySelectorAll('.bookPages [data-a="fight"]')].every(e=>+e.dataset.i<=S.prog||e.disabled)),'future encounters stay locked');
   await p.click('[data-a="bookindex"]');
  }
  await p.locator('.indexEntry[aria-current="location"]').click();
  assert.equal(await p.locator('.bookPages [data-a="fight"][data-i="17"]').count(),1,'current chapter opens at the next fight');
  const location=await p.evaluate(()=>({chapter:V.chapter,page:V.bookPage}));
  await p.click('[data-a="bookindex"]');await p.click('[data-a="bookreturn"]');
  assert.deepEqual(await p.evaluate(()=>({chapter:V.chapter,page:V.bookPage})),location,'Return preserves the book page');
 }
 await p.evaluate(()=>{S.prog=120;S.stars=Object.fromEntries(CAMP.map((_,i)=>[i,3]));V.v='duel';V.storyBook=null;render()});
 assert(await p.locator('[data-a="openbook"][data-k="wards"]').isEnabled());
 await p.click('[data-a="openbook"][data-k="wards"]');
 await assertStablePage(p);
 await p.click('[data-a="bookindex"]');
 await assertStablePage(p);
 assert.equal(await p.locator('.indexEntry').count(),10,'new book has ten chapters');
 assert.match(await p.locator('.storyToolbar').textContent(),/180 \/ 180 stars/);
 assert.match(await p.locator('.storyToolbar').textContent(),/60 \/ 60 cleared/);
 assert.equal(await p.locator('.indexEntry').evaluateAll(es=>es.reduce((sum,e)=>sum+Number(e.querySelector('small').textContent.match(/· (\d+) \//)[1]),0)),180);
 await p.locator('.indexEntry').last().click();
 assert.equal(await p.locator('.bookPages [data-a="fight"][data-i="119"]').count(),1,'completed book resumes at its final page');
 assert.deepEqual(errors,[]);
 console.log('PASS separate storybooks, chapter indexes, seven landscape sizes, navigation, locks and 180 stars per book');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
