import {S,save,award,sfx,h,btn,modal,closeModal,canvas,pt,toast,clear,result,clock} from './core.js';
import {sky,glow,ridge,pine,castle,rng,star,flake,lights,xtree,cabin,aurora} from './art.js';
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
Object.assign(ART,{
cane:g=>{g.lineCap='round';g.beginPath();g.moveTo(-8,27);g.lineTo(-8,-10);g.arc(4,-10,12,Math.PI,0);g.strokeStyle='#fff';g.lineWidth=11;g.stroke();g.setLineDash([6,8]);g.strokeStyle='#d1323f';g.stroke();g.setLineDash([])},
bauble:g=>{O(g,0,4,22,'#d1323f');P(g,'M-7-25H7V-17H-7Z','#ffd24a');P(g,'M-21 0H21V9H-21Z','#ffd24a')},
gift:g=>{P(g,'M-22-6H22V26H-22Z','#2f9e6a');P(g,'M-5-6H5V26H-5Z','#ffd24a');P(g,'M0-6C-28-6-18-30 0-10C18-30 28-6 0-6Z','#ffd24a')},
ginger:g=>{P(g,'M-7-6L-26-8V3L-9 6L-18 27H-6L0 15L6 27H18L9 6L26 3V-8L7-6Z','#b5702f');O(g,0,-17,12,'#b5702f');O(g,-4,-19,2,'#fff');O(g,4,-19,2,'#fff');O(g,0,2,3,'#d1323f')},
stocking:g=>{P(g,'M-8-18H12V6L-4 24C-18 32-30 16-18 8L-8 0Z','#d1323f');P(g,'M-12-27H16V-17H-12Z','#fff')},
holly:g=>{P(g,'M0 0C-8-20-22-14-28-20C-26-6-30 4-20 6C-14 14-4 10 0 0Z','#1f8a52');P(g,'M0 0C8-20 22-14 28-20C26-6 30 4 20 6C14 14 4 10 0 0Z','#1f8a52');O(g,-5,10,7,'#e0303c');O(g,7,10,7,'#e0303c');O(g,1,0,7,'#e0303c')},
snow:g=>{flake(g,0,0,27,'#1b1230');g.save();g.scale(.97,.97);flake(g,0,0,26,'#dff3ff');g.restore()}});
const NAME={cane:'Candy cane',bauble:'Red bauble',gift:'Green present',ginger:'Gingerbread man',stocking:'Stocking',holly:'Holly sprig',snow:'Crystal snowflake',key:'Brass key',potion:'Potion flask',feather:'White feather',crown:'Crown',book:'Red tome',mushroom:'Red mushroom',gem:'Green gem',lantern:'Lantern',compass:'Compass',ring:'Ruby ring',scroll:'Sealed scroll',candle:'Candle',shell:'Pink shell',bell:'Bell',glass:'Hourglass',mask:'Pale mask',sword:'Small sword',apple:'Apple'};
export const SCENES=['Snowlit Grove','The Toymaker’s Cabin','North Pole Hall'];
function festive(g,n,r){if(n===0){aurora(g,W,150,30);g.fillStyle='#dcebff';g.beginPath();g.moveTo(0,640);for(let x=0;x<=W;x+=90)g.lineTo(x,600+r()*70);g.lineTo(W,H);g.lineTo(0,H);g.fill();g.fillStyle='#63d8f5';g.beginPath();g.ellipse(360,730,170,52,0,0,7);g.fill();cabin(g,150,600,52);cabin(g,590,570,40);xtree(g,505,650,75,9)}
 else{xtree(g,n===1?625:150,n===1?700:690,n===1?95:110,9);const wreath=(x,y,s)=>{for(let i=0;i<26;i++){const a=i/26*6.28;glow(g,x+Math.cos(a)*s,y+Math.sin(a)*s,s*.45,'#1f7a4aff')}for(let i=0;i<6;i++)glow(g,x+Math.cos(i)*s,y+Math.sin(i)*s,9,'#ff4a55ff');star(g,x,y+s,18,'#e0404c')};if(n===1){wreath(360,345,38);for(const x of[255,330,405,460]){g.save();g.translate(x,425);g.scale(.9,.9);ART.stocking(g);g.restore()}}else{wreath(360,320,46);cabin(g,590,720,42)}}
 for(let x=0;x<W;x+=24)glow(g,x,112+Math.sin(x/115)*14,24,'#17603cee')}
