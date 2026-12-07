const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');const assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:900,height:500}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{localStorage.delvers_mute='1';localStorage.delvers_consent='2026-11-09'});
await p.goto('http://localhost:8765/app/src/main/assets/index.html');await p.waitForTimeout(600);
await p.locator('.titleActions .pri').click();await p.click('[data-a="tutskipmenu"]');
const r=await p.evaluate(async()=>{
 const o={};
 S.cosmetics.dice.push('emberheart');S.cosmetics.backs=[...new Set(S.cosmetics.backs)];
 S.deck=ALL.filter(c=>c.t=='c').slice(0,20).map(c=>c.name);S.deckCopies=[];CF.normalize(S);
 S.builds=[{name:'A',deck:S.deck.slice(),copyIds:S.deckCopies.slice()},{name:'B',deck:ALL.filter(c=>c.t=='c').slice(20,40).map(c=>c.name),copyIds:[]}];
 o.profileOff=cosFor(S.builds[0]).die;
 S.deckCos=true;S.builds[0].cos={die:'emberheart'};
 o.deckOn=cosFor(S.builds[0]).die;o.fallback=cosFor(S.builds[1]).die;
 S.builds[1].cos={die:'nope'};o.invalid=cosFor(S.builds[1]).die;
 const clean=JSON.parse(JSON.stringify(S));o.keep=clean.builds[0].cos;
 V.v='store';V.storeTab='dice';render();o.storeEquip=document.querySelectorAll('[data-a="dieequip"],[data-a="backequip"]').length;
 V.storeTab='sleeves';render();o.storeEquip+=document.querySelectorAll('[data-a="dieequip"],[data-a="backequip"]').length;o.storeBuy=document.querySelectorAll('.op .badge,[data-a="backbuy"]').length;
 V.v='profile';render();o.toggle=!!document.querySelector('[data-a="deckcos"]:checked');
 return o});
assert.equal(r.profileOff,'classic');assert.equal(r.deckOn,'emberheart');assert.equal(r.fallback,'classic','deck without settings falls back to profile');
assert.equal(r.invalid,'classic','invalid deck die is ignored');assert.deepEqual(r.keep,{die:'emberheart'});
assert.equal(r.storeEquip,0,'store has no Equip buttons');assert.ok(r.storeBuy>0,'store still lists items');assert.ok(r.toggle,'profile shows the deck-settings checkbox');
// deck screen writes to the selected deck only when deck settings are on
await p.evaluate(()=>{S.sp='done';S.tutorialMenus.stage='done';V.v='deck';V.dh=true;V.dk=1;render()});
await p.click('[data-a="dcos"][data-k="die"]');await p.click('[data-a="dcset"][data-t="die"][data-k="emberheart"]');
const w=await p.evaluate(()=>({b1:S.builds[1].cos,b0:S.builds[0].cos,profile:S.cosmetics.die}));
assert.equal(w.b1.die,'emberheart');assert.equal(w.profile,'classic','profile die untouched');
// the Deck screen edits the deck even with the checkbox off, and the Profile never edits decks
await p.evaluate(()=>{S.deckCos=false;V.v='profile';render()});
await p.click('[data-a="dieequip"][data-k="emberheart"]');
const w2=await p.evaluate(()=>({b1:S.builds[1].cos,b0:S.builds[0].cos,profile:S.cosmetics.die,inBattle:cosFor(S.builds[1]).die}));
assert.equal(w2.profile,'emberheart');assert.deepEqual(w2.b0,{die:'emberheart'});assert.equal(w2.inBattle,'emberheart');
await p.evaluate(()=>{S.cosmetics.die='classic';S.deckCos=false});assert.equal(await p.evaluate(()=>cosFor(S.builds[1]).die),'classic','checkbox off: profile used in battle');
await p.evaluate(()=>{S.deckCos=true});assert.equal(await p.evaluate(()=>cosFor(S.builds[1]).die),'emberheart','checkbox on: deck used in battle');
assert.deepEqual(errs,[]);await b.close();console.log('deck-cosmetics-ui ok')})().catch(e=>{console.error(e);process.exit(1)});
