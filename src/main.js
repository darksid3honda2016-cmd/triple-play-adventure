import {S,load,save,reset,level,levelXp,SKINS,ACH,award,REGIONS,STEPS,done,nextStep,unlocked,stepLabel,$,h,btn,toast,modal,closeModal,sfx,music} from './core.js';
import {sky,glow,ridge,pine,castle,orb} from './art.js';
import {burst,LEVELS} from './burst.js';
import {rush} from './rush.js';
import {secrets,SCENES,ART,NAME} from './secrets.js';
let stop=null;
function show(...kids){stop?.();stop=null;closeModal();const s=$('#screen');s.className='';s.replaceChildren(...kids.flat());s.scrollTop=0;return s}
const top=(title,back=menu)=>h('header',{},btn('‹',back,'sm'),h('h1',{},title),h('span',{class:'sp'}));
const wallet=()=>h('div',{class:'wallet'},h('span',{},`Lv ${level()}`),h('span',{class:'g'},`● ${S.gold}`),h('span',{class:'c'},`◆ ${S.crystals}`),h('span',{class:'s'},`★ ${S.stars}`),h('span',{class:'r'},`⬟ ${S.relics}`));
function scenery(){const c=h('canvas',{width:720,height:1400,class:'scenery'}),g=c.getContext('2d');let t=0,raf;
 (function f(){if(!c.isConnected&&t>1)return;raf=requestAnimationFrame(f);t++;sky(g,720,1400,'#1a1450','#f09a83');for(let i=0;i<60;i++)glow(g,i*197%720,i*89%560,3+Math.sin(t/30+i)*2,'#fff');glow(g,540,420,260,'#ffe1a8cc');
  ridge(g,720,1400,760,300,['#8fa6e0','#565a9e'],6,true);castle(g,520,720,90);ridge(g,720,1400,880,160,['#4c5f98','#27325f'],14);ridge(g,720,1400,1020,90,['#2b6a62','#0c2a30'],2);
  for(let i=0;i<22;i++)pine(g,(i*83)%760,1010+(i*47)%130,30+(i*13)%35);ridge(g,720,1400,1240,80,['#174038','#07161c'],9);for(let i=0;i<7;i++)pine(g,i*125+Math.sin(t/60+i)*3,1330+(i%3)*30,75);
  for(let i=0;i<3;i++){g.globalAlpha=.12;glow(g,((t*(.5+i*.3))+i*300)%1100-200,880+i*130,260,'#fff');g.globalAlpha=1}
  if(!S.set.lite)for(let i=0;i<30;i++)glow(g,(i*167+Math.sin(t/50+i)*50)%720,1400-((t*(.6+i%4*.2)+i*113)%1000),9,'#ffe9a0aa');
  orb(g,110,560+Math.sin(t/40)*22,34,['#8dffd0','#127a8a']);orb(g,620,820+Math.sin(t/33)*18,24,['#d59bff','#5c1fb0'])})();return c}
function menu(){const n=nextStep();show(scenery(),h('div',{class:'menu'},wallet(),h('div',{class:'logo'},h('small',{},'TRIPLE-PLAY'),h('b',{},'ADVENTURE')),
 btn('Continue Adventure',cont,'big'),h('p',{class:'next'},n<0?'All regions restored!':'Next: '+stepLabel(STEPS[n])),btn('World Map',map),
 h('div',{class:'grid3'},btn('Mystic Burst',()=>pick('burst'),'alt'),btn('Frostline Rush',()=>play('rush'),'alt'),btn('Forgotten Secrets',()=>pick('scene'),'alt')),
 h('div',{class:'grid2'},btn('Profile',profile,'alt'),btn('Inventory',inventory,'alt'),btn('Collection',collection,'alt'),btn('Daily Reward',daily,'alt'),btn('Settings',settings,'alt'))))}
