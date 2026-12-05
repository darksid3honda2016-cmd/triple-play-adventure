/* rewards hub: daily streak, gift openings, reward tiers, 3D skins, shop, events, story, tutorials */
import * as T from 'three';
import {leaders} from './leaderboard.js';
import {buildHero} from './hero.js';
import {S,save,award,sfx,h,btn,toast,modal,closeModal,level,current,count,clock,SKINS,MAX,$} from './core.js';
import {icon,chips} from './icons.js';
export const art=(n,cls='')=>h('img',{src:`img/ui/${n}.webp`,class:'art '+cls,alt:'',draggable:'false'});
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
export const allStars=()=>S.stars+[S.solo,S.soloS].reduce((a,p)=>a+Object.values(p.stars).reduce((x,y)=>x+y,0),0);
const PU={bomb:['Bomb','img/mb/pbomb.png'],prism:['Rainbow','img/mb/prain.png'],fire:['Fire shot','img/mb/pfire.png'],hint:['Hint',null]};
const SKINART={snowman:'snowman',santa:'santa',penguin:'penguin',reindeer:'reindeer',bear:'bear'};
const reward=(pic,label,cls='')=>h('div',{class:'loot '+cls},typeof pic==='string'?h('img',{src:pic,alt:''}):pic,h('b',{},label));
/* gift contents are decided and saved before the animation plays */
function roll(type){const epic=type==='epic',out=[],locked=Object.keys(SKINS).filter(k=>!S.owned.includes(k));
 const gold=epic?rnd(500,900):rnd(100,300),gems=epic?rnd(30,60):rnd(5,20),k=Object.keys(PU)[rnd(0,3)],q=epic?3:rnd(1,2);
 S.inv[k]=(S.inv[k]||0)+q;out.push(reward(icon('gold'),gold+' gold'),reward(icon('crystals'),gems+' gems'),reward(PU[k][1]||icon('hint'),`${PU[k][0]} ×${q}`));
 let extra=0;if(epic||Math.random()<.08){if(locked.length){const s=locked[rnd(0,locked.length-1)];S.owned.push(s);out.push(reward(SKINART[s]?`img/ui/${SKINART[s]}.webp`:icon('trophy'),'New skin: '+SKINS[s].n,'rare'))}else if(epic){extra=100;out.push(reward(icon('crystals'),'+100 bonus gems','rare'))}}
 award({gold,crystals:gems+extra});return out}
export function openGift(type,done){if(!S.gifts[type])return;S.gifts[type]--;const loot=roll(type);save();
 const stage=h('div',{class:'opening '+type},h('div',{class:'rays'}),art('gift','box shake'));const box=h('div',{id:'modal'},stage);closeModal();$('#app').append(box);sfx('rumble');
 const t1=setTimeout(()=>{if(!box.isConnected)return;sfx('boom');sfx('win');const sparks=Array.from({length:28},(_,i)=>{const a=i/28*6.28,d=110+Math.random()*130;return h('i',{class:'spk',style:`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--c:${['#ffd76a','#c77dff','#6fd8ff','#ff6b8a'][i%4]};animation-delay:${Math.random()*.15}s`})});
  stage.replaceChildren(h('div',{class:'rays on'}),h('div',{class:'flash'}),art('giftopen','burst'),...sparks,h('h2',{},type==='epic'?'Epic Gift!':'Gift opened!'),h('div',{class:'lootrow'},...loot.map((e,i)=>{e.style.animationDelay=.35+i*.28+'s';setTimeout(()=>box.isConnected&&sfx('coin'),400+i*280);return e})),btn('Collect',()=>{closeModal();done?.()}))},1300)}
