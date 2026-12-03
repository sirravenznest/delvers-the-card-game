// Label colours and finishes must survive battle refreshes and state changes.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html';
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const p=await browser.newPage({viewport:{width:568,height:320},hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await p.goto(url);await p.locator('.titleActions .pri').click();await p.click('[data-a="tutskipmenu"]');
 await p.addStyleTag({content:'.finishPixelTest .finishSurface,.finishPixelTest::before{animation:none!important;background-position:var(--finish-test-position,50%) var(--finish-test-position,50%)!important}.finishPixelOff .finishSurface{visibility:hidden!important}.finishPixelOff::before{opacity:0!important}'});
 await p.evaluate(()=>{newGame(0,1);V.intro=null;G.ev=[];G.p.hand=[];render()});
 for(const [width,height] of [[568,320],[640,360],[844,390],[1024,600],[1280,720]]){
  await p.setViewportSize({width,height});
  const issues=await p.evaluate(()=>{
   const issues=[],names=['Sister Cera, Last Candle','Ashen Standard-Bearer','Emberheart Confessor','Nim, Gatemarket Guide'],colors={silver:'rgb(226, 235, 255)',red:'rgb(255, 173, 177)',blue:'rgb(164, 216, 255)',gold:'rgb(255, 226, 151)',green:'rgb(164, 232, 169)'};
   for(const lettering of ['silver','red','blue','gold','green'])for(const background of ['holographic','gold-holographic'])for(const foil of [false,'foil','silver']){
    G.b=Array.from({length:NT},(_,i)=>{
     const u=mk(BN[names[i%names.length]]);u.o=i%2?'e':'p';u.ready=i%3!==0;u.mv=u.ready?1:0;
     u.look={frame:lettering,lettering,background,...(foil?{foil}:{})};
     u.gear={P:'Dagger',A:'Shield',I:'Deep Anvil Charm'};u.sP=u.sA=u.sI=1;
     return u;
    });render();
    const mounted=[...document.querySelectorAll('.tileName')];
    for(let n=0;n<3;n++){
     render();
     for(const tile of document.querySelectorAll('.tile.u')){
      const name=tile.querySelector('.tileName'),header=tile.querySelector('.tileHeader'),finish=tile.querySelector('.finishSurface');
      const text=getComputedStyle(name),head=getComputedStyle(header),r=name.getBoundingClientRect(),h=header.getBoundingClientRect();
      const frame=getComputedStyle(tile,'::after'),border=getComputedStyle(tile);
      if(frame.top!=='0px'||frame.right!=='0px'||frame.bottom!=='0px'||frame.left!=='0px'||frame.borderTopWidth!=='2px')issues.push('frame is not at the inner edge');
      if(border.borderTopColor!==(tile.classList.contains('e')?'rgb(245, 155, 137)':'rgb(114, 198, 255)'))issues.push('ownership border changed');
      if(text.filter!=='none')issues.push('filtered label '+lettering);
      if(text.color!==colors[lettering]||text.webkitTextFillColor!==colors[lettering])issues.push('lettering colour was removed '+lettering);
      if(name!==mounted[+tile.dataset.i])issues.push('unchanged name remounted during refresh');
      if(head.backgroundColor!=='rgb(17, 22, 37)')issues.push('finish can bleed through label background');
      if(+head.zIndex<=+getComputedStyle(finish).zIndex||foil&&+head.zIndex>=+getComputedStyle(tile,'::before').zIndex)issues.push('finish layer order is wrong');
      if(r.left<h.left-1||r.right>h.right+1||r.top<h.top-1||r.bottom>h.bottom+1)issues.push('name outside header');
      const parts=[...header.children].map(e=>e.getBoundingClientRect());
      if(parts.some((a,i)=>parts.slice(i+1).some(b=>a.left<b.right-1&&a.right>b.left+1)))issues.push('header controls overlap name');
     }
    }
   }
   return [...new Set(issues)];
  });
  assert.deepEqual(issues,[],'stable battlefield names and finish layers '+width+'x'+height);
  for(const look of [{foil:'foil'},{foil:'silver'},{background:'holographic'},{background:'gold-holographic'},{background:'holographic',foil:'foil'},{background:'holographic',foil:'silver'}]){
   await p.evaluate(look=>{
    G.b=Array(NT).fill(null);const u=mk(BN['Town Guard']);u.o='p';u.ready=true;u.mv=u.init;
    G.b[16]=u;G.fx=false;DelversEngine.use(G);
    for(const name of ['Dagger','Shield','Amulet of Health','Bless'])DelversEngine.cast('p',BN[name],{side:'p',c:u});
    u.look={...look,lettering:'gold'};render();
    document.querySelector('.tile.u').classList.add('finishPixelTest');
   },look);
   const tile=p.locator('.tile.u');
   assert.equal(await tile.locator('.stat').count(),6);
   assert.deepEqual(await tile.locator('.stat strong').allTextContents(),['4','7/7','4','19','1/1','15'],'real gear and Bless retain all six live stats');
   assert.equal(await tile.locator('.stat.changed').count(),3,'ATK, HP and Guard buff markers remain');
   const spacing=await tile.locator('.stat').evaluateAll(stats=>stats.map(stat=>{
    const label=stat.querySelector('b'),value=stat.querySelector('strong'),a=label.getBoundingClientRect(),b=value.getBoundingClientRect(),cell=stat.getBoundingClientRect();
    const column=getComputedStyle(stat).flexDirection==='column';
    return {gap:column?b.top-a.bottom:b.left-a.right,fit:[label,value].every((e,i)=>{const r=i?b:a;return r.left>=cell.left-1&&r.right<=cell.right+1&&r.top>=cell.top-1&&r.bottom<=cell.bottom+1&&e.scrollWidth<=e.clientWidth+1})};
   }));
   assert(spacing.every(s=>s.gap>=-0.1&&s.gap<=3&&s.fit),'stat labels and values stay together without clipping '+JSON.stringify({width,height,spacing}));
   assert.equal(await tile.locator('.tileGear>span').count(),3);assert.equal(await tile.locator('.ab [aria-label^="Tough"]').count(),1);
   for(const phase of ['0%','50%','100%']){
   await tile.evaluate((e,phase)=>{e.classList.remove('finishPixelOff');e.style.setProperty('--finish-test-position',phase)},phase);
   const visible=(await tile.screenshot()).toString('base64');
   await tile.evaluate(e=>e.classList.add('finishPixelOff'));
   const hidden=(await tile.screenshot()).toString('base64');
   const regions=await tile.evaluate(e=>{
    const tile=e.getBoundingClientRect();
    return Object.fromEntries(['unitArt','stats'].map(cls=>{const r=e.querySelector('.'+cls).getBoundingClientRect();return [cls,{left:r.left-tile.left,top:r.top-tile.top,right:r.right-tile.left,bottom:r.bottom-tile.top}]}));
   });
   const difference=await p.evaluate(async({visible,hidden,regions})=>{
    async function pixels(data){const image=new Image();image.src='data:image/png;base64,'+data;await image.decode();const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);return ctx.getImageData(0,0,canvas.width,canvas.height).data}
    const image=new Image();image.src='data:image/png;base64,'+visible;await image.decode();
    const a=await pixels(visible),b=await pixels(hidden),measure=r=>{
     let changed=0,total=0;
     for(let y=Math.max(0,Math.ceil(r.top));y<Math.min(image.height,Math.floor(r.bottom));y++)for(let x=Math.max(0,Math.ceil(r.left));x<Math.min(image.width,Math.floor(r.right));x++){
      const i=(y*image.width+x)*4,delta=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);if(delta>=24)changed++;total++;
     }
     return total?changed/total:0;
    };
    return {all:measure({left:0,top:0,right:image.width,bottom:image.height}),art:measure(regions.unitArt),stats:measure(regions.stats)};
   },{visible,hidden,regions});
   assert(difference.all>=.15&&difference.art>=.05&&difference.stats>=.05,'finish must visibly cover artwork and stats, not merely exist behind opaque panels: '+JSON.stringify({width,height,look,phase,difference}));
   }
   await tile.evaluate(e=>{e.classList.remove('finishPixelTest','finishPixelOff');e.style.removeProperty('--finish-test-position')});
  }
 }
 await p.emulateMedia({reducedMotion:'reduce'});
 assert(await p.locator('.tile.u').first().evaluate(e=>e.querySelector('.finishSurface').getAnimations().length===0&&getComputedStyle(e,'::before').animationName==='none'),'reduced motion stops battlefield finishes');
 assert.deepEqual(errors,[]);
 console.log('PASS actual foil/holo pixels at three shimmer phases, all six buffed stats, gear, abilities, metallic lettering and stable name layers across five sizes');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
