import {soloOf,S,load,save,reset,level,levelXp,SKINS,ACH,award,MAX,EMAX,KINDS,KNAME,cleared,current,nextKind,unlocked,count,energy,energyWait,clock,$,h,btn,toast,modal,closeModal,sfx} from './core.js';
import {music,hush} from './audio.js';
import {icon,chips} from './icons.js';
import {glow,flake,lights,sleigh} from './art.js';
import {burst} from './burst.js';
import {rush} from './rush.js';
import {secrets,pic,CURIOS} from './secrets.js';
import MENU from './assets/menu.jpg';
import './touch.js';
import {winter} from './winter.js';
let stop=null,every=null;
function show(...kids){stop?.();stop=null;clearInterval(every);closeModal();const s=$('#screen');s.className='';s.replaceChildren(...kids.flat().filter(Boolean));s.scrollTop=0;return s}
const page=(title,back,...kids)=>{music('menu');return show(h('header',{},btn('‹',back||menu,'sm back'),h('h1',{},title),h('span',{class:'sp'})),...kids.flat())};
const wallet=()=>h('div',{class:'wallet'},h('span',{},`Rank ${level()}`),...[['gold',S.gold],['crystals',S.crystals],['star',S.stars],['relics',S.relics]].map(([k,v])=>h('span',{},icon(k),''+v)));
/* ---------- main menu: the supplied artwork with live controls and effects ---------- */
function fx(){const c=h('canvas',{width:941,height:1672,class:'fx'}),g=c.getContext('2d');let t=0,raf,live=false;const lite=S.set.lite;
 (function f(){if(live&&!c.isConnected)return;live||=c.isConnected;raf=requestAnimationFrame(f);t++;g.clearRect(0,0,941,1672);g.globalCompositeOperation='lighter';
  g.save();g.beginPath();g.rect(36,190,870,558);g.clip();
  glow(g,573,325,150+Math.sin(t/35)*18,'rgba(255,90,220,.22)');glow(g,470,600,120+Math.sin(t/14)*22,'rgba(190,120,255,.35)');
  const b=g.createLinearGradient(0,360,0,610);b.addColorStop(0,'rgba(255,160,255,0)');b.addColorStop(1,`rgba(255,190,255,${.35+Math.sin(t/9)*.15})`);g.fillStyle=b;g.fillRect(462,360,16,250);
  for(let i=0;i<(lite?8:26);i++){const p=(t*.006+i/26)%1;glow(g,470+Math.sin(i*7+t/40)*(30+p*150),610-p*260,7*(1-p)+3,`rgba(255,200,255,${1-p})`)}
  for(const [x,y,r] of [[68,445,34],[152,430,30],[271,483,28],[352,553,20],[853,720-215,38],[585,432,20]])glow(g,x,y,r+Math.sin(t/7+x)*5+Math.random()*3,'rgba(255,170,60,.38)');
  for(let i=0;i<(lite?10:34);i++){const a=Math.max(0,Math.sin(t/18+i*2.3));glow(g,(i*263)%860+40,200+(i*97)%190,4*a+1,`rgba(220,230,255,${a})`)}
  for(let i=0;i<16;i++){const a=Math.max(0,Math.sin(t/12+i*1.7));glow(g,520+(i*89)%330,560+(i*37)%110,5,`rgba(150,220,255,${a*.8})`)}
  lights(g,36,470,196,22,13,t);lights(g,470,906,196,22,13,t);const sx=(t*1.6)%1900-300;if(sx<1150)sleigh(g,sx,265+Math.sin(sx/190)*35,.65,t);
  const s=t%320;if(s<45){g.strokeStyle=`rgba(255,220,255,${1-s/45})`;g.lineWidth=3;g.beginPath();g.moveTo(880-s*9,215+s*3.4);g.lineTo(940-s*9,193+s*3.4);g.stroke()}
  for(let i=0;i<4;i++)glow(g,((t*(.4+i*.13)+i*260)%1200)-150,430+i*22,95,'rgba(150,170,255,.07)');g.restore();
  for(const [x,y] of [[471,100],[471,790],[471,1425],[92,1028],[850,1028],[470,973],[470,1083]])glow(g,x,y,26+Math.max(0,Math.sin(t/25+x+y))*26,'rgba(180,140,255,.45)');
  const sw=(t*7%1700)-300;g.save();g.beginPath();g.moveTo(75,1028);g.lineTo(150,975);g.lineTo(795,975);g.lineTo(866,1028);g.lineTo(795,1080);g.lineTo(150,1080);g.clip();const l=g.createLinearGradient(sw,0,sw+170,60);l.addColorStop(0,'rgba(120,220,255,0)');l.addColorStop(.5,'rgba(170,235,255,.4)');l.addColorStop(1,'rgba(120,220,255,0)');g.fillStyle=l;g.fillRect(0,960,941,140);g.restore();
  [[190,1180,'255,190,70'],[471,1180,'70,190,255'],[752,1180,'200,100,255']].forEach(([x,y,c],i)=>glow(g,x,y,55+Math.sin(t/20+i*2)*14,`rgba(${c},.28)`));
  g.globalCompositeOperation='source-over';for(let i=0;i<(lite?6:18);i++){const y=(t*(.9+i%4*.35)+i*211)%1750-40,x=(i*173+Math.sin(t/40+i)*60)%941;g.save();g.translate(x,y);g.rotate(t/30+i);flake(g,0,0,7+i%4*2,'rgba(240,248,255,.85)');g.restore()}
 })();return c}