const giftRow=redraw=>h('div',{class:'gifts'},...['common','epic'].map(t=>h('button',{class:'gcard '+t+(S.gifts[t]?' ready':''),onclick:()=>{sfx('tap');S.gifts[t]?openGift(t,redraw):toast('No '+(t==='epic'?'epic ':'')+'gifts yet')}},art('gift'),h('b',{},t==='epic'?'Epic Gift':'Winter Gift'),h('small',{},S.gifts[t]?`Open · ×${S.gifts[t]}`:'×0'))));
/* seven day streak */
const DAYS=[{gold:200},{inv:{bomb:1,prism:1}},{gold:400},{crystals:50},{gold:1000},{crystals:75},{gift:'epic'}];
const dayLabel=r=>r.gold?r.gold.toLocaleString()+' gold':r.crystals?r.crystals+' gems':r.gift?'Epic gift':'Power-ups';
const key=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
export function dailyState(){const today=key(new Date()),y=new Date();y.setDate(y.getDate()-1);const claimed=S.daily.last===today,streak=claimed?S.daily.streak:S.daily.last===key(y)?S.daily.streak+1:1;return{today,claimed,streak,d:(streak-1)%7}}
function streakPanel(redraw,timers){const {today,claimed,streak,d}=dailyState(),wait=h('p',{class:'next'});
 const claim=()=>{const r=DAYS[d];S.daily={last:today,streak};for(const k in r.inv||{})S.inv[k]+=r.inv[k];if(r.gift)S.gifts[r.gift]++;award({gold:r.gold||0,crystals:r.crystals||0,xp:20});sfx('win');redraw();if(r.gift)openGift(r.gift,redraw);else modal('Day '+(d+1)+' claimed!',[art(r.gold?'coins':'giftopen','mid'),h('p',{},dayLabel(r))],[btn('Collect',closeModal)])};
 if(claimed){const f=()=>{const m=new Date();m.setHours(24,0,0,0);wait.textContent='Next reward in '+clock(m-Date.now());if(key(new Date())!==today)redraw()};f();timers.push(setInterval(f,1000))}
 return h('section',{class:'orn'},h('h3',{},'★ Daily Streak'),h('p',{},`Play every day · ${streak} day streak`),h('div',{class:'cal'},...DAYS.map((r,i)=>{const done=i<d||(i===d&&claimed);return h('div',{class:'cd'+(done?' done':'')+(i===d&&!claimed?' now':'')+(i===6?' epic':'')},h('b',{},'Day '+(i+1)),done?h('span',{class:'tick'},'✓'):r.gift?art('gift'):r.gold?icon('gold'):r.crystals?icon('crystals'):h('img',{src:'img/mb/pbomb.png',alt:''}),h('small',{},dayLabel(r)))})),claimed?wait:btn(`Claim day ${d+1}`,claim,'big'))}
