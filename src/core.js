import {icon,chips} from './icons.js';
import {sfx} from './audio.js';export {sfx};
const KEY='tpa-save-v1';export const MAX=500,EMAX=5,REGEN=300000;
const fresh=()=>({name:'Wayfarer',xp:0,gold:150,crystals:250,stars:0,relics:0,levels:{},solo:{next:1,stars:{}},soloS:{next:1,stars:{}},gifts:{common:1,epic:0},tiers:[],chests:[],story:[],seen:{},curios:[],rush:{best:0,runs:0,coins:0},energy:EMAX,eAt:0,inv:{bomb:2,prism:2,fire:1,hint:3},owned:['snowman','santa','ember'],skin:'snowman',skinV:2,ach:[],daily:{last:'',streak:0},set:{sfx:true,bgm:true,lite:false,tester:false}});
export let S=fresh();
export function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d){const f=fresh();S={...f,...d,rush:{...f.rush,...d.rush},inv:{...f.inv,...d.inv},daily:{...f.daily,...d.daily},gifts:{...f.gifts,...d.gifts},set:{...f.set,...d.set}};if(d.skinV!==2){S.skin='snowman';S.owned=[...new Set([...S.owned,'snowman','santa'])];S.skinV=2}}}catch(e){}}
export function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
export function reset(){S=fresh();save()}
export const level=()=>1+Math.floor(Math.sqrt(S.xp/100));
export const levelXp=l=>(l-1)**2*100;
export const SKINS={penguin:{n:'Classic Penguin',c:'#232a45',cost:900},reindeer:{n:'Red-Nose Reindeer',c:'#b97a45',cost:0,crystals:120},bear:{n:'Polar Bear',c:'#f4f8ff',cost:1500},snowman:{n:'Snowman',c:'#f7fbff',cost:0},santa:{n:'Santa Claus',c:'#d1222c',cost:0},ember:{n:'Trail Rider · Ember',c:'#ff6b4a',cost:0},tide:{n:'Rider · Tide',c:'#39b8ff',cost:300},moss:{n:'Rider · Mossheart',c:'#5fd47a',cost:600},royal:{n:'Rider · Royal Dusk',c:'#b07cff',crystals:20}};
export const KINDS=['b','r','s'],KNAME={b:'Mystic Burst',r:'Frostline Rush',s:'Forgotten Secrets'};
export const cleared=n=>KINDS.every(k=>S.levels[n]?.[k]);
export function current(){let n=1;while(n<MAX&&cleared(n))n++;return n}
export const nextKind=n=>KINDS.find(k=>!S.levels[n]?.[k])||'b';
export const unlocked=(n,k)=>{if(S.set.tester)return true;const c=current();return n<c||(n===c&&KINDS.indexOf(k)<=KINDS.indexOf(nextKind(n)))};
export const count=()=>Object.keys(S.levels).filter(n=>cleared(+n)).length;
/* real-time energy: one is lost on a failed stage, one returns every 5 minutes */
export function energy(){const now=Date.now();if(S.energy<EMAX){const g=Math.floor((now-S.eAt)/REGEN);if(g>0){S.energy=Math.min(EMAX,S.energy+g);S.eAt+=g*REGEN;save()}}return S.energy}
export const energyWait=()=>energy()>=EMAX?0:REGEN-(Date.now()-S.eAt);
export const clock=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return(s>=3600?(s/3600|0)+':'+String(s/60%60|0).padStart(2,'0'):''+(s/60|0))+':'+String(s%60).padStart(2,'0')};
export function fail(){if(S.set.tester)return;energy();if(S.energy>=EMAX)S.eAt=Date.now();S.energy=Math.max(0,S.energy-1);save()}
export const ACH=[
['first','First Spark','Clear your first stage',()=>Object.keys(S.levels).length>0],
['l5','Pathfinder','Complete 5 levels',()=>count()>=5],
['l25','Realm Walker','Complete 25 levels',()=>count()>=25],
['l100','Legend','Complete 100 levels',()=>count()>=100],
['run','Snow Legs','Run 500 m',()=>S.rush.best>=500],
['far','Peak Legend','Run 1500 m',()=>S.rush.best>=1500],
['seek','Keen Eye','Collect 12 different curios',()=>S.curios.length>=12],
['rich','Gold Hoard','Hold 1000 gold',()=>S.gold>=1000]];
export function award({xp=0,gold=0,crystals=0,relics=0}){
 const before=level();S.xp+=xp;S.gold+=gold;S.crystals+=crystals;S.relics+=relics;
 S.stars=Object.values(S.levels).reduce((a,l)=>a+Object.values(l).reduce((x,y)=>x+y,0),0);
 if(level()>before){S.crystals+=3*(level()-before);toast('Rank '+level()+'! +3 gems');sfx('win')}
 for(const [id,n,,ok] of ACH)if(!S.ach.includes(id)&&ok()){S.ach.push(id);S.crystals+=2;toast('Achievement: '+n)}
 save();
}
export function clear(n,k,stars){const l=S.levels[n]||={},first=!l[k];l[k]=Math.max(stars,l[k]||0);const whole=first&&cleared(n);
 const ev=n%10===0?2:1,rw={xp:(first?40+n:15)*ev,gold:(first?30+stars*10+(n>>1):10)*ev,crystals:whole?(n%10?3:30):0,relics:whole?1:0};if(whole&&ev===2){S.gifts.epic++;toast('Winter Festival complete! Epic gift added')}award(rw);return rw}
