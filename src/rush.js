import * as T from 'three';
import {buildHero} from './hero.js';
import {sky,glow,aurora,sleigh} from './art.js';
import {S,SKINS,award,sfx,h,btn,modal,closeModal,clear,result} from './core.js';
const LANE=2.4;
export function rush(root,n,exit){
 const K=n?Math.sqrt((n-1)/499):0,goal=n?Math.min(2200,350+(n-1)*14):0,quota=goal?Math.round(goal/22):0;
 let endT,ren;try{ren=new T.WebGLRenderer({antialias:true})}catch(e){modal('3D unavailable',[h('p',{},'This device could not start WebGL.')],[btn('Back',()=>exit())]);return()=>{}}
 ren.setPixelRatio(Math.min(devicePixelRatio,S.set.lite?1:2));ren.shadowMap.enabled=!S.set.lite;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=.8;
 ren.domElement.className='game fill';root.append(ren.domElement);
 const ZONES=[['Pine Village','#070b2c','#5f78b8',0xaecbf2,0xffe3bd],['Frozen Lake','#02202e','#3f9fb0',0x74d4e6,0xd9fbff],['Candy Cane Peaks','#2a0f3a','#d9789c',0xf2bfd6,0xffc9a8],['Aurora Hollow','#010a14','#1f7a68',0x8fdcc4,0xc4ffe4]];
 const zoneAt=d=>(n?((n-1)/10|0)+(goal>700&&d>goal*.55?1:0):d/500|0)%4;
 const sc=new T.Scene();sc.fog=new T.Fog(0x5f78b8,32,100);
 const skies=[],paint=z=>{if(skies[z])return skies[z];const bg=document.createElement('canvas');bg.width=512;bg.height=1024;const g=bg.getContext('2d');sky(g,512,1024,ZONES[z][1],ZONES[z][2]);for(let i=0;i<160;i++)glow(g,Math.random()*512,Math.random()*420,1.5+Math.random()*3,'#ffffffcc');aurora(g,512,190,40);aurora(g,512,230,200);if(z===3){aurora(g,512,150,80);aurora(g,512,290,120)}glow(g,390,170,90,'#fff3d0aa');g.fillStyle='#fff6dc';g.beginPath();g.arc(390,170,30,0,7);g.fill();sleigh(g,140,150,.55,0);const x=new T.CanvasTexture(bg);x.colorSpace=T.SRGBColorSpace;return skies[z]=x};
 const cam=new T.PerspectiveCamera(68,.56,.1,200);cam.position.set(0,5.2,8);cam.lookAt(0,1,-7);
 sc.add(new T.HemisphereLight(0xbcd0ff,0x56608a,1.7));const sun=new T.DirectionalLight(0xffe3bd,2.4);sun.position.set(-8,14,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-12,right:12,top:20,bottom:-20});sc.add(sun);
 const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.75,flatShading:true,...o});
 const M={snow:mat(0xeef5ff,{flatShading:false}),track:mat(0xaecbf2),pine:mat(0x1f6b55),white:mat(0xffffff),wood:mat(0x7a4a2b),rock:mat(0x66708a),ice:mat(0x8fe3ff,{roughness:.15,metalness:.2,transparent:true,opacity:.9}),gold:mat(0xffc93c,{metalness:.8,roughness:.25,emissive:0x6b4300}),relic:mat(0xd58cff,{emissive:0x7b25c9}),red:mat(0xd1323f),green:mat(0x1c8a5c),win:mat(0xffd77a,{emissive:0xffb23e}),l1:mat(0xff5a5a,{emissive:0xff3030}),l2:mat(0xffd76a,{emissive:0xffb000}),l3:mat(0x7cc8ff,{emissive:0x2a8cff})};
 M.void=mat(0x06142e,{roughness:1});M.shield=mat(0x9ff3ff,{transparent:true,opacity:.22,emissive:0x2aa8c8,depthWrite:false});M.av=mat(0xf4f9ff,{emissive:0x33415e});
 const PW={magnet:['Magnet','l1',9],guard:['Shield','l3',14],boost:['Boost','l2',4]},pw={magnet:0,guard:0,boost:0};
 const G={box:new T.BoxGeometry(1,1,1),cone:new T.ConeGeometry(1,1,8),cyl:new T.CylinderGeometry(1,1,1,12),rock:new T.DodecahedronGeometry(1,0),coin:new T.CylinderGeometry(.42,.42,.12,18),gem:new T.OctahedronGeometry(.5),ball:new T.SphereGeometry(1,16,12)};
 const mesh=(g,m,p,s,x,y,z)=>{const o=new T.Mesh(G[g],M[m]);o.scale.set(...s);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 mesh('box','snow',sc,[80,1,220],0,-.55,-80).castShadow=false;mesh('box','track',sc,[LANE*3+.6,1,220],0,-.52,-80).castShadow=false;
 let zone=-1;const setZone=z=>{zone=z;sc.background=paint(z);sc.fog.color.set(ZONES[z][2]);M.track.color.set(ZONES[z][3]);sun.color.set(ZONES[z][4]);M.pine.color.set([0x1f6b55,0x2b7f8c,0x7d3f66,0x12574a][z])};setZone(zoneAt(0));
 const stripes=[];for(let i=0;i<30;i++)for(const x of[-LANE/2,LANE/2])stripes.push(mesh('box','ice',sc,[.1,.02,2],x,.02,-i*4));
 const tree=(p,x,z,s)=>{const t=new T.Group();mesh('cyl','wood',t,[.18,1,.18],0,.5,0);for(let i=0;i<3;i++){mesh('cone','pine',t,[1.2-i*.28,1.3,1.2-i*.28],0,1.3+i*.7,0);mesh('cone','white',t,[.5-i*.12,.4,.5-i*.12],0,1.85+i*.7,0)}t.position.set(x,0,z);t.scale.setScalar(s);p.add(t);return t};
 const present=(p,x,y,z,s,c='red')=>{const o=new T.Group();mesh('box',c,o,[1,.8,1],0,.4,0);mesh('box','gold',o,[1.04,.84,.2],0,.4,0);mesh('box','gold',o,[.2,.84,1.04],0,.4,0);for(const d of[-.17,.17])mesh('ball','gold',o,[.17,.12,.12],d,.9,0);o.position.set(x,y,z);o.scale.setScalar(s);p.add(o);return o};
 const decorate=t=>{for(let i=0;i<12;i++){const k=i/12,r=1.05-k*.85,a=i*2.4;mesh('ball','l'+(i%3+1),t,[.09,.09,.09],Math.cos(a)*r,.95+k*2.1,Math.sin(a)*r).castShadow=false}mesh('gem','l2',t,[.45,.55,.45],0,3.55,0)};
 const house=(x,z)=>{const o=new T.Group();mesh('box','wood',o,[2.6,1.7,2.2],0,.85,0);mesh('cone','white',o,[2.3,1.3,2],0,2.3,0).rotation.y=.4;mesh('box','red',o,[.35,.9,.35],.7,2.5,0);const f=x>0?-1.32:1.32;for(const d of[-.55,.55])mesh('box','win',o,[.05,.5,.45],f,.95,d);mesh('box','win',o,[.5,.5,.05],0,.95,1.12);o.position.set(x,0,z);sc.add(o);return o};
 const scenery=[];for(let i=0;i<(S.set.lite?30:60);i++){const side=i%2?1:-1;const x=side*(5.5+Math.random()*10),z=-Math.random()*100+6,tr=tree(sc,x,z,.8+Math.random()*.9);if(i%3===0)decorate(tr);scenery.push(tr)}
 for(let i=0;i<6;i++)scenery.push(house((i%2?1:-1)*(8+Math.random()*3),-i*17-8));
 for(let i=0;i<16;i++)scenery.push(present(sc,(i%2?1:-1)*(4.7+Math.random()),0,-i*6.5,.45+Math.random()*.35,['red','green','relic'][i%3]));
 for(let i=0;i<14;i++){const x=-60+i*9+Math.random()*4,s=10+Math.random()*12;mesh('cone','rock',sc,[s*.8,s,s*.8],x,s/2-2,-98-Math.random()*8).castShadow=false;mesh('cone','white',sc,[s*.3,s*.38,s*.3],x,s*.81-2,-98).castShadow=false}
 const hero=new T.Group(),rig=buildHero(S.skin,SKINS[S.skin].c),{body,legs,arms,scarf}=rig;hero.add(body);sc.add(hero);
 const snow=new T.BufferGeometry(),sp=new Float32Array((S.set.lite?150:500)*3).map((_,i)=>i%3===0?Math.random()*24-12:i%3===1?Math.random()*12:-Math.random()*40+6);snow.setAttribute('position',new T.BufferAttribute(sp,3));sc.add(new T.Points(snow,new T.PointsMaterial({color:0xffffff,size:.09})));
 const spray=new T.BufferGeometry(),pp=new Float32Array(180).fill(-99);spray.setAttribute('position',new T.BufferAttribute(pp,3));const trail=new T.Points(spray,new T.PointsMaterial({color:0xffffff,size:.16,transparent:true,opacity:.85}));trail.frustumCulled=false;sc.add(trail);
 let sparks=[],shake=0,arch=null,si=0;const burstAt=(x,yy,z,m)=>{for(let i=0;i<(S.set.lite?4:10);i++){const o=mesh('gem',m,sc,[.18,.18,.18],x,yy,z);o.castShadow=false;sparks.push({o,v:[Math.random()*8-4,Math.random()*7,Math.random()*6-3],l:.5})}};
 let items=[],lane=0,y=0,vy=0,slide=0,dist=0,speed=16+K*12,coins=0,relics=0,next=30,over=false,paused=false,t=0,raf,last=performance.now();
 function add(type,l,z,h_=0){const o=new T.Group();if(type==='rock')mesh('rock','rock',o,[.85,.75,.85],0,.5,0);if(type==='log')mesh('cyl','wood',o,[.38,2.1,.38],0,.4,0).rotation.z=Math.PI/2;
  if(type==='gate'){for(const x of[-1,1])for(let i=0;i<8;i++)mesh('cyl',i%2?'white':'red',o,[.13,.35,.13],x,.18+i*.35,0);for(let i=0;i<5;i++)mesh('ball','l'+(i%3+1),o,[.11,.11,.11],-.8+i*.4,1.42,.24);mesh('box','ice',o,[2.2,1.3,.4],0,2.15,0)}if(type==='tree')tree(o,0,0,1.15);if(type==='ball'){mesh('ball','white',o,[.65,.65,.65],0,.65,0);mesh('rock','ice',o,[.3,.3,.3],0,1.1,.4)}
  if(type==='coin')mesh('coin','gold',o,[1,1,1],0,1+h_,0).rotation.x=Math.PI/2;if(type==='relic'){present(o,0,.6,0,.75);mesh('gem','l2',o,[.4,.4,.4],0,2,0)}
  if(type==='gap'){mesh('box','void',o,[2.3,.06,2],0,.03,0).castShadow=false;for(const d of[-1.1,1.1])mesh('box','ice',o,[2.4,.16,.22],0,.08,d);for(let i=0;i<5;i++)mesh('cone','ice',o,[.14,.4,.14],-.9+i*.45,.22,-1.12)}
  if(type==='sled'){for(const x of[-.7,.7])mesh('box','gold',o,[.12,.1,1.5],x,.08,0);mesh('box','red',o,[1.6,.45,1.1],0,.45,0);present(o,-.3,.65,0,.55,'green')}
  if(type==='icicle'){const c=mesh('cone','ice',o,[.6,2,.6],0,8,0);c.rotation.x=Math.PI;mesh('cyl','void',o,[.75,.02,.75],0,.04,0).castShadow=false}
  if(PW[type]){const g=new T.Group();g.position.y=1.3;o.add(g);mesh('ball',PW[type][1],g,[.42,.42,.42],0,0,0);if(type==='magnet'){for(const x of[-.28,.28])mesh('box','white',g,[.18,.6,.18],x,.55,0);mesh('box','white',g,[.74,.18,.18],0,.3,0)}if(type==='guard')mesh('gem','white',g,[.9,1.1,.3],0,.7,0);if(type==='boost')for(let i=0;i<2;i++)mesh('cone','white',g,[.35,.4,.2],0,.6+i*.4,0);const r=mesh('cyl','white',o,[.8,.03,.8],0,.05,0);r.castShadow=false}
  o.position.set(l*LANE,0,z);sc.add(o);const it={o,type,x:l*LANE,vx:0};items.push(it);return it}
 /* every row is passable: a wall row can be jumped or slid, other rows keep one lane open */
 const rnd=a=>a[Math.random()*a.length|0];let sections=0;
 function section(z){sections++;const k=n?K:Math.min(1,dist/3000);
  if(sections>2&&Math.random()<.12+k*.28){const type=rnd(['log','gate','gap','gap']);for(const l of[-1,0,1])add(type,l,z);const l=rnd([-1,0,1]);add('coin',l,z,type==='gate'?-.55:1.6);if(avT>0)for(let i=1;i<4;i++)add('coin',l,z+2+i*1.6);return}
  const free=rnd([-1,0,1]),other=[-1,0,1].filter(l=>l!==free);
  for(const l of other)add(rnd(['rock','log','gate','tree','tree','gap','sled',...(sections>(n?22-K*18:18)?['icicle']:[])]),l,z);
  if(sections>3&&Math.random()<.04+k*.4){const from=rnd(other),b=add('ball',from,z-9);b.vx=(free-from)*LANE*(.45+k*.3)}
  if(sections%6===3)add(rnd(['magnet','guard','boost']),free,z-3);else if(sections%9===0)add('relic',free,z-3);else if(avT>0||Math.random()<.6)for(let i=0;i<3;i++)add('coin',free,z+1-i*1.6);
  if(Math.random()<.45){const l=rnd(other);add('coin',l,z+6.5);add('coin',l,z+8.1)}}
 const prog=h('i'),bar=h('div',{class:'meter run'},prog);if(goal)root.append(bar);
 const hud=h('div',{class:'hud'}),score=h('span'),cn=h('span');hud.append(btn('II',pause,'sm'),score,cn);root.append(hud);
 const chips=h('div',{class:'chips'}),banner=h('div',{class:'banner'}),vign=h('div',{class:'vign'}),fill=h('i'),avm=h('div',{class:'avm'},h('b',{},'AVALANCHE! Grab coins'),h('div',{class:'meter'},fill));root.append(vign,chips,banner,avm);
 let bT,avT=0,danger=0,grace=0,avNext=n?(n<6?1e9:goal*.4):600,avCount=0,rumbleT=0,shown='';const say=x=>{banner.textContent=x;banner.classList.add('on');clearTimeout(bT);bT=setTimeout(()=>banner.classList.remove('on'),2200)};say(ZONES[zone][0]);
 const flakes=new T.Group();for(let i=0;i<22;i++){const o=mesh('ball','av',flakes,Array(3).fill(.5+Math.random()*.7),-5+i%11+Math.random()*.6,Math.random()*.5,(i/11|0)*.9+Math.random()*.5);o.castShadow=false}flakes.visible=false;sc.add(flakes);
 const bubble=mesh('ball','shield',hero,[1.15,1.35,1.15],0,1.1,0);bubble.castShadow=bubble.receiveShadow=false;bubble.visible=false;
 const startAv=()=>{avT=11;danger=.12;avCount++;avNext=n?(goal>1500&&avCount<2?goal*.75:1e9):dist+900;say('Avalanche behind you!');sfx('rumble');shake=.4};
 const power=k=>{pw[k]=PW[k][2];sfx('power');say(PW[k][0]+'!');burstAt(hero.position.x,1.5,0,PW[k][1])};
 const tip=h('div',{class:'tip'},'Swipe ← → to steer · ↑ jump gaps · ↓ slide');root.append(tip);setTimeout(()=>tip.remove(),4500);
 function act(a){if(over||paused)return;if(a==='l'&&lane>-1)sfx('turn');if(a==='r'&&lane<1)sfx('turn');if(a==='d')sfx('slide');if(a==='l')lane=Math.max(-1,lane-1);if(a==='r')lane=Math.min(1,lane+1);if(a==='u'&&y<=0){vy=10.5;slide=0;sfx('jump')}if(a==='d'){slide=.75;if(y>0)vy=-16}}
 let sx,sy,live=false;const el=ren.domElement;el.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;live=true};el.onpointermove=e=>{if(!live)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;live=false;act(Math.abs(dx)>Math.abs(dy)?dx<0?'l':'r':dy<0?'u':'d')};el.onpointerup=()=>live=false;
 const key=e=>{const a={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d'}[e.key];if(a)act(a)};addEventListener('keydown',key);
 function pause(){if(over)return;paused=true;modal('Paused',[],[btn('Resume',()=>{closeModal();paused=false}),btn('Restart',()=>exit('retry'),'alt'),btn('World map',()=>exit(),'alt')])}
 function end(win,why){over=true;avT=0;avm.classList.remove('on');vign.style.opacity=0;if(!win){sfx('crash');shake=.5}burstAt(hero.position.x,1,0,win?'l2':'white');const d=Math.floor(dist);const stars=win?(coins>=quota?3:coins>=quota/2?2:1):0;
  const best=d>S.rush.best;S.rush.best=Math.max(S.rush.best,d);S.rush.runs++;S.rush.coins+=coins;
  const rw={xp:Math.floor(d/12),gold:coins*2,relics,crystals:Math.floor(d/600)};award(rw);if(win){const c=clear(n,'r',stars);for(const x in c)rw[x]=(rw[x]||0)+c[x]}
  endT=setTimeout(()=>result(n,'r',win||!n,stars,win?'Summit reached!':why||(best&&!n?'New record!':'Wipeout!'),[`${d} m${goal?' of '+goal:''}`,goal?`Coins ${coins} · ${quota} needed for 3 stars`:`${coins} coins`],rw,a=>exit(!n&&a==='next'?'retry':a)),600)}
 function size(){const w=root.clientWidth,h_=root.clientHeight;ren.setSize(w,h_,false);cam.aspect=w/h_;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
 function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.04,Math.max(0,(now-last)/1000));last=now;
  if(!paused&&!over){t+=dt;speed=Math.min(33+K*9,16+K*12+dist/(n?55:60));const mv=speed*dt*(pw.boost>0?1.5:1);
   for(const k in pw)pw[k]=Math.max(0,pw[k]-(pw[k]>0?dt:0));grace=Math.max(0,grace-dt);if(pw.boost>0)grace=Math.max(grace,.8);
   if(dist>=avNext&&!avT)startAv();if(avT>0){avT=Math.max(0,avT-dt);if(avT<8)danger+=dt*(.115+(n?K:Math.min(1,dist/3000))*.045);if(pw.boost>0)danger-=dt*.2;danger=Math.max(0,danger);if((rumbleT-=dt)<=0){sfx('rumble');rumbleT=2.4}shake=Math.max(shake,.05+danger*.08);if(danger>=1){danger=1;end(false,'Buried by the avalanche!')}else if(!avT)say('You outran it!')}
   const zn=zoneAt(dist);if(zn!==zone){setZone(zn);say(ZONES[zn][0])}dist+=mv;next-=mv;if(next<=0){section(-75);next=speed*(1.08-(n?K:Math.min(1,dist/3000))*.12-(n?K:Math.min(1,dist/3000))*.3+Math.random()*.2);if(goal&&dist>goal-70)next=999}
   vy-=28*dt;y=Math.max(0,y+vy*dt);if(y===0&&vy<0)vy=0;slide=Math.max(0,slide-dt);
   hero.position.x+=(lane*LANE-hero.position.x)*Math.min(1,dt*14);hero.position.y=y;body.rotation.z=(hero.position.x-lane*LANE)*.18;body.rotation.x=slide?1.1:-.12;body.rotation.y=t<1.2?Math.PI:Math.PI*Math.max(0,1-(t-1.2)/.5);body.position.y=slide?.15:Math.sin(t*14)*.03;
   legs.forEach((m,i)=>m.rotation.x=y>0?-.7:Math.sin(t*9+i*3)*.22);arms.forEach(m=>m.rotation.z=m.userData.side*(y>0?.9:.1+Math.sin(t*7)*.18));scarf.rotation.x=Math.sin(t*16)*.22;
   for(const s of stripes){s.position.z+=mv;if(s.position.z>10)s.position.z-=120}for(const s of scenery){s.position.z+=mv;if(s.position.z>12)s.position.z-=108}
   for(let i=1;i<sp.length;i+=3){sp[i]-=dt*2;sp[i+1]+=mv*.6;if(sp[i]<0)sp[i]=12;if(sp[i+1]>8)sp[i+1]-=46}snow.attributes.position.needsUpdate=true;
   if(goal){prog.style.width=Math.min(100,dist/goal*100)+'%';if(dist>=goal&&!over){dist=goal;end(true)}}
   items=items.filter(it=>{const z0=it.o.position.z;it.o.position.z+=mv;const z=it.o.position.z;
    if(it.type==='icicle'&&z>-34){const c=it.o.children[0];c.position.y=Math.max(1,c.position.y-dt*(c.position.y<7.9?16:3))}if(PW[it.type]){it.o.children[0].rotation.y+=dt*3;it.o.children[0].position.y=1.3+Math.sin(t*5)*.18}
    if(pw.magnet>0&&it.type==='coin'&&z>-16&&z<1){const q=Math.min(1,dt*9);it.o.position.x+=(hero.position.x-it.o.position.x)*q;it.o.children[0].position.y+=(y+1-it.o.children[0].position.y)*q}if(it.vx&&z>-42){it.o.position.x=Math.max(-LANE,Math.min(LANE,it.o.position.x+it.vx*dt));it.o.children[0].rotation.x+=dt*9}if(it.type==='coin'||it.type==='relic'){it.o.children[0].rotation[it.type==='coin'?'z':'y']+=dt*4}
    if(z>-.7&&z0<.7&&Math.abs(hero.position.x-it.o.position.x)<1.15){const k=it.type;if(k==='coin'){if(Math.abs(y+1-it.o.children[0].position.y)<1.5){coins++;if(avT>0)danger=Math.max(0,danger-.09);sfx('coin');burstAt(hero.position.x,y+1.2,0,'gold');sc.remove(it.o);return false}}else if(k==='relic'){relics++;sfx('find');burstAt(hero.position.x,1.6,0,'l2');sc.remove(it.o);return false}else if(PW[k]){power(k);sc.remove(it.o);return false}else if(!over&&(k==='tree'||k==='icicle'||(k==='rock'&&y<1.15)||((k==='log'||k==='ball'||k==='sled')&&y<.8)||(k==='gap'&&y<.3)||(k==='gate'&&!(slide>0&&y<.5)))){
     if(grace>0||pw.guard>0){if(!grace){pw.guard=0;grace=1;sfx('shield');say('Shield saved you!');shake=.3}if(k==='gap'){vy=8}else{burstAt(it.o.position.x,1,0,'white');sc.remove(it.o);return false}}else end(false,k==='gap'?'Into the crevasse!':'')}}
    if(z>10){sc.remove(it.o);return false}return true});
   avm.classList.toggle('on',avT>0);fill.style.width=danger*100+'%';vign.style.opacity=avT>0?.25+danger*.75:0;
   const c=Object.keys(pw).filter(k=>pw[k]>0).map(k=>PW[k][0]+' '+Math.ceil(pw[k])).join('|');if(c!==shown){shown=c;chips.replaceChildren(...(c?c.split('|').map(x=>h('span',{},x)):[]))}
   score.textContent=Math.floor(dist)+(goal?' / '+goal:'')+' m';cn.textContent=`● ${coins}${quota?'/'+quota:''}  ◆ ${relics}`}
  flakes.visible=avT>0&&!over;if(flakes.visible){flakes.position.z=4.6-danger*2.8;flakes.children.forEach((o,i)=>{o.position.y=.15+Math.abs(Math.sin(now/130+i))*.45;o.rotation.x+=dt*6})}bubble.visible=pw.guard>0||pw.boost>0;bubble.rotation.y+=dt*2;
  for(const [i,m] of [M.l1,M.l2,M.l3].entries())m.emissiveIntensity=.55+.45*Math.sin(now/420+i*2.1);
  if(!paused){if(!over&&(y===0||pw.boost>0)){for(let j=0;j<(pw.boost>0?8:2);j++){si=(si+3)%180;pp[si]=hero.position.x+(Math.random()-.5)*.8;pp[si+1]=.1;pp[si+2]=.8}}for(let i=0;i<180;i+=3){pp[i]+=(Math.random()-.5)*dt*3;pp[i+1]+=dt*(pp[i+2]<3?1.2:-.8);pp[i+2]+=dt*9}spray.attributes.position.needsUpdate=true;
   sparks=sparks.filter(p=>{p.l-=dt;p.v[1]-=14*dt;p.o.position.x+=p.v[0]*dt;p.o.position.y+=p.v[1]*dt;p.o.position.z+=p.v[2]*dt;p.o.rotation.y+=dt*9;p.o.scale.setScalar(Math.max(0,p.l*.36));if(p.l<=0)sc.remove(p.o);return p.l>0})}
  if(goal&&!arch&&goal-dist<75){arch=new T.Group();for(const x of[-4.2,4.2])for(let i=0;i<14;i++)mesh('cyl',i%2?'white':'red',arch,[.28,.4,.28],x,.2+i*.4,0);mesh('box','green',arch,[9,.8,.5],0,5.8,0);for(let i=0;i<15;i++)mesh('ball','l'+(i%3+1),arch,[.2,.2,.2],-4+i*.57,5.35,.3);mesh('gem','l2',arch,[1.1,1.3,.6],0,6.9,0);sc.add(arch)}if(arch)arch.position.z=-(goal-dist);
  shake=Math.max(0,shake-dt);cam.position.set(Math.sin(now/23)*shake*.5+hero.position.x*.18,5.2+Math.sin(now/31)*shake*.4,8);
  ren.render(sc,cam)}
 raf=requestAnimationFrame(frame);
 const vis=()=>{if(document.hidden&&!paused)pause()};document.addEventListener('visibilitychange',vis);
 const stop=()=>{clearTimeout(bT);clearTimeout(endT);cancelAnimationFrame(raf);removeEventListener('keydown',key);removeEventListener('resize',size);document.removeEventListener('visibilitychange',vis);sc.traverse(o=>o.geometry?.dispose());Object.values(M).forEach(m=>m.dispose());rig.dispose();skies.forEach(x=>x?.dispose());ren.dispose();ren.forceContextLoss()};
 stop.debug={act,strip:()=>items=items.filter(i=>!['coin','magnet','boost'].includes(i.type)||(sc.remove(i.o),false)),power,startAv,add,god:()=>pw.boost=1e9,state:()=>({dist,over,coins,danger,avT,zone,pw:{...pw}})};return stop;
}
