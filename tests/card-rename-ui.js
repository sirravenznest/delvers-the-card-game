const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const url=process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html';
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
 await page.goto(url);
 const expected=await page.evaluate(()=>{
  const save=freshSave(),pairs=[['Neris, Keeper of the Broken Seal','Neris, Sealkeeper'],['Sera, Warden of the Last Gate','Sera, Gate Warden']];
  save.deck=[];save.deckCopies=[];
  for(const [oldName,newName] of pairs){
   CF.add(save,newName,2);
   const list=save.copies[newName];
   list[0].unlocked.frame.push('gold');list[0].look.frame='gold';list[0].purchased=true;
   save.col[oldName]=save.col[newName];save.copies[oldName]=list;
   delete save.col[newName];delete save.copies[newName];
   save.deck.push(oldName,oldName);save.deckCopies.push(...list.map(c=>c.id));
  }
  save.builds=[{name:'Saved build',deck:[...save.deck],copyIds:[...save.deckCopies]}];
  save.lastPack={ids:[...save.deckCopies]};
  save.progression.passes['broken-wards'].xp=10000;
  save.progression.passes['broken-wards'].tiers=[100];
  save.progression.art['Sera, Warden of the Last Gate']=true;
  localStorage.setItem(SAVE_KEY,JSON.stringify(save));
  return save.deckCopies;
 });
 await page.reload();
 const migrated=await page.evaluate(()=>{
  const names=['Neris, Sealkeeper','Sera, Gate Warden'];
  return {
   deck:S.deck,ids:S.deckCopies,build:S.builds[0],receipt:S.lastPack,
   cards:names.map(name=>({count:S.col[name],copies:S.copies[name].map(c=>({id:c.id,frame:c.look.frame,protected:c.purchased}))})),
   art:CF.styled(S,names[1],S.copies[names[1]][0].id).look.art,
   oldPresent:['Neris, Keeper of the Broken Seal','Sera, Warden of the Last Gate'].some(n=>n in S.col||n in S.copies)
  };
 });
 assert.deepEqual(migrated.deck,['Neris, Sealkeeper','Neris, Sealkeeper','Sera, Gate Warden','Sera, Gate Warden']);
 assert.deepEqual(migrated.ids,expected);
 assert.deepEqual(migrated.build.deck,migrated.deck);assert.deepEqual(migrated.build.copyIds,expected);
 assert.deepEqual(migrated.receipt.ids,expected);
 assert.deepEqual(migrated.cards.map(c=>c.count),[2,2]);
 assert.deepEqual(migrated.cards.map(c=>c.copies[0].frame),['gold','gold']);
 assert(migrated.cards.every(c=>c.copies[0].protected));assert.equal(migrated.art,'beyond');assert(!migrated.oldPresent);
 assert.deepEqual(errors,[]);
 console.log('PASS renamed cards preserve collection copies, cosmetics, decks, pack receipts and alternate art');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
