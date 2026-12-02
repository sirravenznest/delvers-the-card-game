const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
let browser;
(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const page=await browser.newPage();
 await page.goto(process.env.DELVERS_URL||'http://127.0.0.1:8765/app/src/main/assets/index.html');
 const issues=await page.evaluate(async()=>{
  const issues=[],seen=new Map(),silhouettes=new Map(),newShapes=[];
  for(const c of [...ALL,
   ...['Red Dragon','Lich'].map(name=>({...BN[name],look:{art:'fearsome'}})),
   ...['Vhalra, the Breachwyrm','Sera, Warden of the Last Gate'].map(name=>({...BN[name],look:{art:'beyond'}}))
  ]){
   const identity=c.name+(c.look?.art?' ('+c.look.art+')':'');
   const svg=DelversArt.art(c,'unitSprite').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');
   const image=new Image();image.src='data:image/svg+xml,'+encodeURIComponent(svg);await image.decode();
   const canvas=document.createElement('canvas');canvas.width=96;canvas.height=76;
   const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0,96,76);
   const pixels=ctx.getImageData(0,0,96,76).data;let painted=0,clear=0;
   const pixel=(x,y)=>Array.from(pixels.slice((y*2*96+(x-8)*2)*4,(y*2*96+(x-8)*2)*4+4));
   if(c.name==='Flame Tongue'){
    const blade=pixel(32,14),flame=pixel(26,20);
    if(!(blade[0]>220&&blade[1]>220&&blade[2]>200&&flame[0]>200&&flame[1]>120&&flame[2]<150))issues.push('Flame Tongue needs a visible blade within its flames');
   }
   if(c.name==='Mithril Shirt'&&!(pixel(23,31)[3]>200&&pixel(32,33)[3]===0))issues.push('Mithril Shirt needs its distinct split hem');
   silhouettes.set(identity,Uint8Array.from({length:pixels.length/4},(_,i)=>pixels[i*4+3]>64?1:0));
   if(!c.look?.art){
    const small=document.createElement('canvas');small.width=64;small.height=40;
    const smallCtx=small.getContext('2d');smallCtx.drawImage(image,0,0,64,40);
    const rgba=smallCtx.getImageData(0,0,64,40).data;
    const mask=Uint8Array.from({length:rgba.length/4},(_,i)=>rgba[i*4+3]>64?1:0);
    for(const previous of newShapes){
     if(c.set!=='broken-wards'&&previous.set!=='broken-wards')continue;
     let different=0,union=0;
     for(let i=0;i<mask.length;i++){different+=mask[i]!==previous.mask[i];union+=mask[i]||previous.mask[i]}
     if(union&&different/union<.08)issues.push(identity+' and '+previous.name+' have nearly identical silhouettes');
    }
    newShapes.push({name:identity,set:c.set,mask});
   }
   for(let i=3;i<pixels.length;i+=4){if(pixels[i])painted++;else clear++}
   if(painted<100||clear<pixels.length/4*.3)issues.push(c.name+' missing sprite or transparent background');
   for(const [x,y] of [[0,0],[95,0],[0,75],[95,75]])if(pixels[(y*96+x)*4+3])issues.push(c.name+' opaque corner');
   const signature=canvas.toDataURL();
   if(seen.has(signature))issues.push(c.name+' identical pixels to '+seen.get(signature));
   seen.set(signature,identity);
  }
  for(const [a,b,minimum=.025] of [
   ['Giant Rat','Dire Wolf'],['Owlbear','Griffon'],['Pseudodragon','Wyvern'],['Wyvern','Red Dragon'],
   ['Dagger','Assassin Knife'],['Spear','Halberd'],['Rapier','Long Sword'],['Twin Axes','War Hammer'],
   ['Shield','Tower Shield'],['Buckler','Shield'],['Plate Armor','Warding Robes'],
   ['Fireball','Meteor Swarm'],['Cure Light Wounds','Mass Cure Wounds'],['Mana Potion','Potion of Healing'],
   ['Squire','Town Guard'],['Apprentice','Archmage'],['Hunter','Beastmaster'],
   ['Town Guard','Ashen Road Escort',.075],['Acolyte','Sister Cera, Last Candle',.05],
   ['Red Dragon','Red Dragon (fearsome)',.05],['Lich','Lich (fearsome)',.05],
   ['Ogre','Cyclops'],['Ring of Protection','Ring of Regeneration']
   ,['Vhalra, the Breachwyrm','Vhalra, the Breachwyrm (beyond)',.05],
   ['Sera, Warden of the Last Gate','Sera, Warden of the Last Gate (beyond)',.05]
  ]){
   const one=silhouettes.get(a),two=silhouettes.get(b);
   let different=0;for(let i=0;i<one.length;i++)if(one[i]!==two[i])different++;
   if(different/one.length<minimum)issues.push(a+' and '+b+' have nearly identical silhouettes');
  }
  return issues;
 });
 assert.deepEqual(issues,[]);
 console.log('PASS every card has distinct rendered foreground pixels and transparent battlefield corners');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close()});
