const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html';
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage({hasTouch:true}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(url);await page.locator('.titleActions .pri').click();await page.click('[data-a="tutskipmenu"]');
 await page.evaluate(()=>{newGame(0,1,true);V.intro=null;G.ev=[]});
 await page.setViewportSize({width:568,height:320});
 const statusIssues=await page.evaluate(()=>{
  const saved=localStorage.getItem(LOCAL_UKEY),bad=[];
  localStorage.setItem(LOCAL_UKEY,'WWWWWWWWWWWWWWWW');
  G.p.hp=G.e.hp=99;G.p.mp=G.p.max=G.e.mp=G.e.max=10;
  for(const name of new Set([...CAMP.map(c=>c[0]),...DelversEventCatalog.EVENTS.map(e=>e.boss)])){
   G.opp.n=name;render();
   for(const hero of document.querySelectorAll('.battleIdentity')){
    const r=hero.getBoundingClientRect(),profile=hero.querySelector('.battleProfile'),label=hero.querySelector('.battlePlayerName'),p=profile.getBoundingClientRect();
    const parts=[hero.querySelector('.portrait'),profile,hero.querySelector('.heroResources')].map(e=>e.getBoundingClientRect());
    if(p.left<r.left-.6||p.right>r.right+.6||p.top<r.top-.6||p.bottom>r.bottom+.6||
       label.scrollWidth>label.clientWidth+1&&getComputedStyle(label).textOverflow!=='ellipsis'||
       parts.some((a,i)=>parts.slice(i+1).some(b=>a.left<b.right-.6&&a.right>b.left+.6&&a.top<b.bottom-.6&&a.bottom>b.top+.6)))bad.push(label.textContent);
   }
  }
  if(saved===null)localStorage.removeItem(LOCAL_UKEY);else localStorage.setItem(LOCAL_UKEY,saved);
  return [...new Set(bad)];
 });
 assert.deepEqual(statusIssues,[],'player, campaign and event names and resources remain visible');
 const spacing=await page.evaluate(()=>{
  const u=mk(BN.Squire);u.o='e';u.gear={P:'Dagger',A:'Shield',I:'Amulet of Health'};u.sP=u.sA=u.sI=1;
  u.atk=12;u.hp=12;u.mhp=12;u.ac=12;u.thac0=17;u.init=2;u.mv=1;u.save=12;
  u.k2='tough thorns lifelink mr ward keen regen heal';u.sleep=true;u.slowPending=1;
  G.b=Array(NT).fill(null);G.b[0]=u;
  const attacker=mk(BN.Squire);attacker.o='p';attacker.ready=true;attacker.rch=99;G.b[19]=attacker;G.sel={m:'unit',c:attacker};G.turn='p';render();
  const tile=document.querySelector('.tile.u[data-i="0"]'),cells=[...tile.querySelectorAll('.stat')];
  const top=cells[0].getBoundingClientRect(),bottom=cells[3].getBoundingClientRect();
  const hand=document.querySelector('.hand').getBoundingClientRect(),card=document.querySelector('.hand .card').getBoundingClientRect();
  const art=tile.querySelector('.unitSprite').getBoundingClientRect();
  return {top:top.height,bottom:bottom.height,gap:bottom.top-top.bottom,art:art.height,
   handHeight:card.height,handFits:card.top>=hand.top-.5&&card.bottom<=hand.bottom+.5};
 });
 assert(spacing.top>=7.9&&spacing.bottom>=7.9&&spacing.gap>=.4,'crowded stat rows have a little breathing room: '+JSON.stringify(spacing));
 assert(spacing.art>=15&&spacing.handHeight>=82&&spacing.handFits,'art and full-height hand cards remain visible: '+JSON.stringify(spacing));
 const total=await page.evaluate(()=>ALL.filter(c=>c.t==='c').length);
 for(const [width,height] of [[568,320],[568,360],[599,320],[600,320],[640,360],[640,480],[740,360],[740,600],[741,360],[800,360],[801,360],[844,390],[844,600],[915,412],[960,480],[1024,600],[1024,650],[1024,651],[1280,650],[1280,651],[1280,720]]){
  await page.setViewportSize({width,height});
  for(let offset=0;offset<total;offset+=19){
   const issues=await page.evaluate(offset=>{
    const creatures=ALL.filter(c=>c.t==='c');
    G.b=Array.from({length:NT},(_,i)=>{
     const u=mk(creatures[(offset+i)%creatures.length]);u.o='e';
     u.gear={P:'Sword of the Broken Seal',A:'Breachwyrm Scale',I:'Lantern of Farseeing'};u.sP=u.sA=u.sI=1;
     u.atk=12;u.hp=12;u.mhp=12;u.ac=12;u.thac0=17;u.init=2;u.mv=1;u.save=12;
     u.k2='tough thorns lifelink mr ward keen regen heal';u.sleep=true;u.slowPending=1;return u;
    });
    const attacker=mk(BN.Squire);attacker.o='p';attacker.ready=true;attacker.rch=99;G.b[19]=attacker;G.sel={m:'unit',c:attacker};G.turn='p';render();
    const bad=[],within=(a,b)=>a.left>=b.left-.6&&a.right<=b.right+.6&&a.top>=b.top-.6&&a.bottom<=b.bottom+.6;
    const overlap=(a,b)=>a.left<b.right-.6&&a.right>b.left+.6&&a.top<b.bottom-.6&&a.bottom>b.top+.6;
    const board=document.querySelector('.board'),tiles=[...board.querySelectorAll('.tile.u')],sizes=tiles.map(t=>t.getBoundingClientRect());
    if(board.scrollHeight>board.clientHeight+1||board.scrollWidth>board.clientWidth+1)bad.push('board overflow');
    if(sizes.some(r=>Math.abs(r.width-sizes[0].width)>1||Math.abs(r.height-sizes[0].height)>1))bad.push('unequal tiles');
    for(const tile of tiles){
     const r=tile.getBoundingClientRect(),name=tile.querySelector('.tileName'),header=tile.querySelector('.tileHeader');
     const range=document.createRange();range.selectNodeContents(name);
     if(getComputedStyle(name).textOverflow==='ellipsis'||[...range.getClientRects()].some(x=>!within(x,header.getBoundingClientRect())||!within(x,r)))bad.push(name.textContent+': name');
     const sprite=tile.querySelector('.unitSprite').getBoundingClientRect(),art=tile.querySelector('.unitArt').getBoundingClientRect(),stats=tile.querySelector('.stats').getBoundingClientRect(),footer=tile.querySelector('.tileFooter').getBoundingClientRect();
     if(!within(sprite,art)||!within(sprite,r)||sprite.width<20||sprite.height<15)bad.push(name.textContent+': artwork');
     if([header.getBoundingClientRect(),stats,footer].some(x=>overlap(x,sprite))||overlap(stats,footer))bad.push(name.textContent+': regions');
     for(const cell of tile.querySelectorAll('.stat'))if(!within(cell.getBoundingClientRect(),stats))bad.push(name.textContent+': stats');
     for(const x of tile.querySelectorAll('.stat b,.stat strong'))if(!within(x.getBoundingClientRect(),x.parentElement.getBoundingClientRect())||x.scrollWidth>x.clientWidth+1||getComputedStyle(x).textOverflow==='ellipsis')bad.push(name.textContent+': stat text '+x.textContent);
     for(const cell of tile.querySelectorAll('.stat'))if(overlap(cell.querySelector('b').getBoundingClientRect(),cell.querySelector('strong').getBoundingClientRect()))bad.push(name.textContent+': stat overlap');
     for(const cell of tile.querySelectorAll('.stat')){
      const label=cell.querySelector('b'),value=cell.querySelector('strong'),range=document.createRange();
      range.selectNodeContents(label);
      const text=range.getBoundingClientRect(),bounds=cell.getBoundingClientRect(),valueRange=document.createRange();
      valueRange.selectNodeContents(value);
      const number=valueRange.getBoundingClientRect(),clearance=number.left-text.right;
      if(text.left<bounds.left-.05||text.right>bounds.right+.05||number.left<bounds.left-.05||number.right>bounds.right+.05||clearance<1.5)bad.push(name.textContent+': '+label.textContent+' label and value spacing ('+clearance.toFixed(2)+'px; label cell bounds '+(text.left-bounds.left).toFixed(2)+'/'+(bounds.right-text.right).toFixed(2)+'px; value cell bounds '+(number.left-bounds.left).toFixed(2)+'/'+(bounds.right-number.right).toFixed(2)+'px)');
     }
     const cells=[...tile.querySelectorAll('.stat')];
     for(let i=0;i<cells.length;i++)if(i%3<2){
      const currentRange=document.createRange(),nextRange=document.createRange();
      currentRange.selectNodeContents(cells[i].querySelector('strong'));nextRange.selectNodeContents(cells[i+1].querySelector('b'));
      const current=currentRange.getBoundingClientRect(),next=nextRange.getBoundingClientRect();
      if(next.left-current.right<1.5)bad.push(name.textContent+': '+cells[i].querySelector('b').textContent+'/'+cells[i+1].querySelector('b').textContent+' spacing');
     }
     const items=[...tile.querySelectorAll('.tileOwner,.tileGear>span,.abilityTag,.hit')].filter(x=>getComputedStyle(x).display!=='none');
     for(const x of items)if(!within(x.getBoundingClientRect(),footer)||!within(x.getBoundingClientRect(),r))bad.push(name.textContent+': indicator '+x.textContent);
     const parts=items.map(x=>x.getBoundingClientRect());
     if(parts.some((a,i)=>parts.slice(i+1).some(b=>overlap(a,b))))bad.push(name.textContent+': indicator overlap');
    }
    return [...new Set(bad)];
   },offset);
   assert.deepEqual(issues,[],`${width}x${height}, creatures ${offset}-${offset+18}`);
  }
 }
 assert.deepEqual(errors,[]);
 console.log('PASS battlefield names, stat text, artwork and stacked target indicators across twenty-one sizes');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
