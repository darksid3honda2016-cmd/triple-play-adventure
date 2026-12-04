import {S,save,award,sfx,h,btn,modal,closeModal,canvas,pt,toast} from './core.js';
import {sky,glow,ridge,pine,castle,rng} from './art.js';
const W=720,H=940;
const P=(g,d,c,s='#1b1230')=>{const p=new Path2D(d);g.fillStyle=c;g.fill(p);g.strokeStyle=s;g.lineWidth=2;g.stroke(p)};
const O=(g,x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();g.strokeStyle='#1b1230';g.lineWidth=2;g.stroke()};
/* every object is original vector art in a -30..30 box */
const ART={
key:g=>{O(g,-15,0,13,'#e8b84a');O(g,-15,0,5,'#4a3415');P(g,'M-3-4H27V4H24V14H18V4H14V11H8V4H-3Z','#e8b84a')},
potion:g=>{P(g,'M-6-24H6V-9C26 0 22 28 0 28S-26 0-6-9Z','#7fd6ff');P(g,'M-17 8H17C15 31-15 31-17 8Z','#c0479c');P(g,'M-8-29H8V-22H-8Z','#8a5a2b')},
feather:g=>{P(g,'M-24 26C-20-10 8-30 26-27C24-2 4 18-18 20Z','#e9f3ff');P(g,'M-28 29L18-20L20-18L-26 30Z','#7c8fb0')},
crown:g=>P(g,'M-27 16L-24-18L-10-2L0-24L10-2L24-18L27 16Z','#ffd24a'),
book:g=>{P(g,'M-22-24H20V24H-22Z','#8f2f3f');P(g,'M-16 18H20V24H-16Z','#f5e9c8');O(g,0,-3,8,'#e8b84a')},
mushroom:g=>{P(g,'M-8 0H8L11 26H-11Z','#f3e6cf');P(g,'M-28 4C-24-32 24-32 28 4Z','#d9433c');O(g,-9,-9,5,'#fff');O(g,11,-5,4,'#fff')},
gem:g=>{P(g,'M-16-20H16L28-4L0 27L-28-4Z','#37e0b8');P(g,'M-28-4H28L0 27Z','#1ba88f')},
lantern:g=>{P(g,'M-13-14H13L17 20H-17Z','#ffcf5c');P(g,'M-18 20H18V27H-18ZM-15-21H15V-14H-15Z','#4b4b63');P(g,'M-8-21C-8-34 8-34 8-21H4C4-28-4-28-4-21Z','#4b4b63')},
compass:g=>{O(g,0,0,25,'#c9993f');O(g,0,0,19,'#f4ecd6');P(g,'M0-17L6 0H-6Z','#d9433c');P(g,'M0 17L6 0H-6Z','#33415e')},
ring:g=>{g.lineWidth=8;g.strokeStyle='#ffd24a';g.beginPath();g.arc(0,6,17,0,7);g.stroke();P(g,'M-9-14L0-27L9-14L0-6Z','#ff5d8f')},
scroll:g=>{P(g,'M-22-16H22V16H-22Z','#f0dfb2');P(g,'M-28-20H-19V20H-28ZM19-20H28V20H19Z','#c9a86a');P(g,'M-3-16H3V16H-3Z','#b8323f')},
candle:g=>{P(g,'M-8-6H8V26H-8Z','#f4ead9');P(g,'M0-29C13-15 6-7 0-8S-13-15 0-29Z','#ffab2e');P(g,'M-18 22H18V28H-18Z','#b88a3a')},
shell:g=>{P(g,'M0 22L-27-4C-22-30 22-30 27-4Z','#ffb7a6');P(g,'M0 20L-14-18M0 20V-22M0 20L14-18','#0000','#a8594f')},
bell:g=>{P(g,'M-24 16C-14 8-18-24 0-24S14 8 24 16Z','#e3a93b');O(g,0,21,6,'#8a5a2b');O(g,0,-26,4,'#e3a93b')},
glass:g=>{P(g,'M-14-22H14C14-8 4-4 3 0C4 4 14 8 14 22H-14C-14 8-4 4-3 0C-4-4-14-8-14-22Z','#bfe8ff');P(g,'M-12 22L0 8L12 22Z','#e8b84a');P(g,'M-20-28H20V-22H-20ZM-20 22H20V28H-20Z','#8a5a2b')},
mask:g=>{P(g,'M-26-16C-8-26 8-26 26-16C24 14 10 26 0 26S-24 14-26-16Z','#efe6ff');P(g,'M-17-7Q-10-15-3-6Q-10 0-17-7ZM17-7Q10-15 3-6Q10 0 17-7Z','#432a6b')},
sword:g=>{P(g,'M-3 8V-24L0-30L3-24V8Z','#dce8f5');P(g,'M-15 8H15V14H-15Z','#e8b84a');P(g,'M-4 14H4V27H-4Z','#6b3b22')},
apple:g=>{P(g,'M0-12C30-28 34 24 8 26Q0 22-8 26C-34 24-30-28 0-12Z','#e0453f');P(g,'M0-12Q-2-24 8-28Q8-17 0-12Z','#4fa84f')}};
const NAME={key:'Brass key',potion:'Potion flask',feather:'White feather',crown:'Crown',book:'Red tome',mushroom:'Red mushroom',gem:'Green gem',lantern:'Lantern',compass:'Compass',ring:'Ruby ring',scroll:'Sealed scroll',candle:'Candle',shell:'Pink shell',bell:'Bell',glass:'Hourglass',mask:'Pale mask',sword:'Small sword',apple:'Apple'};
export const SCENES=[
{n:'Moonwell Grove',seed:5,items:['key','potion','feather','mushroom','gem','apple','bell','shell'],relic:'Moonwell Seed'},
{n:'Frost Hermit’s Cabin',seed:19,items:['lantern','compass','book','candle','glass','key','ring','scroll','feather'],relic:'Hermit’s Star Chart'},
{n:'The Throne Archive',seed:41,items:['crown','mask','sword','scroll','ring','gem','glass','book','compass','bell'],relic:'Seal of the Lost King'}];
function backdrop(n,r){const b=document.createElement('canvas');b.width=W;b.height=H;const g=b.getContext('2d');
 const rect=(x,y,w,h_,a,c)=>{const l=g.createLinearGradient(x,y,x,y+h_);l.addColorStop(0,a);l.addColorStop(1,c);g.shadowColor='#0008';g.shadowBlur=16;g.shadowOffsetY=8;g.fillStyle=l;g.fillRect(x,y,w,h_);g.shadowColor='#0000'};
 if(n===0){sky(g,W,H,'#102552','#1f6b5a');glow(g,540,130,170,'#e8f6ffcc');ridge(g,W,H,430,180,['#215e55','#0d2f33'],8);for(let i=0;i<14;i++)pine(g,r()*W,430+r()*120,45+r()*45);ridge(g,W,H,590,70,['#2e7a4c','#0f3326'],4);
  g.fillStyle='#667a92';g.beginPath();g.ellipse(360,700,180,70,0,0,7);g.fill();g.fillStyle='#63e6ff';g.beginPath();g.ellipse(360,688,150,48,0,0,7);g.fill();glow(g,360,670,230,'#7ff0ff66');
  for(const x of[20,640]){rect(x,0,60,H,'#4a3325','#24170f');for(let i=0;i<40;i++)glow(g,x+30+r()*200-100,r()*240,60,'#1c6b45cc')}}
 else if(n===1){sky(g,W,H,'#4a2f26','#241512');for(let x=0;x<W;x+=90)rect(x,0,86,640,'#7a4d33','#4a2c20');rect(230,70,260,230,'#9fc8ff','#e8f4ff');g.save();g.beginPath();g.rect(230,70,260,230);g.clip();ridge(g,W,300,270,150,['#7f9fd0','#cfe2ff'],3,true);g.restore();g.strokeStyle='#3a2217';g.lineWidth=14;g.strokeRect(230,70,260,230);g.strokeRect(358,70,4,230);
  for(const y of[250,420])for(const x of[20,510])rect(x,y,190,22,'#a86f43','#5b3720');rect(230,380,260,260,'#7c7f8c','#3d3f4b');rect(285,470,150,170,'#170c0a','#3a140a');glow(g,360,600,190,'#ff8a2acc');rect(0,640,W,300,'#6a4029','#2c1a12');rect(80,700,560,50,'#b57a4a','#6e4427');for(const x of[110,580])rect(x,750,30,170,'#6e4427','#3d2516')}
 else{sky(g,W,H,'#241a4a','#100c22');for(let x=70;x<W;x+=230){g.fillStyle='#6fa8ff';g.beginPath();g.moveTo(x,330);g.lineTo(x,130);g.arc(x+60,130,60,Math.PI,0);g.lineTo(x+120,330);g.fill();g.save();g.clip();castle(g,x+60,330,60);g.restore();glow(g,x+60,200,150,'#8fb8ff44')}
  for(const x of[0,215,445,660])rect(x,0,60,660,'#8b82a8','#3c3558');rect(0,640,W,300,'#4a4166','#1c1733');g.fillStyle='#8e2740';g.beginPath();g.moveTo(290,640);g.lineTo(430,640);g.lineTo(580,H);g.lineTo(140,H);g.fill();rect(285,400,150,260,'#c99a3e','#6b4a18');rect(305,430,110,200,'#9b2c48','#4c1226');for(const x of[55,515])for(const y of[400,500,600]){rect(x,y,150,18,'#7a5236','#3f2818');for(let i=0;i<9;i++)rect(x+8+i*15,y-30-r()*20,12,30+r()*20,`hsl(${r()*360},35%,40%)`,'#221b33')}}
 /* clutter: shapes that never appear on a search list */
 for(let i=0;i<150;i++){const x=r()*W,y=330+r()*(H-340),s=8+r()*20;g.save();g.translate(x,y);g.rotate(r()*7);g.globalAlpha=.75;
  const hue=n===0?90+r()*90:n===1?15+r()*35:220+r()*90;g.fillStyle=`hsl(${hue},40%,${18+r()*30}%)`;g.beginPath();if(i%3===0)g.ellipse(0,0,s,s*.4,0,0,7);else if(i%3===1)g.rect(-s/2,-s/3,s,s*.66);else{g.moveTo(0,-s);g.lineTo(s*.8,s*.6);g.lineTo(-s*.8,s*.6)}g.fill();g.restore()}
 return b}
