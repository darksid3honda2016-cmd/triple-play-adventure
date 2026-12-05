import {soloOf,S,load,save,reset,level,levelXp,SKINS,ACH,award,MAX,EMAX,KINDS,KNAME,cleared,current,nextKind,unlocked,count,energy,energyWait,clock,$,h,btn,toast,modal,closeModal,sfx} from './core.js';
import {music,hush} from './audio.js';
import {icon,chips} from './icons.js';
import {burst} from './burst.js';
import {rush} from './rush.js';
import {secrets,pic,CURIOS} from './secrets.js';
import {art,hubTab,TABS,badge,story,STORY,chest,chestState,chestNeed,tutorial,installHelp,openGift} from './rewards.js';
import {sync} from './leaderboard.js';
import {allStars} from './rewards.js';
import './touch.js';
import {winter} from './winter.js';
let stop=null,every=null;
let unhub=null;function show(...kids){unhub?.();unhub=null;stop?.();stop=null;clearInterval(every);closeModal();const s=$('#screen');s.className='';s.replaceChildren(...kids.flat().filter(Boolean));s.scrollTop=0;return s}
const page=(title,back,...kids)=>{music('menu');return show(h('header',{},btn('‹',back||menu,'sm back'),h('h1',{},title),h('span',{class:'sp'})),...kids.flat())};
const wallet=()=>h('div',{class:'wallet'},h('span',{},`Rank ${level()}`),...[['gold',S.gold],['crystals',S.crystals],['star',S.stars],['relics',S.relics]].map(([k,v])=>h('span',{},icon(k),''+v)));
/* ---------- main menu ---------- */
const wal=()=>h('div',{class:'mwal'},...[['star',allStars(),()=>hub('rewards')],['crystals',S.crystals,()=>hub('shop')],['gold',S.gold,()=>hub('shop')]].map(([k,v,f])=>h('button',{onclick:()=>{sfx('tap');f()}},icon(k),h('b',{},v.toLocaleString()),h('i',{},'+'))),h('button',{class:'gear','aria-label':'Settings',onclick:()=>{sfx('tap');settings()}},icon('gear')));
function menu(){sync();music('menu');const n=current(),done=count(),en=h('span'),B=badge();
 const tap=(cls,fn,...k)=>h('button',{class:cls,onclick:()=>{sfx('tap');fn()}},...k);
 const game=(pic,t,fn)=>tap('game3',fn,art(pic),h('b',{},t));
 const TI={rewards:()=>art('gift'),collection:()=>icon('book'),events:()=>icon('star'),shop:()=>icon('bag'),leaders:()=>icon('trophy')};
 show(h('div',{class:'mm'},h('div',{class:'mbg'},art('castle','moon')),wal(),
  h('div',{class:'brand'},h('h1',{},'Triple-Play'),h('h2',{},'ADVENTURE')),
  h('div',{class:'heroart'},h('div',{class:'rays on'}),art('santa'),tap('en',energyInfo,icon('energy'),en),tap('en who',profile,icon('trophy'),'Rank '+level())),
  tap('road500 orn',road,art('chest'),h('div',{},h('b',{},'★ Road to 500'),h('div',{class:'meter big'},h('i',{style:`width:${Math.max(2,done/MAX*100)}%`})),h('small',{},`${done} / ${MAX} · Story, events and star chests`))),
  tap('cta',()=>play(n,nextKind(n)),h('b',{},'Continue Adventure'),h('small',{},`Level ${n} · ${KNAME[nextKind(n)]}`)),
  h('div',{class:'games'},game('g_b','Mystic Burst',()=>soloMenu('b')),game('g_r','Frostline Rush',rushMenu),game('g_s','Forgotten Secrets',()=>soloMenu('s'))),
  h('nav',{class:'tabs'},...TABS.map(([k,t])=>tap('tab',()=>hub(k),TI[k](),h('b',{},t),k==='rewards'&&B?h('em',{},''+B):null)))));
 $('#screen').className='menu-screen';
 const upd=()=>{const e=energy();en.textContent=e<EMAX?`${e}/${EMAX} · ${clock(energyWait())}`:`${e}/${EMAX}`};upd();every=setInterval(upd,1000)}
