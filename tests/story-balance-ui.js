const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html';
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:568,height:320}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(url);await page.locator('.titleActions .pri').click();await page.click('[data-a="tutskipmenu"]');
 const result=await page.evaluate(()=>{
  const problems=[],snapshot=JSON.stringify({gold:S.gold,stars:S.stars,packs:S.packs,storyLast:S.storyLast});
  S.prog=-1;render=()=>{};
  for(let i=0;i<CAMP.length;i++){
   let previousHealth=0,previousRarity=0;
   for(let tier=1;tier<=3;tier++){
    V.brief=i;V.tier=tier;
    const expected=campaignHealth(CAMP[i],tier),html=briefHTML();
    if(!html.includes('❤ '+expected+' ·'))problems.push(`${i+1}/${tier}: incorrect briefing health`);
    newGame(i,tier);
    const cards=[...G.e.deck,...G.e.hand],counts={c:0,s:0,i:0};
    for(const card of cards)counts[card.t]++;
    if(G.e.mx!==expected||G.e.hp!==expected)problems.push(`${i+1}/${tier}: incorrect enemy health`);
    if(G.e.max!==(G.turn==='e'?1:0))problems.push(`${i+1}/${tier}: enemy received bonus starting mana`);
    if(cards.length!==30||counts.c!==20||counts.s!==7||counts.i!==3)problems.push(`${i+1}/${tier}: unexpected enemy deck`);
    if(cards.some(c=>c.rar>campaignRarity(i,tier)))problems.push(`${i+1}/${tier}: enemy rarity exceeded`);
    if([71,75,107,113,119].includes(i)&&cards.some(c=>c.rar>1))problems.push(`${i+1}/${tier}: difficult encounter deck exceeds its adjusted rarity`);
    if(i===46&&cards.some(c=>c.rar>tier-1))problems.push(`${i+1}/${tier}: difficult encounter deck exceeds its adjusted rarity`);
    if(i===75&&G.opp.lvl!==tier)problems.push(`${i+1}/${tier}: difficult encounter AI exceeds its adjusted level`);
    if(expected<previousHealth||campaignRarity(i,tier)<previousRarity)problems.push(`${i+1}/${tier}: tiers are not ordered`);
    previousHealth=expected;previousRarity=campaignRarity(i,tier);
   }
  }
  return {problems,preserved:snapshot===JSON.stringify({gold:S.gold,stars:S.stars,packs:S.packs,storyLast:S.storyLast})};
 });
 assert.deepEqual(result.problems,[]);
 assert(result.preserved,'setting up story battles does not grant rewards or change story progress');
 assert.deepEqual(errors,[]);
 console.log('PASS 120 story encounters and three tiers: enemy setup, briefing health, deck mix, rarity and rewards');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
