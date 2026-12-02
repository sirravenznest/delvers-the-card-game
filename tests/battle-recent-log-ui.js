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
 const result=await page.evaluate(()=>{
  newGame(0,1,true);V.intro=null;G.ev=[];G.history=[];G.log=[];DelversEngine.use(G);
  for(let i=0;i<8;i++)DelversEngine.log('Action '+i+' with a detailed combat result.','info','p');
  render();
  const entries=[...document.querySelectorAll('.recentLog>div')].map(e=>e.textContent),mid=document.querySelector('.mid');
  const overflow=getComputedStyle(mid).overflowY;mid.scrollTop=mid.scrollHeight;
  const scrolled=mid.scrollTop>0&&mid.scrollHeight-mid.scrollTop-mid.clientHeight<1;
  return {entries,overflow,scrolled};
 });
 assert.deepEqual(result.entries,[7,6,5,4,3].map(i=>'Action '+i+' with a detailed combat result.'));
 assert.equal(result.overflow,'auto');assert(result.scrolled,'recent combat remains scrollable');
 assert.deepEqual(errors,[]);
 console.log('PASS five recent combat actions remain scrollable');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