function backdrop(n,r){const b=document.createElement('canvas');b.width=W;b.height=H;const g=b.getContext('2d');
 const rect=(x,y,w,h_,a,c)=>{const l=g.createLinearGradient(x,y,x,y+h_);l.addColorStop(0,a);l.addColorStop(1,c);g.shadowColor='#0008';g.shadowBlur=16;g.shadowOffsetY=8;g.fillStyle=l;g.fillRect(x,y,w,h_);g.shadowColor='#0000'};
 if(n===0){sky(g,W,H,'#102552','#1f6b5a');glow(g,540,130,170,'#e8f6ffcc');ridge(g,W,H,430,180,['#215e55','#0d2f33'],8);for(let i=0;i<14;i++)pine(g,r()*W,430+r()*120,45+r()*45);ridge(g,W,H,590,70,['#2e7a4c','#0f3326'],4);
  g.fillStyle='#667a92';g.beginPath();g.ellipse(360,700,180,70,0,0,7);g.fill();g.fillStyle='#63e6ff';g.beginPath();g.ellipse(360,688,150,48,0,0,7);g.fill();glow(g,360,670,230,'#7ff0ff66');
  for(const x of[20,640]){rect(x,0,60,H,'#4a3325','#24170f');for(let i=0;i<40;i++)glow(g,x+30+r()*200-100,r()*240,60,'#1c6b45cc')}}
 else if(n===1){sky(g,W,H,'#4a2f26','#241512');for(let x=0;x<W;x+=90)rect(x,0,86,640,'#7a4d33','#4a2c20');rect(230,70,260,230,'#9fc8ff','#e8f4ff');g.save();g.beginPath();g.rect(230,70,260,230);g.clip();ridge(g,W,300,270,150,['#7f9fd0','#cfe2ff'],3,true);g.restore();g.strokeStyle='#3a2217';g.lineWidth=14;g.strokeRect(230,70,260,230);g.strokeRect(358,70,4,230);
  for(const y of[250,420])for(const x of[20,510])rect(x,y,190,22,'#a86f43','#5b3720');rect(230,380,260,260,'#7c7f8c','#3d3f4b');rect(285,470,150,170,'#170c0a','#3a140a');glow(g,360,600,190,'#ff8a2acc');rect(0,640,W,300,'#6a4029','#2c1a12');rect(80,700,560,50,'#b57a4a','#6e4427');for(const x of[110,580])rect(x,750,30,170,'#6e4427','#3d2516')}
 else{sky(g,W,H,'#241a4a','#100c22');for(let x=70;x<W;x+=230){g.fillStyle='#6fa8ff';g.beginPath();g.moveTo(x,330);g.lineTo(x,130);g.arc(x+60,130,60,Math.PI,0);g.lineTo(x+120,330);g.fill();g.save();g.clip();castle(g,x+60,330,60);g.restore();glow(g,x+60,200,150,'#8fb8ff44')}
  for(const x of[0,215,445,660])rect(x,0,60,660,'#8b82a8','#3c3558');rect(0,640,W,300,'#4a4166','#1c1733');g.fillStyle='#8e2740';g.beginPath();g.moveTo(290,640);g.lineTo(430,640);g.lineTo(580,H);g.lineTo(140,H);g.fill();rect(285,400,150,260,'#c99a3e','#6b4a18');rect(305,430,110,200,'#9b2c48','#4c1226');for(const x of[55,515])for(const y of[400,500,600]){rect(x,y,150,18,'#7a5236','#3f2818');for(let i=0;i<9;i++)rect(x+8+i*15,y-30-r()*20,12,30+r()*20,`hsl(${r()*360},35%,40%)`,'#221b33')}}
 festive(g,n,r);
 /* clutter: shapes that never appear on a search list */
 for(let i=0;i<150;i++){const x=r()*W,y=330+r()*(H-340),s=8+r()*20;g.save();g.translate(x,y);g.rotate(r()*7);g.globalAlpha=.75;
  const hue=n===0?90+r()*90:n===1?15+r()*35:220+r()*90;g.fillStyle=`hsl(${hue},40%,${18+r()*30}%)`;g.beginPath();if(i%3===0)g.ellipse(0,0,s,s*.4,0,0,7);else if(i%3===1)g.rect(-s/2,-s/3,s,s*.66);else{g.moveTo(0,-s);g.lineTo(s*.8,s*.6);g.lineTo(-s*.8,s*.6)}g.fill();g.restore()}
 return b}