let endT;
export function secrets(root,n,exit){
 const sc=SCENES[n],r=rng(sc.seed*1231),back=backdrop(n,r),c=canvas(root,W,H),g=c.getContext('2d');
 const place=rng(Date.now()%100000+7),spots=[];
 const objs=sc.items.map(id=>{let x,y,k=0;do{x=55+place()*610;y=120+place()*770}while(k++<200&&spots.some(s=>Math.hypot(s.x-x,s.y-y)<115));const o={id,x,y,s:.8+place()*.25,a:place()*1.4-.7,found:0};spots.push(o);return o});
 let t=0,hint=null,time=0,miss=0,used=0,paused=false,over=false,raf,parts=[],last=performance.now();
 const hud=h('div',{class:'hud'}),list=h('div',{class:'list'}),clue=h('div',{class:'clue'},'Tap an item in the list for a clue.'),timer=h('span');
 const hb=btn('',()=>{const o=objs.find(o=>!o.found);if(!o||over)return;if(!S.inv.hint){toast('No hints left — buy more in Inventory');return}S.inv.hint--;used++;save();hint={o,l:240};ui()},'sm');
 hud.append(btn('II',pause,'sm'),h('span',{},sc.n),timer,hb);root.append(hud,clue,list);
 const where=o=>`${o.y<340?'high up':o.y<640?'around the middle':'down low'}, ${o.x<240?'on the left':o.x<480?'near the centre':'on the right'}`;
 function ui(){hb.textContent='Hint ×'+S.inv.hint;list.replaceChildren(...objs.map(o=>h('button',{class:'chip'+(o.found?' got':''),onclick:()=>clue.textContent=o.found?NAME[o.id]+' — already found.':`${NAME[o.id]}: look ${where(o)}.`},NAME[o.id])))}
 function pause(){if(over)return;paused=true;modal('Paused',[],[btn('Resume',()=>{closeModal();paused=false}),btn('Restart',()=>exit('retry'),'alt'),btn('World map',()=>exit(),'alt')])}
 c.onpointerup=e=>{if(paused||over)return;const p=pt(c,e);const o=objs.filter(o=>!o.found).find(o=>Math.hypot(o.x-p.x,o.y-p.y)<42);
  if(!o){miss++;parts.push({...p,l:25,bad:true});if(miss%5===0){time+=10;clue.textContent='Careless tapping! +10 s'}return}
  o.found=1;sfx('find');hint=null;clue.textContent=NAME[o.id]+' found!';for(let i=0;i<(S.set.lite?5:18);i++)parts.push({x:o.x,y:o.y,vx:Math.random()*8-4,vy:Math.random()*8-5,l:40});ui();
  if(objs.every(o=>o.found))end()};
 function end(){over=true;const stars=Math.max(1,3-(time>120)-(used>1||time>240));const first=!S.scenes[n];S.scenes[n]={stars:Math.max(stars,S.scenes[n]?.stars||0),time:Math.round(Math.min(time,S.scenes[n]?.time??1e9))};const rw={xp:first?150:50,gold:first?150:40,crystals:first?5:0,relics:first?1:0};award(rw);sfx('win');
  endT=setTimeout(()=>modal('Secret uncovered!',[h('div',{class:'stars'},'★'.repeat(stars)+'☆'.repeat(3-stars)),h('p',{},first?'Artifact: '+sc.relic:'Scene replayed'),h('p',{},`+${rw.xp} XP · +${rw.gold} gold`+(first?' · +5 crystals':''))],[btn('World map',()=>exit()),btn('Search again',()=>exit('retry'),'alt')]),1000)}
 function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.1,Math.max(0,(now-last)/1000));last=now;if(paused)return;t++;if(!over)time+=dt;timer.textContent=`${time/60|0}:${String(time%60|0).padStart(2,'0')}`;
  g.drawImage(back,0,0);
  for(const o of objs){if(o.found>40)continue;g.save();let s=o.s,y=o.y;if(o.found){o.found++;s*=1+o.found/25;y-=o.found*2;g.globalAlpha=1-o.found/41}g.translate(o.x,y);g.rotate(o.a);g.scale(s,s);g.shadowColor='#0009';g.shadowBlur=8;g.shadowOffsetY=5;g.filter='saturate(.75) brightness(.88)';ART[o.id](g);g.restore();
   if(!S.set.lite&&!o.found&&(t+o.x|0)%260<18)glow(g,o.x+10,o.y-10,12,'#ffffffcc')}
  if(!S.set.lite)for(let i=0;i<22;i++)glow(g,(i*97+Math.sin(t/70+i)*30)%W,(i*53+t*(n===1?.9:.25))%H,n===1?5:9,n===2?'#c8a8ff55':'#fff3bd66');
  if(hint){g.strokeStyle='#ffe27a';g.lineWidth=6;g.beginPath();g.arc(hint.o.x,hint.o.y,55+Math.sin(t/6)*10,0,7);g.stroke();glow(g,hint.o.x,hint.o.y,90,'#ffe27a55');if(--hint.l<0)hint=null}
  parts=parts.filter(p=>{if(p.bad){g.strokeStyle=`rgba(255,110,110,${p.l/25})`;g.lineWidth=4;g.beginPath();g.arc(p.x,p.y,30-p.l,0,7);g.stroke()}else{p.x+=p.vx;p.y+=p.vy;p.vy+=.15;glow(g,p.x,p.y,12,'#ffe89add')}return --p.l>0})}
 ui();raf=requestAnimationFrame(frame);
 const vis=()=>{if(document.hidden&&!paused&&!over)pause()};document.addEventListener('visibilitychange',vis);
 const stop=()=>{clearTimeout(endT);cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',vis)};
 stop.debug={solve(){for(const o of objs){const b=c.getBoundingClientRect(),s=Math.min(b.width/W,b.height/H);c.onpointerup({clientX:b.left+(b.width-W*s)/2+o.x*s,clientY:b.top+(b.height-H*s)/2+o.y*s})}}};
 return stop;
}
export {ART,NAME};
