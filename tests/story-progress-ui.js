// Local fixtures verify persisted story outcomes and navigation without live services.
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
 await p.evaluate(()=>{S.sp='done';S.deck=STARTERS[0].list.slice();for(const n of S.deck)S.col[n]=Math.max(3,S.col[n]||0);sv()});
 const enter=async()=>{await p.locator('[data-a="nav"][data-v="duel"]:visible').first().click({force:true});const book=await p.evaluate(()=>S.prog<60?'first':'wards');await p.locator(`[data-a="openbook"][data-k="${book}"]`).click()};
 const visible=async (index,next=index)=>{
  assert.equal(await p.locator(`.bookPages [data-a="fight"][data-i="${index}"]`).count(),1,'book opens on encounter '+index+' '+JSON.stringify(await p.evaluate(()=>({prog:S.prog,chapter:V.chapter,page:V.bookPage,view:V.v,game:!!G,brief:V.brief,tutorial:V.menuTutorial}))));
  assert.equal(await p.locator('.storyContinue').getAttribute('data-i'),String(next));
 };
 // Check every saved campaign position, not only chapter starts.
 for(let progress=0;progress<120;progress++){
  await p.evaluate(progress=>{S.prog=progress;V.v='hub';render()},progress);await enter();await visible(progress);
 }
 // Revisiting and losing a fight remembers that encounter, not just the furthest unlock.
 await p.evaluate(()=>{S.prog=40;S.storyLast={};V.v='hub';render()});await enter();
 await p.evaluate(()=>{newGame(23,1);V.intro=null;G.over='e';render()});
 await p.click('#ov [data-a="quit"]');await visible(23,40);
 await p.reload();await p.click('[data-a="titlecontinue"]');await enter();await visible(23,40);
 await p.evaluate(()=>{newGame(0,1,true);G=null;V.v='duel';render()});
 assert.equal(await p.evaluate(()=>S.storyLast.first),23,'practice never changes the last story encounter');
 await p.evaluate(()=>{S.storyLast={};V.v='hub';render()});
 await p.evaluate(()=>{S.prog=17;S.stars={0:3,15:1,16:2};sv();V.v='hub';render()});
 await p.reload();await p.click('[data-a="titlecontinue"]');await enter();await visible(17);
 assert.equal(await p.locator('.bookPages [role="img"][aria-label="2 of 3 stars"]').count(),1,'saved two-star encounter is shown');
 await p.locator('[aria-label="Previous encounter page"]').click({force:true});
 assert.equal(await p.locator('.bookPages [data-i="17"]').count(),0,'manual browsing works');
 await p.evaluate(()=>render());
 assert.equal(await p.locator('.bookPages [data-i="17"]').count(),0,'background renders preserve manual browsing');
 await p.click('[data-a="booklibrary"]');await p.locator('[data-a="nav"][data-v="hub"]:visible').first().click({force:true});await enter();await visible(17);
 // Winning the final encounter of a chapter unlocks the next one but retains the last played page.
 await p.evaluate(()=>{S.prog=8;S.stars={};newGame(8,1);V.intro=null;G.over='p';render()});
 const persisted=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem(SAVE_KEY));return{prog:s.prog,stars:s.stars,gold:s.gold,packs:s.packs}});
 assert.equal(persisted.prog,9);assert.equal(persisted.stars[8],1);
 const once=await p.evaluate(()=>{for(let i=0;i<5;i++)render();return{gold:S.gold,packs:S.packs}});
 assert.deepEqual(once,{gold:persisted.gold,packs:persisted.packs},'result renders never repeat rewards');
 await p.click('#ov [data-a="quit"]');await visible(8,9);
 await p.reload();await p.click('[data-a="titlecontinue"]');await enter();await visible(8,9);
 assert.equal(await p.evaluate(()=>S.stars[8]),1,'star and chapter progress survive reload');
 await p.locator('.bookPages [data-a="fight"][data-i="8"]').click();
 assert.equal(await p.locator('[data-a="tier"][data-i="3"]').isDisabled(),true,'three stars stay locked until two stars are earned');
 assert.equal(await p.locator('[data-a="tier"][data-i="2"]').isEnabled(),true,'next star is unlocked after the first clear');
 await p.click('[data-a="back"]');
 // Upgrade a boss from one to three stars, never advancing the main story twice.
 for(const tier of [2,3]){
  await p.evaluate(tier=>{newGame(8,tier);V.intro=null;G.over='p';render()},tier);
  assert.equal(await p.evaluate(()=>S.prog),9);
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem(SAVE_KEY)).stars[8]),tier);
  const packs=await p.evaluate(()=>({...S.packs}));
  await p.click('#ov [data-a="quit"]');
  const row=p.locator('.bookPages .op').filter({has:p.locator('[data-a="fight"][data-i="8"]')});
  assert.equal(await row.locator(`[aria-label="${tier} of 3 stars"]`).count(),1,'book shows newly earned tier');
  await row.locator('[data-a="fight"]').click({force:true});
  assert((await p.locator(`[data-a="tier"][data-i="${tier}"]`).getAttribute('aria-label')).includes('cleared'));
  if(tier===2)assert((await p.locator('[data-a="tier"][data-i="3"]').getAttribute('aria-label')).includes('next challenge'));
  await p.click(`[data-a="tier"][data-i="${tier}"]`,{force:true});
  assert.equal(await p.locator(`[data-a="tier"][data-i="${tier}"]`).getAttribute('aria-pressed'),'true');
  assert((await p.locator('.storyBriefLayout').textContent()).includes(tier===2?'×1.35':'×1.75'),'tier text matches reward multipliers');
  await p.click('[data-a="begin"]',{force:true});await p.evaluate(()=>{V.intro=null;G.over='p';render()});
  assert.deepEqual(await p.evaluate(()=>({...S.packs})),packs,'repeating a cleared tier never awards another boss pack');
  await p.click('#ov [data-a="quit"]');
 }
 await p.reload();await p.click('[data-a="titlecontinue"]');await enter();
 assert.equal(await p.evaluate(()=>S.stars[8]),3,'three-star upgrade survives reload');
 const storage=await p.evaluate(()=>{
  const before=localStorage.getItem(SAVE_KEY),set=Storage.prototype.setItem;
  Storage.prototype.setItem=function(key,value){if(key===SAVE_KEY)throw new Error('test storage full');return set.call(this,key,value)};
  newGame(9,1);V.intro=null;G.over='p';render();
  const result={warning:V.saveMsg,unchanged:localStorage.getItem(SAVE_KEY)===before};
  Storage.prototype.setItem=set;sv();render();return result;
 });
 assert(storage.warning.includes('Progress could not be saved'),'failed story saves show an explicit error');
 assert(storage.unchanged,'failed writes never corrupt the previous save');
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem(SAVE_KEY)).prog),10,'retry persists the earned progression');
 // Arrange the next uncleared fight for the loss check.
 await p.evaluate(()=>{G=null;S.prog=9;delete S.stars[9];sv()});
 await p.evaluate(()=>{newGame(9,1);V.intro=null;G.over='e';render()});
 await p.click('#ov [data-a="quit"]');await visible(9);
 assert.equal(await p.evaluate(()=>S.stars[9]||0),0,'loss does not award a star');
 // Cloud adoption follows the restored campaign position rather than stale book state.
 await p.evaluate(()=>{
  AU={uid:'fixture',base:0};V.chapter=0;V.bookPage=0;
  const restored=clean({...S,prog:38,storyLast:{},stars:{37:3},ts:123});
  adopt(restored);AU=null;V.v='duel';render();
 });
 await visible(38);
 assert.equal(await p.locator('.bookPages [aria-label="3 of 3 stars"]').count(),1,'restored cloud stars render');
 await p.evaluate(()=>{S.prog=59;S.stars={58:2};newGame(59,1);V.intro=null;G.over='p';render()});
 await p.click('#ov [data-a="quit"]');
 await p.click('[data-a="booklibrary"]');await p.click('[data-a="openbook"][data-k="wards"]');
 await visible(60);
 await p.reload();await p.click('[data-a="titlecontinue"]');await enter();
 assert.equal(await p.evaluate(()=>S.prog),60);assert.equal(await p.evaluate(()=>S.stars[59]),1);
 await visible(60);
 await p.evaluate(()=>{S.prog=62;S.stars={};newGame(62,1);V.intro=null;G.over='p';render()});
 assert.equal(await p.evaluate(()=>S.packs.wards),1,'first new-story boss grants a Broken Wards pack');
 assert.match(await p.locator('#ov').innerText(),/Broken Wards Standard Pack/);
 await p.click('#ov [data-a="quit"]');await visible(62,63);
 await p.reload();await p.click('[data-a="titlecontinue"]');await enter();
 assert.equal(await p.evaluate(()=>S.packs.wards),1,'new-story pack survives reload');
 const originalFirstPacks=await p.evaluate(()=>({std:S.packs.std,t2:S.packs.t2,t3:S.packs.t3}));
 for(const [tier,key,label] of [[2,'wards2','Veteran'],[3,'wards3','Legendary']]){
  await p.evaluate(tier=>{newGame(62,tier);V.intro=null;G.over='e';render()},tier);
  assert.equal(await p.evaluate(key=>S.packs[key],key),0,'loss grants no pack');
  await p.click('#ov [data-a="quit"]');
  await p.evaluate(tier=>{newGame(62,tier);V.intro=null;G.over='p';render()},tier);
  assert.equal(await p.evaluate(key=>S.packs[key],key),1,'first higher-tier clear awards a second-set pack');
  assert.match(await p.locator('#ov').innerText(),new RegExp('Broken Wards .*'+label+' Pack'));
  assert.deepEqual(await p.evaluate(()=>({std:S.packs.std,t2:S.packs.t2,t3:S.packs.t3})),originalFirstPacks,'first-set pack inventory is unchanged');
  await p.click('#ov [data-a="quit"]');
  await p.evaluate(tier=>{newGame(62,tier);V.intro=null;G.over='p';render()},tier);
  assert.equal(await p.evaluate(key=>S.packs[key],key),1,'replays do not duplicate the reward');
  await p.click('#ov [data-a="quit"]');
 }
 await p.reload();await p.click('[data-a="titlecontinue"]');await enter();
 assert.deepEqual(await p.evaluate(()=>({wards:S.packs.wards,wards2:S.packs.wards2,wards3:S.packs.wards3})),{wards:1,wards2:1,wards3:1},'second-set pack tiers survive reload');
 const restoredPacks=await p.evaluate(()=>clean(JSON.parse(JSON.stringify(S))).packs);
 assert.deepEqual({wards:restoredPacks.wards,wards2:restoredPacks.wards2,wards3:restoredPacks.wards3},{wards:1,wards2:1,wards3:1},'cloud save normalization preserves second-set pack tiers');
 await p.evaluate(()=>{S.prog=119;S.stars={118:2};newGame(119,1);V.intro=null;G.over='p';render()});
 await p.click('#ov [data-a="quit"]');
 assert.equal(await p.locator('.storyComplete').count(),1);
 assert.equal(await p.locator('.bookPages [data-a="fight"][data-i="119"]').count(),1,'completed story opens on its ending');
 await p.reload();await p.click('[data-a="titlecontinue"]');await enter();
 assert.equal(await p.evaluate(()=>S.prog),120);assert.equal(await p.evaluate(()=>S.stars[119]),1);
 await p.evaluate(()=>{S.storyLast={first:8,wards:62};sv();V.v='hub';render()});
 await p.locator('[data-a="nav"][data-v="duel"]:visible').first().click({force:true});
 await p.click('[data-a="openbook"][data-k="first"]');
 assert.equal(await p.locator('.bookPages [data-a="fight"][data-i="8"]').count(),1,'first book remembers its own last fight');
 await p.click('[data-a="booklibrary"]');await p.click('[data-a="openbook"][data-k="wards"]');
 assert.equal(await p.locator('.bookPages [data-a="fight"][data-i="62"]').count(),1,'second book has its own last fight');
 await p.click('[data-a="bookindex"]');
 assert.match(await p.locator('.indexEntry[aria-current="location"]').textContent(),/Last played/);
 await p.reload();await p.click('[data-a="titlecontinue"]');await enter();
 assert.equal(await p.locator('.bookPages [data-a="fight"][data-i="62"]').count(),1,'second book position survives reload');
 const matrix=await p.evaluate(()=>{
  const saved=JSON.stringify(S),originalRender=render,issues=[];
  try{
   render=()=>{};
   for(let i=60;i<CAMP.length;i++){
    S.prog=i;S.stars={};S.packs={std:0,t2:0,t3:0,wards:0,wards2:0,wards3:0};
    for(let tier=1;tier<=3;tier++){
     newGame(i,tier);G.over='p';finish();
     const expected=CAMP[i][12]?1:0,key=tier===1?'wards':'wards'+tier;
     if(S.packs[key]!==expected||S.packs.std||S.packs.t2||S.packs.t3)issues.push(`${i+1}/${tier}`);
    }
   }
  }finally{S=JSON.parse(saved);G=null;render=originalRender;sv()}
  return issues;
 });
 assert.deepEqual(matrix,[],'every second-book boss awards only its matching second-set pack; skirmishes award no packs');
 assert.deepEqual(errors,[]);await browser.close();
 console.log('PASS all 120 resume positions, old-save continuation, set packs, stars, repeat rewards and cloud adoption');
})().catch(async e=>{console.error(e);if(browser)await browser.close();process.exitCode=1});
