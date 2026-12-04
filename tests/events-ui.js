const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:18765/app/src/main/assets/index.html';
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:568,height:320}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(url);await page.locator('.titleActions .pri').click();await page.click('[data-a="tutskipmenu"]');
 await page.locator('[data-a="nav"][data-v="events"]:visible').first().click();
 assert(await page.locator('.eventPage').isVisible(),'event page renders');
 assert.match(await page.locator('.eventPage').innerText(),/Ends in/,'event page shows expiry timer');
 assert.equal(await page.locator('.eventHeroArt svg').count(),2);
 for(const [width,height] of [[320,568],[568,320],[844,390]]){
  await page.setViewportSize({width,height});
  const layout=await page.evaluate(()=>{
   const text=document.querySelector('.eventHero > div:first-child').getBoundingClientRect();
   const image=document.querySelector('.eventHeroArt').getBoundingClientRect();
   return {overflow:document.documentElement.scrollWidth>innerWidth+1,
    separate:text.right<=image.left+1||image.right<=text.left+1||text.bottom<=image.top+1||image.bottom<=text.top+1,
    visible:image.width>0&&image.height>0};
  });
  assert(!layout.overflow&&layout.separate&&layout.visible,`event art layout at ${width}px`);
  const problems=await page.evaluate(()=>{
   const before=S.event,host=document.createElement('div'),issues=[];
   host.style.cssText='position:fixed;left:0;top:0;width:100vw;visibility:hidden;pointer-events:none';
   document.body.appendChild(host);
   for(let week=0;week<DelversEventCatalog.EVENTS.length;week++){
    S.event=EP.clean(null,week);host.innerHTML=eventsHTML();
    const text=host.querySelector('.eventHero > div:first-child').getBoundingClientRect();
    const art=host.querySelector('.eventHeroArt').getBoundingClientRect();
    if(host.scrollWidth>innerWidth+1||!(text.right<=art.left+1||art.right<=text.left+1||text.bottom<=art.top+1||art.bottom<=text.top+1)||art.width<=0||art.height<=0)issues.push(S.event.id);
   }
   host.remove();S.event=before;return issues;
  });
  assert.deepEqual(problems,[],`all event art layouts at ${width}px`);
 }
 await page.locator('[data-a="eventmissions"]').click();
 assert(await page.locator('#eventMissions').isVisible(),'event missions open in Missions');
 await page.locator('[data-a="nav"][data-v="events"]:visible').click();
 const result=await page.evaluate(()=>{
  const catalog=DelversEventCatalog.EVENTS;
  const problems=[];
  if(DelversEventCatalog.rotation['broken-wards'].length!==26||DelversEventCatalog.rotation.first.length!==26)problems.push('a year needs 26 events per set');
  const sprites=new Set(),bosses=new Set(),backgrounds=new Set(),dice=new Set(),backs=new Set(),emotes=new Set(),beforeEvent=S.event;
  for(let week=0;week<52;week++){
   S.event=EP.clean(null,week);
   const event=DelversEventCatalog.byId[S.event.id],host=document.createElement('div');
   host.innerHTML=eventsHTML();
   if(!host.querySelector('.eventIllustration svg')||!host.querySelector('.eventCharacter svg'))problems.push('missing event artwork '+event.id);
   if(!host.textContent.includes(event.boss))problems.push('missing event opponent '+event.id);
   const sprite=DelversArt.art(BN[event.art],'unitSprite').replace(/aria-label="[^"]*"/,'');
   if(sprites.has(sprite))problems.push('reused character artwork '+event.id);
   if(bosses.has(event.boss))problems.push('reused event opponent '+event.id);
   sprites.add(sprite);bosses.add(event.boss);
   const id='event-'+event.id;
   backgrounds.add(BG_SKINS.find(x=>x.id===id).url);
   const svg=markup=>{const el=document.createElement('div');el.innerHTML=markup;const image=el.querySelector('svg');image.removeAttribute('aria-label');return image.outerHTML};
   dice.add(svg(dieHTML(id,20)));
   backs.add(svg(cardBackHTML(id)));
   emotes.add(svg(DelversEmotes.art(DelversEmotes.byId[id])));
   emotes.add(svg(DelversEmotes.art(DelversEmotes.byId[id+'-encore'])));
  }
  if(backgrounds.size!==52||dice.size!==52||backs.size!==52||emotes.size!==104)problems.push('event cosmetic artwork is repeated');
  S.event=beforeEvent;
  if(ALL.filter(c=>c.set==='broken-wards').length!==288)problems.push('second set support count changed');
  for(const event of DelversEventCatalog.rotation['broken-wards'])for(const name of event.cards){
   if(!BN[name]||BN[name].set!=='broken-wards')problems.push('missing support card '+name);
   if(packPool('broken-wards').some(c=>c.name===name))problems.push('event card appears in a pack '+name);
  }
  if(packPool('broken-wards').length!==210)problems.push('incorrect expansion pack pool');
  S.deck=STARTERS[0].list.slice();
  CF.normalize(S);
  const event=DelversEventCatalog.byId[S.event.id],before=EP?EP.balance(S.event):-1;
  newEventGame(event.id);
  if(!G.event||G.e.mx!==22||(G.e.deck.length+G.e.hand.length)!==30)problems.push('event battle setup is incorrect');
  if(G.dice.e!=='event-'+G.event.id||G.backs.e!=='event-'+G.event.id)problems.push('event foe should use the event die and card back');
  if(V.intro.story.intro!==DelversEventStories.byId[event.id].opening)problems.push('event story is missing from battle intro');
  if(!document.querySelector('.battleIdentity.foe .eventBossPortrait'))problems.push('event opponent art missing in battle');
  G.over='p';finish();
  if(EP&&EP.balance(S.event)<=before)problems.push('winning event battle did not grant tokens');
  const card=event.cards[0],owned=S.col[card]||0;
  const reward=event.rewards.find(r=>r.kind==='gold');
  if(reward){
   EP.claimReward(S.event,reward.key,owned);
   CF.add(S,card,1);
  }
  return {problems,events:catalog.length,cards:ALL.filter(c=>c.set==='broken-wards').length,balance:EP.balance(S.event)};
 });
 assert.deepEqual(result.problems,[]);
 await page.evaluate(()=>{
  G=null;S.event=EP.clean(null,eventWeek());
  for(const name of new Set(STARTERS[0].list)){const count=STARTERS[0].list.filter(n=>n===name).length;if(S.col[name]<count)CF.add(S,name,count-S.col[name])}
  S.deck=STARTERS[0].list.slice();CF.normalize(S);
  V.v='events';newEventGame(S.event.id);V.intro=null;G.p.mp=100;G.b=Array(NT).fill(null);
  for(let i=0;i<3;i++){const c=mk(BN.Squire);G.p.hand.push(c);play('p',c,null,16+i)}
  G.over='p';render();
 });
 assert.equal(await page.evaluate(()=>S.event.progress.play),3,'actual cards played count on battle completion');
 assert.equal(await page.evaluate(()=>EP.balance(S.event)),18,'win + untouched hero + swift victory bonuses');
 await page.evaluate(()=>{render();render()});
 assert.equal(await page.evaluate(()=>S.event.progress.play),3,'rerender cannot duplicate battle progress');
 assert.match(await page.locator('#ov [data-a="retry"]').innerText(),/Play again/,'event victory offers another battle');
 await page.click('#ov [data-a="retry"]');
 assert(await page.evaluate(()=>!!G&&!G.over&&G.event&&!G.eventRecorded),'retry starts a fresh event battle');
 await page.evaluate(()=>{G.fin=1;G.eventRecorded=true;G.res='Victory';G.over='p';render()});
 await page.click('#ov [data-a="quit"]');
 await page.click('[data-a="eventmissions"]');
 assert.match(await page.locator('#eventMissions').innerText(),/3 \/ 20/);
 await page.click('[data-a="eventmission"][data-k="fight-1"]');
 assert.equal(await page.evaluate(()=>EP.balance(S.event)),28,'mission claim grants tokens');
 await page.reload();await page.click('[data-a="titlecontinue"]');
 assert.deepEqual(await page.evaluate(()=>({play:S.event.progress.play,missions:S.event.missions,balance:EP.balance(S.event)})),{play:3,missions:['fight-1'],balance:28});

 await page.evaluate(()=>{
  window.eventSnapshot=JSON.stringify(S);window.eventRealNow=Date.now;
  for(let i=0;i<10;i++)EP.recordBattle(S.event,'shop-'+i,'win');
  V.v='events';render();
 });
 const cardKey=await page.evaluate(()=>DelversEventCatalog.byId[S.event.id].rewards.find(r=>r.kind==='card'&&!S.col[r.name]).key);
 await page.evaluate(()=>{window.savedAuth=AU;window.savedCloud=V.cloud;AU={uid:'event-test'};V.cloud={...V.cloud,ready:true,conf:{cs:JSON.parse(JSON.stringify(S))}}});
 await page.click('[data-a="eventbattle"]');
 assert.match(await page.locator('.eventPage [role="status"]').innerText(),/Sync your cloud save/);
 assert.equal(await page.evaluate(()=>G),null,'cloud conflict blocks starting an event battle');
 await page.click(`[data-a="eventreward"][data-k="${cardKey}"]`);
 assert.match(await page.locator('.eventPage [role="status"]').innerText(),/Sync your cloud save/);
 assert.equal(await page.evaluate(key=>S.event.rewards.filter(k=>k===key).length,cardKey),0,'cloud conflict blocks redemption');
 await page.evaluate(()=>{AU=window.savedAuth;V.cloud=window.savedCloud});
 for(let i=0;i<3;i++)await page.click(`[data-a="eventreward"][data-k="${cardKey}"]`);
 assert(await page.locator(`[data-a="eventreward"][data-k="${cardKey}"]`).isDisabled(),'fourth event card is unavailable');
 assert.equal(await page.evaluate(key=>{const r=DelversEventCatalog.byId[S.event.id].rewards.find(r=>r.key===key);return S.col[r.name]},cardKey),3);
 await page.evaluate(()=>{for(let i=0;i<50;i++)EP.recordBattle(S.event,'cosmetic-'+i,'win');render()});
 const cosmeticKeys=await page.evaluate(()=>DelversEventCatalog.byId[S.event.id].rewards.filter(r=>['avatar','die','back','background','emote'].includes(r.kind)).map(r=>r.key));
 for(const key of cosmeticKeys)await page.click(`[data-a="eventreward"][data-k="${key}"]`);
 assert(await page.evaluate(()=>{
  const saved=clean(JSON.parse(localStorage.getItem(SAVE_KEY))),id='event-'+saved.event.id;
  return saved.cosmetics.avatars.includes(id)&&saved.avatar!==id&&saved.cosmetics.dice.includes(id)&&saved.cosmetics.die!==id&&
   saved.cosmetics.backs.includes(id)&&saved.cosmetics.back!==id&&saved.cosmetics.backgrounds.includes(id)&&saved.cosmetics.scene!==id&&
   saved.cosmetics.emotes.includes(id)&&saved.cosmetics.emotes.includes(id+'-encore');
 }),'redeemed cosmetics are owned but not auto-equipped');

 await page.evaluate(()=>{
  S=JSON.parse(window.eventSnapshot);V.v='events';newEventGame(S.event.id);V.intro=null;
  G.p.mp=100;G.b=Array(NT).fill(null);
  const c=mk(BN.Squire);G.p.hand.push(c);play('p',c,null,16);
  window.oldWeek=S.event.week;Date.now=()=>((window.oldWeek+1)*604800000)+1000;
  render();
 });
 assert.equal(await page.evaluate(()=>S.event.week),await page.evaluate(()=>window.oldWeek),'rollover does not reset an active battle');
 await page.evaluate(()=>{
  window.realSet=Storage.prototype.setItem;
  Storage.prototype.setItem=function(k,v){if(k===SAVE_KEY)throw new Error('test storage full');return window.realSet.call(this,k,v)};
  G.over='p';render();
 });
 assert(await page.locator('[data-a="eventsave"]').isVisible(),'failed battle result offers retry');
 assert.equal(await page.evaluate(()=>S.event.week),await page.evaluate(()=>window.oldWeek),'failed rollover save rolls back');
 await page.evaluate(()=>{Storage.prototype.setItem=window.realSet;delete window.realSet});
 await page.click('[data-a="eventsave"]');
 assert.deepEqual(await page.evaluate(()=>({week:S.event.week,play:S.event.progress.play,balance:EP.balance(S.event),recorded:G.eventRecorded})),{week:await page.evaluate(()=>window.oldWeek+1),play:1,balance:18,recorded:true});
 assert.match(await page.locator('#ov').innerText(),/new event after the weekly rotation/);
 await page.click('#ov [data-a="quit"]');
 assert.equal(await page.evaluate(()=>S.event.week),await page.evaluate(()=>window.oldWeek+1));
 await page.evaluate(()=>{Date.now=window.eventRealNow;S=JSON.parse(window.eventSnapshot);sv();render()});
 await page.evaluate(()=>{
  V.v='events';window.rotationBefore=JSON.stringify(S.event);window.oldWeek=S.event.week;
  window.savedAuth=AU;window.savedCloud=V.cloud;AU={uid:'rotation-test'};V.cloud={...V.cloud,ready:true,conf:{cs:JSON.parse(JSON.stringify(S))}};
  Date.now=()=>((window.oldWeek+1)*604800000)+1000;render();
 });
 assert.match(await page.locator('.eventPage, .sec').filter({hasText:'Events unavailable'}).innerText(),/Sync your cloud save/);
 assert.equal(await page.evaluate(()=>JSON.stringify(S.event)),await page.evaluate(()=>window.rotationBefore),'conflict preserves previous event');
 await page.evaluate(()=>{AU=window.savedAuth;V.cloud=window.savedCloud;render()});
 assert.equal(await page.evaluate(()=>S.event.week),await page.evaluate(()=>window.oldWeek+1),'menu advances after conflict is resolved');
 await page.evaluate(()=>{Date.now=window.eventRealNow;S=JSON.parse(window.eventSnapshot);sv();render()});
 await page.evaluate(()=>{
  newEventGame(S.event.id);V.intro=null;window.beforeConflict=JSON.stringify(S.event);
  window.savedAuth=AU;window.savedCloud=V.cloud;AU={uid:'event-test'};V.cloud={...V.cloud,ready:true,conf:{cs:JSON.parse(JSON.stringify(S))}};
  G.over='p';render();
 });
 assert.match(await page.locator('#ov').innerText(),/Sync your cloud save/);
 assert.equal(await page.evaluate(()=>JSON.stringify(S.event)),await page.evaluate(()=>window.beforeConflict),'cloud conflict does not record event result');
 await page.click('#ov [data-a="quit"]');
 assert.match(await page.locator('#ov').innerText(),/discard its tokens and mission progress/);
 assert(await page.evaluate(()=>G&&G.event&&!G.eventRecorded),'first leave attempt preserves the unsaved result');
 await page.evaluate(()=>{AU=window.savedAuth;V.cloud=window.savedCloud});
 await page.click('[data-a="eventsave"]');
 assert.equal(await page.evaluate(()=>EP.balance(S.event)),46,'retry records the result once after conflict resolves');
 assert.match(await page.locator('#ov [data-a="quit"]').innerText(),/Return to Events/);
 await page.click('#ov [data-a="quit"]');
 await page.evaluate(()=>{
  newEventGame(S.event.id);V.intro=null;window.beforeDiscard=JSON.stringify(S.event);
  window.savedAuth=AU;window.savedCloud=V.cloud;AU={uid:'event-test'};V.cloud={...V.cloud,ready:true,conf:{cs:JSON.parse(JSON.stringify(S))}};
  G.over='p';render();
 });
 await page.click('#ov [data-a="quit"]');
 await page.click('#ov [data-a="quit"]');
 assert.equal(await page.evaluate(()=>G),null,'confirmed leave discards the unsaved result');
 assert.equal(await page.evaluate(()=>JSON.stringify(S.event)),await page.evaluate(()=>window.beforeDiscard));
 await page.evaluate(()=>{AU=window.savedAuth;V.cloud=window.savedCloud;render()});
 await page.evaluate(()=>{
  newEventGame(S.event.id);V.intro=null;G.over='e';render();
  window.savedAuth=AU;window.savedCloud=V.cloud;AU={uid:'event-test'};V.cloud={...V.cloud,ready:true,conf:{cs:JSON.parse(JSON.stringify(S))}};
 });
 await page.click('#ov [data-a="retry"]');
 assert.match(await page.locator('#ov').innerText(),/Sync your cloud save/);
 await page.evaluate(()=>{AU=window.savedAuth;V.cloud=window.savedCloud;Date.now=()=>((S.event.week+1)*604800000)+1000});
 await page.click('#ov [data-a="retry"]');
 assert.match(await page.locator('#ov').innerText(),/event has rotated/);
 await page.evaluate(()=>{Date.now=window.eventRealNow});
 await page.click('#ov [data-a="quit"]');
 const cosmetic=await page.evaluate(()=>{
  const id='event-'+S.event.id,oldAvatar=S.avatar,oldGold=S.gold;
  const future=EP.clean(null,eventWeek()+1),loaded=clean({...S,event:future});
  const laterSavePreserved=loaded.event.week===future.week;
  V.v='profile';render();
  const hiddenAvatar=!document.querySelector(`[data-a="avatar"][data-k="${id}"]`);
  V.v='store';V.storeTab='cosmetics';render();
  const hiddenBackground=!document.querySelector(`[data-a="buycos"][data-k="background:${id}"]`);
  V.storeTab='sleeves';render();
  const hiddenBack=!document.querySelector(`[data-a="backequip"][data-k="${id}"]`);
  let backBlocked=false;try{DelversCardBacks.equip(S,id)}catch(e){backBlocked=/Unlock/.test(e.message)}
  const forged=document.createElement('button');forged.dataset.a='buycos';forged.dataset.k='background:'+id;document.getElementById('app').appendChild(forged);forged.click();
  const noFreePurchase=!S.cosmetics.backgrounds.includes(id)&&S.gold===oldGold;
  const forgedAvatar=document.createElement('button');forgedAvatar.dataset.a='avatar';forgedAvatar.dataset.k=id;document.getElementById('app').appendChild(forgedAvatar);forgedAvatar.click();
  return {laterSavePreserved,hiddenAvatar,hiddenBackground,hiddenBack,backBlocked,noFreePurchase,avatarBlocked:S.avatar===oldAvatar};
 });
 assert(Object.values(cosmetic).every(Boolean),JSON.stringify(cosmetic));
 assert.deepEqual(errors,[]);
 assert(result.balance>=0);
 console.log(`PASS event hub, 52-week rotation, 78 pack-excluded support cards, battle setup and reward redemption`);
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
