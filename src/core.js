const KEY='tpa-save-v1';
const fresh=()=>({name:'Wayfarer',xp:0,gold:150,crystals:5,stars:0,relics:0,burst:{},rush:{best:0,runs:0,coins:0},scenes:{},inv:{bomb:2,prism:2,hint:3},owned:['ember'],skin:'ember',ach:[],daily:{last:'',streak:0},set:{sfx:true,music:false,lite:false,tester:false}});
export let S=fresh();
export function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d){const f=fresh();S={...f,...d,rush:{...f.rush,...d.rush},inv:{...f.inv,...d.inv},daily:{...f.daily,...d.daily},set:{...f.set,...d.set}}}}catch(e){}}
export function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
export function reset(){S=fresh();save()}
export const level=()=>1+Math.floor(Math.sqrt(S.xp/100));
export const levelXp=l=>(l-1)**2*100;
export const SKINS={ember:{n:'Ember',c:'#ff6b4a',cost:0},tide:{n:'Tide',c:'#39b8ff',cost:300},moss:{n:'Mossheart',c:'#5fd47a',cost:600},royal:{n:'Royal Dusk',c:'#b07cff',crystals:20}};
export const ACH=[
['first','First Spark','Clear a Mystic Burst level',()=>Object.keys(S.burst).length>0],
['five','Orb Sage','Clear all five Burst levels',()=>Object.keys(S.burst).length>=5],
['run','Snow Legs','Run 500 m',()=>S.rush.best>=500],
['far','Peak Legend','Run 1500 m',()=>S.rush.best>=1500],
['seek','Keen Eye','Solve a hidden scene',()=>Object.keys(S.scenes).length>0],
['all','Lorekeeper','Solve all three scenes',()=>Object.keys(S.scenes).length>=3],
['rich','Gold Hoard','Hold 1000 gold',()=>S.gold>=1000],
['lvl','Seasoned','Reach player level 5',()=>level()>=5]];
export function award({xp=0,gold=0,crystals=0,relics=0}){
 const before=level();S.xp+=xp;S.gold+=gold;S.crystals+=crystals;S.relics+=relics;
 S.stars=Object.values(S.burst).reduce((a,b)=>a+b.stars,0)+Object.values(S.scenes).reduce((a,b)=>a+b.stars,0);
 if(level()>before){S.crystals+=3*(level()-before);toast('Level '+level()+'! +3 crystals');sfx('win')}
 for(const [id,n,,ok] of ACH)if(!S.ach.includes(id)&&ok()){S.ach.push(id);S.crystals+=2;toast('Achievement: '+n)}
 save();
}
/* adventure chain: every region needs all three modes */
export const REGIONS=[
{n:'Emerald Haven',sub:'Magical forest',c:'#2f9e6a',steps:[['burst',0],['rush',300],['scene',0]]},
{n:'Crystal Peaks',sub:'Snowy mountains',c:'#4a8fd6',steps:[['burst',1],['burst',2],['rush',600],['scene',1]]},
{n:'Forgotten Kingdom',sub:'Ancient castle',c:'#8a63c9',steps:[['burst',3],['burst',4],['rush',900],['scene',2]]}];
export const STEPS=REGIONS.flatMap((r,i)=>r.steps.map(s=>({r:i,type:s[0],v:s[1]})));
export const done=s=>s.type==='burst'?!!S.burst[s.v]:s.type==='rush'?S.rush.best>=s.v:!!S.scenes[s.v];
export const nextStep=()=>STEPS.findIndex(s=>!done(s));
export function unlocked(type,v){if(S.set.tester)return true;const n=nextStep();const i=STEPS.findIndex(s=>s.type===type&&s.v===v);if(type==='rush')return done(STEPS[0]);return n<0||i<=n}
export const stepLabel=s=>s.type==='burst'?`Mystic Burst ${s.v+1}`:s.type==='rush'?`Frostline Rush: reach ${s.v} m`:`Secrets: ${['Moonwell Grove','Frost Hermit’s Cabin','The Throne Archive'][s.v]}`;
/* ui */
export const $=s=>document.querySelector(s);
export function h(tag,attrs={},...kids){const e=document.createElement(tag);for(const k in attrs){if(k.startsWith('on'))e[k]=attrs[k];else e.setAttribute(k,attrs[k])}e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e}
export const btn=(label,fn,cls='')=>h('button',{class:'btn '+cls,onclick:()=>{sfx('tap');fn()}},label);
export function toast(t){const e=h('div',{class:'toast'},t);$('#toasts').append(e);setTimeout(()=>e.remove(),2600)}
export function modal(title,body,buttons){closeModal();const m=h('div',{id:'modal'},h('div',{class:'card pop'},h('h2',{},title),...body,...buttons));$('#app').append(m)}
export function closeModal(){$('#modal')?.remove()}
export function canvas(parent,w,h_){const c=h('canvas',{width:w,height:h_,class:'game'});parent.append(c);return c}
export function pt(c,e){const r=c.getBoundingClientRect();const s=Math.min(r.width/c.width,r.height/c.height);return{x:(e.clientX-r.left-(r.width-c.width*s)/2)/s,y:(e.clientY-r.top-(r.height-c.height*s)/2)/s}}
/* audio: synthesised, original */
let ac,mt;
export function sfx(k){if(!S.set.sfx)return;try{ac||=new(window.AudioContext||window.webkitAudioContext)();ac.resume();const seq={tap:[660],shoot:[330,500],pop:[620,880,1180],coin:[990,1480],jump:[300,600],bad:[200,110],win:[523,659,784,1047],find:[700,1050,1400]}[k]||[500];seq.forEach((f,i)=>tone(f,i*.07,.12,.08))}catch(e){}}
function tone(f,d,len,v){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+d;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len)}
export function music(){clearInterval(mt);if(!S.set.music)return;const n=[262,330,392,494,440,392,330,294];let i=0;mt=setInterval(()=>{if(ac&&!document.hidden){tone(n[i%8],0,1.2,.025);if(i%4===0)tone(n[i%8]/2,0,2,.03);i++}},600)}
