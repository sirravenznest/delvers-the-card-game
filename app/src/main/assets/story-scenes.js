(function(root){
'use strict';
const Epic=typeof module!=='undefined'&&module.exports?require('./epic-art.js'):root.DelversEpicArt;
// Locations follow the story's forty opponents, not their card decks.
const P={
 gate:`<path d="M296 292V125q0-110 184-110t184 110v167h-30V125q0-80-154-80t-154 80v167Z" fill="#22252c" stroke="#92816c" stroke-width="8"/><path d="M360 292V137q0-65 120-65t120 65v155" fill="#111923" stroke="#c5a577" stroke-width="4"/><path d="M480 74v218m-80-154h160" stroke="#9e8d70" stroke-width="5"/>`,
 ruins:`<path d="M160 300V128h70v172m500 0V98h70v202M132 130h125M704 100h122" fill="#27262b" stroke="#817567" stroke-width="8"/><path d="M180 161h29m-29 36h29m540-60h27m-27 40h27" stroke="#bca789" stroke-width="4"/>`,
 spires:`<path d="M200 300V150l40-70 40 70v150m400 0V130l40-75 40 75v170M390 300V105l90-85 90 85v195" fill="#171928" stroke="#6c6271" stroke-width="6"/><path d="M470 55h20v48h-20Zm-240 70h20v30h-20Zm480-18h20v30h-20Z" fill="#d0a977" opacity=".7"/>`,
 trees:`<g fill="#101d1c" stroke="#34483a" stroke-width="4"><path d="M85 310V135L15 205 70 95 120 30l55 75-45-24 75 125-80-70v174Z"/><path d="M835 310V135l-70 70 55-110 50-65 55 75-45-24 75 125-80-70v174Z"/><path d="M235 310V175l-65 50 62-120 36-45 38 55-27-12 60 120-65-48v135ZM680 310V170l-65 50 60-120 38-45 38 55-27-12 60 120-65-48v140Z"/></g>`,
 cavern:`<path d="M0 0h960v82L880 40l-44 100-50-88-52 60-80-91-55 92-72-83-60 70-76-88-67 88-65-80-54 90L142 24 90 110 35 40 0 90Z" fill="#12141c"/><path d="M0 0v310h135L70 265l75-60-90-45 40-67L0 75Zm960 0v310H825l65-45-75-60 90-45-40-67 95-18Z" fill="#161820"/>`,
 pillars:`<g fill="#242b2c" stroke="#7b8880" stroke-width="6"><path d="M160 300V110h56v190Zm584 0V110h56v190ZM147 98h82v18h-82Zm584 0h82v18h-82Z"/><path d="M300 300V155h42v145Zm318 0V155h42v145Z"/></g>`,
 water:`<path d="M0 259Q150 239 300 258t300 0 360 0v146H0Z" fill="#183c48" opacity=".85"/><g fill="none" stroke="#a2d4c6" stroke-width="3" opacity=".45"><path d="M70 285q80-12 160 0m55 20q90-10 180 0m40-30q75-8 150 0m85 31q80-12 150 0M125 349q110-15 220 0m215 8q105-14 210 0"/></g>`,
 road:`<path d="M340 404 455 250h50l115 154Z" fill="#9a7a5a" opacity=".35"/><path d="M405 404 470 250h20l65 154" fill="none" stroke="#d2b88a" stroke-width="3" opacity=".36"/>`,
 bell:`<path d="M450 251V92h60v159m-90-160h120M430 112q0-50 50-50t50 50" fill="#332d29" stroke="#c4a67b" stroke-width="7"/><path d="M458 123q0-35 22-35t22 35l12 16h-68Z" fill="#bba26b"/><circle cx="480" cy="145" r="6" fill="#f3d9a1"/>`,
 cairn:`<g fill="#5a5d58" stroke="#a5a18e" stroke-width="5"><path d="m385 280 15-46h160l15 46Zm25-49 14-50h112l14 50Zm32-53 11-43h54l11 43Zm15-46 12-36h22l12 36Z"/></g><path d="M468 213h24m-12-15v29" stroke="#e4d6a5" stroke-width="4"/>`,
 seal:`<g fill="none" stroke="#a8e8d1"><circle cx="480" cy="150" r="96" opacity=".35" stroke-width="14"/><circle cx="480" cy="150" r="72" stroke-width="4"/><circle cx="480" cy="150" r="51" stroke-width="3" stroke-dasharray="8 8"/><path d="M480 79v142m-61-107 122 72m-122 0 122-72" stroke-width="3"/></g><path d="m488 73-16 58 22 17-20 76" fill="none" stroke="#f0ffd7" stroke-width="5"/>`,
 gears:`<g fill="none" stroke="#b99867" opacity=".8"><circle cx="360" cy="158" r="76" stroke-width="16" stroke-dasharray="12 9"/><circle cx="360" cy="158" r="48" stroke-width="6"/><circle cx="567" cy="190" r="94" stroke-width="18" stroke-dasharray="14 10"/><circle cx="567" cy="190" r="60" stroke-width="7"/><path d="M284 158h152m-76-76v152m113-44h188m-94-94v188" stroke-width="5"/></g>`,
 shelves:`<g fill="#25272a" stroke="#968b79" stroke-width="5"><path d="M145 300V100h180v200m310 0V100h180v200"/><path d="M150 150h170m-170 55h170m320-55h170m-170 55h170"/></g><g stroke="#c4a47b" stroke-width="5" opacity=".7"><path d="M174 116v30m18-30v30m20-30v30m22-30v30m23-30v30m390-30v30m18-30v30m24-30v30m22-30v30"/></g>`,
 roots:`<g fill="none" stroke="#46684b" stroke-width="18" stroke-linecap="round"><path d="M20 305q120-20 165-150t120-140M940 305Q820 285 775 155T655 15M260 305q100-55 220-80t220 80"/></g><g fill="none" stroke="#9fc48a" stroke-width="4" opacity=".7"><path d="M20 305q120-20 165-150t120-140M940 305Q820 285 775 155T655 15M260 305q100-55 220-80t220 80"/></g>`,
 throne:`<path d="M365 285v-90l35-22V88l25 24 25-92 30 55 30-55 25 92 25-24v85l35 22v90Z" fill="#1e1a29" stroke="#92817a" stroke-width="6"/><path d="M420 285v-75q0-35 60-35t60 35v75" fill="#140f20" stroke="#cfb17d" stroke-width="5"/><circle cx="480" cy="120" r="28" fill="none" stroke="#d3ba88" stroke-width="5"/>`,
 vault:`<path d="M340 290V135q0-100 140-100t140 100v155" fill="#1e2224" stroke="#9c8b72" stroke-width="10"/><circle cx="480" cy="168" r="78" fill="#283238" stroke="#c7ab7c" stroke-width="8"/><circle cx="480" cy="168" r="35" fill="#131c20" stroke="#c7ab7c" stroke-width="5"/><path d="M480 90v156m-78-78h156m-132-54 108 108m0-108L426 222" stroke="#8f8067" stroke-width="4"/>`,
 banners:`<g stroke="#8d7a63" stroke-width="6"><path d="M260 290V65m440 225V65"/></g><path d="M263 70h100l-20 42 20 42H263Zm440 0h100l-20 42 20 42H703Z" fill="#9b4e39"/><path d="m292 92 19 14-19 18-19-18Zm440 0 19 14-19 18-19-18Z" fill="#e1c38a"/>`,
 fire:`<ellipse cx="480" cy="258" rx="125" ry="25" fill="#d58135" opacity=".24"/><path d="M445 257q-15-30 20-67-2 23 14 29 4-35 27-48-2 35 21 51 18 26-11 35Z" fill="#f4a54c"/><path d="M468 257q-6-21 15-38 1 16 15 23 8 9 2 15Z" fill="#ffe1a0"/>`,
 crystal:`<g fill="#73c9c4" fill-opacity=".4" stroke="#b7f4e1" stroke-width="4"><path d="m300 290 24-105 30-36 24 54 7 87Zm300 0 15-142 40-46 30 83 9 105Zm-180 0 12-84 30-29 29 40 8 73Z"/></g>`,
 bridge:`<path d="M40 315q440-155 880 0v35Q480 205 40 350Z" fill="#32363a" stroke="#a09179" stroke-width="7"/><path d="M150 291v40m120-70v40m120-55v40m180-40v40m120-25v40m120-10v40" stroke="#b3a087" stroke-width="5"/>`,
 lantern:`<path d="M464 256V77m-25 23h82" fill="none" stroke="#8d7c66" stroke-width="8"/><path d="M454 110h52l-7 58h-38Z" fill="#f3d58c" stroke="#604f3a" stroke-width="5"/><path d="M478 115q-9 19 2 31 12-12 0-31Z" fill="#fff5c3"/>`,
 arch:`<path d="M265 300V160q0-140 215-140t215 140v140h-38V160q0-105-177-105T303 160v140Z" fill="#374141" stroke="#a1b29d" stroke-width="7"/><path d="M312 122q168-90 336 0" fill="none" stroke="#9dd7b0" stroke-width="4" opacity=".8"/>`,
 web:`<g fill="none" stroke="#b9bfd0" stroke-width="3" opacity=".7"><path d="M480 50v200M380 150h200m-172-72 144 144m0-144L408 222"/><circle cx="480" cy="150" r="35"/><circle cx="480" cy="150" r="65"/><circle cx="480" cy="150" r="98"/></g>`,
 bones:`<g fill="none" stroke="#d7ccaf" stroke-width="13" opacity=".75"><path d="M175 300Q165 155 280 100M785 300Q795 155 680 100M280 300Q270 200 350 155M680 300Q690 200 610 155"/></g>`,
 lightning:`<path d="m530 5-85 112h48l-67 110 142-144h-60l59-78Z" fill="#e1fbff" opacity=".8"/>`,
 ring:`<circle cx="480" cy="145" r="80" fill="none" stroke="#e6c782" stroke-width="12"/><circle cx="480" cy="145" r="52" fill="none" stroke="#fff0bd" stroke-width="3"/><path d="M480 48v35m-84 62h30m108 0h30m-84 62v35" stroke="#f5d992" stroke-width="4"/>`,
 ship:`<path d="M305 270h350l-45 30H350Z" fill="#3c3431" stroke="#a49379" stroke-width="6"/><path d="M480 270V92m0 8-95 110h95Zm7 0 90 110h-90Z" fill="#b0b4a9" fill-opacity=".55" stroke="#d6d3bd" stroke-width="4"/>`,
 stones:`<g fill="#535c58" stroke="#aeb4a3" stroke-width="5"><path d="m220 280 12-82 40-20 28 20 8 82Zm418 0 8-82 28-20 40 20 12 82Zm-250 0 18-112 74-38 74 38 18 112Z"/></g><path d="M480 165v66m-25-37h50" stroke="#cae6c4" stroke-width="5"/>`,
 tablets:`<path d="M320 292V110q0-25 25-25h270q25 0 25 25v182Z" fill="#706b5f" stroke="#c3b39a" stroke-width="7"/><g stroke="#e1d7bc" stroke-width="3" opacity=".8"><path d="M350 125h260m-260 25h230m-230 25h260m-260 25h195m-195 25h240m-240 25h210"/></g>`,
 tents:`<g fill="#4a3730" stroke="#ab9076" stroke-width="5"><path d="m130 295 100-130 100 130Zm500 0 100-130 100 130Z"/></g><path d="M230 167v128m500-128v128" stroke="#d1b395" stroke-width="4"/>`,
 nest:`<g fill="none" stroke="#a48268" stroke-width="11"><path d="M325 270q155 65 310 0M340 278q140 50 280-20M360 248q120 50 245-5M345 265l240 8m-210-40 205 58"/></g><g fill="#d5bb91"><ellipse cx="445" cy="255" rx="21" ry="29"/><ellipse cx="495" cy="250" rx="24" ry="31"/><ellipse cx="545" cy="258" rx="20" ry="27"/></g>`,
};
// Palette: sky, horizon, earth, light. Each composition depicts a place or story object.
const scenes=[
 ['Gatemarket underhalls','cavern ruins road','1a1622','76513a','211d25','e8ae63'],
 ['Ashen Road','road banners tents','251b20','a35f42','302421','f1bd76'],
 ['Gutterband stair','cavern banners bones','1d171a','72513e','29201d','e4a361'],
 ['Pale Court','cavern spires seal','100d20','514063','191426','c3a5db'],
 ['Chapel of Ash','ruins pillars fire','1c141b','81554a','2c211f','f5bc76'],
 ['Ironmaw host','road tents banners','251316','8c4437','2c1a19','f4aa6b'],
 ['Deep Anvil','cavern pillars fire','17141a','855331','28211e','ffc778'],
 ['Spiderthrone','cavern pillars web','101327','555177','1b1b2c','d3c7f1'],
 ['Cogwright Conclave','cavern gears pillars','142027','4b6a6d','1b282b','dfb777'],
 ['The Hollow Seal','pillars seal banners','100d20','5b4676','1b182a','c8a9ee'],
 ['Ember Vault','cavern nest fire','24110e','ad5429','2b1813','ffd180'],
 ['The Long Dusk','bridge ruins fire','201422','8a5360','291d29','efaa7e'],
 ['Hollow Reaches','stones crystal web','101323','41516c','182231','b5cbe4'],
 ['Marrow Pits','cavern bones banners','1b1716','78675a','28211f','ead3ad'],
 ['Drowned Archive','shelves pillars water','101e2b','3c6b75','182b33','a6e2d4'],
 ['Tidecaller’s Deep','ruins water ship','10202c','34647a','172b35','b5e3db'],
 ['Thorn-Queen’s Grove','trees roots stones','0e1e1b','466b4d','162a21','c6e4a5'],
 ['Antlered Gloamwood','trees roots fire','111a1b','4a5851','1b2924','d8ba91'],
 ['Starless Court','spires pillars ring','111329','494461','1a1b2c','d2c3dd'],
 ['The Starless Throne','spires throne ring','100f20','614c62','211a27','e5c798'],
 ['The Last Gate','gate road banners','172329','59766a','24332e','e6d49d'],
 ['Green Court paths','trees roots arch','10231d','4c7656','1c3025','d4e5ac'],
 ['Riftlight survey','ruins water seal','102433','42727a','1b3338','c7f2dc'],
 ['Breachwyrm roost','cavern nest lightning','19252d','5b7376','2c3532','d4ead7'],
 ['The Bellroad','road bell tents','263033','80745d','333a31','f2d89e'],
 ['The High Cairn','cairn stones road','242e32','77817a','303b39','e0d9b3'],
 ['The flooded keyway','vault water lantern','14252b','4a7473','1c3435','c6e3c9'],
 ['Drowned Ledger','shelves water tablets','10252e','416d74','1b3035','c9e6d7'],
 ['The Lantern Road','road lantern trees','19282b','607470','293938','f4daa3'],
 ['The old vaults','cavern vault crystal','192126','5a6c68','293331','d5e0bb'],
 ['The Living Boundary','trees roots arch','10251e','4f785d','1c3025','d0e7b6'],
 ['Blackfen Spring','trees water roots','102323','486b60','1a3431','c4e7c7'],
 ['The Unforgotten Verse','stones tablets lantern','1a2228','5d6e72','253238','dfd6b7'],
 ['The broken oath','cairn tablets ruins','1c232b','687178','293239','dfd7bd'],
 ['The Reforged Gate','gears vault fire','1d2427','7e7160','303431','eec490'],
 ['The recall engine','gears stones lightning','17232c','607680','29373d','daf2dc'],
 ['The First Seal','arch seal tablets','1c2730','6b7c77','303a36','ddf1c9'],
 ['Stormglass Tempest','arch seal lightning','17263a','627e88','2b3940','e0f9ee'],
 ['The Open Accord','arch roots bridge','182c2e','668578','30433b','d7edbc'],
 ['The First Warden’s Gate','gate roots seal','192c31','768d79','33433a','e7efc9']
].map(([name,features,sky,horizon,ground,light],index)=>({
 id:'story-place-'+String(index+1).padStart(2,'0'),name,book:index<20?'first':'wards',
 features:features.split(' '),sky:'#'+sky,horizon:'#'+horizon,ground:'#'+ground,light:'#'+light
}));
function scene(index,stage){
 const s=scenes[index];
 if(!s||!Number.isInteger(stage)||stage<0||stage>2)throw new Error('Invalid story scene');
 const features=s.features.map(key=>P[key]).join('');
 const interior=s.features.some(key=>['cavern','shelves','vault','gears','throne'].includes(key));
 const distance=interior
  ? `<path d="M0 245V50q80-45 160 0v195m640 0V50q80-45 160 0v195M240 245V85q55-55 110 0v160m260 0V85q55-55 110 0v160" fill="${s.sky}" opacity=".36" stroke="${s.light}" stroke-width="5"/>`
  : `<path d="M0 250Q100 205 190 227T390 200t190 26 180-25 200 30v90H0Z" fill="${s.sky}" opacity=".3"/><path d="M0 267q150-80 250-25t230-10 250 0 230-18v100H0Z" fill="${s.ground}" opacity=".32"/>`;
 const slug=s.name.toLowerCase().replace(/[^a-z]+/g,'-'),kind=Epic.kindFor(slug);
 const vista=`<svg width="960" height="404" viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" opacity="${interior?.5:1}">${Epic.landscape('sp'+index+'s'+stage,{dark:s.sky,color:s.horizon,accent:s.light},{dark:s.ground},kind)}</svg>`;
 const lights=Array.from({length:18},(_,i)=>{
  const x=(i*167+index*61+stage*19)%960,y=36+(i*79+index*37)%220,r=i%4===0?3:1.5;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${s.light}" opacity="${i%3===0?'.65':'.32'}"/>`;
 }).join('');
 const marks=Array.from({length:14},(_,i)=>`<path d="M${i*85-60} 364l${26+i%3*8} -3" stroke="${s.light}" stroke-width="2" opacity=".18"/>`).join('');
 const grain=Array.from({length:90},(_,i)=>{
  const x=(i*173+index*71)%960,y=35+(i*53+index*29)%350;
  return `<path d="M${x} ${y}h${2+i%4}" stroke="${s.light}" stroke-width="1" opacity=".11"/>`;
 }).join('');
 const floor=interior
  ? `<g fill="none" stroke="${s.light}" opacity=".13" stroke-width="2"><path d="M0 344h960M0 376h960M185 404l180-83M370 404l75-83m145 83-75-83m260 83-180-83"/><path d="M110 344l-28 32m170-32-14 32m190-32-4 32m205-32 10 32m175-32 26 32"/></g>`
  : `<g fill="none" stroke="${s.light}" opacity=".2" stroke-width="2"><path d="M22 379q25-18 50 0m31-30q25-14 45 0m590 31q22-18 49-2m24-36q28-12 57 2"/><path d="M50 404v-24m0 8-12-10m12 6 13-13m760 33v-30m0 15-12-10m12 4 14-13"/></g>`;
 const haze=[.14,.20,.27][stage];
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 404" preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${s.sky}"/><stop offset=".7" stop-color="${s.horizon}"/><stop offset="1" stop-color="${s.ground}"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="${s.light}" stop-opacity=".48"/><stop offset="1" stop-color="${s.light}" stop-opacity="0"/></radialGradient>
 <linearGradient id="floor" x2="0" y2="1"><stop stop-color="${s.ground}"/><stop offset="1" stop-color="${s.sky}"/></linearGradient>
 <radialGradient id="vignette"><stop offset=".35" stop-color="#080c12" stop-opacity="0"/><stop offset="1" stop-color="#080c12" stop-opacity=".55"/></radialGradient></defs>
 <path fill="url(#sky)" d="M0 0h960v404H0z"/>${vista}<ellipse cx="${420+stage*60}" cy="150" rx="270" ry="200" fill="url(#glow)"/>
 ${distance}
 ${lights}<path d="M0 284q120-45 240-12t240-6 240 8 240-14v144H0Z" fill="url(#floor)"/>
 ${features}<path d="M0 323q160-35 320-12t320-3 320 12v84H0Z" fill="${s.ground}" opacity=".65"/>
 <path d="M0 315q180-30 355-4t305-3 300 10" fill="none" stroke="${s.light}" stroke-width="10" opacity="${haze}"/>
 ${floor}${marks}${grain}<rect width="960" height="404" fill="url(#vignette)"/></svg>`;
 return `url('data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g,'%27')}')`;
}
const api={scenes,scene};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversStoryScenes=api;
})(typeof self!=='undefined'?self:globalThis);
