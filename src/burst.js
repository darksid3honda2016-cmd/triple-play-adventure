import {S,save,award,sfx,h,btn,modal,closeModal,canvas,pt,clear,result,clock,toast} from './core.js';
import {sky,glow,orb,rng,pine,ridge,star,flake,lights,xtree,cabin,aurora,sleigh} from './art.js';
const COL=[['#ff7b8a','#b3123f'],['#6fd2ff','#1257b8'],['#8dff9d','#12874a'],['#ffe27a','#c77a08'],['#d59bff','#5c1fb0'],['#ffb074','#b8480a']];
const W=720,H=1100,R=40,CW=80,RH=70,LX=40,TOP=60,SY=980,COLS=9;
export function spec(n){const k=Math.sqrt((n-1)/499),rows=Math.min(9,4+(n/10|0)),moves=Math.round(rows*(7-k*1.6))+6;
 return{colors:n<4?3:n<40?4:n<160?5:6,rows,moves,gap:n<3?0:.04+(n%5)*.015,seed:n*7+4,time:Math.round(moves*(5.5-k*2.3)),drop:Math.round(28-k*15)}}
let endT;
export function burst(root,n,exit){
 const L=spec(n),r=rng(L.seed*997),bg=r;
 const c=canvas(root,W,H),g=c.getContext('2d');
 let drop=0,left=L.time,dropIn=L.drop,last=performance.now();
 const grid=new Map(),K=(a,b)=>a+','+b;
 const pos=(row,col)=>({x:LX+col*CW+(row%2?CW/2:0),y:TOP+drop+row*RH});
 const width=row=>row%2?COLS-1:COLS;
 for(let y=0;y<L.rows;y++)for(let x=0;x<width(y);x++){if(y&&r()<L.gap)continue;const prev=grid.get(K(y,x-1));grid.set(K(y,x),prev!=null&&r()<.45?prev:Math.floor(r()*L.colors))}
 const near=(y,x)=>{const o=y%2?0:-1;return[[y,x-1],[y,x+1],[y-1,x+o],[y-1,x+o+1],[y+1,x+o],[y+1,x+o+1]].filter(([a,b])=>a>=0&&b>=0&&b<width(a))};
 const pick=()=>{const v=[...new Set(grid.values())];return v.length?v[Math.random()*v.length|0]:0};
 let cur=pick(),nxt=pick(),shot=null,aim=null,moves=L.moves,score=0,parts=[],fall=[],over=false,paused=false,raf,t=0;
 const hud=h('div',{class:'hud'}),bar=h('div',{class:'bar'});root.append(hud,bar);
 const tm=h('span',{class:'time'},clock(left*1000));
 function ui(){hud.replaceChildren(btn('II',pause,'sm'),h('span',{},`Lv ${n}`),tm,h('span',{},`Moves ${moves}`),h('span',{},`★ ${score}`));
  const sp=(k,l)=>btn(`${l} ×${S.inv[k]}`,()=>{if(shot||over||!S.inv[k]||typeof cur==='string')return;S.inv[k]--;save();cur=k;ui()},'sm');
  bar.replaceChildren(sp('bomb','✸ Bomb'),btn('⇄ Swap',()=>{if(!shot&&typeof cur!=='string'){[cur,nxt]=[nxt,cur]}},'sm'),sp('prism','◈ Prism'))}
 function pause(){if(over)return;paused=true;modal('Paused',[],[btn('Resume',()=>{closeModal();paused=false}),btn('Restart',()=>exit('retry'),'alt'),btn('World map',()=>exit(),'alt')])}
 const draw1=(x,y,v,rad=R-2)=>{if(v==='bomb'){orb(g,x,y,rad,['#777','#111']);glow(g,x,y,rad,'#ff9b30cc')}else if(v==='prism'){orb(g,x,y,rad,[`hsl(${t*4%360},90%,70%)`,`hsl(${(t*4+140)%360},80%,35%)`])}else{bauble(x,y,v,rad)}};
 function bauble(x,y,v,r){orb(g,x,y,r,COL[v]);const k=r/38;g.fillStyle='#ffd76a';g.fillRect(x-8*k,y-r-3*k,16*k,9*k);g.strokeStyle='#ffffff55';g.lineWidth=3*k;g.beginPath();g.ellipse(x,y+3*k,r*.93,r*.3,0,.15,3);g.stroke();const w='#ffffffd8';if(v===0)flake(g,x,y,17*k,w);else if(v===1)star(g,x,y,16*k,w);else if(v===2){g.fillStyle=w;g.beginPath();g.moveTo(x,y-17*k);g.lineTo(x+14*k,y+11*k);g.lineTo(x-14*k,y+11*k);g.fill();g.fillRect(x-3*k,y+11*k,6*k,6*k)}else if(v===3){g.strokeStyle=w;g.lineWidth=5*k;g.beginPath();g.arc(x,y,11*k,0,7);g.stroke()}else if(v===4){g.fillStyle=w;g.beginPath();g.moveTo(x,y+14*k);g.bezierCurveTo(x-26*k,y-5*k,x-8*k,y-23*k,x,y-7*k);g.bezierCurveTo(x+8*k,y-23*k,x+26*k,y-5*k,x,y+14*k);g.fill()}else{g.strokeStyle=w;g.lineWidth=5*k;g.beginPath();for(const d of[-9,0,9]){g.moveTo(x-12*k+d*k,y+11*k);g.lineTo(x+d*k+4*k,y-11*k)}g.stroke()}}
 let rings=[],texts=[];
 const angle=p=>Math.max(-Math.PI+.18,Math.min(-.18,Math.atan2(Math.min(p.y,SY-30)-SY,p.x-W/2)));
 const hits=(x,y)=>{if(y<=TOP+drop)return true;for(const k of grid.keys()){const p=pos(...k.split(',').map(Number));if((p.x-x)**2+(p.y-y)**2<(R*1.7)**2)return true}return false};
 c.onpointerdown=e=>{if(!over&&!paused){aim=pt(c,e);c.setPointerCapture(e.pointerId)}};
 c.onpointermove=e=>{if(aim)aim=pt(c,e)};
 c.onpointercancel=()=>aim=null;
 c.onpointerup=e=>{if(!aim)return;const p=pt(c,e);aim=null;if(shot||over||paused||p.y>SY+40)return;const a=angle(p);shot={x:W/2,y:SY,vx:Math.cos(a)*22,vy:Math.sin(a)*22,v:cur};cur=nxt;nxt=pick();moves--;sfx('shoot');ui()};
 function pop(k,pts){const [y,x]=k.split(',').map(Number),p=pos(y,x),v=grid.get(k);grid.delete(k);score+=pts;rings.push({...p,l:18});for(let i=0;i<(S.set.lite?3:10);i++)parts.push({...p,vx:Math.random()*12-6,vy:Math.random()*12-8,l:30,c:COL[v][0]})}
 function group(k,v){const seen=new Set([k]),q=[k];while(q.length){const [y,x]=q.pop().split(',').map(Number);for(const [a,b] of near(y,x)){const j=K(a,b);if(!seen.has(j)&&grid.get(j)===v){seen.add(j);q.push(j)}}}return seen}
 const low=j=>pos(...j.split(',').map(Number)).y>SY-110;
 function land(){
  let best,bd=1e9;for(let y=0;y<16;y++)for(let x=0;x<width(y);x++){if(grid.has(K(y,x)))continue;if(y&&!near(y,x).some(([a,b])=>grid.has(K(a,b))))continue;const p=pos(y,x),d=(p.x-shot.x)**2+(p.y-shot.y)**2;if(d<bd){bd=d;best=[y,x]}}
  const [y,x]=best,k=K(y,x),v=shot.v;shot=null;let gone=[];
  if(v==='bomb'){const p=pos(y,x);gone=[...grid.keys()].filter(j=>{const q=pos(...j.split(',').map(Number));return Math.hypot(p.x-q.x,p.y-q.y)<CW*2.1})}
  else if(v==='prism'){grid.set(k,-1);const all=new Set([k]);for(const [a,b] of near(y,x)){const u=grid.get(K(a,b));if(u>=0)group(K(a,b),u).forEach(j=>all.add(j))}if(all.size>1)gone=[...all];else grid.set(k,pick())}
  else{grid.set(k,v);const s=group(k,v);if(s.size>=3)gone=[...s]}
  const at=pos(y,x),before=score;if(gone.length){gone.forEach(j=>{if(grid.get(j)<0)grid.set(j,0);pop(j,10)});sfx('pop')}
  const held=new Set(),q=[...grid.keys()].filter(j=>j.startsWith('0,'));q.forEach(j=>held.add(j));
  while(q.length){const [a,b]=q.pop().split(',').map(Number);for(const [m,o] of near(a,b)){const j=K(m,o);if(grid.has(j)&&!held.has(j)){held.add(j);q.push(j)}}}
  for(const [j,u] of [...grid])if(!held.has(j)){fall.push({...pos(...j.split(',').map(Number)),v:u,vy:-3,vx:Math.random()*4-2});grid.delete(j);score+=25}
  if(score>before){texts.push({...at,s:'+'+(score-before),l:55,z:34});const m=(score-before);if(m>=90){texts.push({x:W/2,y:560,s:m>=200?'Winter Wonder!':'Merry Combo!',l:70,z:54});sfx('combo')}}
  if(!grid.has(cur)&&typeof cur!=='string'&&![...grid.values()].includes(cur))cur=pick();
  if(![...grid.values()].includes(nxt))nxt=pick();
  if(!grid.size)end(true);else if(moves<=0||[...grid.keys()].some(low))end(false);ui()
 }
 function end(win){if(over)return;over=true;let stars=0,rw={xp:8,gold:5};
  if(win){score+=moves*50+Math.ceil(left)*10;const f=left/L.time;stars=f>.4?3:f>.18?2:1;rw=clear(n,'b',stars)}else award(rw);
  endT=setTimeout(()=>result(n,'b',win,stars,win?'Stage cleared!':left<=0?'Time’s up':'Stage failed',[`Score ${score}`],rw,exit),700)}
 const back=document.createElement('canvas');back.width=W;back.height=H;if(0){}{const b=back.getContext('2d');sky(b,W,H,'#0b1240','#31508f');for(let i=0;i<70;i++)glow(b,bg()*W,bg()*H*.7,3+bg()*8,'#cfe9ffaa');glow(b,560,260,300,'#8a6cff55');ridge(b,W,H,880,220,['#8ea8dc','#3a4d86'],n+3,true);if(n%3===0)ridge(b,W,H,960,120,['#b9c8f0','#55609c'],n);ridge(b,W,H,1000,50,['#eef6ff','#8fa9d6'],n+9);for(let i=0;i<16;i++)pine(b,i*48+bg()*20,990+bg()*40,22+bg()*26);for(const [x,s] of[[110,44],[600,52],[470,32]])cabin(b,x,1065,s)}
 function frame(){raf=requestAnimationFrame(frame);const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;if(paused)return;t++;
  if(!over){left-=dt;dropIn-=dt;tm.textContent=clock(left*1000);tm.classList.toggle('low',left<20);
   if(dropIn<=0&&!shot){dropIn=L.drop;drop+=22;sfx('thud');if([...grid.keys()].some(low))end(false)}if(left<=0){left=0;end(false)}}
  if(shot){for(let i=0;i<2&&shot;i++){shot.x+=shot.vx/2*1;shot.y+=shot.vy/2;if(shot.x<R||shot.x>W-R){shot.vx*=-1;shot.x=Math.max(R,Math.min(W-R,shot.x))}if(hits(shot.x,shot.y))land()}}
  g.drawImage(back,0,0);if(!S.set.lite){aurora(g,W,330,t);const q=(t*1.4)%1700-250;if(q<950)sleigh(g,q,760+Math.sin(q/140)*30,.6,t)}xtree(g,255,1085,34,t);lights(g,0,W/2,6,10,10,t);lights(g,W/2,W,6,10,10,t);
  if(!S.set.lite)for(let i=0;i<14;i++)glow(g,(i*131+Math.sin(t/60+i)*40)%W,H-((t*.7+i*90)%H),10,'#aef7d966');
  g.fillStyle='#ffd77a';g.fillRect(0,TOP+drop-R-8,W,8);g.fillStyle='#ffd77a22';g.fillRect(0,0,W,TOP+drop-R-8);g.fillStyle='#ff5d6c55';g.fillRect(0,SY-72,W,4);
  for(const [k,v] of grid){const p=pos(...k.split(',').map(Number));draw1(p.x,p.y,v)}
  if(aim&&!shot){const a=angle(aim);let x=W/2,y=SY,vx=Math.cos(a)*24,vy=Math.sin(a)*24;g.fillStyle='#fff';for(let i=0;i<60;i++){x+=vx;y+=vy;if(x<R||x>W-R){vx*=-1;x=Math.max(R,Math.min(W-R,x))}if(hits(x,y))break;g.globalAlpha=1-i/70;g.beginPath();g.arc(x,y,5,0,7);g.fill()}g.globalAlpha=1}
  glow(g,W/2,SY,110,'#ffd77a66');draw1(W/2,SY,cur,R);draw1(W/2-140,SY+30,nxt,26);g.fillStyle='#fff';g.font='22px system-ui';g.textAlign='center';g.fillText('next',W/2-140,SY+75);
  if(shot)draw1(shot.x,shot.y,shot.v);
  fall=fall.filter(f=>{f.vy+=.9;f.x+=f.vx;f.y+=f.vy;draw1(f.x,f.y,f.v);return f.y<H+50});
  parts=parts.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.4;g.globalAlpha=p.l/30;glow(g,p.x,p.y,16,p.c);star(g,p.x,p.y,7,'#fff',p.l/5);g.globalAlpha=1;return --p.l>0});
  rings=rings.filter(p=>{g.globalAlpha=p.l/18;flake(g,p.x,p.y,62-p.l*2,'#dff3ff',p.l/12);g.globalAlpha=1;return --p.l>0});
  texts=texts.filter(p=>{g.globalAlpha=Math.min(1,p.l/20);g.font=`800 ${p.z}px Georgia,serif`;g.textAlign='center';g.lineWidth=6;g.strokeStyle='#1c1450';g.strokeText(p.s,p.x,p.y);g.fillStyle='#ffe58a';g.fillText(p.s,p.x,p.y);g.globalAlpha=1;p.y-=1.2;return --p.l>0});
 }
 ui();frame();
 const vis=()=>{if(document.hidden&&!over&&!paused)pause()};document.addEventListener('visibilitychange',vis);
 const stop=()=>{clearTimeout(endT);cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',vis)};
 stop.debug={fire(x,y){c.onpointerdown({clientX:0,clientY:0,pointerId:1});const b=c.getBoundingClientRect(),s=Math.min(b.width/W,b.height/H),e={clientX:b.left+(b.width-W*s)/2+x*s,clientY:b.top+(b.height-H*s)/2+y*s};aim={x,y};c.onpointerup(e)},state:()=>({moves,score,left:grid.size,over})};
 c.setPointerCapture=((f)=>id=>{try{f.call(c,id)}catch(e){}})(c.setPointerCapture);
 return stop;
}
