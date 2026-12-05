/* live leaderboards through Firebase's REST and streaming endpoints (no SDK) */
import {S,save,h,btn,toast,modal,closeModal,sfx} from './core.js';
import {CFG} from './lbconfig.js';
const cfg=()=>window.__LB||CFG,ready=()=>!!(cfg().url&&cfg().key);
const GAMES={b:['Mystic Burst','★'],r:['Frostline Rush','m'],s:['Forgotten Secrets','★']};
const me=()=>S.lb||(S.lb={name:'',auth:null,sent:{}});
function score(g){if(g==='r')return Math.floor(S.rush.best||0);const solo=g==='b'?S.solo:S.soloS;
 return Object.values(S.levels).reduce((a,l)=>a+(l[g]||0),0)+Object.values(solo.stars).reduce((a,b)=>a+b,0)}
async function post(url,body,type){const r=await fetch(url,{method:'POST',headers:{'Content-Type':type},body});if(!r.ok)throw Error('auth');return r.json()}
/* each device signs in anonymously so it can only change its own row */
async function token(){const m=me(),c=cfg(),a=m.auth;if(a&&a.until>Date.now()+60000)return a;
 if(a){const j=await post(`${c.tokenUrl||'https://securetoken.googleapis.com/v1/token'}?key=${c.key}`,'grant_type=refresh_token&refresh_token='+encodeURIComponent(a.refresh),'application/x-www-form-urlencoded');m.auth={uid:j.user_id,id:j.id_token,refresh:j.refresh_token,until:Date.now()+j.expires_in*1000}}
 else{const j=await post(`${c.authUrl||'https://identitytoolkit.googleapis.com/v1/accounts:signUp'}?key=${c.key}`,'{"returnSecureToken":true}','application/json');m.auth={uid:j.localId,id:j.idToken,refresh:j.refreshToken,until:Date.now()+j.expiresIn*1000}}
 save();return m.auth}
let busy=false;
export async function sync(){const m=me();if(!ready()||!m.name||busy)return;busy=true;
 try{for(const g in GAMES){const s=score(g),tag=m.name+':'+s;if(!s||m.sent[g]===tag)continue;const a=await token(),r=await fetch(`${cfg().url}/boards/${g}/${a.uid}.json?auth=${a.id}`,{method:'PUT',body:JSON.stringify({n:m.name,s,t:{'.sv':'timestamp'}})});if(r.ok){m.sent[g]=tag;save()}}}catch(e){}busy=false}
const BAD=/fuck|shit|bitch|cunt|nigg|fag|rape|nazi|porn|dick|pussy/i;
function askName(done){const i=h('input',{class:'nm',maxlength:'14',placeholder:'Nickname',value:me().name,autocomplete:'off'});
 modal('Join the leaderboards',[h('p',{},'Anyone with the game link can see your nickname and scores. Don’t use your real name.'),i],[btn('Save',()=>{const v=i.value.replace(/[^\p{L}\p{N} _.-]/gu,'').trim().slice(0,14);if(v.length<2||BAD.test(v))return toast('Pick a different nickname');me().name=v;save();closeModal();sync().then(done)}),btn('Not now',closeModal,'alt')])}
let pick='b';
export function leaders(body){let es=null;const box=h('section',{class:'orn'});body.append(box);
 function open(){es?.close();es=null;const rows={},list=h('ol',{class:'board'}),state=h('p',{},'Connecting…'),m=me();
  box.replaceChildren(h('h3',{},'🏆 Live Leaderboards'),h('div',{class:'htabs'},...Object.entries(GAMES).map(([g,[n]])=>h('button',{class:g===pick?'on':'',onclick:()=>{sfx('tap');pick=g;open()}},n))),h('p',{},pick==='r'?'Best run distance':'Total stars, road and solo'),state,list,btn(m.name?`Playing as ${m.name} · change`:'Join with a nickname',()=>askName(open),m.name?'alt':'big'));
  if(!ready()){state.textContent='Online leaderboards are not switched on yet.';return}
  const draw=()=>{const top=Object.entries(rows).filter(e=>e[1]&&typeof e[1].s==='number').sort((a,b)=>b[1].s-a[1].s||a[1].t-b[1].t).slice(0,50);state.textContent=top.length?'● Live':'No scores yet. Be the first!';
   list.replaceChildren(...top.map(([id,r],i)=>h('li',{class:id===m.auth?.uid?'me':''},h('i',{},['🥇','🥈','🥉'][i]||''+(i+1)),h('span',{},String(r.n).slice(0,14)),h('b',{},`${r.s.toLocaleString()} ${GAMES[pick][1]}`))))};
  const apply=(e,merge)=>{const {path,data}=JSON.parse(e.data),[id,key]=path.split('/').filter(Boolean);
   if(!id){if(!merge)for(const k in rows)delete rows[k];for(const k in data||{}){const [a,b]=k.split('/');if(b)(rows[a]||={})[b]=data[k];else rows[a]=data[k]}}
   else if(key)(rows[id]||={})[key]=data;else if(merge)rows[id]={...rows[id],...data};else rows[id]=data;draw()};
  es=new EventSource(`${cfg().url}/boards/${pick}.json?orderBy=%22s%22&limitToLast=50`);es.addEventListener('put',e=>apply(e,false));es.addEventListener('patch',e=>apply(e,true));es.onerror=()=>state.textContent='Offline. Trying again…'}
 sync();open();return()=>es?.close()}