function menu(){music('menu');const hot=(x,y,w,ht,label,fn,...kids)=>h('button',{class:'hot','aria-label':label,style:`left:${x/9.41}%;top:${y/16.72}%;width:${w/9.41}%;height:${ht/16.72}%`,onclick:()=>{sfx('tap');fn()}},...kids);
 const online=h('span'),en=h('span'),n=current(),sub=h('small',{});
 const dock=[['road','Road',road],['bag','Items',inventory],['book','Collection',collection],['chest','Daily',daily],['gear','Settings',settings]];
 const stage=h('div',{class:'stage',style:`background-image:url(${MENU})`},fx(),
  h('div',{class:'title'},'TRIPLE-PLAY'),h('div',{class:'online'},online),
  hot(34,187,875,563,'Open level road',road),
  hot(50,960,842,134,'Continue Adventure',()=>play(n,nextKind(n))),
  hot(57,1125,267,163,'Mystic Burst',()=>soloMenu('b')),hot(340,1125,263,163,'Frostline Rush',rushMenu),hot(619,1125,266,163,'Forgotten Secrets',()=>soloMenu('s')),
  hot(55,1320,265,80,'Player profile',profile,h('span',{class:'stat a'},'LEVEL '+String(n).padStart(2,'0'))),
  hot(335,1320,270,80,'Gems and inventory',inventory,h('span',{class:'stat b'},'GEMS '+S.crystals)),
  hot(620,1320,270,80,'Energy',energyInfo,h('span',{class:'stat e'},en)),
  h('div',{class:'dock'},...dock.map(([i,t,f])=>h('button',{onclick:()=>{sfx('tap');f()}},icon(i),h('small',{},t)))));
 show(h('div',{class:'home',style:`--bg:url(${MENU})`},stage));$('#screen').className='menu-screen';
 const upd=()=>{const on=navigator.onLine;online.textContent=on?'● ONLINE':'● OFFLINE';online.className=on?'':'off';const e=energy();en.textContent='ENERGY '+e+(e<EMAX?' · '+clock(energyWait()):'')};upd();every=setInterval(upd,1000)}
