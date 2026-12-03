(function(root){
'use strict';
const FirstSet=typeof require==='function'&&typeof module!=='undefined'?require('./first-set-events.js'):root.DelversFirstSetEvents;
// Original event illustrations: each silhouette is drawn for its event's story.
const scenes={
 'last-gate-vigil':['#8e6243','M88 98V43L100 26h40l12 17v55h-13V48l-5-7h-28l-5 7v50zm20-38h24v4h-24z','M64 98h112M75 98V69h8v29m74 0V69h8v29'],
 'court-of-briars':['#547a55','M92 99V56q28-35 56 0v43h-10V58q-18-22-36 0v41z','M66 103q12-43 35-49m-26 24-9-8m19-8-7-8m95 49q-12-43-35-49m26 24 9-8m-19-8 7-8'],
 'riftlight-survey':['#4d8190','M120 32 148 63 120 94 92 63zm0 10-17 21 17 21 17-21z','M120 24v-9m0 96v-9M80 63h-9m98 0h-9m-68-27-7-7m70 68-7-7'],
 'breachwyrm-nest':['#9b6150','M78 94q12-25 34-19 8-16 20-6 15-3 24 25z M104 87q-5-16 5-24 10 5 7 24m13 0q-4-18 7-25 11 8 4 25 M66 60q8-30 30-28l8 9-14 3-4 14z','M69 94q50 21 102 0M75 101q45 18 90 0M68 60q-12 9-6 23M150 10l-8 14 10 8-10 14 8 10-4 14M178 18l-6 12 8 6'],
 'bellroad-warning':['#b58a54','M101 68q5-6 5-23 14-10 28 0 0 17 5 23l7 6H94zm15 10h8v6h-8z','M71 99 100 80m40 0 29 19M89 36l-9-6m71 6 9-6M120 26v-8'],
 'echoing-cairn':['#748486','M81 99h78l-8-14h-62zm9-16h60l-9-17H99zm10-19h40l-9-16h-22zm10-18h20l-4-10h-12z','M69 55q-12 8 0 16m102-16q12 8 0 16M60 49q-20 14 0 28m120-28q20 14 0 28'],
 'keepers-key':['#a18d60','M94 61a17 17 0 1 1 31 10l26 26-8 8-8-8 5-5-5-5-5 5-8-8 5-5-10-10a17 17 0 0 1-23-8zm10 0a7 7 0 1 0 14 0 7 7 0 0 0-14 0','M76 100h88'],
 'drowned-ledger':['#527f85','M81 40q22-8 39 5 17-13 39-5v49q-22-8-39 5-17-13-39-5zm39 5v49','M64 98q14-7 28 0t28 0 28 0 28 0M91 53l20 3m18 0 20-3M91 65l20 3m18 0 20-3'],
 'far-lantern-road':['#a98c53','M110 35h20v7h7v8h-34v-8h7zm-5 17h30l-4 33h-22zm3 35h24v6h-24z','M115 57v23m10-23v23M120 35v-8q0-9 9-9M64 110l42-13m70 13-42-13'],
 'vaultmark-heist':['#866d8b','M87 49h66v49H87zm8 8v33h50V57zm19 6h12v10h-12zm3 10h6v9h-6z','M100 48V38q20-18 40 0v10M72 106h96'],
 'living-boundary':['#638d63','M116 101V51q-20 0-25-20 20 0 29 17 9-17 29-17-5 20-25 20v50z','M120 101q-18-8-35-2m35 2q18-8 35-2M70 108h100'],
 'blackfen-spring':['#557d72','M120 29q-26 28-26 43a26 26 0 0 0 52 0q0-15-26-43zm-12 44q1 10 10 13','M72 101q12-7 24 0t24 0 24 0 24 0M84 108q12-6 24 0t24 0 24 0'],
 'unforgotten-verse':['#92759a','M92 38q18-8 28 4 10-12 28-4v49q-18-8-28 4-10-12-28-4zm28 4v49','M101 53l10 2m18 0 10-2m-38 12 10 2m18 0 10-2M151 32v18q-8 0-8 5t8 0V40l10-3'],
 'broken-oath-road':['#886b69','M97 36h17l6 17 6-17h17l-5 24-18 30-18-30zm15 30 8 8 8-8','M83 106l22-12m52 12-22-12M120 26v-9M75 62h11m68 0h11'],
 'reforged-foundry':['#a56a45','M91 69h58v10h-6l-9 12h-28l-9-12h-6zm14 24h30v7h-30z M104 32l10-8 12 14-10 8zm15 10 6-5 17 20-6 5z','M103 58l-5-5m13 2-1-8m19 17 5 4M77 106h86'],
 'colossus-march':['#847b70','M104 29h32v21h9l8 27-9 4-5-17v35h-15V78h-8v21h-15V64l-5 17-9-4 8-27h9zm8 8v5h5v-5zm11 0v5h5v-5','M69 108h102'],
 'first-seal-key':['#779083','M108 43a12 12 0 1 1 24 0 12 12 0 0 1-7 11v35h-10V54a12 12 0 0 1-7-11zm9 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0m8 31h9v7h-9','M92 32q28-22 56 0m-56 67q28 22 56 0M86 45q-9 18 0 37m68-37q9 18 0 37'],
 'stormglass-tempest':['#657eac','M128 25 99 66h18l-7 34 31-46h-18z','M75 40q10-14 22-4 6-16 23-10 13-11 24 2 15-4 21 12M70 93l-6 9m106-9 6 9'],
 'veilwing-crossing':['#708a98','M120 76q-14-27-36-25 3 23 25 31l11-3 11 3q22-8 25-31-22-2-36 25zm-3-7h6v25h-6z','M82 103q38-24 76 0M92 46l-7-8m63 8 7-8'],
 'first-warden':['#708e83','M91 43 120 30l29 13v31q-7 20-29 30-22-10-29-30zm29 0-17 8v21q5 11 17 18 12-7 17-18V51z','M120 51v28m-11-14h22'],
 'gatemarket-toll':['#a67e48','M99 48a21 21 0 1 1 42 0 21 21 0 0 1-42 0zm11 0a10 10 0 1 0 20 0 10 10 0 0 0-20 0 M91 77h58v19H91z','M98 84h44M85 105h70M120 35v26'],
 'ashen-company':['#ac6d4c','M105 29h6v73h-6zm6 3h35l-7 15 7 15h-35z','M77 102h86M119 39l7 14 7-14m-7 2v13'],
 'gutterband-drums':['#9c644a','M94 47h52l-5 41H99zm5 0 20 32 20-32m-32 31h26','M91 43h58m-55 49h52M82 28l22 18m54-18-22 18'],
 'pale-apprentice':['#7a7893','M91 35h58v61H91zm8 8v45h42V43zm14 10h14v14h-14zm-5 22h24v5h-24z','M78 104h84M101 27h38'],
 'chapel-of-embers':['#a66f4c','M89 99V57l31-26 31 26v42h-12V67h-38v32zm25 0V76h12v23z','M120 21v19m-8-11h16M70 105h100'],
 'ironmaw-crossing':['#9b5647','M96 45q7-15 24-15t24 15l-6 31-18 17-18-17zm11 12h8v8h-8zm18 0h8v8h-8z','M93 75 78 90m69-15 15 15M107 80l-7 12m33-12 7 12'],
 'deep-anvil-oath':['#987454','M89 58h62v12h-8l-10 17h-26L97 70h-8zm17 31h28v9h-28z','M120 24v24m-10-13 10-12 10 12M77 105h86'],
 'spiderthrone-bargain':['#785a83','M120 28v73m-35-56 70 40m0-40-70 40m3-46q32 36 64 0m-67 18q35 32 70 0m-65 18q30 25 60 0','M113 61h14v12h-14zm7-8v8m-9 5-8-5m26 5 8-5'],
 'cogwright-furnace':['#aa7652','M88 99V50l12-10v-9h40v9l12 10v49zm12-10h40V55l-8-6h-24l-8 6zm13-6q-5-12 7-23 12 11 7 23z','M72 106h96M105 31V21m30 10V21'],
 'marshal-last-watch':['#747381','M120 29 145 38v25q0 23-25 38-25-15-25-38V38zm0 14-13 5v15q0 12 13 22 13-10 13-22V48z','M120 49v30m-10-15h20M76 107h88'],
 'cinder-brood':['#b45d3f','M92 99l6-22h44l6 22zM62 99q0-26 13-31 13 5 13 31zm90 0q0-26 13-31 13 5 13 31zM120 76q-15-16-5-35 4 8 9 6 2-7-1-15 18 19 4 44z','M58 103h124M107 38l-4-8m28 8 4-8M120 24v-8M70 78l10 4m80-4-10 4M110 88h20'],
 'ancient-shadow':['#6e647f','M108 99V60l6-10 6 10 6-10 6 10v39zM120 52Q92 22 50 32q19 4 23 20-12-2-21 7 15 0 23 11-6 4-8 13 24-15 53-28zm0 0q28-30 70-20-19 4-23 20 12-2 21 7-15 0-23 11 6 4 8 13-24-15-53-28z','M114 38h4m4 0h4M62 103h116M114 76h12v10h-12z'],
 'gloomwoven-names':['#776486','M84 39h72v52H84zm10 10v32h52V49zm13 7h26v3h-26zm0 9h26v3h-26z','M77 32l86 66m0-66L77 98M120 25v77'],
 'marrow-pit-gates':['#91816d','M85 100V45l10-10h50l10 10v55h-9V49l-5-5H99l-5 5v51zm23-54h6v54h-6zm18 0h6v54h-6z','M70 105h100M102 57h36'],
 'archive-silence':['#737989','M87 37h66v59H87zm8 8v43h50V45zm8 8h7v27h-7zm12 0h7v27h-7zm12 0h7v27h-7z','M77 104h86M87 32h66'],
 'tidecaller-conch':['#598992','M94 77q-1-25 25-39 25 3 27 24-3 22-30 27l-22-5zm15-2q18 4 25-10 2-10-10-14-13 3-15 24z','M72 103q12-7 24 0t24 0 24 0 24 0M151 49q10 3 12 12'],
 'thorn-queen-memory':['#8d7391','M90 74 84 47l17 12 19-27 19 27 17-12-6 27zm6 5h48v10H96z','M120 41v28m-12-9 12 9 12-9M77 105h86'],
 'antlered-herd':['#8b825e','M106 52q14-12 28 0v20l-14 14-14-14zm8 7h4v4h-4zm8 0h4v4h-4z','M110 49 98 37l-3-11m8 16-9-2m36 9 12-12 3-11m-8 16 9-2M120 87v14'],
 'starless-herald':['#6f678d','M120 29 126 47 145 47 130 59 136 78 120 67 104 78 110 59 95 47 114 47z','M120 19v-8m-35 21-7-6m77 6 7-6M84 93h72'],
 'throne-without-dawn':['#8a6e79','M94 96V42l10-10 16 15 16-15 10 10v54h-12V73h-28v23zm15-41h22v10h-22z','M82 103h76M120 29V17'],
 'mothfire-lights':['#9e7a65','M120 72q-11-25-30-20 0 19 22 26l8-3 8 3q22-7 22-26-19-5-30 20zm-3-8h6v25h-6z','M115 63l-8-12m18 12 8-12M120 34v-7m-29 14-6-4m64 4 6-4'],
 'mireglass-smugglers':['#688b80','M87 83q13-19 25-19h31l11 19-12 10h-42zm20-19V49h26v15zm8-13h10v8h-10','M72 102q12-7 24 0t24 0 24 0 24 0M116 42h18'],
 'cairnroad-medicine':['#819177','M98 45h44v42H98zm16 8v9h-9v8h9v9h12v-9h9v-8h-9v-9z','M109 45v-8h22v8M82 103h76'],
 'wildsong-flute':['#90a36e','M89 74 142 44l5 8-53 30zm15-3h4v4h-4zm10-6h4v4h-4zm10-6h4v4h-4z','M146 34v13q-7 0-7 4t7 0V39l9-3M86 101q34-14 68 0'],
 'sealflare-laboratory':['#699a9b','M107 31h26v7h-4v22l18 29H93l18-29V38h-4zm10 33-10 18h26l-10-18z','M99 93h42M120 51v-7m-18 17-7-3m50 3 7-3'],
 'gloamreef-depths':['#51818e','M95 87q2-23 25-38 23 15 25 38l-25 8zm17-16h6v5h-6zm10 0h6v5h-6z','M79 102V75l-8-11m8 21 8-12m74 29V75l8-11m-8 21-8-12M70 108h100'],
 'shardclaw-watch':['#82927b','M120 30 145 54l-9 33-16 12-16-12-9-33zm0 13-14 14 6 24 8 6 8-6 6-24z','M112 60h6m4 0h6M85 103l-10-14m80 14 10-14'],
 'lantern-archive':['#9d8760','M87 39q19-7 33 4 14-11 33-4v49q-19-7-33 4-14-11-33-4zm33 4v49','M111 51h18v27h-18zm5-5h8v5h-8M115 56v17m10-17v17'],
 'groveheart-gathering':['#739462','M120 91q-31-22-31-39 0-16 15-16 11 0 16 11 5-11 16-11 15 0 15 16 0 17-31 39z','M120 83V51m0 19-14-10m14 4 14-10M75 103q45-16 90 0'],
 'roads-of-the-accord':['#a68d65','M98 103 111 63h18l13 40zm-13 0h70M120 28v30','M85 50q35-23 70 0M92 43v14m56-14v14M117 76h6m-7 13h8']
};
FirstSet.events.forEach(e=>{scenes[e.id]=e.scene});
function hash(text){let h=2166136261;for(const c of text){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function art(id){
 const s=scenes[id];
 if(!s)throw new Error('Missing event illustration: '+id);
 const h=hash(id),moonX=40+h%160,moonY=16+(h>>8)%22,stars=Array.from({length:14},(_,i)=>{const g=hash(id+i);return `<rect x="${g%236}" y="${(g>>9)%48}" width="${i%3?2:3}" height="${i%3?2:3}" fill="#f3e5bd" opacity="${i%2?.55:.85}"/>`}).join('');
 return `<svg class="eventScene" viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration for ${id.replace(/-/g,' ')}"><defs><linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1118"/><stop offset=".6" stop-color="${s[0]}" stop-opacity=".45"/><stop offset="1" stop-color="#171c24"/></linearGradient><radialGradient id="glow-${id}"><stop offset="0" stop-color="${s[0]}" stop-opacity=".75"/><stop offset="1" stop-color="${s[0]}" stop-opacity="0"/></radialGradient></defs><rect width="240" height="120" fill="url(#sky-${id})"/>${stars}<circle cx="${moonX}" cy="${moonY}" r="9" fill="#f3e5bd" opacity=".8"/><circle cx="${moonX+3}" cy="${moonY-2}" r="8" fill="#0d1118" opacity=".55"/><circle cx="120" cy="61" r="62" fill="url(#glow-${id})"/><path d="M0 92 30 70 58 86 84 66 112 90 150 64 184 88 210 70 240 90v30H0Z" fill="#0d1118" opacity=".55"/><path d="M0 103 35 83 63 98 80 90 99 108h42l20-18 17 8 28-15 34 20v17H0Z" fill="${s[0]}" opacity=".4"/><path d="${s[1]}" fill="${s[0]}" stroke="#e8d6a8" stroke-width="2" stroke-linejoin="round" fill-rule="evenodd"/><path d="${s[1]}" fill="#fff" opacity=".12" transform="translate(-1.5 -1.5)" fill-rule="evenodd"/><path d="${s[2]}" fill="none" stroke="#f3e5bd" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 110h240v10H0Z" fill="#0d1118" opacity=".7"/></svg>`;
}
const api={scenes,art};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversEventArt=api;
})(typeof self!=='undefined'?self:globalThis);