/* reward tiers unlocked by total stars from every mode */
const TIERS=[['Free',3,'chest1',{crystals:50}],['Silver',30,'chest1',{gifts:{common:2}}],['Gold',90,'chest2',{gold:800,gifts:{common:1}}],['Elite',180,'chest3',{crystals:100,gifts:{epic:1}}]];
function give(r){for(const k in r.gifts||{})S.gifts[k]+=r.gifts[k];award({gold:r.gold||0,crystals:r.crystals||0});sfx('win')}
const what=r=>[r.gold&&r.gold+' gold',r.crystals&&r.crystals+' gems',...Object.entries(r.gifts||{}).map(([k,v])=>`${v} ${k==='epic'?'epic ':''}gift${v>1?'s':''}`)].filter(Boolean).join(' + ');
function tiers(redraw){const st=allStars();return h('section',{class:'orn'},h('h3',{},'♛ Reward Tiers'),h('p',{},`Your stars: ${st}`),h('div',{class:'tiers'},...TIERS.map(([n,need,pic,r],i)=>{const got=S.tiers.includes(i),ok=st>=need;return h('div',{class:'tier t'+i},h('b',{},n),art(pic),h('small',{},what(r)),got?h('em',{},'✓ Claimed'):h('button',{class:'claim'+(ok?'':' no'),onclick:()=>{sfx('tap');if(!ok)return toast(`Needs ${need} stars`);S.tiers.push(i);give(r);toast(what(r));redraw()}},ok?'Claim':`★ ${need}`))})))}
/* live 3D preview of a rider */
function viewer(){let ren,raf,rig,sc,cam,spin=0,drag=null;const c=h('canvas',{class:'view'});
 try{ren=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true})}catch(e){return{el:h('p',{},'3D preview is not available on this device.'),set(){},stop(){}}}
 ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.setSize(300,300,false);sc=new T.Scene();cam=new T.PerspectiveCamera(34,1,.1,30);cam.position.set(0,2,-6.2);cam.lookAt(0,1.35,0);
 sc.add(new T.HemisphereLight(0xdfe9ff,0x4a3f80,1.9));const l=new T.DirectionalLight(0xffe2b8,2.2);l.position.set(-3,5,-4);sc.add(l);const b=new T.DirectionalLight(0xc77dff,1.8);b.position.set(4,2,3);sc.add(b);
 const disc=new T.Mesh(new T.CylinderGeometry(1.25,1.4,.2,40),new T.MeshStandardMaterial({color:0x5a3fd0,emissive:0x2a1a80,metalness:.6,roughness:.3}));disc.position.y=-.1;sc.add(disc);
 const ring=new T.Mesh(new T.TorusGeometry(1.3,.045,8,60),new T.MeshBasicMaterial({color:0x7fe3ff}));ring.rotation.x=Math.PI/2;ring.position.y=.03;sc.add(ring);
 let x0;c.onpointerdown=e=>{x0=e.clientX;drag=true};c.onpointermove=e=>{if(drag){spin+=(e.clientX-x0)/60;x0=e.clientX}};c.onpointerup=c.onpointercancel=()=>drag=false;
 let t=0;(function f(){raf=requestAnimationFrame(f);t++;if(!drag)spin+=.012;if(rig){rig.body.rotation.y=spin;rig.body.position.y=.04+Math.sin(t/30)*.04;rig.arms.forEach(a=>a.rotation.z=a.userData.side*(.15+Math.sin(t/18)*.15))}ren.render(sc,cam)})();
 return{el:c,set(k){if(rig){sc.remove(rig.body);rig.dispose()}rig=buildHero(k,SKINS[k].c);sc.add(rig.body)},stop(){cancelAnimationFrame(raf);rig?.dispose();ren.dispose();ren.forceContextLoss()}}}
function skins(v){const info=h('div',{class:'skinfo'});let sel=S.skin;const row=h('div',{class:'skins'});
 const draw=()=>{const k=SKINS[sel],own=S.owned.includes(sel),cur=k.crystals?'crystals':'gold',cost=k.crystals||k.cost;
  info.replaceChildren(h('b',{},k.n),S.skin===sel?h('small',{},'✓ Equipped'):own?btn('Equip',()=>{S.skin=sel;save();draw()},'sm'):btn(`Unlock · ${cost} ${cur==='gold'?'gold':'gems'}`,()=>{if(S[cur]<cost)return toast('Not enough '+(cur==='gold'?'gold':'gems'));S[cur]-=cost;S.owned.push(sel);S.skin=sel;award({});sfx('win');draw()},'sm'));
  row.replaceChildren(...Object.keys(SKINS).map(s=>h('button',{class:'sk'+(s===sel?' on':'')+(S.owned.includes(s)?'':' lock'),onclick:()=>{sfx('tap');sel=s;v.set(s);draw()}},SKINART[s]?art(SKINART[s]):h('span',{class:'swatch',style:`background:${SKINS[s].c}`}),h('small',{},SKINS[s].n.replace('Trail Rider · ','Rider ').replace('Rider · ','Rider ')))))};
 v.set(sel);draw();return h('section',{class:'orn'},h('h3',{},'★ 3D Skins Collection'),v.el,info,row,h('p',{},'Drag the rider to spin it. Epic gifts also unlock new skins.'))}