function hub(tab){music('menu');const keep=$('#screen').dataset.tab===tab?$('#screen').scrollTop:0,body=h('div',{class:'hubbody'});
 const s=show(h('header',{},btn('‹',menu,'sm back'),h('h1',{},TABS.find(t=>t[0]===tab)[1]),h('span',{class:'sp'})),wal(),h('nav',{class:'htabs'},...TABS.map(([k,t])=>h('button',{class:k===tab?'on':'',onclick:()=>{sfx('tap');hub(k)}},t))),body);
 unhub=hubTab(tab,body,{hub,road},collectionExtra);s.dataset.tab=tab;s.scrollTop=keep}
const inventory=()=>hub('shop'),daily=()=>hub('rewards'),collection=()=>hub('collection');
function energyInfo(){const p=h('p');const f=()=>p.textContent=energy()>=EMAX?'Energy is full.':'Next energy in '+clock(energyWait());f();clearInterval(every);every=setInterval(f,1000);
 modal(`Energy ${energy()}/${EMAX}`,[icon('energy','big'),p,h('p',{},'A failed stage costs 1. One returns every 5 minutes.')],[btn('Refill · 20 gems',()=>{if(energy()>=EMAX)return toast('Already full');if(S.crystals<20)return toast('Not enough gems');S.crystals-=20;S.energy=EMAX;save();sfx('win');menu()}),btn('Close',menu,'alt')])}
function rushMenu(){const n=current();modal('Frostline Rush',[h('p',{},`Best ${S.rush.best} m`)],[btn(`Level ${n} stage`,()=>play(n,'r')),btn('Endless run',()=>play(0,'r')),btn('Close',closeModal,'alt')])}
function soloMenu(k){const n=current(),p=soloOf(k),s=p.next,got=Object.values(p.stars).reduce((a,b)=>a+b,0);
 modal(KNAME[k],[h('p',{},`Solo level ${s} of ${MAX} · ★ ${got}`)],[btn(`${KNAME[k]} only · Level ${s}`,()=>play(s,k,true)),s>1&&btn('Choose a solo level',()=>soloLevels(k),'alt'),btn(`Adventure road · Level ${n}`,()=>play(n,k),'alt'),btn('Close',closeModal,'alt')].filter(Boolean))}
function soloLevels(k){const p=soloOf(k);modal('Solo levels',[h('div',{class:'pick'},...Array.from({length:p.next},(_,i)=>p.next-i).map(l=>h('button',{class:k==='b'&&l%10===0?'boss':'',onclick:()=>{sfx('tap');play(l,k,true)}},h('b',{},''+l),h('small',{},'★'.repeat(p.stars[l]||0)||'·'))))],[btn('Back',()=>soloMenu(k),'alt')])}
function play(n,k,solo){if(!solo&&n&&!unlocked(n,k)){toast('Finish '+KNAME[nextKind(current())]+' first');return}if(energy()<1&&!S.set.tester){show();menu();return energyInfo()}
 if(!S.seen[k]){tutorial(k,()=>play(n,k,solo));return}
 const root=show();root.className='play';music({b:'burst',r:'rush',s:'secrets'}[k]);
 const exit=a=>{if(solo){if(a==='retry')play(n,k,true);else if(a==='next')play(Math.min(MAX,n+1),k,true);else{menu();soloMenu(k)}}else if(a==='retry')play(n,k);else if(a==='next'){if(k==='s')play(Math.min(MAX,n+1),'b');else play(n,KINDS[KINDS.indexOf(k)+1])}else road(n)};
 stop=k==='b'?burst(root,n,exit,solo):k==='r'?rush(root,n,exit):secrets(root,n,exit,solo);window.__game=stop.debug}