/* solo play (Mystic Burst or Forgotten Secrets on its own): separate level progress that never changes the road */
export const soloOf=k=>k==='s'?S.soloS:S.solo;
export function clearSolo(n,stars,k='b'){const p=soloOf(k),first=!p.stars[n];p.stars[n]=Math.max(stars,p.stars[n]||0);p.next=Math.max(p.next,Math.min(MAX,n+1));const rw={xp:first?30+(n>>1):15,gold:first?20+stars*8:10,crystals:first&&n%10===0?10:0};if(first&&n%10===0){S.gifts.common++;toast('Gift box earned!')}award(rw);return rw}
/* ui */
export const $=s=>document.querySelector(s);
export function h(tag,attrs={},...kids){const e=document.createElement(tag);for(const k in attrs){if(k.startsWith('on'))e[k]=attrs[k];else e.setAttribute(k,attrs[k])}e.append(...kids.flat().filter(x=>x!=null&&x!==false));return e}
export const btn=(label,fn,cls='')=>h('button',{class:'btn '+cls,onclick:()=>{sfx('tap');fn()}},label);
export function toast(t){const e=h('div',{class:'toast'},t);$('#toasts').append(e);setTimeout(()=>e.remove(),2600)}
export function modal(title,body,buttons){closeModal();const m=h('div',{id:'modal'},h('div',{class:'card pop'},h('h2',{},title),...body,...buttons));$('#app').append(m)}
export function closeModal(){$('#modal')?.remove()}
export function canvas(parent,w,h_){const c=h('canvas',{width:w,height:h_,class:'game'});parent.append(c);return c}
export function pt(c,e){const r=c.getBoundingClientRect();const s=Math.min(r.width/c.width,r.height/c.height);return{x:(e.clientX-r.left-(r.width-c.width*s)/2)/s,y:(e.clientY-r.top-(r.height-c.height*s)/2)/s}}
export function result(n,k,win,stars,title,lines,rw,exit,solo){if(!win)fail();sfx(win?'win':'lose');
 modal(title,[h('div',{class:'stars'},...[0,1,2].map(i=>icon('star',i<stars?'in':'off',i*.25))),...lines.map(t=>h('p',{},t)),chips(rw),!win&&h('p',{},`Energy ${energy()}/${EMAX}`)].filter(Boolean),
 [win&&n&&!(solo&&n>=MAX)&&btn(k==='s'||solo?'Next level':'Next stage',()=>exit('next')),btn(win?'Replay':'Retry',()=>exit('retry'),'alt'),btn(solo?'Main menu':'Level road',()=>exit(),'alt')].filter(Boolean))}