function shop(redraw){const buy=(cost,cur,fn)=>()=>{sfx('tap');if(S[cur]<cost)return toast('Not enough '+(cur==='gold'?'gold':'gems'));S[cur]-=cost;fn();award({});sfx('coin');redraw()};
 const row=(pic,t,d,cost,cur,fn)=>h('div',{class:'row card2'},h('div',{class:'slot'},pic),h('span',{},t,h('small',{},d)),h('button',{class:'btn sm price',onclick:buy(cost,cur,fn)},icon(cur),''+cost));
 const p=(k,d,c)=>row(PU[k][1]?h('img',{src:PU[k][1],alt:''}):icon('hint'),`${PU[k][0]} (have ${S.inv[k]||0})`,d,c,'gold',()=>S.inv[k]=(S.inv[k]||0)+1);
 return[h('section',{class:'orn'},h('h3',{},'🎁 Gift Boxes'),giftRow(redraw),row(art('gift'),'Winter Gift','Gold, gems and power-ups',500,'gold',()=>S.gifts.common++),row(art('gift'),'Epic Gift','Bigger prizes and a new skin',150,'crystals',()=>S.gifts.epic++)),
  h('section',{class:'orn'},h('h3',{},'★ Power-ups'),p('bomb','Clears a cluster',80),p('prism','Matches any colour',100),p('fire','Blasts straight through',120),p('hint','Reveals a hidden object',60))]}
/* story and road events */
export const STORY=[[1,'The Missing Star','Santa: The great star above the North Pole has gone dark!','Snowman: Then we walk the long road and bring its light home.'],
[50,'Candy Cane Climb','Snowman: These peaks smell like peppermint.','Santa: Eyes forward, my frosty friend. Something icy is watching us.'],
[100,'The King Wakes','Santa: The Frost King took the star to freeze the holiday forever.','Snowman: Forever is a long time. Let’s not give it to him.'],
[150,'Gingerbread Lights','Snowman: The village baked us a map!','Santa: Mind the crumbs. It points north.'],
[200,'A Friend in the Dark','Santa: I cannot see the road.','Snowman: Hold my twig. I never melt on a friend.'],
[250,'Halfway Home','Snowman: Two hundred and fifty levels behind us!','Santa: And my cocoa is still warm. A good sign.'],
[300,'The Frozen Bridge','Santa: He has locked the bridge in ice.','Snowman: Two good hits will crack anything.'],
[350,'Reindeer Call','Snowman: Do you hear bells?','Santa: My reindeer! They have caught our trail.'],
[400,'The Castle Gate','Santa: His castle. Stay close.','Snowman: Closer than your beard.'],
[450,'The Last Climb','Snowman: Are you scared?','Santa: A little. That is why we go together.'],
[500,'The Star Returns','The star blazes over every rooftop as the Frost King’s ice turns to gentle snow.','Santa: Merry Christmas, my friend. Snowman: Same time next year?']];
export function story(i,done){const [,t,a,b]=STORY[i];if(!S.story.includes(i)){S.story.push(i);save()}sfx('find');modal(t,[art('santa','wide'),h('p',{class:'say'},a),h('p',{class:'say snow'},b)],[btn('Continue',()=>{closeModal();done?.()})])}
export const chestNeed=k=>k*18;
export const chestState=k=>S.chests.includes(k)?'done':current()>k*10&&S.stars>=chestNeed(k)?'ready':'locked';
export function chest(k,redraw){const st=chestState(k),epic=k%5===0,r={gold:200+k*20,crystals:15,gifts:{[epic?'epic':'common']:1}};
 modal(`Star Chest · Level ${k*10}`,[art('chest','mid'+(st==='ready'?' wob':'')),h('p',{},what(r)),h('p',{},st==='done'?'Already opened.':`Needs level ${k*10} cleared and ★ ${chestNeed(k)} road stars (you have ${S.stars}).`)],[st==='ready'&&btn('Open chest',()=>{S.chests.push(k);give(r);redraw();modal('Chest opened!',[art('giftopen','mid'),h('p',{},what(r))],[btn('Collect',closeModal)])}),btn('Close',closeModal,'alt')].filter(Boolean))}
