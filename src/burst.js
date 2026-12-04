import {S,save,award,sfx,h,btn,modal,closeModal,canvas,pt,clear,result,clock,clearSolo} from './core.js';
import {glow,rng,flake,star} from './art.js';
const COL=['#ff4d5e','#3fa9ff','#4fe06a','#ffc53a','#b465ff','#ff4f9a'];
const IMG={};for(const k of['c0','c1','c2','c3','c4','c5','ice','lock','rain','pbomb','prain','pfire','launcher','kinghud','kingbig','bg']){IMG[k]=new Image()}
const load=()=>{for(const k in IMG)if(!IMG[k].src)IMG[k].src=`img/mb/${k}.${k==='bg'?'jpg':'png'}`};
const W=720,H=1250,R=40,CW=80,RH=70,LX=40,TOP=262,SY=1112,COLS=9,LINE=SY-112;
const PU=[['bomb','pbomb','bomb',55],['prism','prain','rain',135],['fire','pfire','fire',215]];
export function spec(n){const k=Math.sqrt((n-1)/499),boss=n%10===0,rows=boss?5:Math.min(8,4+(n/12|0));
 return{boss,hp:Math.round(55+k*150),colors:n<4?3:n<40?4:n<160?5:6,rows,gap:n<3?0:.04+(n%5)*.015,seed:n*7+4,ice:n<3?0:.04+k*.11,lock:n<6?0:.025+k*.09,time:Math.round(boss?260-k*80:rows*26*(1.5-k*.65)+30),drop:Math.round((boss?27:32)-k*17)}}