/* ---------- 500-level road ---------- */
const REALM=[['Evergreen Haven','#17694a'],['Candy Cane Peaks','#a8324a'],['North Pole Kingdom','#2f6db5'],['Gingerbread Village','#9a5a2c'],['Starlight Hollow','#3b2f8f']];
function road(focus){const cur=current();focus||=cur;const H=130,X=n=>50+Math.sin(n*.85)*29,Y=n=>(MAX-n)*H+90,total=MAX*H+60;
 const track=h('div',{class:'road',style:`height:${total}px`});
 for(let a=1;a<=MAX;a+=10){const [name,col]=REALM[(a/10|0)%5];track.append(h('div',{class:'band',style:`top:${Y(a+9)-65}px;height:${H*10}px;--c:${col}`},h('b',{},`${name} · ${a}–${a+9}`),...Array.from({length:7},(_,i)=>{const n=a+i+(i>3?2:0),left=X(Math.min(a+9,n))>50;return h('span',{class:'deco d'+(i+a)%4,style:`top:${80+i*172}px;${left?'left':'right'}:${6+i%3*5}%`})})))}
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox',`0 0 100 ${total}`);svg.setAttribute('preserveAspectRatio','none');
 let d=`M${X(1)} ${Y(1)}`;for(let n=2;n<=MAX;n++)d+=`C${X(n-1)} ${Y(n-1)-H/2} ${X(n)} ${Y(n)+H/2} ${X(n)} ${Y(n)}`;
 svg.innerHTML=`<path d="${d}" class="r1"/><path d="${d}" class="r2"/>`;track.append(svg);
 for(let n=1;n<=MAX;n++){const open=S.set.tester||n<=cur;track.append(h('button',{class:'node'+(n===cur?' cur':'')+(cleared(n)?' done':'')+(open?'':' lock')+(n%10?'':' boss'),style:`left:${X(n)}%;top:${Y(n)}px`,onclick:()=>{sfx('tap');open?levelCard(n):toast('Complete level '+cur+' first')}},h('b',{},''+n),h('i',{},...KINDS.map(k=>h('s',{class:S.levels[n]?.[k]?'on':''})))))}
 for(let k=1;k<=MAX/10;k++){const n=k*10,st=chestState(k);track.append(h('button',{class:'rchest '+st,style:`left:${X(n)>50?X(n)-30:X(n)+30}%;top:${Y(n)}px`,onclick:()=>{sfx('tap');chest(k,()=>road(n))}},art('chest'),h('small',{},st==='done'?'✓':'★ '+chestNeed(k))))}
 const s=page('Level Road',menu,wallet(),h('p',{class:'next'},`${count()} of ${MAX} levels complete`),track);
 const go=n=>s.scrollTop=track.offsetTop+Y(n)-s.clientHeight/2;go(focus);
 const ch=STORY.findLastIndex(c=>cur>=c[0]);if(ch>=0&&!S.story.includes(ch))story(ch);
 $('#app').querySelector('.jump')?.remove();s.append(h('button',{class:'btn sm jump',onclick:()=>go(cur)},'◎ Level '+cur))}
function levelCard(n){modal('Level '+n,[h('p',{},REALM[((n-1)/10|0)%5][0]),...KINDS.map((k,i)=>{const st=S.levels[n]?.[k]||0,ok=unlocked(n,k);return h('button',{class:'row'+(ok?'':' lock'),onclick:()=>{sfx('tap');ok?play(n,k):toast('Beat the stage above first')}},h('span',{},`${i+1}. ${KNAME[k]}`),h('small',{class:'mini'},...[0,1,2].map(j=>icon('star',j<st?'':'off'))))})],[btn('Close',closeModal,'alt')])}
/* ---------- player screens ---------- */
function profile(){const l=level(),a=levelXp(l),b=levelXp(l+1);const name=h('input',{value:S.name,maxlength:16,'aria-label':'Player name'});name.onchange=()=>{S.name=name.value.trim()||'Wayfarer';save();toast('Name saved')};
 page('Player Profile',menu,wallet(),h('div',{class:'panel'},name,h('p',{},`Rank ${l} · ${S.xp-a} / ${b-a} XP`),h('div',{class:'meter'},h('i',{style:`width:${(S.xp-a)/(b-a)*100}%`})),h('p',{},`Road level ${current()} · ${count()} complete`),h('p',{},`Best run ${S.rush.best} m · ${S.rush.runs} runs`)),h('h2',{},'Achievements'),...ACH.map(([id,t,d])=>{const got=S.ach.includes(id);return h('div',{class:'row card2'+(got?'':' lock')},icon('trophy',got?'':'off'),h('span',{},t,h('small',{},d)))}))}