/* sprite blended toward the colour behind it, so it sits inside the scenery */
function sprite(id,color,mix,scale){const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.translate(48,48);g.scale(scale,scale);ART[id](g);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=mix;g.fillStyle=color;g.fillRect(0,0,96,96);g.globalAlpha=.18;const l=g.createLinearGradient(0,20,0,80);l.addColorStop(0,'#0000');l.addColorStop(1,'#000');g.fillStyle=l;g.fillRect(0,0,96,96);return c}
function build(n){const r=rng(n*7919+13),type=(n-1)%3,k=Math.sqrt((n-1)/499),back=backdrop(type,r),bg=back.getContext('2d');
 if(n>3){bg.globalCompositeOperation='soft-light';bg.globalAlpha=.55;bg.fillStyle=`hsl(${n*47%360},70%,50%)`;bg.fillRect(0,0,W,H);bg.globalCompositeOperation='source-over';bg.globalAlpha=1}
 const sample=(x,y)=>{const d=bg.getImageData(Math.max(0,Math.min(W-24,x-12)),Math.max(0,Math.min(H-24,y-12)),24,24).data;let a=[0,0,0];for(let i=0;i<d.length;i+=4)for(let j=0;j<3;j++)a[j]+=d[i+j];return a.map(v=>v/(d.length/4))};
 const rgb=(c,f=1)=>`rgb(${c.map(v=>Math.min(255,v*f)|0)})`;
 const ids=Object.keys(ART);for(let i=ids.length-1;i>0;i--){const j=r()*(i+1)|0;[ids[i],ids[j]]=[ids[j],ids[i]]}
 const total=Math.min(12,6+(n/6|0)),list=ids.slice(0,total),decoys=ids.slice(total),mix=.34+k*.2,size=.78-k*.2;
 const make=(id,x,y,s,m)=>({id,x,y,s,a:r()*6.3,img:sprite(id,rgb(sample(x,y)),m,s)});
 const props=[];for(let row=0;row<13;row++)for(let col=0;col<10;col++)props.push(make(decoys[r()*decoys.length|0],col*76+r()*60,150+row*61+r()*45,size*(.8+r()*.6),mix+r()*.12));
 const targets=[];for(const id of list){let x,y,i=0;do{x=50+r()*620;y=170+r()*720}while(i++<300&&targets.some(t=>Math.hypot(t.x-x,t.y-y)<108));targets.push({...make(id,x,y,size,mix),found:0})}
 /* partial cover: leaves, splinters or cloth drawn over one side of each target */
 const cover=targets.map(t=>{const a=r()*6.3,c=sample(t.x,t.y);return[0,1,2].map(i=>({x:t.x+Math.cos(a+i*.5-.5)*27*t.s,y:t.y+Math.sin(a+i*.5-.5)*27*t.s,a:r()*6.3,w:(15+r()*9)*t.s,c:rgb(c,.75+r()*.55)}))}).flat();
 const front=[];for(let i=0;i<150+k*130;i++){const x=r()*W,y=140+r()*(H-150);if(targets.some(t=>Math.hypot(t.x-x,t.y-y)<42))continue;front.push({x,y,a:r()*6.3,w:7+r()*17,c:rgb(sample(x,y),.7+r()*.8)})}
 return{type,list,targets,props,cover,front,back,total}}
