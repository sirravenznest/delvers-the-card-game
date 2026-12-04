const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html';
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:568,height:320},hasTouch:true}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(url);await page.locator('.titleActions .pri').click();await page.click('[data-a="tutskipmenu"]');await page.mouse.move(0,0);
 await page.evaluate(()=>{const old=JSON.parse(JSON.stringify(S));delete old.progression;old.gold=777;old.sp='done';old.tutorialMenus.stage='done';localStorage.setItem(SAVE_KEY,JSON.stringify(old))});
 await page.reload();await page.click('[data-a="titlecontinue"]');
 await page.click('.homeHero [data-a="nav"][data-v="season"]');
 assert(await page.locator('#seasonPass').isVisible(),'season pass opens directly from the main menu');
 assert.equal(await page.locator('#seasonPass').getAttribute('data-theme'),'broken-wards');
 const wardsBanner=await page.locator('.seasonBanner').evaluate(el=>({background:getComputedStyle(el).backgroundImage,art:el.querySelector('svg').innerHTML}));
 await page.click('[data-a="passview"][data-k="emberheart"]');
 assert.equal(await page.locator('#seasonPass').getAttribute('data-theme'),'emberheart');
 assert.equal(await page.locator('.seasonShowcase .emoteArt').count(),3,'first pass previews its three exclusive emotes');
 const emberBanner=await page.locator('.seasonBanner').evaluate(el=>({background:getComputedStyle(el).backgroundImage,art:el.querySelector('svg').innerHTML}));
 assert.notEqual(wardsBanner.background,emberBanner.background,'each pass has its own palette');
 assert.notEqual(wardsBanner.art,emberBanner.art,'each pass has its own illustration');
 await page.click('[data-a="seasonmissions"]');
 assert.match(await page.locator('#seasonMissions').innerText(),/Emberheart/,'pass shortcut opens the selected pass missions');
 await page.click('.nav [data-a="nav"][data-v="season"]');
 await page.click('[data-a="passview"][data-k="broken-wards"]');
 assert.equal(await page.locator('.seasonShowcase .emoteArt').count(),3,'second pass previews its three exclusive emotes');
 await page.evaluate(()=>{window.passFixture=JSON.stringify(S);const t=S.progression.passes[DP.CURRENT];t.xp=350;t.tiers=[1];V.passPage=0;render()});
 for(const [width,height] of [[568,320],[844,390],[320,568]]){
  await page.setViewportSize({width,height});
  const layout=await page.evaluate(()=>{
   document.querySelector('#app').scrollTop=0;
   const rect=s=>document.querySelector(s).getBoundingClientRect();
   const progress=rect('.seasonProgress'),button=rect('.seasonTier .btn'),banner=rect('.seasonBanner');
   const clipped=[...document.querySelectorAll('.seasonReward small')].some(el=>el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1);
   return {visible:progress.top>=0&&button.bottom<=innerHeight+.5&&banner.top>=0,clipped};
  });
  assert(layout.visible&&!layout.clipped,`pass progress and a full reward are visible at ${width}x${height}`);
 }
 await page.setViewportSize({width:568,height:320});
 assert.equal(await page.locator('.seasonTier.claimed[data-tier="1"]').count(),1);
 assert.equal(await page.locator('.seasonTier.claimable[data-tier="2"]').count(),1);
 assert.equal(await page.locator('.seasonTier.locked[data-tier="4"]').count(),1);
 assert.match(await page.locator('.seasonProgress').innerText(),/50\/100 XP toward tier 4/);
 assert.match(await page.locator('.seasonProgress .pb s').getAttribute('style'),/width:\s*50%/,'progress bar reflects XP toward the next tier');
 assert.match(await page.locator('[data-a="passpage"][data-k="0"]').getAttribute('aria-label'),/rewards ready/);
 assert(await page.locator('.seasonTier[data-tier="1"] .seasonRewardArt svg').count(),'currency has a visual reward icon');
 await page.locator('.seasonTrack').evaluate(el=>el.scrollLeft=el.scrollWidth);
 const scrolled=await page.locator('.seasonTrack').evaluate(el=>el.scrollLeft);
 await page.evaluate(()=>{document.querySelector('[data-a="seasonclaim"][data-k="2"]').click()});
 assert.equal(await page.locator('.seasonTrack').evaluate(el=>el.scrollLeft),scrolled,'claiming preserves the reward track position');
 assert.equal(await page.locator('.seasonTier.claimed[data-tier="2"]').count(),1);
 await page.click('[data-a="passpage"][data-k="1"]');
 assert.equal(await page.locator('.seasonTrack').evaluate(el=>el.scrollLeft),0,'changing range returns to its first reward');
 await page.evaluate(()=>{const t=S.progression.passes[DP.CURRENT];t.xp=2500;t.tiers=Array.from({length:14},(_,i)=>i+1);V.passPage=null;render()});
 assert.equal(await page.locator('.seasonTier').first().getAttribute('data-tier'),'11','the first unclaimed earned reward chooses the initial range');
 await page.evaluate(()=>{const t=S.progression.passes[DP.CURRENT];t.xp=1100;t.tiers=Array.from({length:9},(_,i)=>i+1);V.passPage=null;render();const el=document.querySelector('.seasonTrack');el.scrollLeft=el.scrollWidth;document.querySelector('[data-a="seasonclaim"][data-k="10"]').click()});
 assert.equal(await page.locator('.seasonTier').first().getAttribute('data-tier'),'11');
 assert.equal(await page.locator('.seasonTrack').evaluate(el=>el.scrollLeft),0,'an automatic range change starts at its first reward');
 await page.evaluate(()=>{S=JSON.parse(window.passFixture);delete window.passFixture;V.passPage=null;sv();render()});
 assert.equal(await page.locator('.nav [data-v="season"]').getAttribute('aria-selected'),'true');
 await page.click('.homeLink');
 await page.click('.homeHero [data-a="nav"][data-v="missions"]');
 await page.click('[data-a="missiontab"][data-k="season"]');
 assert(await page.locator('#seasonMissions').isVisible(),'seasonal missions are in Missions');
 assert.equal(await page.locator('[data-a="missionpass"]').count(),2);
 await page.click('[data-a="missionpass"][data-k="emberheart"]');
 assert.match(await page.locator('#seasonMissions').innerText(),/Emberheart/);
 await page.click('[data-a="missiontab"][data-k="starter"]');
 assert.equal(await page.locator('#starterMissions [data-a="starterclaim"]').count(),15);
 assert.equal(await page.evaluate(()=>S.gold),777,'migration preserves existing currency');
 assert.equal(await page.locator('#starterMissions [data-a="starterclaim"]:enabled').count(),0);
 assert.equal(await page.evaluate(()=>S.cosmetics.avatars.includes('oathkeeper')),false);
 const ordering=await page.evaluate(()=>{
  const saved=JSON.stringify(S),host=document.createElement('div'),ids=(html,selector)=>{host.innerHTML=html;return [...host.querySelectorAll(selector)].map(e=>e.dataset.id||e.dataset.k)};
  const stable=(items,ready)=>items.filter(ready).concat(items.filter(m=>!ready(m)));
  S.ms=cleanM(null);const ms=msnSync();
  for(const [w,list] of [['d',MD],['w',MW]]){ms[w].p[list[1][0]]=list[1][2];ms[w].p[list[2][0]]=list[2][2];ms[w].c[list[2][0]]=1}
  const recurring=recurringMissionsHTML(),result={};
  for(const [w,list] of [['d',MD],['w',MW]]){
   result[w]=ids(recurring,`[data-a="mclaim"][data-w="${w}"]`);
   result[w+'Expected']=stable([...list.map(m=>m[0]),'all'],id=>id===list[1][0]);
   for(const m of list)ms[w].c[m[0]]=1;
  }
  result.all=ids(recurringMissionsHTML(),'[data-a="mclaim"][data-w="d"]')[0];
  const starter=S.progression.starter;starter.p[DP.STARTER[1].id]=DP.STARTER[1].target;starter.p[DP.STARTER[3].id]=DP.STARTER[3].target;starter.c=[DP.STARTER[3].id];
  result.starter=ids(starterMissionsHTML(),'[data-a="starterclaim"]');
  result.starterExpected=stable(DP.STARTER,m=>progressionMissionReady(m,starter)).map(m=>m.id);
  const def=DP.pass(DP.CURRENT),track=S.progression.passes[def.id];track.p[def.missions[1].id]=def.missions[1].target;track.p[def.missions[3].id]=def.missions[3].target;track.c=[def.missions[3].id];
  V.missionPass=def.id;V.missionTab='season';
  result.season=ids(missionsHTML(),'[data-a="seasonmission"]');
  result.seasonExpected=stable(def.missions,m=>progressionMissionReady(m,track)).map(m=>m.id);
  S.event=EP.clean(null,eventWeek());const event=S.event;
  event.progress.win=1;event.progress.play=20;event.missions=['play-20'];
  result.event=ids(eventMissionsHTML(),'[data-a="eventmission"]');
  result.eventExpected=stable(EP.MISSIONS,m=>event.progress[m.event]>=m.target&&!event.missions.includes(m.id)).map(m=>m.id);
  S=JSON.parse(saved);V.missionTab='starter';V.missionPass=null;render();return result;
 });
 for(const name of ['d','w','starter','season','event'])assert.deepEqual(ordering[name],ordering[name+'Expected'],name+' missions keep stable claimable-first order');
 assert.equal(ordering.all,'all','claimable complete-all bonus moves to the top');
 const events=await page.evaluate(()=>{
  newGame(0,1);V.intro=null;G.ev=[];G.b=Array(NT).fill(null);G.p.mp=10;G.p.hand=[];
  const u=mk(BN.Squire);play('p',u,null,16);
  play('p',mk(BN.Dagger),{side:'p',c:u});
  play('p',mk(BN['Magic Missile']),{side:'e',c:null});
  G.over='p';render();const xp=S.progression.passes[DP.CURRENT].xp;
  for(let i=0;i<5;i++)render();
  const result={xp,after:S.progression.passes[DP.CURRENT].xp,starter:JSON.parse(JSON.stringify(S.progression.starter.p))};
  G=null;V.v='missions';V.missionTab='starter';render();return result;
 });
 assert.equal(events.xp,50);assert.equal(events.after,50,'rerenders do not duplicate battle XP');
 assert.equal(events.starter['play-5'],3);assert.equal(events.starter['creature-10'],1);
 assert.equal(events.starter['spell-5'],1);assert.equal(events.starter['gear-5'],1);
 const cloud=await page.evaluate(()=>{
  const auth=AU,cloud=V.cloud,before=JSON.stringify(S),results=[];
  try{
   AU={uid:'progression-test'};V.cloud={...cloud,ready:false,conf:null};
   results.push(progressionAction(()=>DP.claimStarter(S,'fight-1')));
   V.cloud.ready=true;V.cloud.conf={};
   results.push(progressionAction(()=>DP.claimStarter(S,'fight-1')));
   return {configured:cloudOn(),results,unchanged:before===JSON.stringify(S),message:V.progressMsg};
  }finally{AU=auth;V.cloud=cloud}
 });
 assert(cloud.configured);assert.deepEqual(cloud.results,[false,false]);assert(cloud.unchanged);
 assert.match(cloud.message,/Sync your cloud save/);
 const gold=await page.evaluate(()=>S.gold);
 await page.click('[data-a="starterclaim"][data-k="fight-1"]');
 assert.equal(await page.evaluate(()=>S.gold),gold+100);
 assert.equal(await page.locator('[data-a="starterclaim"][data-k="fight-1"]').innerText(),'Claimed');
 await page.evaluate(()=>{window.realSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k===SAVE_KEY)throw new Error('test storage full');return window.realSet.call(this,k,v)}});
 await page.click('[data-a="starterclaim"][data-k="win-1"]');
 assert.equal(await page.evaluate(()=>S.gold),gold+100,'failed claims roll back currency and claim markers');
 assert.equal(await page.evaluate(()=>S.progression.starter.c.includes('win-1')),false);
 assert.match(await page.locator('#app p[role="status"]').first().innerText(),/not saved/);
 await page.evaluate(()=>{Storage.prototype.setItem=window.realSet;delete window.realSet});
 await page.click('[data-a="starterclaim"][data-k="win-1"]');
 assert.equal(await page.evaluate(()=>S.gold),gold+200);
 await page.reload();await page.click('[data-a="titlecontinue"]');
 assert.equal(await page.evaluate(()=>S.progression.starter.c.length),2,'claims survive reload');
 const pack=await page.evaluate(()=>{
  S.packs.std++;const before=S.progression.starter.p['open-1'],season=S.progression.passes[DP.CURRENT].p['open-3'];
  const opened=openPacks(1);V.pk=null;V.rev=[];return {opened,before,after:S.progression.starter.p['open-1'],seasonBefore:season,seasonAfter:S.progression.passes[DP.CURRENT].p['open-3']};
 });
 assert(pack.opened);assert.equal(pack.after,pack.before+1);assert.equal(pack.seasonAfter,pack.seasonBefore+1,'real pack opening progresses both tracks');
 await page.click('.homeHero [data-a="nav"][data-v="season"]');
 await page.evaluate(()=>{S.progression.passes[DP.CURRENT].xp=1999;V.passPage=1;render()});
 assert(await page.locator('[data-a="seasonclaim"][data-k="20"]').isDisabled(),'tier 20 requires all 2000 XP');
 await page.evaluate(()=>{S.progression.passes[DP.CURRENT].xp=10000;sv();render()});
 await page.click('[data-a="passpage"][data-k="2"]');
 assert.match(await page.locator('.seasonTier[data-tier="25"]').innerText(),/Repaired seal emote/);
 assert.equal(await page.evaluate(()=>ownsEmote('wards-seal')),false,'XP alone does not grant an unclaimed emote');
 await page.click('[data-a="passpage"][data-k="0"]');
 await page.evaluate(()=>{window.realSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k===SAVE_KEY)throw new Error('test storage full');return window.realSet.call(this,k,v)}});
 await page.click('[data-a="seasonclaim"][data-k="1"]');
 assert.match(await page.locator('#app p[role="status"]').first().innerText(),/not saved/);
 assert.equal(await page.evaluate(()=>S.progression.passes[DP.CURRENT].tiers.includes(1)),false,'season claim rolls back on save failure');
 await page.evaluate(()=>{Storage.prototype.setItem=window.realSet;delete window.realSet});
 const before=await page.evaluate(()=>({gold:S.gold,dust:S.dust,packs:{...S.packs}})),seen=[];
 for(let i=0;i<10;i++){
  await page.click(`[data-a="passpage"][data-k="${i}"]`);
  seen.push(...await page.locator('.seasonTier').evaluateAll(rows=>rows.map(r=>Number(r.dataset.tier))));
  for(const k of await page.locator('[data-a="seasonclaim"]:enabled').evaluateAll(buttons=>buttons.map(b=>b.dataset.k)))await page.click(`[data-a="seasonclaim"][data-k="${k}"]`);
 }
 assert.deepEqual(seen,Array.from({length:100},(_,i)=>i+1),'all 100 tiers are accessible');
 const claimed=await page.evaluate(()=>({tiers:S.progression.passes[DP.CURRENT].tiers.length,gold:S.gold,dust:S.dust,packs:S.packs,rewards:DP.pass(DP.CURRENT).rewards,cosmetics:S.cosmetics}));
 assert.equal(claimed.tiers,100);
 assert.equal(claimed.gold-before.gold,claimed.rewards.filter(r=>r.kind==='gold').reduce((n,r)=>n+r.amount,0));
 assert.equal(claimed.dust-before.dust,claimed.rewards.filter(r=>r.kind==='dust').reduce((n,r)=>n+r.amount,0));
 for(const id of ['std','t2','t3','wards','wards2','wards3'])assert.equal(claimed.packs[id]-before.packs[id],claimed.rewards.filter(r=>r.kind==='pack'&&r.id===id).reduce((n,r)=>n+r.amount,0));
 assert(claimed.rewards.filter(r=>r.kind==='pack').every(r=>['wards','wards2','wards3'].includes(r.id)),'Broken Wards pass awards only its own set');
 assert(claimed.cosmetics.dice.includes('riftlight')&&claimed.cosmetics.backs.includes('broken-wards')&&claimed.cosmetics.avatars.includes('riftwarden'));
 for(const name of ['Vhalra, the Breachwyrm','Sera, Gate Warden']){
  await page.evaluate(name=>{CF.add(S,name,1);V.v='cards';V.copyName=name;V.copyId=S.copies[name][0].id;render()},name);
  await page.click('[data-a="cardart"][data-k="alternate"]');
  assert.equal(await page.evaluate(name=>CF.styled(S,name).look.art,name),'beyond');
  await page.click('[data-a="copyclose"]');
 }
 await page.evaluate(()=>{V.v='store';V.storeTab='dice';render()});
 await page.click('[data-a="dieequip"][data-k="riftlight"]');
 assert.equal(await page.evaluate(()=>S.cosmetics.die),'riftlight');
 await page.evaluate(()=>{V.storeTab='sleeves';render()});
 await page.click('[data-a="backequip"][data-k="broken-wards"]');
 await page.evaluate(()=>{V.v='profile';render()});
 await page.click('[data-a="avatar"][data-k="riftwarden"]');
 assert.equal(await page.evaluate(()=>S.avatar),'riftwarden');
 await page.reload();await page.click('[data-a="titlecontinue"]');
 assert(await page.evaluate(()=>S.cosmetics.die==='riftlight'&&S.cosmetics.back==='broken-wards'&&S.avatar==='riftwarden'&&S.progression.art['Vhalra, the Breachwyrm']&&S.progression.art['Sera, Gate Warden']));
 assert(await page.evaluate(()=>['wards-seal','wards-sprout','wards-gate'].every(ownsEmote)),'claimed pass emotes survive reload');
 await page.evaluate(()=>{S.cosmetics.emotes.push('oath-lantern');S.cosmetics.emoteEq=[...eqEmotes().slice(0,5),'wards-seal'];newGame(0,1);V.intro=null;render()});
 await page.click('[data-a="emotetoggle"]');
 assert.equal(await page.locator('[data-a="emotesend"][data-k="oath-lantern"]').count(),0,'a saved ID does not bypass the season claim');
 assert.equal(await page.locator('[data-a="emotesend"][data-k="wards-seal"]').count(),1);
 await page.click('[data-a="emotesend"][data-k="wards-seal"]');
 assert.match(await page.locator('.emoteBubble.p').innerText(),/wards hold together/);
 await page.evaluate(()=>{G=null;V.v='hub';render()});
 await page.evaluate(()=>{
  for(const event of ['fight','win','play','open','creature','spell','gear'])DP.record(S,event,1000);
  for(const m of DP.STARTER)if(!S.progression.starter.c.includes(m.id))DP.claimStarter(S,m.id);
  sv();S=clean(JSON.parse(localStorage.getItem(SAVE_KEY)));V.v='missions';V.missionTab='starter';render();
 });
 assert.match(await page.locator('#starterMissions').innerText(),/Completed forever/);
 assert.equal(await page.locator('#starterMissions [data-a="starterclaim"]').count(),0);
 const archive=await page.evaluate(()=>{
  const old={...DP.pass(DP.CURRENT),id:'archive-fixture',name:'Archived fixture'};DP.PASSES.push(old);
  S.progression=DP.clean(S.progression);DP.select(S,old.id);
  const previous=S.progression.passes[DP.CURRENT].xp;msnAdd('fight',1);
  V.v='season';V.passView=old.id;render();
  return {previous,current:S.progression.passes[DP.CURRENT].xp,archived:S.progression.passes[old.id].xp};
 });
 assert.equal(archive.current,archive.previous);assert.equal(archive.archived,25);
 assert.match(await page.locator('#seasonPass').innerText(),/Archived/);
 await page.click('[data-a="passview"][data-k="emberheart"]');
 await page.click('[data-a="passselect"][data-k="emberheart"]');
 assert.equal(await page.evaluate(()=>S.progression.active),'emberheart');
 await page.evaluate(()=>{DP.PASSES.pop();S.progression=DP.clean(S.progression);sv()});
 for(const [width,height]of [[568,320],[844,390],[1024,600],[1280,720]]){
  await page.setViewportSize({width,height});
  await page.click('.nav [data-a="nav"][data-v="missions"]');
  for(const tab of ['starter','recurring']){
   await page.click(`[data-a="missiontab"][data-k="${tab}"]`);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal page overflow '+width+' '+tab);
  }
  await page.click('.nav [data-a="nav"][data-v="season"]');
  assert(await page.locator('#seasonPass').isVisible());
  for(const id of ['emberheart','broken-wards']){
   await page.click(`[data-a="passview"][data-k="${id}"]`);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal page overflow '+width+' '+id+' season');
   assert(await page.locator('.seasonBanner svg').isVisible(),'season artwork is visible at '+width);
  }
 }
 await page.evaluate(()=>{window.savedProgress=S.progression;window.savedMissions=S.ms;S.progression=DP.clean(null);S.ms=cleanM(null);S.progression.passes[DP.CURRENT].xp=100;V.v='hub';render()});
 assert.match(await page.locator('.homeHero [data-v="season"] strong').innerText(),/●/);
 assert.doesNotMatch(await page.locator('.homeHero [data-v="missions"] strong').innerText(),/●/);
 await page.click('.homeHero [data-v="season"]');
 assert.equal(await page.locator('.nav [data-v="season"] .dot').count(),1);
 assert.equal(await page.locator('.nav [data-v="missions"] .dot').count(),0);
 await page.evaluate(()=>{S.progression.passes[DP.CURRENT].xp=0;S.progression.starter.p['fight-1']=1;V.v='hub';render()});
 assert.match(await page.locator('.homeHero [data-v="missions"] strong').innerText(),/●/);
 assert.doesNotMatch(await page.locator('.homeHero [data-v="season"] strong').innerText(),/●/);
 await page.evaluate(()=>{S.progression=window.savedProgress;S.ms=window.savedMissions;delete window.savedProgress;delete window.savedMissions});
 const tutorial=await page.evaluate(()=>{
  const before=JSON.stringify(S.progression);startPractice();
  const u=mk(BN.Squire);G.p.hand=[u];G.b=Array(NT).fill(null);G.p.mp=10;play('p',u,null,16);G.over='p';render();
  return before===JSON.stringify(S.progression);
 });
 assert(tutorial,'practice does not earn starter or season progress');
 assert.deepEqual(errors,[]);
 console.log('PASS existing saves, real battle progression, 100 tier claims, 1500 permanent gold, failed writes, reload, cosmetics, alternate art, archive selection and responsive missions');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