function collectionExtra(){const done=count(),got=done/10|0;
 return[h('section',{class:'orn'},h('h3',{},`Realm artifacts ${got}/50`),h('p',{},'One artifact for every 10 levels completed.'),h('div',{class:'icons'},...Array.from({length:Math.min(50,got+4)},(_,i)=>h('figure',{class:i<got?'':'lock'},icon(i<got?'relics':'chest',i<got?'':'off',i*.15),h('figcaption',{},i<got?REALM[i%5][0]+' '+(1+(i/5|0)):'Level '+(i+1)*10))))),
 h('section',{class:'orn'},h('h3',{},`Curios ${CURIOS.filter(c=>S.curios.includes(c)).length}/${CURIOS.length}`),h('div',{class:'icons'},...CURIOS.map((id,i)=>{const g=S.curios.includes(id);return h('figure',{class:g?'bob':'',style:`animation-delay:${-i*.2}s`},pic(id,g),h('figcaption',{},g?id:'?'))})))]}
function settings(){const row=(k,t)=>h('div',{class:'row'},h('span',{},t),btn(S.set[k]?'On':'Off',()=>{S.set[k]=!S.set[k];save();music();settings()},'sm price'));
 page('Settings',menu,row('sfx','Sound effects'),row('bgm','Music'),h('div',{class:'row'},h('span',{},'Music volume'),btn(['Soft','Medium','Full'][S.set.vol??1],()=>{S.set.vol=((S.set.vol??1)+1)%3;save();music();settings()},'sm price')),row('lite','Battery saver (fewer effects)'),row('tester','Tester mode (all levels, free energy)'),btn('Add game to Home Screen',installHelp),btn('Show how-to-play tips again',()=>{S.seen={};save();toast('Tips will show again')},'alt'),
 h('p',{class:'next'},'No sound on iPhone? Check the silent switch and volume.'),
 btn('Reset all progress',()=>modal('Erase save?',[h('p',{},'This cannot be undone.')],[btn('Erase',()=>{reset();menu()}),btn('Cancel',closeModal,'alt')]),'alt'),h('p',{class:'next'},'Progress saves automatically on this device.'))}
load();winter($('#app'));for(const ev of['pointerdown','touchend'])addEventListener(ev,()=>music(),{once:true});
document.addEventListener('visibilitychange',()=>hush(document.hidden));
for(const ev of['gesturestart','dblclick'])document.addEventListener(ev,e=>e.preventDefault());
const bar=h('i'),logo=()=>h('div',{class:'logo'},h('img',{src:'icon180.png',class:'appicon',alt:''}),h('small',{},'TRIPLE-PLAY'),h('b',{},'ADVENTURE'));show(h('div',{class:'boot'},logo(),h('div',{class:'meter big'},bar),h('p',{},'Waking the realms…')));
const need=['img/ui/santa.webp','img/ui/castle.webp','img/ui/chest.webp','img/ui/gift.webp','img/ui/g_b.webp','img/ui/g_r.webp','img/ui/g_s.webp','img/mb/bg.jpg'];let ready=0,started=false;
const begin=()=>{if(started)return;started=true;show(h('div',{class:'boot'},logo(),btn('Tap to begin',()=>{music('menu');menu()},'big')))};
for(const u of need){const i=new Image();i.onload=i.onerror=()=>{bar.style.width=++ready/need.length*100+'%';if(ready===need.length)setTimeout(begin,200)};i.src=u}setTimeout(begin,6000);
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
window.__tpa={hub,openGift:t=>openGift(t,()=>hub('rewards')),play,menu,road,profile,inventory,collection,daily,settings,S:()=>S};
