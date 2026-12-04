/* ambient snowfall and string lights over every screen */
import {S} from './core.js';
import {flake,lights} from './art.js';
export function winter(app){const c=document.createElement('canvas');c.id='winter';app.append(c);const g=c.getContext('2d');let t=0;
 const F=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),z:Math.random()}));
 (function f(){requestAnimationFrame(f);t++;const w=app.clientWidth,h=app.clientHeight;if(c.width!==w||c.height!==h){c.width=w;c.height=h}g.clearRect(0,0,w,h);
  const s=document.querySelector('#screen'),play=s.classList.contains('play');if(s.querySelector('.game.fill,.list'))return;
  const n=S.set.lite?18:play?32:80;for(let i=0;i<n;i++){const p=F[i];p.y+=(.0006+p.z*.0016);p.x+=Math.sin(t/90+i)*.0005;if(p.y>1.02){p.y=-.02;p.x=Math.random()}const x=((p.x%1)+1)%1*w,y=p.y*h;g.globalAlpha=(play?.35:.45)+p.z*.4;if(p.z>.85&&!play)flake(g,x,y,5+p.z*3,'#fff',t/80+i);else{g.fillStyle='#fff';g.beginPath();g.arc(x,y,.8+p.z*2,0,7);g.fill()}}g.globalAlpha=1;
  if(!play&&!s.classList.contains('menu-screen')){lights(g,-10,w/2,0,9,9,t);lights(g,w/2,w+10,0,9,9,t)}})()}