function energyInfo(){const p=h('p');const f=()=>p.textContent=energy()>=EMAX?'Energy is full.':'Next energy in '+clock(energyWait());f();clearInterval(every);every=setInterval(f,1000);
 modal(`Energy ${energy()}/${EMAX}`,[icon('energy','big'),p,h('p',{},'A failed stage costs 1. One returns every 5 minutes.')],[btn('Refill · 20 gems',()=>{if(energy()>=EMAX)return toast('Already full');if(S.crystals<20)return toast('Not enough gems');S.crystals-=20;S.energy=EMAX;save();sfx('win');menu()}),btn('Close',menu,'alt')])}
function rushMenu(){const n=current();modal('Frostline Rush',[h('p',{},`Best ${S.rush.best} m`)],[btn(`Level ${n} stage`,()=>play(n,'r')),btn('Endless run',()=>play(0,'r')),btn('Close',closeModal,'alt')])}
function soloMenu(k){const n=current(),p=soloOf(k),s=p.next,got=Object.values(p.stars).reduce((a,b)=>a+b,0);
 modal(KNAME[k],[h('p',{},`Solo level ${s} of ${MAX} · ★ ${got}`)],[btn(`${KNAME[k]} only · Level ${s}`,()=>play(s,k,true)),s>1&&btn('Choose a solo level',()=>soloLevels(k),'alt'),btn(`Adventure road · Level ${n}`,()=>play(n,k),'alt'),btn('Close',closeModal,'alt')].filter(Boolean))}
function soloLevels(k){const p=soloOf(k);modal('Solo levels',[h('div',{class:'pick'},...Array.from({length:p.next},(_,i)=>p.next-i).map(l=>h('button',{class:k==='b'&&l%10===0?'boss':'',onclick:()=>{sfx('tap');play(l,k,true)}},h('b',{},''+l),h('small',{},'★'.repeat(p.stars[l]||0)||'·'))))],[btn('Back',()=>soloMenu(k),'alt')])}
function play(n,k,solo){if(!solo&&n&&!unlocked(n,k)){toast('Finish '+KNAME[nextKind(current())]+' first');return}if(energy()<1&&!S.set.tester){show();menu();return energyInfo()}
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
 const s=page('Level Road',menu,wallet(),h('p',{class:'next'},`${count()} of ${MAX} levels complete`),track);
 const go=n=>s.scrollTop=track.offsetTop+Y(n)-s.clientHeight/2;go(focus);
 $('#app').querySelector('.jump')?.remove();s.append(h('button',{class:'btn sm jump',onclick:()=>go(cur)},'◎ Level '+cur))}
function levelCard(n){modal('Level '+n,[h('p',{},REALM[((n-1)/10|0)%5][0]),...KINDS.map((k,i)=>{const st=S.levels[n]?.[k]||0,ok=unlocked(n,k);return h('button',{class:'row'+(ok?'':' lock'),onclick:()=>{sfx('tap');ok?play(n,k):toast('Beat the stage above first')}},h('span',{},`${i+1}. ${KNAME[k]}`),h('small',{class:'mini'},...[0,1,2].map(j=>icon('star',j<st?'':'off'))))})],[btn('Close',closeModal,'alt')])}
/* ---------- player screens ---------- */
function profile(){const l=level(),a=levelXp(l),b=levelXp(l+1);const name=h('input',{value:S.name,maxlength:16,'aria-label':'Player name'});name.onchange=()=>{S.name=name.value.trim()||'Wayfarer';save();toast('Name saved')};
 page('Player Profile',menu,wallet(),h('div',{class:'panel'},name,h('p',{},`Rank ${l} · ${S.xp-a} / ${b-a} XP`),h('div',{class:'meter'},h('i',{style:`width:${(S.xp-a)/(b-a)*100}%`})),h('p',{},`Road level ${current()} · ${count()} complete`),h('p',{},`Best run ${S.rush.best} m · ${S.rush.runs} runs`)),h('h2',{},'Achievements'),...ACH.map(([id,t,d])=>{const got=S.ach.includes(id);return h('div',{class:'row card2'+(got?'':' lock')},icon('trophy',got?'':'off'),h('span',{},t,h('small',{},d)))}))}
