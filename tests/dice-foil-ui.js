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
 await page.evaluate(()=>{S.gold=2000;sv();V.v='store';V.storeTab='dice';render()});
 assert(await page.evaluate(()=>[...document.querySelectorAll('.diceItem .d20')].every(d=>{const n=d.querySelectorAll('.dieSparkle').length;return n%3===0})),'sparkle dice draw whole sparkle sets');
 for(const [id,balance] of [['gold-sun',1400],['silver-moon',700]]){
  await page.locator(`[data-a="diebuy"][data-k="${id}"]`).click();
  assert.equal(await page.evaluate(()=>S.gold),balance);
  await page.evaluate(id=>{DelversDice.equip(S,id);sv()},id);
  assert.equal(await page.evaluate(()=>S.cosmetics.die),id);
  const die=page.locator(`.diceItem .d20[data-die="${id}"]`).first();
  assert.equal(await die.locator('.dieEmblem').count(),1);
  assert.equal(await die.locator('.dieSparkle').count()%3,0);assert(await die.locator('.dieSparkle').count()>=3);
  assert.equal(await die.locator('.dieSparkle').first().evaluate(e=>getComputedStyle(e).animationName),'dieSparkle');
  await die.evaluate(e=>e.querySelectorAll('.dieSparkle').forEach(s=>{s.style.animationPlayState='paused';s.style.animationDelay='-1.2s'}));
  const sparkling=await die.screenshot();
  await die.locator('.dieSparkles').first().evaluate(e=>e.style.visibility='hidden');
  assert.notDeepEqual(sparkling,await die.screenshot(),'sparkles visibly change the die');
  await die.locator('.dieSparkles').first().evaluate(e=>e.style.visibility='');
 }
 await page.reload();
 assert.deepEqual(await page.evaluate(()=>({owned:S.cosmetics.dice,equipped:S.cosmetics.die})),{owned:['gold-sun','silver-moon'],equipped:'silver-moon'});
 await page.evaluate(()=>{V.title=false;newGame(0,1);V.intro=null;render();clearBattleNotice();queueBattleNotice({k:'roll',s:'p',n:17,text:'Attack · needs 12+'})});
 assert.equal(await page.locator('#battleNotices .d20').getAttribute('data-die'),'silver-moon');
 assert.equal(await page.locator('#battleNotices .d20 strong').textContent(),'17');
 assert.match(await page.locator('#battleNotices .d20').getAttribute('aria-label'),/Glittering Silver Moon d20: 17/);
 await page.evaluate(()=>{clearBattleNotice();queueBattleNotice({k:'roll',s:'e',n:3,text:'Save · needs 9+'})});
 assert.notEqual(await page.locator('#battleNotices .d20').getAttribute('data-die'),'silver-moon','offline opponent uses its own die');
 const mirrored=await page.evaluate(()=>{
  const old=NET,oldPv=V.pv,g=DelversPvp.newMatch(1,Array(20).fill('Squire'),Array(20).fill('Squire'));
  g.ev=[{k:'roll',s:'e',n:16,text:'Attack'}];
  NET={G:g,seat:'e',meta:{p:'one',e:'two',dice:{one:'gold-sun',two:'silver-moon'}},opp:{name:'Opponent'},timeLeft:()=>30000};
  V.pv={mid:'fixture'};const view=pvView();NET=old;V.pv=oldPv;DelversEngine.use(G);return{dice:view.dice,event:view.ev[0]};
 });
 assert.deepEqual(mirrored.dice,{p:'silver-moon',e:'gold-sun'});
 assert.equal(mirrored.event.s,'p');
 await page.evaluate(dice=>{G.dice=dice;clearBattleNotice();queueBattleNotice({k:'roll',s:'e',n:20,text:'Save'})},mirrored.dice);
 assert.equal(await page.locator('#battleNotices .d20').getAttribute('data-die'),'gold-sun');
 assert.equal(await page.locator('#battleNotices .d20 strong').textContent(),'20');
 await page.emulateMedia({reducedMotion:'reduce'});
 assert.equal(await page.locator('#battleNotices .rollFace').evaluate(e=>getComputedStyle(e).animationName),'none');
 assert.equal(await page.locator('#battleNotices .dieEmblem').evaluate(e=>getComputedStyle(e).animationName),'none');
 assert.equal(await page.locator('#battleNotices .dieSparkle').first().evaluate(e=>getComputedStyle(e).animationName),'none');
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.addStyleTag({content:'.foilProbe::before{animation:none!important;background-position:var(--probe-phase) 0!important}.foilOff::before{opacity:0!important}'});
 for(const [width,height] of [[568,320],[1024,600]]){
  await page.setViewportSize({width,height});
  for(const foil of ['foil','silver'])for(const surface of ['full','hand']){
   await page.evaluate(({foil,surface})=>{
    clearBattleNotice();
    const c=mk({...BN['Town Guard'],look:{foil,lettering:'green'}});
    if(surface==='hand'){if(!G)newGame(0,1,true);G.p.hand=[c];G.turn='p';G.p.mp=10;render()}
    else{G=null;V.v='cards';render();document.querySelector('#app').insertAdjacentHTML('beforeend',card(c,'','zoom'))}
    document.querySelector(surface==='hand'?'.hand .card':'#app > .card.zoom').classList.add('foilProbe');
   },{foil,surface});
   const card=page.locator('.foilProbe');
   assert.equal(await card.locator('.cardName').evaluate(e=>getComputedStyle(e).color),'rgb(164, 232, 169)');
   assert.equal(await card.locator('.artFrame').evaluate(e=>getComputedStyle(e,'::after').content),'none','no second foil over the artwork');
   for(const phase of ['0%','50%','100%']){
    await card.evaluate((e,phase)=>{e.classList.remove('foilOff');e.style.setProperty('--probe-phase',phase)},phase);
    const regions=await card.evaluate(e=>{
     const root=e.getBoundingClientRect();
     return Object.fromEntries(['.artFrame','.identity','.stats'].map(s=>{const r=e.querySelector(s).getBoundingClientRect();return[s,{x:r.left-root.left,y:r.top-root.top,w:r.width,h:r.height}]}));
    });
    const visible=(await card.screenshot()).toString('base64');
    await card.evaluate(e=>e.classList.add('foilOff'));
    const hidden=(await card.screenshot()).toString('base64');
    const differences=await page.evaluate(async({visible,hidden,regions})=>{
     const pixels=async value=>{const image=new Image();image.src='data:image/png;base64,'+value;await image.decode();const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);return{data:ctx.getImageData(0,0,image.width,image.height).data,w:image.width,h:image.height}};
     const a=await pixels(visible),b=await pixels(hidden),out={};
     for(const [name,r] of Object.entries(regions)){let changed=0,total=0;
      for(let y=Math.max(0,Math.ceil(r.y));y<Math.min(a.h,Math.floor(r.y+r.h));y++)for(let x=Math.max(0,Math.ceil(r.x));x<Math.min(a.w,Math.floor(r.x+r.w));x++){const i=(y*a.w+x)*4;total++;if(Math.abs(a.data[i]-b.data[i])+Math.abs(a.data[i+1]-b.data[i+1])+Math.abs(a.data[i+2]-b.data[i+2])>=8)changed++}
      out[name]=changed/total;
     }return out;
    },{visible,hidden,regions});
    for(const [region,changed] of Object.entries(differences))assert(changed>.05,`${foil} ${surface} ${width}x${height} ${phase} ${region}: ${changed}`);
   }
  }
 }
 assert.deepEqual(errors,[]);
 await browser.close();console.log('PASS purchased dice, real roll values, both seats, reduced motion and continuous foil across card regions');
})().catch(async e=>{console.error(e);if(browser)await browser.close();process.exitCode=1});
