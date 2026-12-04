import * as T from 'three';
import {S,SKINS,award,sfx,h,btn,modal,closeModal} from './core.js';
const LANE=2.4;
export function rush(root,exit){
 let endT,ren;try{ren=new T.WebGLRenderer({antialias:true})}catch(e){modal('3D unavailable',[h('p',{},'This device could not start WebGL.')],[btn('Back',()=>exit())]);return()=>{}}
 ren.setPixelRatio(Math.min(devicePixelRatio,S.set.lite?1:2));ren.shadowMap.enabled=!S.set.lite;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=.8;
 ren.domElement.className='game fill';root.append(ren.domElement);
 const sc=new T.Scene();sc.fog=new T.Fog(0xb9d4f5,30,95);
 const bg=document.createElement('canvas');bg.width=4;bg.height=256;{const g=bg.getContext('2d'),l=g.createLinearGradient(0,0,0,256);l.addColorStop(0,'#1d2b6b');l.addColorStop(.35,'#8fa8e8');l.addColorStop(.5,'#ffd9c4');l.addColorStop(.6,'#b9d4f5');g.fillStyle=l;g.fillRect(0,0,4,256)}
 sc.background=new T.CanvasTexture(bg);sc.background.colorSpace=T.SRGBColorSpace;
 const cam=new T.PerspectiveCamera(68,.56,.1,200);cam.position.set(0,5.2,8);cam.lookAt(0,1,-7);
 sc.add(new T.HemisphereLight(0xcfe0ff,0x54607a,1.5));const sun=new T.DirectionalLight(0xffe3bd,2.4);sun.position.set(-8,14,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-12,right:12,top:20,bottom:-20});sc.add(sun);
 const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.75,flatShading:true,...o});
 const M={snow:mat(0xeef5ff,{flatShading:false}),track:mat(0xaecbf2),pine:mat(0x1f6b55),white:mat(0xffffff),wood:mat(0x7a4a2b),rock:mat(0x66708a),ice:mat(0x8fe3ff,{roughness:.15,metalness:.2,transparent:true,opacity:.9}),gold:mat(0xffc93c,{metalness:.8,roughness:.25,emissive:0x6b4300}),relic:mat(0xd58cff,{emissive:0x7b25c9}),skin:mat(new T.Color(SKINS[S.skin].c)),dark:mat(0x23283f),face:mat(0xf2c29b)};
 const G={box:new T.BoxGeometry(1,1,1),cone:new T.ConeGeometry(1,1,8),cyl:new T.CylinderGeometry(1,1,1,12),rock:new T.DodecahedronGeometry(1,0),coin:new T.CylinderGeometry(.42,.42,.12,18),gem:new T.OctahedronGeometry(.5),ball:new T.SphereGeometry(1,16,12)};
 const mesh=(g,m,p,s,x,y,z)=>{const o=new T.Mesh(G[g],M[m]);o.scale.set(...s);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 mesh('box','snow',sc,[80,1,220],0,-.55,-80).castShadow=false;mesh('box','track',sc,[LANE*3+.6,1,220],0,-.52,-80).castShadow=false;
 const stripes=[];for(let i=0;i<30;i++)for(const x of[-LANE/2,LANE/2])stripes.push(mesh('box','ice',sc,[.1,.02,2],x,.02,-i*4));
 const tree=(p,x,z,s)=>{const t=new T.Group();mesh('cyl','wood',t,[.18,1,.18],0,.5,0);for(let i=0;i<3;i++){mesh('cone','pine',t,[1.2-i*.28,1.3,1.2-i*.28],0,1.3+i*.7,0);mesh('cone','white',t,[.5-i*.12,.4,.5-i*.12],0,1.85+i*.7,0)}t.position.set(x,0,z);t.scale.setScalar(s);p.add(t);return t};
 const scenery=[];for(let i=0;i<(S.set.lite?30:60);i++){const side=i%2?1:-1;scenery.push(tree(sc,side*(5.5+Math.random()*10),-Math.random()*100+6,.8+Math.random()*.9))}
 for(let i=0;i<14;i++){const x=-60+i*9+Math.random()*4,s=10+Math.random()*12;mesh('cone','rock',sc,[s*.8,s,s*.8],x,s/2-2,-98-Math.random()*8).castShadow=false;mesh('cone','white',sc,[s*.3,s*.38,s*.3],x,s*.81-2,-98).castShadow=false}
 const hero=new T.Group(),body=new T.Group();hero.add(body);sc.add(hero);
 mesh('box','skin',body,[.8,.85,.5],0,1.15,0);mesh('ball','face',body,[.32,.32,.32],0,1.9,0);mesh('cone','skin',body,[.38,.55,.38],0,2.3,0);mesh('ball','white',body,[.11,.11,.11],0,2.6,0);
 const legs=[-.22,.22].map(x=>mesh('box','dark',body,[.26,.65,.3],x,.45,0)),arms=[-.55,.55].map(x=>mesh('box','skin',body,[.2,.75,.22],x,1.15,0));
 mesh('box','gold',body,[1.1,.1,1.9],0,.08,0);const scarf=mesh('box','relic',body,[.25,.14,.9],0,1.55,.65);
 const snow=new T.BufferGeometry(),sp=new Float32Array((S.set.lite?150:500)*3).map((_,i)=>i%3===0?Math.random()*24-12:i%3===1?Math.random()*12:-Math.random()*40+6);snow.setAttribute('position',new T.BufferAttribute(sp,3));sc.add(new T.Points(snow,new T.PointsMaterial({color:0xffffff,size:.09})));
 let items=[],lane=0,y=0,vy=0,slide=0,dist=0,speed=15,coins=0,relics=0,next=25,over=false,paused=false,t=0,raf,last=performance.now();
 function add(type,l,z,h_=0){const o=new T.Group();if(type==='rock')mesh('rock','rock',o,[.85,.75,.85],0,.5,0);if(type==='log'){mesh('cyl','wood',o,[.38,2.1,.38],0,.4,0).rotation.z=Math.PI/2}
  if(type==='gate'){for(const x of[-1,1])mesh('box','wood',o,[.18,2.8,.2],x,1.4,0);mesh('box','ice',o,[2.2,1.3,.4],0,2.15,0)}if(type==='tree')tree(o,0,0,1.15);if(type==='coin')mesh('coin','gold',o,[1,1,1],0,1+h_,0).rotation.x=Math.PI/2;if(type==='relic')mesh('gem','relic',o,[1,1.3,1],0,1.2,0);
  o.position.set(l*LANE,0,z);sc.add(o);items.push({o,type,l})}
 /* procedural sections: at least one lane is always free of dodge-only trees */
 let sections=0;function section(z){sections++;const free=(Math.random()*3|0)-1;for(const l of[-1,0,1]){if(l===free){if(sections%7===0)add('relic',l,z);else for(let i=0;i<4;i++)add('coin',l,z-i*1.6);continue}if(Math.random()<.8)add(['rock','log','gate','tree'][Math.random()*4|0],l,z)}
  if(Math.random()<.35)for(let i=0;i<4;i++)add('coin',free,z+9-i*1.6)}
 const hud=h('div',{class:'hud'}),score=h('span'),cn=h('span');hud.append(btn('II',pause,'sm'),score,cn);root.append(hud);
 const tip=h('div',{class:'tip'},'Swipe ← → to steer · ↑ jump · ↓ slide');root.append(tip);setTimeout(()=>tip.remove(),4500);
 function act(a){if(over||paused)return;if(a==='l')lane=Math.max(-1,lane-1);if(a==='r')lane=Math.min(1,lane+1);if(a==='u'&&y<=0){vy=10.5;slide=0;sfx('jump')}if(a==='d'){slide=.75;if(y>0)vy=-16}}
 let sx,sy,live=false;const el=ren.domElement;el.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;live=true};el.onpointermove=e=>{if(!live)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;live=false;act(Math.abs(dx)>Math.abs(dy)?dx<0?'l':'r':dy<0?'u':'d')};el.onpointerup=()=>live=false;
 const key=e=>{const a={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d'}[e.key];if(a)act(a)};addEventListener('keydown',key);
 function pause(){if(over)return;paused=true;modal('Paused',[],[btn('Resume',()=>{closeModal();paused=false}),btn('Restart',()=>exit('retry'),'alt'),btn('World map',()=>exit(),'alt')])}
 function end(){over=true;sfx('bad');const d=Math.floor(dist),rw={xp:Math.floor(d/8)+relics*20,gold:coins*3,relics,crystals:Math.floor(d/500)};const best=d>S.rush.best;S.rush.best=Math.max(S.rush.best,d);S.rush.runs++;S.rush.coins+=coins;award(rw);
  endT=setTimeout(()=>modal(best?'New record!':'Wipeout!',[h('div',{class:'stars'},d+' m'),h('p',{},`${coins} coins · ${relics} relics`),h('p',{},`+${rw.xp} XP · +${rw.gold} gold · +${rw.crystals} crystals`)],[btn('Run again',()=>exit('retry')),btn('World map',()=>exit(),'alt')]),600)}
 function size(){const w=root.clientWidth,h_=root.clientHeight;ren.setSize(w,h_,false);cam.aspect=w/h_;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
 function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.04,Math.max(0,(now-last)/1000));last=now;
  if(!paused&&!over){t+=dt;speed=Math.min(34,15+dist/70);const mv=speed*dt;dist+=mv;next-=mv;if(next<=0){section(-75);next=Math.max(15,speed*.85)+Math.random()*5}
   vy-=28*dt;y=Math.max(0,y+vy*dt);if(y===0&&vy<0)vy=0;slide=Math.max(0,slide-dt);
   hero.position.x+=(lane*LANE-hero.position.x)*Math.min(1,dt*14);hero.position.y=y;body.rotation.z=(hero.position.x-lane*LANE)*.18;body.rotation.x=slide?1.1:-.12;body.position.y=slide?.15:Math.sin(t*14)*.03;
   legs.forEach((m,i)=>m.rotation.x=y>0?-.7:Math.sin(t*9+i*3)*.25);arms.forEach((m,i)=>m.rotation.z=(i?1:-1)*(y>0?2:.45+Math.sin(t*7)*.15));scarf.rotation.x=Math.sin(t*16)*.2;
   for(const s of stripes){s.position.z+=mv;if(s.position.z>10)s.position.z-=120}for(const s of scenery){s.position.z+=mv;if(s.position.z>12)s.position.z-=108}
   for(let i=1;i<sp.length;i+=3){sp[i]-=dt*2;sp[i+1]+=mv*.6;if(sp[i]<0)sp[i]=12;if(sp[i+1]>8)sp[i+1]-=46}snow.attributes.position.needsUpdate=true;
   items=items.filter(it=>{const z0=it.o.position.z;it.o.position.z+=mv;const z=it.o.position.z;if(it.type==='coin'||it.type==='relic')it.o.children[0].rotation.z+=dt*4;
    if(z>-.7&&z0<.7&&Math.abs(hero.position.x-it.l*LANE)<1.2){const k=it.type;if(k==='coin'){if(Math.abs(y+1-it.o.children[0].position.y)<1.5){coins++;sfx('coin');sc.remove(it.o);return false}}else if(k==='relic'){relics++;sfx('find');sc.remove(it.o);return false}else if(!over&&(k==='tree'||(k==='rock'&&y<1.15)||(k==='log'&&y<.7)||(k==='gate'&&!(slide>0&&y<.5))))end()}
    if(z>10){sc.remove(it.o);return false}return true});
   score.textContent=Math.floor(dist)+' m';cn.textContent=`● ${coins}  ◆ ${relics}`}
  ren.render(sc,cam)}
 raf=requestAnimationFrame(frame);
 const vis=()=>{if(document.hidden&&!paused)pause()};document.addEventListener('visibilitychange',vis);
 const stop=()=>{clearTimeout(endT);cancelAnimationFrame(raf);removeEventListener('keydown',key);removeEventListener('resize',size);document.removeEventListener('visibilitychange',vis);sc.traverse(o=>o.geometry?.dispose());Object.values(M).forEach(m=>m.dispose());sc.background.dispose();ren.dispose();ren.forceContextLoss()};
 stop.debug={act,state:()=>({dist,over,coins})};return stop;
}