const rider=(k,c)=>{const s=h('span',{class:'ic float rider'}),board='<ellipse cx="32" cy="59" rx="23" ry="4" fill="#ffb52e"/>';
 const art=k==='snowman'?'<g fill="#f7fbff" stroke="#9db4d8"><circle cx="32" cy="46" r="13"/><circle cx="32" cy="31" r="9"/><circle cx="32" cy="19" r="8"/></g><path d="M22 13h20v-3h-4V1H26v9h-4z" fill="#151821"/><path d="M24 25h16v4H24zM36 28l5 12-4 1-4-12z" fill="#e5343f"/><path d="M32 19l13 3-13 2z" fill="#ff8a1e"/><path d="M23 33L9 27M41 33l14-6" stroke="#6b4326" stroke-width="2.5"/><g fill="#151821"><circle cx="29" cy="16" r="1.6"/><circle cx="36" cy="16" r="1.6"/><circle cx="32" cy="36" r="1.6"/><circle cx="32" cy="45" r="1.6"/></g>':
 `<path d="M23 42l-2 15h9l2-11 2 11h9l-2-15z" fill="${k==='santa'?c:'#23283f'}"/><ellipse cx="32" cy="35" rx="${k==='santa'?16:12}" ry="13" fill="${c}"/><circle cx="32" cy="18" r="9" fill="#f2c29b"/><path d="M22 13Q30-4 45 7L42 14z" fill="${c}"/><circle cx="45" cy="7" r="4" fill="#fff"/><path d="M22 12h21v4H22z" fill="#fff"/>`+(k==='santa'?'<path d="M22 20q10 22 20 0-10 6-20 0z" fill="#fff"/><path d="M17 38h30v5H17z" fill="#1b1b22"/><path d="M28 37h8v7h-8z" fill="#ffcf45"/>':'<path d="M23 24h18v5H23z" fill="#d58cff"/>');
 s.innerHTML=`<svg viewBox="0 0 64 64">${board}${art}</svg>`;return s};
function inventory(){const buy=(cost,cur,fn)=>{if(S[cur]<cost)return toast('Not enough '+(cur==='gold'?'gold':'gems'));S[cur]-=cost;fn();award({});sfx('coin');inventory()};
 const price=(c,cur,fn)=>h('button',{class:'btn sm price',onclick:()=>buy(c,cur,fn)},icon(cur),''+c);
 page('Inventory',menu,wallet(),h('h2',{},'Power-ups'),...[['bomb','Burst Bomb','Clears a wide area',80],['prism','Prism Orb','Matches any colour it touches',100],['hint','Seeker Hint','Reveals a hidden object',60]].map(([k,t,d,c])=>h('div',{class:'row card2'},h('div',{class:'slot'},icon(k),h('em',{},'×'+S.inv[k])),h('span',{},t,h('small',{},d)),price(c,'gold',()=>S.inv[k]++))),h('h2',{},'Snow Rush characters'),
 ...Object.entries(SKINS).map(([k,v])=>h('div',{class:'row card2'},h('div',{class:'slot'},rider(k,v.c)),h('span',{},v.n),S.skin===k?h('small',{},'Equipped'):S.owned.includes(k)?btn('Equip',()=>{S.skin=k;save();inventory()},'sm price'):price(v.crystals||v.cost,v.crystals?'crystals':'gold',()=>{S.owned.push(k);S.skin=k}))))}
function collection(){const done=count(),got=done/10|0;
 page('Collection',menu,h('h2',{},`Realm artifacts ${got}/50`),h('p',{},'One artifact for every 10 levels completed.'),h('div',{class:'icons'},...Array.from({length:Math.min(50,got+4)},(_,i)=>h('figure',{class:i<got?'':'lock'},icon(i<got?'relics':'chest',i<got?'':'off',i*.15),h('figcaption',{},i<got?REALM[i%5][0]+' '+(1+(i/5|0)):'Level '+(i+1)*10)))),
 h('h2',{},`Curios ${CURIOS.filter(c=>S.curios.includes(c)).length}/${CURIOS.length}`),h('div',{class:'icons'},...CURIOS.map((id,i)=>{const g=S.curios.includes(id);return h('figure',{class:g?'bob':'',style:`animation-delay:${-i*.2}s`},pic(id,g),h('figcaption',{},g?id:'?'))})))}
