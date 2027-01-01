(function(root){
const C=typeof require!=='undefined'?require('./cards.js'):root.DelversCards;
const {COLS,ROWS,NT,imm,BN}=C;
let G=null;const use=g=>{G=g};
// Seeded RNG (mulberry32) when the state carries G.rs, so a server can replay matches exactly; otherwise Math.random.
function rnd(){if(G&&G.rs!=null){let t=G.rs=(G.rs+0x6D2B79F5)>>>0;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}return Math.random()}
const d20=()=>1+Math.floor(rnd()*20),opp=s=>s=='p'?'e':'p';
const row=i=>Math.floor(i/COLS),dist=(a,b)=>Math.abs(row(a)-row(b))+Math.abs(a%COLS-b%COLS);
const stat=k=>{const st=G&&G.event&&G.event.st;if(st)st[k]++};
const ev=e=>{if(G&&G.fx)(G.ev||(G.ev=[])).push(e)},ix=c=>c?G.b.indexOf(c):-1;
const has=(c,k)=>!!c&&(c.kw==k||(c.k2||'').split(' ').includes(k));
const mk=d=>d.t=='c'?{...d,mhp:d.hp,mv:0,ready:false,sleep:0}:{...d};
const units=s=>G.b.filter(u=>u&&u.o==s);
const LOG_LIMIT=2000;
const log=(m,kind='info',side)=>{G.log.unshift(m);G.log=G.log.slice(0,3);const history=G.history||(G.history=[]);history.push({id:G.historySeq=(G.historySeq||0)+1,text:m,kind,side:side||G.activeTurn||G.turn||'p',turnSide:G.activeTurn||G.turn||'p',turn:G.turnNo||1});if(history.length>LOG_LIMIT){history.shift();G.historyDropped=(G.historyDropped||0)+1}};
function rollFirst(){
 const rounds=[];let p,e;
 do{p=d20();e=d20();rounds.push({p,e});
  log(`Opening d20: ${p}${p===e?' (tie; reroll).':'.'}`,'roll','p');
  log(`Opening d20: ${e}${p===e?' (tie; reroll).':'.'}`,'roll','e');
 }while(p===e);
 const winner=p>e?'p':'e';
 log('Wins the opening roll and goes first.','info',winner);
 return{rounds,winner,rolled:{p:false,e:false}};
}
function draw(s){const X=G[s];if(!X.deck.length){X.hp-=2;log('Hero takes 2 fatigue damage (empty deck).','damage',s);if(X.hp<=0)G.over=opp(s);return}const c=X.deck.pop();if(X.hand.length<7)X.hand.push(c)}
function startTurn(s){G.phase='start';const X=G[s];G.turnNo=(G.turnNo||0)+1;G.activeTurn=s;X.max=Math.min(X.cap||10,X.max+1);X.mp=X.max;log(`Turn ${G.turnNo}: ${X.mp}/${X.max} mana, hero ${X.hp}/${X.mx} HP.`,'turn',s);draw(s);units(opp(s)).forEach(c=>{c.slowActive=0});units(s).forEach(c=>{if(has(c,'regen')){const n=Math.min(2,c.mhp-c.hp);c.hp+=n;if(n)log(`${c.name} regenerates ${n} HP (${c.hp}/${c.mhp}).`,'heal',s)}if(has(c,'heal')){const n=Math.min(1,X.mx-X.hp);X.hp+=n;if(n)log(`${c.name} heals the hero for ${n} (${X.hp}/${X.mx} HP).`,'heal',s)}c.fresh=0;c.u2=0;c.cl=0;c.moved=0;c.blinked=0;c.slowActive=c.slowPending||0;c.slowPending=0;if(c.sleep>0){c.sleep--;c.mv=0;c.ready=false;log(`${c.name} cannot act this turn (${c.sleep} turns of sleep remaining).`,'status',s)}else{c.mv=Math.max(0,c.init-c.slowActive);c.ready=true;if(c.slowActive)log(`${c.name} is slowed this turn (${c.mv}/${c.init} movement).`,'status',s)}})}
function dmg(s,c,n,cr){if(s=='e'&&cr)stat('crits');if(c){if(n>0&&has(c,'hide')&&!c.shed){c.shed=1;log(`${c.name}'s Stonehide shrugs off the blow.`,'status',s);return}if(n>1&&has(c,'tough')&&G.hit)n--;ev({k:'dmg',i:ix(c),s,n,cr});c.hp-=n;log(`${c.name} takes ${n} damage (${Math.max(0,c.hp)}/${c.mhp} HP).`,'damage',s);if(c.hp<=0){ev({k:'die',i:ix(c),s});if(s=='e')stat('kills');G.b[G.b.indexOf(c)]=null;log(c.name+' falls.','status',s);if(has(c,'rites')&&!G.over){log(`${c.name}'s Last Rites mend the hero.`,'status',s);heal(s,null,2)}}}else{ev({k:'dmg',i:-1,s,n,cr});G[s].hp-=n;log(`Hero takes ${n} damage (${Math.max(0,G[s].hp)}/${G[s].mx} HP).`,'damage',s);if(G[s].hp<=0)G.over=opp(s)}}
function heal(s,c,n){ev({k:'heal',i:ix(c),s,n});const before=c?c.hp:G[s].hp;if(c)c.hp=Math.min(c.mhp,c.hp+n);else G[s].hp=Math.min(G[s].mx,G[s].hp+n);const after=c?c.hp:G[s].hp;log(`${c?c.name:'Hero'} heals ${after-before} HP (${after}/${c?c.mhp:G[s].mx}).`,'heal',s)}
const WARD=2;
const spellDamage=(c,n)=>c&&has(c,'ward')&&n>1?Math.max(1,n-WARD):n;
const half=(x,n)=>saves(x)?(has(x,'evasion')?0:n>>1):n;
function spellDmg(s,c,n){if(n<=0){if(c)log(`${c.name} evades the spell.`,'status',s);return}const amount=spellDamage(c,n);if(amount<n)log(`${c.name}'s Ward reduces spell damage by ${n-amount}.`,'status',s);dmg(s,c,amount)}
function saves(c){if(!c)return 0;const r=d20(),k=r>=c.save;ev({k:'roll',s:c.o,n:r,text:`${c.name} Save · needs ${c.save}+`,why:'save',who:c.name,need:c.save,ok:k});log(`${c.name} Save: rolls ${r} (needs ${c.save}+): ${k?'resisted':'failed'}.`,'roll',c.o);return k}
function roll(a,ac,tn,why){const need=Math.min(20,Math.max(2,a.thac0-ac-(has(a,'keen')?1:0))),r=d20(),hit=r==20||(r>1&&r>=need);ev({k:'roll',s:a.o,n:r,text:`${a.name} attack · needs ${need}+`,why:why||'attack',who:a.name,tgt:tn,need,ok:hit,crit:r==20});log(`${a.name} rolls ${r} (needs ${need}+): ${r==20?'CRIT!':hit?'hit':'miss'}`,'roll',a.o);return hit?(r==20?2:1):0}
function move(s,from,to){G.phase='main';const u=G.b[from];G.b[to]=u;G.b[from]=null;u.mv-=dist(from,to);u.moved=1;ev({k:'mov',i:to,f:from,s,name:u.name});log(`${u.name} moves R${row(from)+1} C${from%COLS+1} to R${row(to)+1} C${to%COLS+1} (${u.mv}/${u.init} movement left).`,'move',s)}
function pushDestination(g,s,u){const from=g.b.indexOf(u),to=from+(s==='p'?-COLS:COLS);return from>=0&&u.o!==s&&to>=0&&to<NT&&!g.b[to]?to:-1}
function push(s,u){const from=ix(u),to=pushDestination(G,s,u);if(to<0)return false;G.b[to]=u;G.b[from]=null;ev({k:'mov',i:to,s:u.o});log(`${u.name} is pushed back one tile.`,'move',u.o);return true}
function drawValue(g,s,c){
 const x=g[s],available=Math.min(c.n,x.deck.length,Math.max(0,8-x.hand.length)),fatigue=Math.max(0,c.n-x.deck.length)*2;
 return fatigue>=x.hp?0:Math.max(0,available*2-fatigue);
}
function refreshValue(g,s,u){
 const from=g.b.indexOf(u);if(from<0||u.o!==s)return 0;
 const foes=g.b.map((c,i)=>c&&c.o!==s?i:-1).filter(i=>i>=0),home=i=>s==='p'?row(i):ROWS-1-row(i);
 const cells=mv=>g.b.map((c,i)=>(i===from||!c&&dist(from,i)<=mv)?i:-1).filter(i=>i>=0);
 const refreshed=cells(Math.max(0,u.init-(u.slowActive||0))),current=cells(u.mv);
 const attacks=has(u,'dbl')?2:1,remaining=u.ready?(has(u,'dbl')&&u.u2?1:attacks):0;
 const inRange=refreshed.some(i=>home(i)<u.rch||foes.some(j=>dist(i,j)<=u.rch));
 const attackGain=u.atk>0&&inRange?(attacks-remaining)*u.atk:0;
 const gap=i=>Math.min(Math.max(0,home(i)-u.rch+1),...foes.map(j=>Math.max(0,dist(i,j)-u.rch)));
 const movementGain=Math.max(0,Math.min(...current.map(gap))-Math.min(...refreshed.map(gap)));
 return attackGain+movementGain;
}
// A creature may strike any foe within its reach. The foe only strikes back if the attacker is within the foe's own reach.
function attack(s,a,t){G.phase='combat';const o=opp(s),tc=t.c,d=tc?dist(G.b.indexOf(a),G.b.indexOf(tc)):0;log(`${a.name} attacks ${tc?tc.name:'the opposing hero'}.`,'attack',s);ev({k:'atk',f:ix(a),i:ix(tc),s:o});let aim=tc?tc.ac:10;if(tc&&has(tc,'blink')&&!tc.blinked){tc.blinked=1;aim-=3;log(`${tc.name} blinks out of the way.`,'status',o)}const m=roll(a,aim,tc?tc.name:'the opposing hero');
 if(!m)ev({k:'miss',i:ix(tc),s:o});
 if(m){G.hit=1;const bs=has(a,'back')&&tc&&tc.hp==tc.mhp,mult=m+(bs?1:0);if(bs)log('Backstab!','attack',s);const bonus=(has(a,'charge')&&a.moved?1:0)+(has(a,'smite')&&tc&&(tc.cls=='U'||tc.cls=='Q')?2:0);dmg(o,tc,a.atk*mult+bonus,m==2);G.hit=0;if(has(a,'lifelink'))heal(s,null,1);if(tc&&has(tc,'thorns')&&a.hp>0){log(tc.name+' reflects 1 Thorns damage.','status',o);dmg(s,a,1)}
  if(tc&&tc.hp>0&&!imm(tc)){
   if(has(a,'poison')&&!saves(tc)){log(tc.name+' is poisoned!','status',o);dmg(o,tc,2)}
   else if(has(a,'para')&&!saves(tc)){log(tc.name+' is paralysed!','status',o);tc.sleep=1;tc.ready=false;tc.mv=0}}
  if(tc&&tc.hp>0&&has(a,'sunder')&&tc.ac<10){tc.ac++;log(tc.name+' loses 1 Guard.','status',o)}
  if(tc&&tc.hp>0&&has(a,'wither')&&tc.mhp>1){tc.mhp--;tc.hp=Math.min(tc.hp,tc.mhp);log(tc.name+' withers (max health '+tc.mhp+').','status',o)}
  if(tc&&tc.hp>0&&has(a,'drain')&&tc.atk>0){tc.atk--;log(tc.name+' loses 1 attack.','status',o)}}
 const killed=tc&&tc.hp<=0;if(has(a,'dbl')&&!a.u2){a.u2=1;a.ready=true}else if(killed&&a.hp>0&&has(a,'cleave')&&!a.cl){a.cl=1;a.ready=true;log(a.name+' cleaves onward.','attack',s)}else a.ready=false;
 if(tc&&tc.hp>0&&a.hp>0&&!G.over){if(d<=tc.rch){log(`${tc.name} counters ${a.name}.`,'attack',o);const m2=roll(tc,a.ac,a.name,'counter');if(m2){G.hit=1;dmg(s,a,tc.atk*m2);G.hit=0}}else log(`${tc.name} cannot reach ${a.name}.`,'status',o)}}
function ok(tg,s,t,c){const en=t.side!=s;if(tg=='allyC'&&c&&c.slot&&t.c&&t.c['s'+c.slot])return false;return tg=='any'?en:tg=='enemyC'?en&&!!t.c:tg=='ally'?!en:tg=='allyC'?!en&&!!t.c:false}
function mres(x,s){if(has(x,'mr')&&x.o!=s){const r=d20();ev({k:'roll',s:x.o,n:r,text:`${x.name} magic resistance · needs 16+`,why:'mr',who:x.name,need:16,ok:r>=16});log(`${x.name} magic resistance: rolls ${r} (needs 16+): ${r>=16?'spell blocked':'spell passes'}.`,'roll',x.o);return r>=16}return false}
const AREA={splash:1,blast:1,col:1,rowl:1,chain:1},col=i=>i%COLS;
// Who a spell hits when aimed at creature tc: [creature, damage] pairs. Used by the rules, the AI and the UI hint.
function hits(s,c,tc){const o=opp(s),E=units(o),i=ix(tc),k=c.kind,n2=c.n2==null?c.n:c.n2,rest=E.filter(x=>x!==tc);let r=[[tc,c.n]];
 if(k=='splash')rest.forEach(x=>dist(ix(x),i)==1&&r.push([x,n2]));
 else if(k=='blast')rest.forEach(x=>{const j=ix(x);Math.abs(row(j)-row(i))<=1&&Math.abs(col(j)-col(i))<=1&&r.push([x,n2])});
 else if(k=='col')rest.forEach(x=>col(ix(x))==col(i)&&r.push([x,c.n]));
 else if(k=='rowl')rest.forEach(x=>row(ix(x))==row(i)&&r.push([x,c.n]));
 else if(k=='chain'){let cur=tc,n=c.n;const seen=[tc];for(let h=0;h<2;h++){n-=c.d||2;if(n<1)break;const nx=rest.filter(x=>!seen.includes(x)&&dist(ix(x),ix(cur))<=2).sort((a,b)=>dist(ix(a),ix(cur))-dist(ix(b),ix(cur))||ix(a)-ix(b))[0];if(!nx)break;seen.push(nx);r.push([nx,n]);cur=nx}}
 return r}
function cast(s,c,t){G.phase='main';const o=opp(s);if(s=='p')stat('spells');ev({k:'spell',kind:c.kind,name:c.name,look:{...c.look},caster:s,target:t?(t.c?t.c.name:t.side==s?'own hero':'opposing hero'):c.kind=='draw'||c.kind=='mana'?'self':c.kind=='mheal'?'all allies':'all foes',i:t&&t.c?ix(t.c):-1,s:t?t.side:c.kind=='draw'||c.kind=='mana'||c.kind=='mheal'?s:o,all:c.kind=='aoe'||c.kind=='turn'||c.kind=='mheal'||c.kind=='scatter'});log((s=='p'?'You use ':'Foe uses ')+c.name+(t?' on '+(t.side==s?'allied ':'opposing ')+(t.c?t.c.name:'hero'):'')+'.','spell',s);
 resolveSpell(s,c,t);
 if(!G.over&&c.bonus){
  const b=c.bonus;
  if(b.heroHeal)heal(s,null,b.heroHeal);
  if(b.mana)G[s].mp=Math.min(10,G[s].mp+b.mana);
  if(b.guard){t.c.ac-=b.guard;log(`${t.c.name} gains ${b.guard} Guard.`,'status',s)}
  if(b.targetKw&&!has(t.c,b.targetKw)){t.c.k2=((t.c.k2||'')+' '+b.targetKw).trim();if(b.targetKw==='haste'&&t.c.fresh){t.c.ready=true;t.c.mv=Math.max(0,t.c.init-(t.c.slowActive||0))}log(`${t.c.name} gains ${C.KW[b.targetKw]}.`,'status',s)}
  if(b.allKw)for(const u of units(s))if(!has(u,b.allKw)){u.k2=((u.k2||'')+' '+b.allKw).trim();log(`${u.name} gains ${C.KW[b.allKw]}.`,'status',s)}
  if(b.draw)for(let i=0;i<b.draw&&!G.over;i++)draw(s);
 }
}
function resolveSpell(s,c,t){const o=opp(s);
 if(c.kind=='dmg'){if(mres(t.c,s))return;const n=half(t.c,c.n);spellDmg(t.side,t.c,n)}
 else if(AREA[c.kind]){if(!t.c){spellDmg(t.side,null,c.n);return}hits(s,c,t.c).forEach(([x,n])=>{if(x.hp<=0||mres(x,s))return;n=half(x,n);spellDmg(o,x,n)})}
 else if(c.kind=='heal')heal(t.side,t.c,c.n);
 else if(c.kind=='aoe')units(o).forEach(x=>{if(mres(x,s))return;const n=half(x,c.n);spellDmg(o,x,n)});
 else if(c.kind=='draw'){for(let i=0;i<c.n;i++)draw(s)}
 else if(c.kind=='mana')G[s].mp=Math.min(10,G[s].mp+c.n)
 else if(c.kind=='mheal'){units(s).forEach(x=>heal(s,x,c.n));heal(s,null,c.n)}
 else if(c.kind=='turn')units(o).filter(x=>x.cls=='U').forEach(x=>spellDmg(o,x,c.n))
 else if(c.kind=='haste'){t.c.ready=true;t.c.mv=Math.max(0,t.c.init-(t.c.slowActive||0));t.c.u2=0;t.c.sleep=0}
 else if(c.kind=='sleep'){if(imm(t.c))log(t.c.name+' is immune.','status',t.side);else if(!mres(t.c,s)&&!saves(t.c)){t.c.sleep=c.n||1;t.c.ready=false;t.c.mv=0;log(`${t.c.name} sleeps for ${t.c.sleep} turns.`,'status',t.side)}}
 else if(c.kind=='slow'){if(!mres(t.c,s)&&!saves(t.c)){t.c.slowPending=Math.max(t.c.slowPending||0,c.n);log(`${t.c.name} will lose ${c.n} movement next turn.`,'status',t.side)}}
 else if(c.kind=='weaken'){if(!mres(t.c,s)&&!saves(t.c)){const amount=Math.min(c.n,t.c.atk);t.c.atk-=amount;log(`${t.c.name} loses ${amount} attack.`,'status',t.side)}}
 else if(c.kind=='push'){if(mres(t.c,s))return;const saved=saves(t.c);spellDmg(t.side,t.c,saved?(has(t.c,'evasion')?0:c.n>>1):c.n);if(!saved&&t.c.hp>0&&!push(s,t.c))log(`${t.c.name} cannot be pushed back.`,'status',t.side)}
 else if(c.kind=='scatter'){const targets=units(o).slice().sort((a,b)=>s==='p'?ix(a)-ix(b):ix(b)-ix(a));for(const u of targets)if(pushDestination(G,s,u)>=0&&!mres(u,s)&&!saves(u))push(s,u)}
 else if(c.kind=='bless'){const b=c.n||1;t.c.atk+=b;t.c.hp+=b;t.c.mhp+=b}
 else if(c.kind=='gear'){const d=c.d,u=t.c;u.atk+=d.atk||0;u.thac0+=d.thac0||0;u.ac+=d.ac||0;u.init+=d.init||0;u.mv+=d.init||0;u.save+=d.save||0;u.hp+=d.hp||0;u.mhp+=d.hp||0;u.rch+=d.rch||0;if(d.kw&&!has(u,d.kw)){u.k2=((u.k2||'')+' '+d.kw).trim();if(d.kw=='haste'&&u.fresh){u.ready=true;u.mv=Math.max(0,u.init-(u.slowActive||0))}}if(c.slot){u['s'+c.slot]=1;u.gear={...u.gear,[c.slot]:c.name}}}}
function play(s,c,t,pos){G.phase='main';const X=G[s];X.hand=X.hand.filter(x=>x!==c);X.mp-=c.cost;if(c.t=='c'){c.o=s;c.fresh=1;c.mv=has(c,'haste')?c.init:0;c.ready=has(c,'haste');G.b[pos]=c;ev({k:'sum',i:pos,s});log((s=='p'?'You summon ':'Foe summons ')+c.name+'.','summon',s);
 if(has(c,'rally'))for(const ally of units(s))if(ally!==c&&dist(pos,ix(ally))===1){ally.atk++;log(`${c.name} rallies ${ally.name} (+1 attack).`,'status',s)}
if(has(c,'dread'))for(const foe of units(opp(s)))if(dist(pos,ix(foe))===1){foe.slowPending=Math.max(foe.slowPending||0,1);log(`${foe.name} is gripped by dread and will lose 1 movement next turn.`,'status',opp(s))}
 if(has(c,'scout')){log(`${c.name} scouts: draw 1 card.`,'status',s);draw(s)}
 }else cast(s,c,t)}
const api={LOG_LIMIT,AREA,hits,has,use,rnd,d20,rollFirst,opp,row,dist,mk,units,log,draw,startTurn,dmg,heal,spellDamage,saves,roll,attack,move,pushDestination,drawValue,refreshValue,ok,mres,cast,play};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DelversEngine=api;
})(typeof self!=='undefined'?self:globalThis);