function events(go){const cur=current(),next=Math.min(MAX,Math.ceil(cur/10)*10),done=count();
 return[h('section',{class:'orn'},h('h3',{},'★ Road to 500'),art('santa','wide'),h('div',{class:'meter big'},h('i',{style:`width:${done/MAX*100}%`})),h('p',{},`${done} / ${MAX} levels`),btn('Open the road',go.road,'big')),
  h('section',{class:'orn'},h('h3',{},`❄ Winter Festival · Level ${next}`),h('p',{},'Every 10th level is a special event: Frost King battle, double stage rewards, and an epic gift for clearing all three stages.'),btn(cur>=next||S.set.tester?'Go to event':`${next-cur} level${next-cur===1?'':'s'} to go`,()=>go.road(next),'alt')),
  h('section',{class:'orn'},h('h3',{},'📖 The Story'),art('book','wide'),...STORY.map(([at,t],i)=>{const ok=S.set.tester||cur>=at||(at===500&&done>=MAX);return h('button',{class:'row card2'+(ok?'':' lock'),onclick:()=>{sfx('tap');ok?story(i):toast('Unlocks at level '+at)}},h('span',{},ok?t:'???',h('small',{},'Level '+at)),h('b',{},ok?(S.story.includes(i)?'✓':'NEW'):'🔒'))}))]}
export const TABS=[['rewards','Rewards'],['collection','Collection'],['events','Events'],['shop','Shop'],['leaders','Leaders']];
/* draws one tab into the page and returns a cleanup function */
export function hubTab(tab,body,go,extra){const timers=[];let v=null,dead=false,off=null;
 if(tab==='leaders')off=leaders(body);
 const redraw=()=>go.hub(tab);
 if(tab==='rewards')body.append(streakPanel(redraw,timers),h('section',{class:'orn'},h('h3',{},'🎁 Gift Box Openings'),art('giftopen','wide float'),giftRow(redraw),h('p',{},'Earn gifts from day 7, star chests, reward tiers and every 10th level.')),tiers(redraw));
 if(tab==='collection'){v=viewer();body.append(skins(v),...extra())}
 if(tab==='shop')body.append(...shop(redraw));
 if(tab==='events')body.append(...events(go));
 return()=>{if(dead)return;dead=true;timers.forEach(clearInterval);v?.stop();off?.()}}
export const badge=()=>(dailyState().claimed?0:1)+S.gifts.common+S.gifts.epic;
const TUT={b:['Mystic Burst',['Drag to aim, lift your finger to shoot.','Match 3 colours to pop them. Loose bubbles fall.','Tap a bomb, rainbow or fire shot to load it.','Hit frozen bubbles twice. Pop beside locks to free them.','Beat the clock before the ceiling reaches the line.']],
 r:['Frostline Rush',['Swipe left or right to change lanes.','Swipe up to jump gaps, logs and sleds.','Swipe down to slide under candy-cane gates.','Grab Magnet, Shield and Boost.','When the avalanche comes, grab coins to push it back.']],
 s:['Forgotten Secrets',['Find every object on the list.','Drag to explore. Pinch or tap 🔍 to zoom.','Tapping the wrong spot costs a few seconds.','Stuck? Use a Hint.']]};
export function tutorial(k,go){const [t,lines]=TUT[k];modal('How to play · '+t,[h('ol',{class:'how'},...lines.map(l=>h('li',{},l)))],[btn('Let’s play!',()=>{S.seen[k]=1;save();closeModal();go()},'big')])}
export function installHelp(){const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);modal('Add to Home Screen',[h('img',{src:'icon180.png',class:'appicon',alt:''}),h('ol',{class:'how'},...(ios?['Open this link in Safari.','Tap the Share button (square with an arrow).','Choose “Add to Home Screen”, then Add.']:['Open the browser menu (⋮).','Choose “Add to Home screen” or “Install app”.']).map(l=>h('li',{},l)))],[btn('Got it',closeModal)])}
