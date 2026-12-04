import {S,save,award,sfx,h,btn,modal,closeModal,canvas,pt,toast,clear,result,clock,clearSolo} from './core.js';
import {rng,flake,star,sleigh} from './art.js';
import {SCENES} from './scenes.js';
import {FX,crackles} from './scenefx.js';
export const CURIOS=[...new Set(SCENES.flatMap(s=>s.items.map(i=>i[0])))];
export function pic(name,got=true){const c=document.createElement('canvas');c.width=c.height=70;const g=c.getContext('2d'),s=SCENES.find(s=>s.items.some(i=>i[0]===name)),[x,y,r]=s.items.find(i=>i[0]===name)[1][0];
 const draw=()=>{g.beginPath();g.arc(35,35,33,0,7);g.clip();g.drawImage(s.img,x-r,y-r,r*2,r*2,0,0,70,70);if(!got){g.fillStyle='#0b0724e8';g.fillRect(0,0,70,70)}};s.img.complete?draw():s.img.addEventListener('load',draw);return c}
let endT;
export function secrets(root,n,exit,solo){
 const si=(n-1)%SCENES.length,sc=SCENES[si],W=sc.w,H=sc.h,U=W/720,flip=Math.floor((n-1)/SCENES.length)%2===1,CW=Math.min(W,Math.round(H*.86)),minZ=CW/W,k=Math.sqrt((n-1)/499),r=rng(n*7919+13);
 const kinds=sc.items.map(i=>[r(),i]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]).slice(0,sc.all?99:Math.min(sc.items.length,(W>H*1.3?10:6)+(n/10|0)));
 const need=Object.fromEntries(kinds.map(([k,p,m])=>[k,m||p.length])),total=Object.values(need).reduce((a,b)=>a+b,0),got=k=>objs.filter(o=>o.name===k&&o.found).length,open=o=>!o.found&&got(o.name)<need[o.name];
 const objs=kinds.flatMap(([name,ps])=>ps.map(([x,y,rad])=>({name,x,y,r:rad,found:0})));
 const limit=Math.round(total*(15-k*9)+20),c=canvas(root,CW,H),g=c.getContext('2d'),fx=FX(sc.fx,g,U,S.set.lite);
 let t=0,hint=null,left=limit,used=0,misses=[],paused=false,over=false,raf,parts=[],flying=[],last=performance.now(),V={z:1,x:(CW-W)/2,y:0},intro=0;
 const hud=h('div',{class:'hud'}),list=h('div',{class:'list'}),clue=h('div',{class:'clue'},'Drag to explore · pinch or 🔍 to zoom'),timer=h('span',{class:'time'});
 const hb=btn('',()=>{const o=objs.find(open);if(!o||over||paused)return;if(!S.inv.hint){toast('No hints left — buy more in Inventory');return}S.inv.hint--;used++;save();hint={o,l:220};zoom(1,CW/2,H/2,flip?W-o.x:o.x,o.y);ui()},'sm');
 const zb=btn('🔍',()=>zoom(V.z<.99?1:V.z<1.5?2.2:minZ,CW/2,H/2),'sm');
 hud.append(btn('II',pause,'sm'),h('span',{},`Lv ${n}`),timer,zb,hb);root.append(hud,h('div',{class:'clue name'},sc.n),clue,list);
 function clamp(){V.x=Math.min(0,Math.max(CW-W*V.z,V.x));V.y=V.z<1?H*(1-V.z)/2:Math.min(0,Math.max(H*(1-V.z),V.y))}
 function zoom(z,sx,sy,wx=(sx-V.x)/V.z,wy=(sy-V.y)/V.z){intro=1e9;V.z=Math.max(minZ,Math.min(3.5,z));V.x=sx-wx*V.z;V.y=sy-wy*V.z;clamp()}
 const whole=()=>zoom(minZ,0,0,0,0);
 const where=o=>{const x=flip?W-o.x:o.x;return`${o.y<H*.33?'high up':o.y<H*.66?'around the middle':'down low'}, ${x<W/3?'on the left':x<W*2/3?'near the centre':'on the right'}`};
 function ui(){hb.textContent='Hint '+S.inv.hint;list.replaceChildren(...kinds.map(([name])=>{const all=objs.filter(o=>o.name===name),f=got(name),m=need[name];return h('button',{class:'chip'+(f>=m?' got':''),onclick:()=>{sfx('tap');const o=all.find(open);clue.textContent=!o?name+' — all found.':k<.3?`${name}: look ${where(o)}.`:`Seek the ${name.toLowerCase()}.`}},k<.3?pic(name):null,`${name} ${f}/${m}`)}))}
 function pause(){if(over)return;paused=true;modal('Paused',[],[btn('Resume',()=>{closeModal();paused=false}),btn('Restart',()=>exit('retry'),'alt'),btn(solo?'Main menu':'Level road',()=>exit(),'alt')])}
 const P=new Map();let moved=false,pinch=null;
 c.onpointerdown=e=>{if(!P.size)moved=false;P.set(e.pointerId,{...pt(c,e),sx:0});try{c.setPointerCapture(e.pointerId)}catch(x){}if(P.size===2){const [a,b]=[...P.values()],mx=(a.x+b.x)/2,my=(a.y+b.y)/2;pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:V.z,wx:(mx-V.x)/V.z,wy:(my-V.y)/V.z};moved=true}};
 c.onpointermove=e=>{const q=P.get(e.pointerId);if(!q||paused)return;const p=pt(c,e),dx=p.x-q.x,dy=p.y-q.y;q.sx+=Math.hypot(dx,dy);q.x=p.x;q.y=p.y;if(q.sx>18*U)moved=true;
  if(P.size===2&&pinch){const [a,b]=[...P.values()];zoom(pinch.z*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d,(a.x+b.x)/2,(a.y+b.y)/2,pinch.wx,pinch.wy)}else if(moved&&P.size===1){intro=1e9;V.x+=dx;V.y+=dy;clamp()}};
 c.onpointercancel=e=>P.delete(e.pointerId);
 c.onpointerup=e=>{P.delete(e.pointerId);if(P.size<2)pinch=null;if(moved||paused||over)return;const s=pt(c,e);let x=(s.x-V.x)/V.z;const y=(s.y-V.y)/V.z;if(flip)x=W-x;
  const pad=14*U/V.z,at=(o,p)=>Math.hypot(o.x-x,o.y-y)<o.r+p,done=objs.some(o=>o.found&&at(o,0)),o=objs.filter(o=>open(o)&&at(o,done?0:pad)).sort((a,b)=>a.r-b.r)[0];
  if(!o){if(objs.some(o=>!open(o)&&Math.hypot(o.x-x,o.y-y)<o.r))return;sfx('bad');parts.push({x,y,l:25,bad:true});const now=performance.now();misses=[...misses.filter(m=>now-m<5000),now];left-=3;if(misses.length>=4){left-=10;misses=[];clue.textContent='Random tapping! −10 s'}else clue.textContent='Nothing on the list there. −3 s';return}
  o.found=1;flying.push({o,t:0});if(!S.curios.includes(o.name))S.curios.push(o.name);save();sfx('find');hint=null;clue.textContent=o.name+' found!';
  for(let i=0;i<(S.set.lite?10:36);i++){const a=Math.random()*6.3,v=(2+Math.random()*8)*U;parts.push({x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3*U,l:30+Math.random()*30,c:['#ffe27a','#ff8fb0','#9fe8ff','#b6ffb0'][i%4]})}ui();
  if(!objs.some(open))end(true)};
 function end(win){if(over)return;over=true;whole();const f=left/limit,stars=win?(f>.4&&used<2?3:f>.15?2:1):0;let rw={xp:5,gold:5};if(win)rw=solo?clearSolo(n,stars,'s'):clear(n,'s',stars);else award(rw);
  endT=setTimeout(()=>result(n,'s',win,stars,win?'Secret uncovered!':'Time’s up',[`${objs.filter(o=>o.found).length} of ${total} found`],rw,exit,solo),win?1800:900)}
 function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.1,Math.max(0,(now-last)/1000));last=now;if(paused)return;t++;if(!over&&sc.img.complete){left-=dt;if(left<=0){left=0;end(false)}}timer.textContent=clock(left*1000);timer.classList.toggle('low',left<20);
  if(intro<150&&sc.img.complete){intro++;const p=intro/150,e=p*p*(3-2*p);V.z=1.18-.18*e;V.x=(CW-W*V.z)*(CW<W?.05+.45*e:.5);V.y=H*(1-V.z)/2}
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#0b1236';g.fillRect(0,0,CW,H);
  if(!S.set.lite&&crackles(sc.fx)&&Math.random()<.035)sfx('crackle');
  g.setTransform(1,0,0,1,0,0);g.setTransform(V.z,0,0,V.z,V.x,V.y);if(flip){g.translate(W,0);g.scale(-1,1)}
  if(sc.img.complete)g.drawImage(sc.img,0,0,W,H);fx(t);
  for(const o of objs)if(o.found){o.found++;g.globalAlpha=Math.min(1,o.found/30);g.strokeStyle='#ffe27a';g.lineWidth=2.5*U;g.setLineDash([6*U,8*U]);g.lineDashOffset=-t/3;g.beginPath();g.arc(o.x,o.y,o.r*.8,0,7);g.stroke();g.setLineDash([]);star(g,o.x+o.r*.6,o.y-o.r*.6,(9+Math.sin(t/12)*2)*U,'#ffd24a',t/40);g.globalAlpha=1}
  flying=flying.filter(f=>{f.t++;const o=f.o,p=f.t/60,s=1+Math.sin(Math.min(1,p*1.6)*Math.PI/2)*.5,y=o.y-p*p*90*U;g.save();g.globalAlpha=1-Math.max(0,p-.6)/.4;g.globalCompositeOperation='lighter';g.translate(o.x,y);g.rotate(f.t/40);for(let i=0;i<10;i++){g.rotate(.628);g.fillStyle='rgba(255,220,120,.16)';g.beginPath();g.moveTo(0,0);g.lineTo(o.r*2.6,-o.r*.22);g.lineTo(o.r*2.6,o.r*.22);g.fill()}g.rotate(-f.t/40-6.28);g.globalCompositeOperation='source-over';g.beginPath();g.arc(0,0,o.r*s,0,7);g.save();g.clip();g.drawImage(sc.img,o.x-o.r,o.y-o.r,o.r*2,o.r*2,-o.r*s,-o.r*s,o.r*2*s,o.r*2*s);g.restore();g.strokeStyle='#fff3b0';g.lineWidth=4*U;g.stroke();g.beginPath();g.arc(0,0,o.r*(1+p*2.5),0,7);g.lineWidth=3*U*(1-p);g.stroke();g.restore();return f.t<60});
  if(hint){const o=hint.o;g.strokeStyle='#ffe27a';g.lineWidth=5*U;g.beginPath();g.arc(o.x,o.y,o.r*1.4+Math.sin(t/6)*9*U,0,7);g.stroke();for(let i=0;i<5;i++){const a=t/18+i*1.26;flake(g,o.x+Math.cos(a)*o.r*1.7,o.y+Math.sin(a)*o.r*1.7,9*U,'#fff',a)}if(--hint.l<0)hint=null}
  parts=parts.filter(p=>{if(p.bad){g.strokeStyle=`rgba(255,110,110,${p.l/25})`;g.lineWidth=4*U;g.beginPath();g.arc(p.x,p.y,(30-p.l)*U,0,7);g.stroke()}else{p.x+=p.vx;p.y+=p.vy;p.vx*=.95;p.vy=p.vy*.95+.25*U;g.globalAlpha=Math.min(1,p.l/20);star(g,p.x,p.y,7*U,p.c,p.l/6);g.globalAlpha=1}return --p.l>0})}
 ui();raf=requestAnimationFrame(frame);
 const vis=()=>{if(document.hidden&&!paused&&!over)pause()};document.addEventListener('visibilitychange',vis);
 const stop=()=>{clearTimeout(endT);cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',vis)};
 stop.debug={solve(){whole();for(let pass=0;pass<3;pass++)for(const o of objs){if(!open(o))continue;const b=c.getBoundingClientRect(),s=Math.min(b.width/CW,b.height/H),e={pointerId:9,clientX:b.left+(b.width-CW*s)/2+(V.x+(flip?W-o.x:o.x)*V.z)*s,clientY:b.top+(b.height-H*s)/2+(V.y+o.y*V.z)*s};c.onpointerdown(e);c.onpointerup(e)}},left:()=>objs.filter(open).length,found:n=>got(n),tap(x,y){const b=c.getBoundingClientRect(),s=Math.min(b.width/CW,b.height/H),e={pointerId:9,clientX:b.left+(b.width-CW*s)/2+(V.x+(flip?W-x:x)*V.z)*s,clientY:b.top+(b.height-H*s)/2+(V.y+y*V.z)*s};c.onpointerdown(e);c.onpointerup(e)}};
 return stop;
}