function cont(){const n=nextStep();if(n<0)return map();const s=STEPS[n];play(s.type,s.type==='rush'?0:s.v)}
function play(type,v=0){const key=type==='rush'?0:v;if(!unlocked(type,type==='rush'?STEPS.find(s=>s.type==='rush').v:key)){toast('Locked — follow the adventure path');return}
 const root=show();root.className='play';const exit=a=>a==='retry'?play(type,v):a==='next'?play(type,v+1):map();
 stop=type==='burst'?burst(root,v,exit):type==='rush'?rush(root,exit):secrets(root,v,exit);window.__game=stop.debug}
const lockRow=(label,sub,ok,fn)=>h('button',{class:'row'+(ok?'':' lock'),onclick:()=>{sfx('tap');ok?fn():toast('Locked — follow the adventure path')}},h('span',{},label),h('small',{},ok?sub:'Locked'));
function pick(type){const list=type==='burst'?LEVELS.map((l,i)=>lockRow(`Level ${i+1}`,S.burst[i]?'★'.repeat(S.burst[i].stars):`${l.colors} colours · ${l.moves} moves`,unlocked(type,i),()=>play(type,i))):SCENES.map((s,i)=>lockRow(s.n,S.scenes[i]?'★'.repeat(S.scenes[i].stars):s.items.length+' objects',unlocked(type,i),()=>play(type,i)));show(top(type==='burst'?'Mystic Burst':'Forgotten Secrets'),...list)}
function map(){const n=nextStep();show(top('World Map'),wallet(),...REGIONS.map((r,i)=>{const steps=STEPS.map((s,j)=>({...s,j})).filter(s=>s.r===i);const open=S.set.tester||n<0||steps[0].j<=n;
 return h('section',{class:'region'+(open?'':' lock'),style:`--c:${r.c}`},h('h2',{},r.n),h('small',{},open?r.sub:'Finish the previous region to travel here'),...(open?steps.map(s=>{const ok=unlocked(s.type,s.v);return lockRow((done(s)?'✔ ':s.j===n?'➤ ':'')+stepLabel(s),s.j===n?'Next':done(s)?'Replay':'Play',ok,()=>play(s.type,s.type==='rush'?0:s.v))}):[]))}))}
function profile(){const l=level(),a=levelXp(l),b=levelXp(l+1);const name=h('input',{value:S.name,maxlength:16,'aria-label':'Player name'});name.onchange=()=>{S.name=name.value.trim()||'Wayfarer';save();toast('Name saved')};
 show(top('Player Profile'),wallet(),h('div',{class:'panel'},name,h('p',{},`Level ${l} · ${S.xp-a} / ${b-a} XP`),h('div',{class:'meter'},h('i',{style:`width:${(S.xp-a)/(b-a)*100}%`})),h('p',{},`Best run ${S.rush.best} m · ${S.rush.runs} runs`),h('p',{},`Burst ${Object.keys(S.burst).length}/5 · Scenes ${Object.keys(S.scenes).length}/3`)),h('h2',{},'Achievements'),...ACH.map(([id,t,d])=>h('div',{class:'row'+(S.ach.includes(id)?'':' lock')},h('span',{},(S.ach.includes(id)?'🏆 ':'')+t),h('small',{},d))))}
function inventory(){const buy=(cost,cur,fn)=>{if(S[cur]<cost)return toast('Not enough '+cur);S[cur]-=cost;fn();award({});sfx('coin');inventory()};
 const items=[['bomb','Burst Bomb','Clears a wide area',80],['prism','Prism Orb','Matches any colour it touches',100],['hint','Seeker Hint','Reveals a hidden object',60]];
 show(top('Inventory'),wallet(),h('h2',{},'Power-ups'),...items.map(([k,t,d,c])=>h('div',{class:'row'},h('span',{},`${t} ×${S.inv[k]}`,h('small',{},d)),btn(`● ${c}`,()=>buy(c,'gold',()=>S.inv[k]++),'sm'))),h('h2',{},'Rider outfits'),
 ...Object.entries(SKINS).map(([k,v])=>h('div',{class:'row'},h('span',{},h('i',{class:'dot',style:`background:${v.c}`}),v.n),S.skin===k?h('small',{},'Equipped'):S.owned.includes(k)?btn('Equip',()=>{S.skin=k;save();inventory()},'sm'):btn(v.crystals?`◆ ${v.crystals}`:`● ${v.cost}`,()=>buy(v.crystals||v.cost,v.crystals?'crystals':'gold',()=>{S.owned.push(k);S.skin=k}),'sm'))))}
