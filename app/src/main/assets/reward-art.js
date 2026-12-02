(function(root){
'use strict';
const eventArt=typeof require==='function'&&typeof module!=='undefined'?require('./event-art.js'):root.DelversEventArt;
const frame=(label,body)=>`<svg class="rewardArt" viewBox="0 0 64 64" role="img" aria-label="${label}" shape-rendering="crispEdges">${body}</svg>`;
const sets={
 std:{name:'First Adventures Standard',main:'#b8793f',dark:'#4a2b1d',light:'#f0c777',stars:0},
 t2:{name:'First Adventures Veteran',main:'#c98a3c',dark:'#3b2418',light:'#ffd98a',stars:2},
 t3:{name:'First Adventures Legendary',main:'#d9a441',dark:'#2c1a14',light:'#fff0b3',stars:3},
 wards:{name:'Broken Wards Standard',main:'#4f8a7c',dark:'#183530',light:'#bfe5b8',stars:0},
 wards2:{name:'Broken Wards Veteran',main:'#5ba596',dark:'#142b2c',light:'#d4f0c2',stars:2},
 wards3:{name:'Broken Wards Legendary',main:'#7cc0a6',dark:'#10262a',light:'#f1ffd2',stars:3}
};
const star=(x,y,fill)=>`<path d="M${x} ${y-4}l1.6 2.4 2.4 1.6-2.4 1.6L${x} ${y+4}l-1.6-2.4-2.4-1.6 2.4-1.6z" fill="${fill}"/>`;
function gold(amount){
 const coins=amount>=1000?3:amount>=250?2:1,pile=coins===1?[[20,40]]:coins===2?[[10,46],[30,40]]:[[8,48],[30,46],[19,32]];
 const coin=([x,y])=>`<ellipse cx="${x+8}" cy="${y+4}" rx="12" ry="6" fill="#7a4f1d"/><rect x="${x-4}" y="${y-2}" width="24" height="6" fill="#d9a441"/><ellipse cx="${x+8}" cy="${y-2}" rx="12" ry="6" fill="#f5d378"/><ellipse cx="${x+8}" cy="${y-2}" rx="7" ry="3" fill="#c98a2b"/><path d="M${x+2} ${y-3}h4" stroke="#fff0b3" stroke-width="1.5"/>`;
 return frame(`${amount} gold`,`<g${coins===1?' transform="translate(-7 -22) scale(1.4)"':''}>${pile.map(coin).join('')}</g>${star(50,12,'#fff0b3')}${star(12,16,'#f5d378')}`);
}
function dust(amount){
 const fill=amount>=250?'#b9a2ff':'#8fd0e8';
 return frame(`${amount} Arcane Dust`,`<rect x="26" y="8" width="12" height="7" fill="#7b5a3c"/><path d="M28 15h8v8l10 14v16a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V37l10-14z" fill="#1c2b3a" stroke="#cdd9e6" stroke-width="2"/><path d="M22 44h20v9a2 2 0 0 1-2 2H24a2 2 0 0 1-2-2z" fill="${fill}"/>${star(32,36,'#fff')}${star(26,48,'#fff')}${star(39,46,'#e6f6ff')}${star(50,20,fill)}${star(13,24,fill)}`);
}
function pack(id){
 const p=sets[id]||sets.std,wards=id.startsWith('wards');
 const crest=wards?`<path d="M32 18 24 34l6 5-3 11 15-16-7-3z" fill="${p.light}"/>`:`<path d="M32 17c-3 8 5 10 2 18 6-3 9-12 3-18-1 3-3 4-5 0z" fill="${p.light}"/><path d="M26 40h12v4H26z" fill="${p.light}"/>`;
 const marks=Array.from({length:p.stars},(_,i)=>star(32+(i-(p.stars-1)/2)*10,53,'#fff0b3')).join('');
 return frame(`${p.name} pack`,`<path d="M14 6h36l2 4-2 4v36l2 4-2 4H14l-2-4 2-4V14l-2-4z" fill="${p.main}" stroke="${p.dark}" stroke-width="2"/><path d="M14 6h36v8H14zm0 44h36v8H14z" fill="${p.dark}" opacity=".55"/><path d="M19 18h26v30H19z" fill="${p.dark}" opacity=".5"/>${crest}${marks}${p.stars===3?star(48,12,'#fff'):''}<path d="M20 20v-1h6m18 0h-6" stroke="${p.light}" stroke-width="1.5" fill="none" opacity=".7"/>`);
}
function hash(text){let h=2166136261;for(const c of text){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function token(id,label){
 const scene=eventArt.scenes[id];
 if(!scene)throw new Error('Missing event token art: '+id);
 const accent=scene[0],spin=hash(id)%4;
 const studs=Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,x=32+Math.cos(a)*25,y=32+Math.sin(a)*25;return `<rect x="${(x-1.5).toFixed(1)}" y="${(y-1.5).toFixed(1)}" width="3" height="3" fill="${(i+spin)%4===0?'#fff0b3':'#c9a45c'}"/>`}).join('');
 return frame(`${label||id} token`,`<circle cx="32" cy="32" r="29" fill="#3a2a1d" stroke="#e8d6a8" stroke-width="2"/><circle cx="32" cy="32" r="22" fill="${accent}" stroke="#171c24" stroke-width="2"/>${studs}<svg x="12" y="14" width="40" height="40" viewBox="64 20 112 100"><path d="${scene[1]}" fill="#171c24" stroke="#f3e5bd" stroke-width="4" stroke-linejoin="round" fill-rule="evenodd"/></svg>`);
}
const api={sets,gold,dust,pack,token};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversRewardArt=api;
})(typeof self!=='undefined'?self:globalThis);
