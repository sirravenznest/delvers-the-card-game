(function(root){
'use strict';
// These entries follow the campaign opponent order; their IDs must remain stable.
const rows=[
 ['Grik the Cutpurse','goblin','knife','#648557','#f1cb85','#56432a'],
 ['Mara, Bandit Captain','human','banner','#bb8064','#e7c596','#713d33','bandana'],
 ['Gnarlfang, Goblin Chieftain','goblin','horns','#77914e','#f2ca7b','#603b2d'],
 ['Vorn, Lich’s Apprentice','human','hood','#b8a59c','#d4c4ef','#484262','hood'],
 ['Brother Malachar','human','candle','#8a5e45','#f1d29a','#6d463c','baldbeard'],
 ['Dugash the Warchief','goblin','axe','#87905a','#e9c38b','#743d33'],
 ['Hrothgar Stonefist','giant','crown','#9a8f7d','#efcd8c','#534642'],
 ['Sylra, Dark Elf Matron','elf','spider','#947caa','#d9c0eb','#41314f'],
 ['Zerrik the Elementalist','human','gear','#d6ab86','#bce2d9','#596964','curls'],
 ['Lord Vexmoor, the Hollow Marshal','knight','broken','#8d99a2','#cedaee','#423b4b'],
 ['Ignarra the Wyrm Queen','dragon','crown','#ad5142','#ffcf80','#692c2e'],
 ['Tharaxis the Ancient','dragon','shadow','#665976','#c7b1da','#292536'],
 ['Nyx the Gloom-Weaver','human','web','#e3c3b3','#cbb9e7','#413750','long'],
 ['Gorrash Bonecrusher','giant','bone','#9b8973','#ead8bb','#594339'],
 ['Archivist Quellon','construct','ledger','#859998','#dbd5b2','#3b5358'],
 ['Kraalu the Tidecaller','sea','conch','#4f9a98','#b2e5d6','#235263'],
 ['Thessaly, Thorn-Queen','fey','thorns','#82a475','#d3e6ab','#355542'],
 ['Ashgrove, the Antlered King','stag','flame','#776b59','#dbb38f','#34342d'],
 ['Vael, Herald of the Starless','human','star','#aa96b1','#e0cae8','#4b405d','longcirclet'],
 ['Aurelian the Undying','knight','sun','#a89572','#f2d794','#554542'],
 ['Sera, Gate Warden','human','gate','#7b5240','#e6d7ac','#4d675d','hood'],
 ['Thorncrown Trickster','fey','trickster','#87a87f','#dce9b3','#416044'],
 ['Neris, Sealkeeper','human','lens','#d9b08f','#b6e4d8','#42676b','topknot'],
 ['Vhalra, the Breachwyrm','dragon','rift','#698f87','#daf1d4','#345659'],
 ['Ravel, the Bell Unbroken','human','bell','#b98b70','#f0d7a4','#655548','beard'],
 ['The Cairn Giant','giant','stone','#929c8c','#d8dfc7','#52665d'],
 ['Tamsin, Keeper of Keys','human','key','#8a5c43','#e1d8b6','#4c5d58','bob'],
 ['The Ledger Sentinel','construct','ledgerguard','#81989a','#d7e5d8','#42615e'],
 ['Mara, the Far Lantern','human','lantern','#b98772','#f1d9a3','#52695e','braid'],
 ['The Vaultmark Saboteur','human','mask','#c9a08a','#d5d9c4','#44575b','patch'],
 ['Ilyra, Voice of the Grove','fey','leaf','#91ac80','#d6e8b3','#44654e'],
 ['The Blackfen Hydra','hydra','water','#638c77','#c5e1ba','#35584e'],
 ['Orin, the Unforgotten Verse','human','song','#a8714f','#e3d8bf','#5d6170','curls'],
 ['The Hollow Oath Revenant','undead','broken','#a8aba0','#d8ded0','#485455'],
 ['The Foundry Architect','human','architect','#b48a72','#e4cba3','#616b68','mustache'],
 ['The Riftstone Colossus','construct','stone','#879b91','#d8e6c6','#4c6860'],
 ['Magister Cael','human','seal','#e8cbb0','#dfdbc3','#525f63','cap'],
 ['The Stormglass Tempest','storm','lightning','#89bdc2','#e1f8ed','#456873'],
 ['The Veilwing Herald','fey','wing','#a5bba0','#e7efcf','#54776b'],
 ['The First Warden','construct','gate','#a0b0a1','#e3eed0','#536f66']
];
const SHORT='<path d="M14 18V10l7-5h10l4 10-7-4-6 3-8-1Z" fill="DARK"/>';
// Hairstyles and facial marks for human faces, so each human portrait reads as a different person.
const hairs={
 short:SHORT,
 bob:'<path d="M12 29V12q12-12 24 0v17h-4V16H16v13Z" fill="DARK"/>',
 long:'<path d="M12 38V12q12-12 24 0v26h-4V17l-8-3-8 3v21Z" fill="DARK"/>',
 longcirclet:'<path d="M12 38V12q12-12 24 0v26h-4V17l-8-3-8 3v21Z" fill="DARK"/><path d="M14 12h20v2H14Z" fill="ACC"/><path d="M22 8h4v4h-4Z" fill="ACC"/>',
 beard:SHORT+'<path d="M15 26h3l3 7h7l3-7h3l-1 11h-14Z" fill="DARK"/>',
 baldbeard:'<path d="M15 26h3l3 7h7l3-7h3l-1 11h-14Z" fill="DARK"/><path d="M19 7h10" stroke="ACC" stroke-width="1" opacity=".6"/>',
 mustache:SHORT+'<path d="M17 28q7-4 14 0l-2 3q-5-3-10 0Z" fill="DARK"/>',
 hood:'<path d="M10 42V13q14-15 28 0v29h-6V19q-8-7-16 0v23Z" fill="DARK"/><path d="M11 13q13-13 26 0" fill="none" stroke="ACC" stroke-width="1"/>',
 braid:SHORT+'<path d="M32 16h4v23h-4Z" fill="DARK"/><path d="M32 21h4m-4 5h4m-4 5h4m-4 5h4" stroke="ACC" stroke-width="1"/>',
 topknot:'<path d="M14 18V11l8-3h8l5 3v7l-6-5h-9Z" fill="DARK"/><circle cx="24" cy="4" r="3.5" fill="DARK"/>',
 bandana:'<path d="M14 18V10l7-5h10l4 10Z" fill="DARK"/><path d="M13 11h22v5H13Z" fill="ACC"/><path d="m35 12 6 2-5 4Z" fill="ACC"/>',
 patch:SHORT+'<path d="M17 22h6v5h-6Z" fill="#0c1014"/><path d="m14 19 20 5" stroke="#0c1014" stroke-width="1"/><path d="m28 20 3 8" stroke="#8e4a45" stroke-width="1"/>',
 curls:'<path d="M10 21q-4-10 4-15 10-6 20 0 8 5 4 15l-4-4-1-6-9-3-9 3-1 6Z" fill="DARK"/>',
 cap:'<path d="M13 16q11-13 22 0Z" fill="DARK"/><path d="M12 15h24v3H12Z" fill="ACC"/>'
};
const faces={
 human:'<path d="M8 50V40l9-7h14l9 7v10Z" fill="#222b37"/><path d="M14 15q10-10 20 0v15l-4 7H18l-4-7Z" fill="SKIN"/>HAIR<path d="M18 23h4v3h-4Zm9 0h4v3h-4Z" fill="#172129"/><path d="M21 31h7v2h-7Z" fill="#68473f"/>',
 elf:'<path d="M7 50V40l11-8h13l10 8v10Z" fill="#292438"/><path d="m14 19-9-7 5 17 5 1m19-11 9-7-5 17-5 1" fill="SKIN"/><path d="M14 14q10-10 20 0v16l-10 9-10-9Z" fill="SKIN"/><path d="M12 18V9l9-6h10l7 13-9-5-8 3Z" fill="DARK"/><path d="M17 23h5v2h-5Zm10 0h5v2h-5Z" fill="#edf6e3"/>',
 fey:'<path d="M6 50V40l12-8h12l12 8v10Z" fill="#244333"/><path d="m14 19-9-7 5 17 5 1m19-11 9-7-5 17-5 1" fill="SKIN"/><path d="M14 14q10-8 20 0v16l-10 9-10-9Z" fill="SKIN"/><path d="m12 18 2-11 8 4 5-9 5 9 5-4-2 12-8-7-7 4Z" fill="DARK"/><path d="M17 23h5v2h-5Zm10 0h5v2h-5Z" fill="#eaffcc"/>',
 goblin:'<path d="M6 50V40l11-7h14l11 7v10Z" fill="#352c26"/><path d="m13 19-10-8 4 18 7 2m20-12 10-8-4 18-7 2" fill="SKIN"/><path d="M13 13q11-8 22 0v17l-5 7H18l-5-7Z" fill="SKIN"/><path d="M16 21h7v4h-7Zm11 0h7v4h-7Z" fill="#e9d76d"/><path d="M19 30h12l-2 5-2-3-3 3-2-3Z" fill="#ede5c9"/>',
 giant:'<path d="M3 50V39l14-6h14l14 6v11Z" fill="#393736"/><path d="M11 12q13-8 26 0v19l-7 8H18l-7-8Z" fill="SKIN"/><path d="M13 19h10v5H13Zm14 0h9v5h-9Z" fill="#372f2e"/><path d="M17 21h4v2h-4Zm12 0h4v2h-4Z" fill="ACC"/><path d="M17 31h15v3H17Z" fill="#483b37"/>',
 knight:'<path d="M5 50V38l13-7h13l12 7v12Z" fill="#292b35"/><path d="M12 12 20 5h10l7 7-2 22-10 6-11-6Z" fill="SKIN" stroke="ACC" stroke-width="2"/><path d="M15 20h20v7H15Z" fill="#161c27"/><path d="M18 23h5m5 0h5" stroke="ACC" stroke-width="2"/><path d="M22 30h7v3h-7Z" fill="#41414a"/>',
 undead:'<path d="M5 50V40l13-8h13l12 8v10Z" fill="#252c32"/><path d="M12 10 18 5h13l6 8-2 20-10 7-11-7Z" fill="SKIN"/><path d="M16 21h8v7h-8Zm11 0h8v7h-8Zm-3 7h3v5h-3Z" fill="#222c32"/><path d="M18 34h14m-11-2v5m4-5v5m4-5v5" stroke="#394a49" stroke-width="2"/>',
 dragon:'<path d="M6 50V39l11-7h16l10 8v10Z" fill="#34313b"/><path d="m10 16-5-12 12 8 10-7 9 8 7-7-3 18-5 11-11 6-12-9Z" fill="SKIN"/><path d="m8 6 9 7m19 0 6-7" stroke="ACC" stroke-width="3"/><path d="m14 20 10-2-3 5-6 1Zm13 0 9-2-3 5-6 1Z" fill="ACC"/><path d="m18 27 9-3 13 5-4 7H24Z" fill="DARK"/><path d="M27 30h3m5 0h2m-11 4h11" stroke="ACC" stroke-width="2"/>',
 stag:'<path d="M10 50V40l9-7h11l9 7v10Z" fill="#292d2a"/><g fill="none" stroke="ACC" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 17Q9 14 9 3M13 14.5 6 14M10.5 10.5 4 8.5M9.4 6 6 1.5M15 15.5 12 19M31 17Q39 14 39 3M35 14.5 42 14M37.5 10.5 44 8.5M38.6 6 42 1.5M33 15.5 36 19"/></g><g fill="none" stroke="#fff" stroke-width=".7" opacity=".4" stroke-linecap="round"><path d="M16 16Q9.5 13 9.5 5M32 16Q38.5 13 38.5 5"/></g><path d="M14 14q10-7 20 0l-2 19-8 7-8-7Z" fill="SKIN"/><path d="M16 23h6v3h-6Zm11 0h6v3h-6Z" fill="#f3d57d"/><path d="M20 30h9l-4 5Z" fill="#352e2a"/>',
 sea:'<path d="M5 50V39l13-7h14l11 7v11Z" fill="#1e3c48"/><path d="m13 18-8-8 2 17 6 4m22-13 8-8-2 17-6 4" fill="ACC"/><path d="M12 14q12-9 24 0v16l-11 10-12-10Z" fill="SKIN"/><path d="M15 22h8v4h-8Zm12 0h8v4h-8Z" fill="#e6f4ce"/><path d="M18 31q7 5 14 0" fill="none" stroke="#1b4d57" stroke-width="3"/>',
 hydra:'<path d="M10 49q-8-16-3-29l8-5 5 9-3 9 7 8 7-8-3-9 5-9 8 5q5 13-3 29Z" fill="SKIN"/><path d="M13 45V16l6-9h10l6 9v29Z" fill="SKIN"/><path d="M16 20h6v3h-6Zm11 0h6v3h-6Zm-20 1h5v2H7Zm29 0h5v2h-5Z" fill="ACC"/><path d="M19 31h11v3H19Z" fill="#294339"/>',
 construct:'<path d="M5 50V39l13-7h14l11 7v11Z" fill="#303f40"/><path d="M12 13 18 6h13l6 7v20l-12 8-13-8Z" fill="SKIN" stroke="ACC" stroke-width="2"/><path d="M15 22h8v5h-8Zm12 0h8v5h-8Z" fill="ACC"/><path d="M20 32h10m-5-23v7" stroke="#334c4c" stroke-width="3"/>',
 storm:'<path d="m24 3 5 10 9-4-3 12 9 5-8 8 3 11-10-4-5 9-6-9-10 4 3-11-8-8 9-5-3-12 9 4Z" fill="SKIN"/><path d="m14 23 9-3-3 6h-6Zm12 0 9-3-3 6h-6Z" fill="#effffb"/><path d="m26 27-6 9h5l-2 7 9-12h-5l3-4Z" fill="ACC"/>'
};
const details={
 knife:'<path d="M10 7h20l-4 5H12Zm25 28 8-9-3 12-5 4Z" fill="ACC"/>',
 banner:'<path d="M9 10h30v5H9Zm25 24v-13l9 3-9 4" fill="ACC"/>',
 horns:'<path d="m11 16-6-12 12 8m18 4L43 4 31 12" fill="ACC"/>',
 hood:'<path d="M7 25V11L15 3h19l7 8v14l-7-8-4-8H18l-4 8Z" fill="DARK" stroke="ACC" stroke-width="2"/>',
 candle:'<path d="M23 3h5v9h-5Z" fill="#f1e8cd"/><path d="m25 0-3 4 3 3 3-3Z" fill="#ffce71"/>',
 axe:'<path d="M36 17 44 5v10l-6 4m-3 14 7-10" fill="ACC" stroke="ACC" stroke-width="2"/>',
 crown:'<path d="m10 13 2-9 7 5 5-8 5 8 7-5 2 9Z" fill="ACC"/>',
 spider:'<path d="M24 3v10M19 5l-4 5m14-5 4 5m-18 1 4-2m10 0 4 2" stroke="ACC" stroke-width="2"/><circle cx="24" cy="8" r="3" fill="ACC"/>',
 gear:'<circle cx="37" cy="9" r="6" fill="none" stroke="ACC" stroke-width="3" stroke-dasharray="2 1"/><circle cx="37" cy="9" r="2" fill="ACC"/>',
 architect:'<circle cx="37" cy="9" r="6" fill="none" stroke="ACC" stroke-width="3" stroke-dasharray="2 1"/><circle cx="37" cy="9" r="2" fill="ACC"/><path d="M8 11l4-7h14l4 7" fill="none" stroke="ACC" stroke-width="2"/>',
 broken:'<path d="m37 4-5 12 5 1-5 9 9-13-5-1 5-8Z" fill="ACC"/>',
 shadow:'<path d="M6 13 12 2l4 8m15 0 5-8 7 11" fill="none" stroke="ACC" stroke-width="3"/><circle cx="24" cy="4" r="3" fill="ACC"/>',
 web:'<path d="M9 4v15M2 11h15M4 5l11 12m0-12L4 17" stroke="ACC" stroke-width="1"/><circle cx="9" cy="11" r="5" fill="none" stroke="ACC"/>',
 bone:'<path d="m6 7 6 5-2 3-6-5Zm36 0-6 5 2 3 6-5Z" fill="ACC"/><circle cx="7" cy="8" r="3" fill="ACC"/><circle cx="41" cy="8" r="3" fill="ACC"/>',
 ledger:'<path d="M36 6h9v13h-9Z" fill="ACC"/><path d="M38 9h5m-5 3h5m-5 3h4" stroke="DARK" stroke-width="1"/>',
 ledgerguard:'<path d="M36 6h9v13h-9Z" fill="ACC"/><path d="M38 9h5m-5 3h5m-5 3h4" stroke="DARK" stroke-width="1"/><path d="M7 14 3 19v13h7V19Z" fill="ACC"/>',
 conch:'<path d="M36 5q10 0 8 8l-5 5-6-3 4-2-3-3Z" fill="ACC"/>',
 thorns:'<path d="m8 16 6-12 4 5 7-8 6 8 5-5 5 12-7-4-3 4-6-8-6 8-4-4Z" fill="DARK" stroke="ACC" stroke-width="1"/>',
 trickster:'<path d="m8 16 6-12 4 5 7-8 6 8 5-5 5 12-7-4-3 4-6-8-6 8-4-4Z" fill="DARK" stroke="ACC" stroke-width="1"/><path d="M20 31q5 4 10-1" fill="none" stroke="ACC" stroke-width="2"/>',
 flame:'<path d="M20 10q-2-5 4-10 0 4 4 5 3 4-1 6Z" fill="ACC"/>',
 star:'<path d="m24 1 2 5 5 1-4 4 1 5-4-2-4 2 1-5-4-4 5-1Z" fill="ACC"/>',
 sun:'<circle cx="24" cy="8" r="5" fill="ACC"/><path d="M24 0v3m0 10v3m-8-8h3m10 0h3" stroke="ACC" stroke-width="2"/>',
 gate:'<path d="M36 6v12m7 0V6q-3-6-7 0m0 6h7" fill="none" stroke="ACC" stroke-width="2"/>',
 lens:'<circle cx="37" cy="12" r="5" fill="none" stroke="ACC" stroke-width="2"/><path d="m40 16 4 5" stroke="ACC" stroke-width="2"/>',
 rift:'<path d="m24 2-4 8h4l-3 7 9-9h-5l3-6Z" fill="ACC"/>',
 bell:'<path d="M35 14q0-8 5-8t5 8l2 3H33Z" fill="ACC"/><circle cx="40" cy="19" r="2" fill="ACC"/>',
 stone:'<path d="M35 16 36 8l4-5 4 5 1 8Z" fill="ACC"/><path d="M39 7v6m-2-3h5" stroke="DARK" stroke-width="1"/>',
 key:'<circle cx="38" cy="8" r="4" fill="none" stroke="ACC" stroke-width="2"/><path d="M38 12v8m0-3h4" stroke="ACC" stroke-width="2"/>',
 lantern:'<path d="M35 7h10l-2 11h-6Z" fill="ACC"/><path d="M38 7V4h4v3m-7 11h10" fill="none" stroke="ACC" stroke-width="2"/>',
 mask:'<path d="M13 21h22v8H13Z" fill="DARK"/><path d="M17 23h5m5 0h5" stroke="ACC" stroke-width="2"/>',
 leaf:'<path d="M34 14q0-11 10-11 0 10-10 11Zm0 0 7-7" fill="ACC" stroke="ACC" stroke-width="1"/>',
 water:'<path d="M3 37q5-4 10 0t10 0 10 0 10 0" fill="none" stroke="ACC" stroke-width="2"/>',
 song:'<path d="M36 18V6l8-2v11" fill="none" stroke="ACC" stroke-width="2"/><circle cx="34" cy="19" r="3" fill="ACC"/><circle cx="42" cy="16" r="3" fill="ACC"/>',
 seal:'<circle cx="39" cy="10" r="7" fill="none" stroke="ACC" stroke-width="2"/><path d="M39 5v10m-5-5h10" stroke="ACC" stroke-width="1"/>',
 lightning:'<path d="m38 1-7 10h5l-3 8 10-12h-5l4-6Z" fill="ACC"/>',
 wing:'<path d="M36 17q4-13 10-12-1 10-10 12Zm-24 0Q8 4 2 5q1 10 10 12Z" fill="ACC"/>'
};
const hsl=(h,s,l)=>{h=((h%360)+360)%360;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return'#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')};
// Spread opponents around the colour wheel so neighbouring cosmetics never share a tint.
const spread=(index,accent,dark)=>{const h=(index*137.508+20)%360;return[hsl(h,.7,.72),hsl(h,.42,.2)]};
const opponents=rows.map(([name,kind,detail,skin,accent0,dark0,hair],index)=>{const [accent,dark]=spread(index,accent0,dark0);return{
 name,kind,detail,hair,skin,accent,dark,index,book:index<20?'first':'wards',
 avatarId:'story-avatar-'+String(index+1).padStart(2,'0'),
 dieId:'story-die-'+String(index+1).padStart(2,'0')
}});
function figure(index){
 const o=opponents[index];if(!o||!faces[o.kind]||!details[o.detail])throw new Error('Invalid story opponent artwork');
 return (faces[o.kind]+details[o.detail]).replaceAll('HAIR',hairs[o.hair]||SHORT).replaceAll('SKIN',o.skin).replaceAll('ACC',o.accent).replaceAll('DARK',o.dark);
}
function compose(kind,detail,skin,accent,dark,hair){
 if(!faces[kind]||!details[detail])throw new Error('Invalid story artwork part');
 return (faces[kind]+details[detail]).replaceAll('HAIR',hairs[hair]||SHORT).replaceAll('SKIN',skin).replaceAll('ACC',accent).replaceAll('DARK',dark);
}
function portrait(index){
 const o=opponents[index];if(!o)throw new Error('Invalid story opponent');
 return `<svg viewBox="0 0 48 52" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-hidden="true"><rect width="48" height="52" fill="${o.dark}"/><path d="M0 0h48v24L24 36 0 24Z" fill="${o.accent}" opacity=".18"/><circle cx="24" cy="25" r="21" fill="${o.accent}" opacity=".12"/>${figure(index)}<path d="M2 2h44v48H2Z" fill="none" stroke="${o.accent}" stroke-opacity=".65"/></svg>`;
}
function emblem(index){return `<g class="storyDieEmblem" transform="translate(35.5 2) scale(.6)">${figure(index)}</g>`}
const api={hairs,opponents,portrait,emblem,compose,faces,details,hsl};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversStoryCosmetics=api;
})(typeof self!=='undefined'?self:globalThis);