function collection(){const icon=(id,got)=>{const c=h('canvas',{width:70,height:70}),g=c.getContext('2d');g.translate(35,35);if(!got)g.filter='brightness(0) opacity(.45)';ART[id](g);return c};
 const found=new Set(SCENES.flatMap((s,i)=>S.scenes[i]?s.items:[]));
 show(top('Collection'),h('h2',{},'Chapter artifacts'),...SCENES.map((s,i)=>h('div',{class:'row'+(S.scenes[i]?'':' lock')},h('span',{},S.scenes[i]?s.relic:'???'),h('small',{},`Chapter ${i+1}: ${s.n}`))),h('p',{},`Relics gathered: ${S.relics}`),h('h2',{},`Curios ${found.size}/${Object.keys(ART).length}`),h('div',{class:'icons'},...Object.keys(ART).map(id=>h('figure',{},icon(id,found.has(id)),h('figcaption',{},found.has(id)?NAME[id]:'?')))))}
const day=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
function daily(){const today=day(new Date()),y=new Date();y.setDate(y.getDate()-1);const claimed=S.daily.last===today,streak=claimed?S.daily.streak:S.daily.last===day(y)?S.daily.streak+1:1,d=(streak-1)%7;
 const R=i=>({gold:50+i*25,xp:20,crystals:i===6?10:i%3===2?3:0});
 show(top('Daily Rewards'),wallet(),...Array.from({length:7},(_,i)=>h('div',{class:'row'+(i>d?' lock':'')},h('span',{},`Day ${i+1}`+(i<d||(i===d&&claimed)?' ✔':'')),h('small',{},`● ${R(i).gold}`+(R(i).crystals?` ◆ ${R(i).crystals}`:'')))),
 claimed?h('p',{class:'next'},'Claimed. Come back tomorrow.'):btn('Claim today’s reward',()=>{S.daily={last:today,streak};if(d===6)S.inv.hint+=2;award(R(d));sfx('win');daily()},'big'))}
function settings(){const row=(k,t)=>h('div',{class:'row'},h('span',{},t),btn(S.set[k]?'On':'Off',()=>{S.set[k]=!S.set[k];save();music();settings()},'sm'));
 show(top('Settings'),row('sfx','Sound effects'),row('music','Ambient music'),row('lite','Battery saver (fewer effects)'),row('tester','Tester mode (unlock everything)'),
 btn('Reset all progress',()=>modal('Erase save?',[h('p',{},'This cannot be undone.')],[btn('Erase',()=>{reset();music();menu()}),btn('Cancel',closeModal,'alt')]),'alt'),h('p',{class:'next'},'Progress saves automatically on this device.'))}
load();addEventListener('pointerdown',()=>music(),{once:true});
for(const ev of['gesturestart','dblclick'])document.addEventListener(ev,e=>e.preventDefault());
const bar=h('i');show(h('div',{class:'boot'},h('div',{class:'logo'},h('small',{},'TRIPLE-PLAY'),h('b',{},'ADVENTURE')),h('div',{class:'meter'},bar),h('p',{},'Waking the world…')));
let p=0;const iv=setInterval(()=>{p+=10;bar.style.width=p+'%';if(p>=100){clearInterval(iv);show(h('div',{class:'boot'},h('div',{class:'logo'},h('small',{},'TRIPLE-PLAY'),h('b',{},'ADVENTURE')),btn('Tap to begin',()=>{music();menu()},'big')))}},80);
window.__tpa={play,menu,map,profile,inventory,collection,daily,settings,S:()=>S};
