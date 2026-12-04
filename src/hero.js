/* original 3D riders built from primitives: snowman (default), Santa, and the trail rider */
import * as T from 'three';
export function buildHero(skin,color){
 const body=new T.Group(),mats={};
 const m=(c,o={})=>mats[c+JSON.stringify(o)]||=new T.MeshStandardMaterial({color:c,roughness:.65,...o});
 const add=(geo,mat,x,y,z,p=body,s)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);if(s)o.scale.set(...s);o.castShadow=true;p.add(o);return o};
 const ball=(r,mat,x,y,z,p,s)=>add(new T.SphereGeometry(r,28,20),mat,x,y,z,p,s),cyl=(a,b,h,mat,x,y,z,p)=>add(new T.CylinderGeometry(a,b,h,20),mat,x,y,z,p),box=(w,h,d,mat,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),mat,x,y,z,p),ring=(r,t,mat,x,y,z,p)=>{const o=add(new T.TorusGeometry(r,t,12,28),mat,x,y,z,p);o.rotation.x=Math.PI/2;return o};
 const board=m(skin==='santa'?0xc9231f:0xffb52e,{metalness:.55,roughness:.3});
 box(.95,.1,1.8,board,0,.08,0);for(const z of[-.9,.9])cyl(.475,.475,.1,board,0,.08,z);
 let legs=[],arms=[],scarf;
 const arm=(side,y,build)=>{const g=new T.Group();g.position.set(side*.42,y,0);body.add(g);build(g,side);g.userData.side=side;arms.push(g)};
 if(skin==='snowman'){
  const snow=m(0xf7fbff,{emissive:0x28344a}),coal=m(0x151821),red=m(0xe5343f),green=m(0x1f9d6a),twig=m(0x6b4326),orange=m(0xff8a1e);
  ball(.56,snow,0,.62,0);ball(.42,snow,0,1.35,0);ball(.35,snow,0,1.95,0);
  for(const x of[-.13,.13]){ball(.075,m(0xffffff),x,2.03,-.3);ball(.04,coal,x,2.03,-.365)}
  const nose=add(new T.ConeGeometry(.075,.4,16),orange,0,1.92,-.5);nose.rotation.x=-Math.PI/2;
  for(let i=-2;i<=2;i++)ball(.028,coal,i*.065,1.79+i*i*.012,-.32);
  for(const y of[1.48,1.28,.8])ball(.05,coal,0,y,y>1?-.41:-.55);
  ring(.31,.09,red,0,1.66,0);scarf=new T.Group();scarf.position.set(.16,1.66,.28);body.add(scarf);box(.2,.1,.75,red,0,0,.38,scarf);box(.21,.11,.12,m(0xffffff),0,0,.55,scarf);
  cyl(.43,.43,.07,coal,0,2.24,0);cyl(.27,.29,.4,coal,0,2.46,0);cyl(.295,.295,.1,green,0,2.33,0);
  for(const s of[-1,1])arm(s,1.45,g=>{const a=cyl(.035,.05,.75,twig,s*.33,0,0,g);a.rotation.z=Math.PI/2;for(const k of[-.6,.6]){const f=cyl(.02,.025,.22,twig,s*.7,k*.1,0,g);f.rotation.z=Math.PI/2+k*s}ball(.09,red,s*.7,0,0,g)});
 }else if(skin==='penguin'||skin==='reindeer'||skin==='bear'){
  const P=skin==='penguin',R=skin==='reindeer',coat=m(P?0x1d2440:R?0xb0703c:0xf4f8ff,P?{}:{emissive:R?0x1a0d05:0x1c2640}),belly=m(P?0xf8fbff:R?0xe8c49a:0xffffff),dark=m(0x151821),red=m(P||R?0xd8313c:0x2a62d8),white=m(0xffffff),orange=m(0xff9a1e);
  for(const x of[-.22,.22]){const l=new T.Group();l.position.set(x,.6,0);body.add(l);if(!P)cyl(.15,.14,.45,coat,0,-.2,0,l);ball(.17,P?orange:R?dark:coat,0,-.42,-.07,l,[1,.6,1.4]);legs.push(l)}
  ball(.5,coat,0,1.02,0,body,[1,1.12,.9]);ball(.4,belly,0,.98,-.17,body,[.9,1.1,.8]);ball(.43,coat,0,1.88,0);
  if(P){ball(.31,belly,0,1.84,-.2,body,[1.05,.95,.8]);const b=add(new T.ConeGeometry(.12,.28,16),orange,0,1.78,-.52);b.rotation.x=-Math.PI/2}else{ball(.2,belly,0,1.76,-.34,body,[1.15,.85,1]);ball(R?.11:.08,R?m(0xff2a2a,{emissive:0xcc0000}):dark,0,1.81,-.55)}
  for(const x of[-.15,.15]){ball(.075,white,x,2.0,-.37);ball(.05,dark,x,2.0,-.43);ball(.017,white,x+.02,2.025,-.475)}
  if(!P)for(const s of[-1,1]){ball(.14,coat,s*.34,2.24,0);ball(.075,m(0xd99a8a),s*.34,2.24,-.1)}
  if(R)for(const s of[-1,1]){const w=m(0x6b4326);const a=cyl(.04,.05,.55,w,s*.25,2.55,.05);a.rotation.z=-s*.4;for(const [y,x] of[[2.55,.4],[2.75,.24]]){const q=cyl(.025,.035,.28,w,s*x,y,.05);q.rotation.z=s*(x>.3?-1.1:.7)}}
  if(P){ring(.3,.08,white,0,2.17,0);const c=add(new T.ConeGeometry(.3,.55,24),red,.06,2.47,0);c.rotation.z=-.35;ball(.11,white,.26,2.7,0)}
  ring(.34,.095,red,0,1.52,0);scarf=new T.Group();scarf.position.set(.15,1.5,.3);body.add(scarf);box(.2,.1,.6,red,0,0,.3,scarf);box(.14,.5,.07,red,-.32,1.25,-.45);
  for(const s of[-1,1])arm(s,1.3,g=>{const a=ball(.2,coat,s*.17,-.14,0,g,[.55,1.5,.6]);a.rotation.z=s*.55;if(R)ball(.09,dark,s*.34,-.38,0,g)});
 }else{
  const santa=skin==='santa';
  const suit=m(santa?0xd1222c:color),trim=m(0xffffff,{roughness:.95}),dark=m(santa?0x1b1b22:0x23283f),face=m(0xf2c29b),gold=m(0xffcf45,{metalness:.8,roughness:.25});
  for(const x of[-.2,.2]){const l=new T.Group();l.position.set(x,.75,0);body.add(l);cyl(.14,.13,.5,santa?suit:dark,0,-.28,0,l);box(.27,.18,.4,dark,0,-.55,-.04,l);if(santa)ring(.14,.05,trim,0,-.42,0,l);legs.push(l)}
  ball(santa?.52:.4,suit,0,1.17,0,body,[1,santa?1:1.15,santa?.9:.75]);
  if(santa){ring(.5,.065,dark,0,1.02,0).scale.set(1,.9,1);box(.2,.18,.07,gold,0,1.02,-.47);ring(.43,.09,trim,0,.77,0);box(.1,.65,.05,trim,0,1.32,-.465)}
  ball(.3,face,0,1.88,0);for(const x of[-.11,.11])ball(.038,dark,x,1.94,-.27);ball(.06,m(0xe8907a),0,1.86,-.31);
  if(santa){for(const [x,y,r] of[[0,1.66,.2],[-.17,1.73,.14],[.17,1.73,.14],[0,1.52,.14]])ball(r,trim,x,y,-.17);for(const x of[-.09,.09])ball(.075,trim,x,1.79,-.29,body,[1.4,.7,.8]);ball(.27,trim,0,1.86,.1);ball(.55,m(0x8a5a2b),.18,1.45,.5,body,[.75,.85,.65]);ring(.16,.045,gold,.18,1.9,.5)}
  ring(.28,.085,santa?trim:suit,0,2.07,0);add(new T.ConeGeometry(.29,.62,24),suit,0,2.4,0);scarf=new T.Group();body.add(scarf);
  if(santa)ball(.12,trim,0,2.73,0);else{ball(.11,trim,0,2.73,0);scarf.position.set(0,1.57,.25);box(.24,.11,.8,m(0xd58cff,{emissive:0x4b1579}),0,0,.4,scarf);ring(.25,.07,m(0xd58cff),0,1.62,0)}
  for(const s of[-1,1])arm(s,1.45,g=>{const a=cyl(.11,.13,.55,suit,s*.17,-.14,0,g);a.rotation.z=s*.9;ball(.12,dark,s*.4,-.32,0,g);if(santa){const c=ring(.12,.045,trim,s*.34,-.27,0,g);c.rotation.set(Math.PI/2,s*.9,0)}});
 }
 return{body,legs,arms,scarf,dispose(){body.traverse(o=>o.geometry?.dispose());Object.values(mats).forEach(x=>x.dispose())}};
}