const day=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
function daily(){const today=day(new Date()),y=new Date();y.setDate(y.getDate()-1);const claimed=S.daily.last===today,streak=claimed?S.daily.streak:S.daily.last===day(y)?S.daily.streak+1:1,d=(streak-1)%7;
 const R=i=>({gold:50+i*25,xp:20,crystals:i===6?10:i%3===2?3:0});const wait=h('p',{class:'next'});
 page('Daily Rewards',menu,wallet(),h('div',{class:'days'},...Array.from({length:7},(_,i)=>{const done=i<d||(i===d&&claimed),r=R(i);return h('div',{class:'day'+(i===d&&!claimed?' now':'')+(done?' done':'')+(i>d?' lock':'')},h('b',{},'Day '+(i+1)),icon(done?'star':'chest'),h('small',{},`${r.gold} gold`+(r.crystals?` · ${r.crystals} gems`:'')))})),
 claimed?wait:btn('Claim today’s reward',()=>{S.daily={last:today,streak};if(d===6)S.inv.hint+=2;const r=R(d);award(r);sfx('win');daily();modal('Reward claimed!',[icon('chest','big'),chips(r)],[btn('Collect',closeModal)])},'big'));
 if(claimed){const f=()=>{const m=new Date();m.setHours(24,0,0,0);const left=m-Date.now();wait.textContent='Next reward in '+clock(left);if(day(new Date())!==today)daily()};f();every=setInterval(f,1000)}}
function settings(){const row=(k,t)=>h('div',{class:'row'},h('span',{},t),btn(S.set[k]?'On':'Off',()=>{S.set[k]=!S.set[k];save();music();settings()},'sm price'));
 page('Settings',menu,row('sfx','Sound effects'),row('bgm','Music'),h('div',{class:'row'},h('span',{},'Music volume'),btn(['Soft','Medium','Full'][S.set.vol??1],()=>{S.set.vol=((S.set.vol??1)+1)%3;save();music();settings()},'sm price')),row('lite','Battery saver (fewer effects)'),row('tester','Tester mode (all levels, free energy)'),
 h('p',{class:'next'},'No sound on iPhone? Check the silent switch and volume.'),
 btn('Reset all progress',()=>modal('Erase save?',[h('p',{},'This cannot be undone.')],[btn('Erase',()=>{reset();menu()}),btn('Cancel',closeModal,'alt')]),'alt'),h('p',{class:'next'},'Progress saves automatically on this device.'))}
load();winter($('#app'));for(const ev of['pointerdown','touchend'])addEventListener(ev,()=>music(),{once:true});
document.addEventListener('visibilitychange',()=>hush(document.hidden));
for(const ev of['gesturestart','dblclick'])document.addEventListener(ev,e=>e.preventDefault());
const bar=h('i'),logo=()=>h('div',{class:'logo'},h('small',{},'TRIPLE-PLAY'),h('b',{},'ADVENTURE'));show(h('div',{class:'boot'},logo(),h('div',{class:'meter'},bar),h('p',{},'Waking the realms…')));
const img=new Image();img.src=MENU;let p=0;const iv=setInterval(()=>{p+=10;bar.style.width=Math.min(100,p)+'%';if(p>=100&&img.complete){clearInterval(iv);show(h('div',{class:'boot'},logo(),btn('Tap to begin',()=>{music('menu');menu()},'big')))}},80);
window.__tpa={play,menu,road,profile,inventory,collection,daily,settings,S:()=>S};