const put=(g,o)=>{g.save();g.translate(o.x,o.y);g.rotate(o.a);g.drawImage(o.img,-48,-48);g.restore()};
const bit=(g,o,type)=>{g.save();g.translate(o.x,o.y);g.rotate(o.a);g.fillStyle=o.c;g.beginPath();if(type===1)g.rect(-o.w,-o.w*.22,o.w*2,o.w*.44);else{g.moveTo(-o.w,0);g.quadraticCurveTo(0,-o.w*(type===2?.85:.6),o.w,0);g.quadraticCurveTo(0,o.w*(type===2?.35:.6),-o.w,0)}g.fill();g.strokeStyle='#0005';g.lineWidth=1.5;g.stroke();g.restore()};
let endT;
export function secrets(root,n,exit){
 const B=build(n),{targets:objs,type}=B,k=Math.sqrt((n-1)/499),limit=Math.round(B.total*(22-k*13)),c=canvas(root,W,H),g=c.getContext('2d');
 const layer=document.createElement('canvas');layer.width=W;layer.height=H;
 function compose(){const l=layer.getContext('2d');l.drawImage(B.back,0,0);B.props.forEach(o=>put(l,o));objs.forEach(o=>{if(!o.found)put(l,o)});B.cover.forEach(o=>bit(l,o,type));B.front.forEach(o=>bit(l,o,type));const v=l.createRadialGradient(W/2,H/2,230,W/2,H/2,620);v.addColorStop(0,'#0000');v.addColorStop(1,'#000a');l.fillStyle=v;l.fillRect(0,0,W,H)}
 let t=0,hint=null,left=limit,used=0,misses=[],paused=false,over=false,raf,parts=[],flying=[],last=performance.now(),V={z:1,x:0,y:0};
 const hud=h('div',{class:'hud'}),list=h('div',{class:'list'}),clue=h('div',{class:'clue'},'Pinch or tap 🔍 to zoom · drag to look around'),timer=h('span',{class:'time'});
 const hb=btn('',()=>{const o=objs.find(o=>!o.found);if(!o||over||paused)return;if(!S.inv.hint){toast('No hints left — buy more in Inventory');return}S.inv.hint--;used++;save();hint={o,l:200};zoom(1,360,470);ui()},'sm');
 const zb=btn('🔍',()=>zoom(V.z<1.5?2:1,360,470),'sm');
 hud.append(btn('II',pause,'sm'),h('span',{},`Lv ${n}`),timer,zb,hb);root.append(hud,h('div',{class:'clue name'},SCENES[type]),clue,list);
 function zoom(z,sx,sy,wx=(sx-V.x)/V.z,wy=(sy-V.y)/V.z){V.z=Math.max(1,Math.min(3,z));V.x=Math.min(0,Math.max(W*(1-V.z),sx-wx*V.z));V.y=Math.min(0,Math.max(H*(1-V.z),sy-wy*V.z))}
 const where=o=>`${o.y<400?'high up':o.y<650?'around the middle':'down low'}, ${o.x<240?'on the left':o.x<480?'near the centre':'on the right'}`;
 function ui(){hb.textContent='Hint '+S.inv.hint;list.replaceChildren(...objs.map(o=>h('button',{class:'chip'+(o.found?' got':''),onclick:()=>{sfx('tap');clue.textContent=o.found?NAME[o.id]+' — found.':k<.3?`${NAME[o.id]}: look ${where(o)}.`:`Seek the ${NAME[o.id].toLowerCase()}.`}},pic(o.id),NAME[o.id])))}
 function pause(){if(over)return;paused=true;modal('Paused',[],[btn('Resume',()=>{closeModal();paused=false}),btn('Restart',()=>exit('retry'),'alt'),btn('Level road',()=>exit(),'alt')])}
 const P_=new Map();let moved=false,pinch=null;
 c.onpointerdown=e=>{if(!P_.size)moved=false;P_.set(e.pointerId,{...pt(c,e),sx:0});try{c.setPointerCapture(e.pointerId)}catch(x){}if(P_.size===2){const [a,b]=[...P_.values()],mx=(a.x+b.x)/2,my=(a.y+b.y)/2;pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:V.z,wx:(mx-V.x)/V.z,wy:(my-V.y)/V.z};moved=true}};
 c.onpointermove=e=>{const q=P_.get(e.pointerId);if(!q||paused)return;const p=pt(c,e),dx=p.x-q.x,dy=p.y-q.y;q.sx+=Math.hypot(dx,dy);q.x=p.x;q.y=p.y;if(q.sx>18)moved=true;
  if(P_.size===2&&pinch){const [a,b]=[...P_.values()];zoom(pinch.z*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d,(a.x+b.x)/2,(a.y+b.y)/2,pinch.wx,pinch.wy)}else if(moved&&P_.size===1){V.x=Math.min(0,Math.max(W*(1-V.z),V.x+dx));V.y=Math.min(0,Math.max(H*(1-V.z),V.y+dy))}};
 c.onpointercancel=e=>P_.delete(e.pointerId);
 c.onpointerup=e=>{P_.delete(e.pointerId);if(P_.size<2)pinch=null;if(moved||paused||over)return;const s=pt(c,e),p={x:(s.x-V.x)/V.z,y:(s.y-V.y)/V.z};
  const o=objs.filter(o=>!o.found).find(o=>Math.hypot(o.x-p.x,o.y-p.y)<Math.max(24,36*o.s));
  if(!o){sfx('bad');parts.push({...p,l:25,bad:true});const now=performance.now();misses=[...misses.filter(m=>now-m<5000),now];left-=3;if(misses.length>=4){left-=10;misses=[];clue.textContent='Random tapping! −10 s'}else clue.textContent='Nothing there. −3 s';return}
  o.found=1;flying.push({o,t:0});if(!S.curios.includes(o.id))S.curios.push(o.id);save();compose();sfx('find');hint=null;clue.textContent=NAME[o.id]+' found!';for(let i=0;i<(S.set.lite?5:18);i++)parts.push({x:o.x,y:o.y,vx:Math.random()*8-4,vy:Math.random()*8-5,l:40});ui();
  if(objs.every(o=>o.found))end(true)};
 function end(win){if(over)return;over=true;const f=left/limit,stars=win?(f>.4&&used<2?3:f>.15?2:1):0;let rw={xp:5,gold:5};if(win)rw=clear(n,'s',stars);else award(rw);
  endT=setTimeout(()=>result(n,'s',win,stars,win?'Secret uncovered!':'Time’s up',[`${objs.filter(o=>o.found).length} of ${objs.length} found`],rw,exit),1000)}
 function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.1,Math.max(0,(now-last)/1000));last=now;if(paused)return;t++;if(!over){left-=dt;if(left<=0){left=0;end(false)}}timer.textContent=clock(left*1000);timer.classList.toggle('low',left<20);
  g.setTransform(1,0,0,1,0,0);g.setTransform(V.z,0,0,V.z,V.x,V.y);g.drawImage(layer,0,0);
  if(!S.set.lite)for(let i=0;i<22;i++)glow(g,(i*97+Math.sin(t/70+i)*30)%W,(i*53+t*(type===1?.9:.25))%H,type===1?5:9,type===2?'#c8a8ff44':'#fff3bd44');
  lights(g,0,W/2,104,15,11,t);lights(g,W/2,W,104,15,11,t);if(type===1)glow(g,360,590,110+Math.sin(t/7)*9+Math.random()*7,'#ff8a2a55');
  flying=flying.filter(f=>{f.t++;g.save();g.translate(f.o.x,f.o.y-f.t*2);const s=1+f.t/16;g.scale(s,s);g.globalAlpha=1-f.t/45;glow(g,0,0,60,'#ffe89acc');ART[f.o.id](g);g.restore();return f.t<45});
  if(hint){g.strokeStyle='#ffe27a';g.lineWidth=5;g.beginPath();g.arc(hint.o.x,hint.o.y,62+Math.sin(t/6)*10,0,7);g.stroke();if(--hint.l<0)hint=null}
  parts=parts.filter(p=>{if(p.bad){g.strokeStyle=`rgba(255,110,110,${p.l/25})`;g.lineWidth=4;g.beginPath();g.arc(p.x,p.y,30-p.l,0,7);g.stroke()}else{p.x+=p.vx;p.y+=p.vy;p.vy+=.15;glow(g,p.x,p.y,12,'#ffe89add')}return --p.l>0})}
 compose();ui();raf=requestAnimationFrame(frame);
 const vis=()=>{if(document.hidden&&!paused&&!over)pause()};document.addEventListener('visibilitychange',vis);
 const stop=()=>{clearTimeout(endT);cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',vis)};
 stop.debug={solve(){V={z:1,x:0,y:0};for(const o of objs){const b=c.getBoundingClientRect(),s=Math.min(b.width/W,b.height/H),e={pointerId:9,clientX:b.left+(b.width-W*s)/2+o.x*s,clientY:b.top+(b.height-H*s)/2+o.y*s};c.onpointerdown(e);c.onpointerup(e)}}};
 return stop;
}
export function pic(id,got=true){const c=document.createElement('canvas');c.width=c.height=70;const g=c.getContext('2d');g.translate(35,35);ART[id](g);if(!got){g.globalCompositeOperation='source-atop';g.fillStyle='#0b0724d0';g.fillRect(-35,-35,70,70)}return c}
export {ART,NAME};