let endT;
export function burst(root,n,exit,solo){
 load();const L=spec(n),r=rng(L.seed*997);
 const c=canvas(root,W,H),g=c.getContext('2d');
 let drop=0,left=L.time,dropIn=L.drop,last=performance.now();
 let grid=new Map(),ice=new Map(),lock=new Set();const K=(a,b)=>a+','+b,RC=k=>k.split(',').map(Number);
 const pos=(row,col)=>({x:LX+col*CW+(row%2?CW/2:0),y:TOP+drop+row*RH}),at=k=>pos(...RC(k));
 const width=row=>row%2?COLS-1:COLS;
 function fillRow(y,rr){for(let x=0;x<width(y);x++){if(y&&rr()<L.gap)continue;const k=K(y,x),prev=grid.get(K(y,x-1));grid.set(k,prev!=null&&rr()<.45?prev:Math.floor(rr()*L.colors));const q=rr();if(q<L.ice)ice.set(k,2);else if(q<L.ice+L.lock&&y)lock.add(k)}}
 for(let y=0;y<L.rows;y++)fillRow(y,r);
 let iceAll=ice.size,lockAll=lock.size,iceGot=0,lockGot=0,bigs=0,combo=0,banner=null,shake=0,hp=L.hp,hurt=0,intro=L.boss?150:0;
 const near=(y,x)=>{const o=y%2?0:-1;return[[y,x-1],[y,x+1],[y-1,x+o],[y-1,x+o+1],[y+1,x+o],[y+1,x+o+1]].filter(([a,b])=>a>=0&&b>=0&&b<width(a))};
 const colours=()=>[...new Set([...grid].filter(([k])=>!ice.has(k)).map(e=>e[1]))];
 const pick=()=>{const v=colours();return v.length?v[Math.random()*v.length|0]:Math.random()*L.colors|0};
 let cur=pick(),nxt=pick(),held=null,shot=null,aim=null,score=0,parts=[],fall=[],dying=[],rings=[],texts=[],over=false,paused=false,raf,t=0;
 const free={bomb:1,prism:1,fire:1},have=k=>free[k]+(S.inv[k]||0);
 const special=v=>typeof v==='string';
 function arm(k){if(shot||over)return;if(cur===k){cur=held;held=null;sfx('tap');return}if(!have(k)){sfx('bad');return}if(!special(cur))held=cur;cur=k;sfx('power')}
 function spend(k){if(free[k])free[k]--;else{S.inv[k]--;save()}}
 function swap(){if(!shot&&!special(cur)){[cur,nxt]=[nxt,cur];sfx('turn')}}
 function pause(){if(over||paused)return;paused=true;modal('Paused',[],[btn('Resume',()=>{closeModal();paused=false}),btn('Restart',()=>exit('retry'),'alt'),btn(solo?'Main menu':'World map',()=>exit(),'alt')])}
 const ready=i=>i.complete&&i.naturalWidth;
 const img=(k,x,y,w,h_=w)=>{if(ready(IMG[k]))g.drawImage(IMG[k],x-w/2,y-h_/2,w,h_)};
 function ball(x,y,v,rad=R,key){if(v==='bomb')img('pbomb',x,y,rad*2.15);else if(v==='prism')img('prain',x,y,rad*2.1);else if(v==='fire'){glow(g,x,y,rad*1.9,'#ff7a1acc');img('pfire',x,y,rad*2.1)}else if(v<0)img('rain',x,y,rad*2);
  else if(key&&ice.has(key)){img('ice',x,y,rad*2.04);g.globalAlpha=.3;img('c'+v,x,y,rad*1.2);g.globalAlpha=1;if(ice.get(key)<2){g.strokeStyle='#08306b';g.lineWidth=3;g.beginPath();g.moveTo(x-22,y-18);g.lineTo(x-3,y-5);g.lineTo(x-14,y+10);g.lineTo(x+4,y+30);g.moveTo(x-3,y-5);g.lineTo(x+25,y-14);g.moveTo(x-14,y+10);g.lineTo(x-34,y+14);g.stroke()}}
  else{img('c'+v,x,y,rad*2);if(key&&lock.has(key)){g.globalAlpha=.92;img('lock',x,y,rad*1.5);g.globalAlpha=1;g.strokeStyle=COL[v];g.lineWidth=5;g.beginPath();g.arc(x,y,rad-3,0,7);g.stroke()}}}
 const angle=p=>Math.max(-Math.PI+.2,Math.min(-.2,Math.atan2(Math.min(p.y,SY-40)-SY,p.x-W/2)));
 const touch=(x,y)=>{for(const k of grid.keys()){const p=at(k);if((p.x-x)**2+(p.y-y)**2<(R*1.7)**2)return k}return null};
 const hits=(x,y)=>y<=TOP+drop||!!touch(x,y);
 function down(e){if(over||paused||intro>40)return;const p=pt(c,e);
  if(p.y<92&&p.x>632){pause();return}if(p.y<92&&p.x<90){S.set.sfx=!S.set.sfx;save();sfx('tap');return}
  if(p.y>SY+20){const u=PU.find(u=>Math.abs(p.x-u[3])<40);if(u)arm(u[0]);else if(p.x>270)swap();return}
  aim=p;try{c.setPointerCapture(e.pointerId)}catch(_){}}
 function up(p){if(!aim)return;aim=null;if(shot||over||paused||p.y>SY+20)return;if(Math.hypot(p.x-W/2,p.y-SY)<60){swap();return}const a=angle(p),sp=cur==='fire'?30:24;shot={x:W/2,y:SY,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,v:cur};
  if(special(cur)){spend(cur);cur=held??pick();held=null}else{cur=nxt;nxt=pick()}sfx('shoot')}
 c.onpointerdown=down;c.onpointermove=e=>{if(aim)aim=pt(c,e)};c.onpointercancel=()=>aim=null;c.onpointerup=e=>up(pt(c,e));
 function shatter(p,col,big){const N=S.set.lite?4:big?12:8;for(let i=0;i<N;i++){const a=i/N*6.28+Math.random(),s=3+Math.random()*(big?11:7);parts.push({x:p.x,y:p.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-3,l:34,c:col,rot:Math.random()*6,s:7+Math.random()*13})}rings.push({x:p.x,y:p.y,l:18,c:col})}
 /* remove a bubble; it stays visible for a few frames so chains ripple outward */
 function pop(k,delay){const v=grid.get(k);if(v==null)return;dying.push({...at(k),v,d:delay,ice:ice.has(k)});if(ice.has(k))iceGot++;if(lock.has(k))lockGot++;grid.delete(k);ice.delete(k);lock.delete(k)}
 function chip(k){if(ice.get(k)>1){ice.set(k,1);shatter(at(k),'#cfefff');sfx('ice');return 0}pop(k,4);sfx('ice');return 1}
 function group(k,v){const seen=new Set([k]),q=[k];while(q.length){const [y,x]=RC(q.pop());for(const [a,b] of near(y,x)){const j=K(a,b);if(!seen.has(j)&&grid.get(j)===v&&!ice.has(j)&&!lock.has(j)){seen.add(j);q.push(j)}}}return seen}
 function drops(){const keep=new Set([...grid.keys()].filter(j=>j.startsWith('0,'))),q=[...keep];while(q.length){const [a,b]=RC(q.pop());for(const [m,o] of near(a,b)){const j=K(m,o);if(grid.has(j)&&!keep.has(j)){keep.add(j);q.push(j)}}}
  let c_=0;for(const [j,u] of [...grid])if(!keep.has(j)){fall.push({...at(j),v:u,vy:-4,vx:Math.random()*6-3});if(ice.has(j))iceGot++;if(lock.has(j))lockGot++;grid.delete(j);ice.delete(j);lock.delete(j);c_++}return c_}
 function resolve(removed,origin){
  const fell=drops(),total=removed+fell;
  if(total){combo++;const pts=(removed*10+fell*25)*Math.min(combo,8)*10;score+=pts;texts.push({...origin,s:'+'+pts.toLocaleString(),l:55,z:34});
   if(combo>1){banner={n:combo,pts,l:85};sfx('combo')}else sfx('shatter');
   if(total>=6){bigs++;shake=16;sfx('combo');if(drop>0&&L.boss)drop-=22;const k=['bomb','prism','fire'][Math.random()*3|0];free[k]++;texts.push({x:W/2,y:720,s:`Big combo! +1 ${k==='prism'?'rainbow':k}`,l:80,z:42});if(bigs===3){score+=3000;texts.push({x:W/2,y:790,s:'3 big combos! +3,000',l:90,z:34})}}
   if(L.boss){hp=Math.max(0,hp-total-(total>=6?4:0));hurt=24;sfx('boss')}}
  else combo=0;
  if(L.boss&&hp>0&&grid.size<22)reinforce();
  const v=colours();if(!special(cur)&&v.length&&!v.includes(cur))cur=pick();if(v.length&&!v.includes(nxt))nxt=pick();
  if(L.boss?hp<=0:!grid.size)end(true);else if([...grid.keys()].some(low))end(false)}
 function reinforce(){const shift=k=>{const [y,x]=RC(k);return K(y+2,x)};grid=new Map([...grid].map(([k,v])=>[shift(k),v]));ice=new Map([...ice].map(([k,v])=>[shift(k),v]));lock=new Set([...lock].map(shift));const a=ice.size,b=lock.size;for(const y of[0,1])fillRow(y,Math.random);iceAll+=ice.size-a;lockAll+=lock.size-b;drop=Math.max(0,drop-66);
  if([...grid.keys()].some(low)){for(const k of [...grid.keys()])if(low(k)){grid.delete(k);ice.delete(k);lock.delete(k)}}texts.push({x:W/2,y:660,s:'The Frost King summons more!',l:80,z:32});sfx('thud')}
 const low=j=>at(j).y>LINE;
 function land(hit){
  let best,bd=1e9;for(let y=0;y<18;y++)for(let x=0;x<width(y);x++){if(grid.has(K(y,x)))continue;if(y&&!near(y,x).some(([a,b])=>grid.has(K(a,b))))continue;const p=pos(y,x),d=(p.x-shot.x)**2+(p.y-shot.y)**2;if(d<bd){bd=d;best=[y,x]}}
  const [y,x]=best,k=K(y,x),v=shot.v,o=pos(y,x);shot=null;let gone=[],removed=0;
  if(v==='bomb'){gone=[...grid.keys()].filter(j=>{const q=at(j);return Math.hypot(o.x-q.x,o.y-q.y)<CW*2.15});shake=18;shatter(o,'#ffb13b',true);sfx('boom')}
  else if(v==='prism'){const all=new Set;for(const [a,b] of near(y,x)){const j=K(a,b);if(grid.has(j)&&!ice.has(j)&&!lock.has(j))group(j,grid.get(j)).forEach(q=>all.add(q))}if(all.size){grid.set(k,-1);all.add(k);gone=[...all]}else grid.set(k,pick())}
  else{grid.set(k,v);const s=group(k,v);if(s.size>=3)gone=[...s]}
  if(gone.length){const side=new Set;for(const j of gone)for(const [a,b] of near(...RC(j))){const q=K(a,b);if(!gone.includes(q)&&(ice.has(q)||lock.has(q)))side.add(q)}
   gone.forEach(j=>{const q=at(j);pop(j,Math.hypot(q.x-o.x,q.y-o.y)/26|0);removed++});
   if(v!=='bomb')for(const j of side){if(lock.has(j)){lock.delete(j);lockGot++;shatter(at(j),'#ffd76a');sfx('unlock')}else removed+=chip(j)}}
  /* a direct hit also cracks ice */
  if(hit&&ice.has(hit))removed+=chip(hit);
  resolve(removed,o)}
 function burnEnd(){const c_=shot.burnt,o={x:shot.x,y:Math.max(TOP,shot.y)};shot=null;resolve(c_,o)}
 function end(win){if(over)return;over=true;aim=null;let stars=0,rw={xp:8,gold:5};
  if(win){score+=Math.ceil(left)*100;const f=left/L.time;stars=f>.45?3:f>.2?2:1;rw=solo?clearSolo(n,stars):clear(n,'b',stars);if(L.boss)shake=30}else award(rw);
  endT=setTimeout(()=>result(n,'b',win,stars,win?L.boss?'Frost King defeated!':'Stage cleared!':left<=0?'Time’s up':'Stage failed',[`Score ${score.toLocaleString()}`],rw,exit,solo),1100)}
 function panel(x,y,w,h_,fill='#0d1447d9'){g.beginPath();g.moveTo(x+h_/3,y);g.lineTo(x+w-h_/3,y);g.lineTo(x+w,y+h_/2);g.lineTo(x+w-h_/3,y+h_);g.lineTo(x+h_/3,y+h_);g.lineTo(x,y+h_/2);g.closePath();g.fillStyle=fill;g.fill();g.strokeStyle='#e8b84b';g.lineWidth=3;g.stroke()}
 function text(s,x,y,z,col='#fff',al='center'){g.font=`800 ${z}px Georgia,serif`;g.textAlign=al;g.textBaseline='middle';g.lineWidth=Math.max(3,z/7);g.strokeStyle='#120a3c';g.lineJoin='round';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)}
 function round(x,y,r_,on){g.fillStyle='#0b1040e6';g.beginPath();g.arc(x,y,r_,0,7);g.fill();g.strokeStyle=on?'#fff':'#e8b84b';g.lineWidth=on?6:3;g.stroke()}
 function hudDraw(){
  round(46,46,32);text(S.set.sfx?'♪':'✕',46,47,34,'#ffd76a');round(674,46,34);g.fillStyle='#ffd76a';g.fillRect(660,31,9,30);g.fillRect(679,31,9,30);
  if(L.boss){const sx=hurt>0?Math.sin(t*2)*5:0;img('kinghud',150+sx,70,96,134);if(hurt>12){g.globalAlpha=.4;glow(g,150,70,70,'#ff5a6a');g.globalAlpha=1}
   text('Frost King',405,32,34,'#dff4ff');panel(212,56,398,36);g.fillStyle='#d8212f';g.fillRect(228,62,366*hp/L.hp,24);g.fillStyle='#ffffff40';g.fillRect(228,62,366*hp/L.hp,8);text(Math.ceil(100*hp/L.hp)+'%',411,75,23);text(`Level ${n} Boss Battle!`,411,115,24,'#ffd76a')}
  else{panel(100,18,260,62);img('c3',138,49,34);text('Score',250,34,19,'#ffd76a');text(score.toLocaleString(),250,61,27);panel(370,18,250,62);text('Level',495,34,19,'#ffd76a');text(`${n} / 500`,495,61,27)}
  panel(12,142,170,52);text('⏱ '+clock(left*1000),97,169,28,left<20?'#ff7b7b':'#fff');
  const obj=[['ice','Frozen',iceAll?`${iceGot}/${iceAll}`:'–'],['lock','Locked',lockAll?`${lockGot}/${lockAll}`:'–'],['c3','Combos',`${Math.min(bigs,3)}/3`]];
  obj.forEach(([k,l,v],i)=>{const x=192+i*174;panel(x,142,168,52);img(k,x+34,168,36);text(l,x+104,157,16,'#ffd76a');text(v,x+104,179,22)})}
 function frame(){raf=requestAnimationFrame(frame);const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;if(paused)return;t++;
  if(intro>0)intro--;else if(!over){left-=dt;dropIn-=dt;
   if(L.boss&&dropIn<4&&dropIn+dt>=4){texts.push({x:W/2,y:640,s:'The Frost King pushes down!',l:110,z:34});sfx('boss')}
   if(dropIn<=0&&!shot){dropIn=L.drop;drop+=22;shake=Math.max(shake,L.boss?14:5);sfx('thud');if([...grid.keys()].some(low))end(false)}if(left<=0){left=0;end(false)}}
  if(shot&&!over){const fire=shot.v==='fire';for(let i=0;i<3&&shot;i++){shot.x+=shot.vx/3;shot.y+=shot.vy/3;if(shot.x<R||shot.x>W-R){shot.vx*=-1;shot.x=Math.max(R,Math.min(W-R,shot.x))}
     if(fire){shot.burnt||=0;let k;while((k=touch(shot.x,shot.y))){shatter(at(k),'#ff8a2a');pop(k,0);shot.burnt++;shake=Math.max(shake,7);sfx('shatter')}if(shot.y<TOP+drop)burnEnd()}
     else{const k=touch(shot.x,shot.y);if(k||shot.y<=TOP+drop)land(k)}}
   if(shot?.v==='fire')for(let i=0;i<3;i++)parts.push({x:shot.x,y:shot.y,vx:Math.random()*4-2,vy:Math.random()*4,l:20,c:['#ff5a1a','#ffc53a'][i%2],s:12,rot:i})}
  shake*=.88;hurt--;g.save();g.fillStyle='#0a0830';g.fillRect(0,0,W,H);if(ready(IMG.bg))g.drawImage(IMG.bg,0,0,W,H);
  if(!S.set.lite)for(let i=0;i<34;i++)glow(g,(i*151+Math.sin(t/70+i)*50+W)%W,(t*(.6+i%4*.3)+i*97)%H,3+i%5,'#e8f6ffcc');
  if(shake>.5)g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
  /* board frame with icicles */
  const cy=TOP+drop-R-6;g.fillStyle='#050a2c55';g.fillRect(0,214,W,LINE+R-214);g.fillStyle='#7fd2ff2e';g.fillRect(0,214,W,Math.max(0,cy-214));g.fillStyle='#e8b84b';g.fillRect(0,210,W,6);g.fillRect(0,cy,W,7);g.fillStyle='#dff4ffcc';for(let i=0;i<24;i++){g.beginPath();g.moveTo(i*31,cy+6);g.lineTo(i*31+9,cy+16+(i*7%13));g.lineTo(i*31+18,cy+6);g.fill()}
  g.fillStyle=`rgba(255,80,110,${.3+.2*Math.sin(t/15)})`;g.fillRect(0,LINE+R+2,W,4);
  for(const [k,v] of grid){const p=at(k);ball(p.x,p.y,v,R,k)}
  if(!S.set.lite&&grid.size){const k=[...grid.keys()][(t/22|0)*37%grid.size],p=at(k),q=Math.sin((t%22)/22*Math.PI);star(g,p.x-14,p.y-16,13*q,'#fff',t/20)}
  dying=dying.filter(d=>{if(d.d-->0){ball(d.x,d.y,d.v,R);if(d.ice)img('ice',d.x,d.y,R*2);return true}shatter(d,d.ice?'#cfefff':COL[d.v]||'#fff');return false});
  if(aim&&!shot){const a=angle(aim);let x=W/2,y=SY,vx=Math.cos(a)*22,vy=Math.sin(a)*22;const col=special(cur)?'#ffd76a':COL[cur];for(let i=1;i<90;i++){x+=vx;y+=vy;if(x<R||x>W-R){vx*=-1;x=Math.max(R,Math.min(W-R,x))}if(cur==='fire'?y<TOP:hits(x,y))break;if((i*3-t/3|0)%6<3){glow(g,x,y,14,col);g.fillStyle='#fff';g.beginPath();g.arc(x,y,4,0,7);g.fill()}}}
  if(banner&&banner.l-->0){const s=1+Math.max(0,banner.l-72)/30;g.save();g.translate(W/2,LINE-60);g.scale(s,s);g.globalAlpha=Math.min(1,banner.l/20);glow(g,0,0,190,'#ff7a1a88');panel(-170,-48,340,96,'#7a1d12e6');text('Combo x'+banner.n,0,-14,44,'#ffd76a');text('+'+banner.pts.toLocaleString(),0,26,28);g.restore()}
  glow(g,W/2,SY,130+Math.sin(t/18)*10,special(cur)?'#ffd76a99':'#b465ff77');img('launcher',W/2,SY+22,236,218);ball(W/2,SY,cur,R+5);
  panel(500,SY+34,120,90);text('Next',560,SY+52,18,'#ffd76a');ball(560,SY+92,nxt,25);round(668,SY+80,34);text('⇄',668,SY+80,34,'#ffd76a');
  for(const [k,pic,,x] of PU){const y=SY+78+(cur===k?-8:0);round(x,y,39,cur===k);g.globalAlpha=have(k)?1:.35;img(pic,x,y,70);g.globalAlpha=1;round(x+27,y+28,15);text(''+have(k),x+27,y+29,19)}
  if(shot)ball(shot.x,shot.y,shot.v,R);
  fall=fall.filter(f=>{f.vy+=.9;f.x+=f.vx;f.y+=f.vy;ball(f.x,f.y,f.v);if(f.y>SY-40){shatter(f,COL[f.v]||'#fff');return false}return true});
  parts=parts.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.45;p.rot+=.25;g.globalAlpha=Math.min(1,p.l/18);g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.fillStyle=p.c;g.beginPath();g.moveTo(0,-p.s);g.lineTo(p.s*.7,p.s*.5);g.lineTo(-p.s*.6,p.s*.35);g.fill();g.fillStyle='#ffffffaa';g.beginPath();g.moveTo(0,-p.s);g.lineTo(p.s*.15,0);g.lineTo(-p.s*.3,0);g.fill();g.restore();if(p.l%7===0)star(g,p.x,p.y,6,'#fff',p.rot);g.globalAlpha=1;return --p.l>0});
  rings=rings.filter(p=>{g.globalAlpha=p.l/18;glow(g,p.x,p.y,80-p.l*2.5,p.c.length===7?p.c+'cc':p.c);flake(g,p.x,p.y,62-p.l*2,'#fff',p.l/14);g.globalAlpha=1;return --p.l>0});
  texts=texts.filter(p=>{g.globalAlpha=Math.min(1,p.l/20);text(p.s,Math.max(90,Math.min(W-90,p.x)),p.y,p.z,'#ffe58a');g.globalAlpha=1;p.y-=1;return --p.l>0});
  g.restore();hudDraw();
  if(intro>0){g.globalAlpha=Math.min(1,intro/30);g.fillStyle='#04061fcc';g.fillRect(0,0,W,H);const s=1+(150-Math.min(150,intro))/900;img('kingbig',W/2,540,720*s,348*s);text('FROST KING',W/2,790,66,'#dff4ff');text(`Level ${n} Boss Battle!`,W/2,860,36,'#ffd76a');text('He pushes the ceiling down',W/2,915,28);g.globalAlpha=1}
 }
 if(L.boss)sfx('boss');frame();
 const vis=()=>{if(document.hidden&&!over)pause()};document.addEventListener('visibilitychange',vis);
 const stop=()=>{clearTimeout(endT);cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',vis)};
 stop.debug={fire(x,y){intro=0;aim={x,y};up({x,y})},arm,aim(x,y){intro=0;aim={x,y}},state:()=>({score,left:grid.size,over,hp,ice:ice.size,lock:lock.size,bigs,combo,cur,time:left})};
 return stop;
}
