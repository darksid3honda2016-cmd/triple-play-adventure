/* original synthesised holiday soundtrack and gentle effects (WebAudio, no files) */
import {S} from './core.js';
let ac,master,mus,wet,timer,theme='menu',step=0,next=0,noiseBuf,wind;
const VOL=[.35,.6,.9];
function init(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);const soft=ac.createBiquadFilter();soft.type='lowpass';soft.frequency.value=7500;soft.connect(comp);master=ac.createGain();master.gain.value=.75;master.connect(soft);mus=ac.createGain();mus.connect(master);
 const e=ac.createDelay();e.delayTime.value=.29;const f=ac.createGain();f.gain.value=.3;wet=ac.createGain();wet.gain.value=.35;mus.connect(e);master&&e.connect(f);f.connect(e);e.connect(wet);wet.connect(master);
 noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}mus.gain.value=VOL[S.set.vol??1];if(ac.state!=='running')ac.resume()}
const hz=n=>440*2**((n-69)/12);
function tone(n,t,len,v,type='sine',out=master,slide){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(hz(n),t);if(slide)o.frequency.exponentialRampToValueAtTime(hz(slide),t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.02,len/4));g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.05)}
const bell=(n,t,len,v,out=master)=>{tone(n,t,len,v,'sine',out);tone(n+12,t,len*.5,v*.25,'sine',out);tone(n+19.02,t,len*.28,v*.12,'sine',out)};
function noise(t,len,v,freq,type='lowpass',out=master){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;f.type=type;f.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(f).connect(g).connect(out);s.start(t,Math.random()*.4,len+.05)}
const jingle=(t,v,out=master)=>{for(let i=0;i<3;i++){noise(t+i*.028,.07,v,6200,'bandpass',out);tone(103+i*2,t+i*.028,.08,v*.12,'sine',out)}};
const FX={tap:t=>bell(86,t,.18,.045),
 shoot:t=>{noise(t,.2,.05,1500,'bandpass');tone(62,t,.18,.05,'sine',master,74)},
 pop:t=>{[79,83,86].forEach((n,i)=>bell(n,t+i*.06,.35,.045));jingle(t,.03)},
 combo:t=>{[79,83,86,91,95].forEach((n,i)=>bell(n,t+.15+i*.07,.5,.04));jingle(t+.2,.05)},
 thud:t=>{tone(43,t,.25,.09,'sine',master,31);noise(t,.2,.05,260)},
 coin:t=>{bell(88,t,.15,.04);bell(93,t+.06,.3,.04)},
 jump:t=>{tone(60,t,.22,.05,'sine',master,74);noise(t,.18,.04,800)},
 slide:t=>noise(t,.45,.07,900,'bandpass'),
 turn:t=>noise(t,.18,.045,1800,'bandpass'),
 crash:t=>{noise(t,.7,.2,520);tone(43,t,.45,.1,'sine',master,28);jingle(t+.05,.04)},
 bad:t=>tone(55,t,.2,.05,'sine',master,50),
 find:t=>[76,79,83,88].forEach((n,i)=>bell(n,t+i*.08,.55,.05)),
 win:t=>{[67,72,76,79,84].forEach((n,i)=>bell(n,t+i*.12,.8,.06));jingle(t+.6,.06);jingle(t+.8,.05)},
 rumble:t=>{noise(t,1.6,.16,170);noise(t+.3,1.4,.1,110);tone(31,t,1.5,.07,'sine',master,26)},
 power:t=>{[72,79,84,91].forEach((n,i)=>bell(n,t+i*.05,.4,.05));jingle(t+.2,.04)},
 shield:t=>{bell(67,t,.6,.07);noise(t,.3,.07,2400,'bandpass')},
 shatter:t=>{noise(t,.16,.045,4200,'bandpass');[84,91,96].forEach((n,i)=>bell(n,t+i*.035,.22,.026))},
 ice:t=>{noise(t,.12,.05,5200,'bandpass');bell(100,t,.2,.025)},
 unlock:t=>{bell(79,t,.12,.045);bell(91,t+.09,.35,.045)},
 boom:t=>{noise(t,.5,.16,420);tone(40,t,.4,.09,'sine',master,28);jingle(t+.12,.04)},
 boss:t=>{tone(45,t,.6,.055,'triangle',master,38);noise(t,.5,.05,300);bell(69,t+.1,.5,.025)},
 crackle:t=>{for(let i=0;i<3;i++)noise(t+i*.05*Math.random()*3,.025,.012+Math.random()*.012,1200+Math.random()*1800,'bandpass')},
 lose:t=>[72,69,65,60].forEach((n,i)=>bell(n,t+i*.2,.6,.045))};
export function sfx(k){if(!S.set.sfx)return;try{init();FX[k]?.(ac.currentTime+.005)}catch(e){}}
/* original melodies: 0 is a rest; four bars of eight steps */
const T={menu:{bpm:80,ch:[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],mel:[76,0,79,0,84,0,83,79,81,0,76,0,72,0,0,0,77,0,81,0,84,81,79,0,74,0,79,0,0,0,0,0],bells:8},
 burst:{bpm:100,ch:[[53,57,60,65],[46,53,58,62],[48,55,60,64],[53,57,60,65]],mel:[81,0,84,81,77,0,72,0,82,0,81,79,77,0,74,0,79,0,84,0,83,0,79,76,77,81,84,0,89,0,0,0],bells:4},
 rush:{bpm:126,ch:[[43,50,55,59],[48,52,55,60],[45,52,57,60],[50,54,57,62]],mel:[79,0,83,0,86,83,79,0,84,0,88,84,79,0,0,0,81,0,84,0,88,0,86,84,86,0,81,0,78,0,0,0],bells:1},
 secrets:{bpm:58,ch:[[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]],mel:[81,0,0,76,0,0,72,0,77,0,0,0,81,0,0,0,79,0,0,74,0,0,71,0,76,0,0,0,0,0,0,0],bells:16}};
function tick(){if(!ac||ac.state!=='running'||document.hidden||!S.set.bgm){next=0;return}const m=T[theme],len=30/m.bpm;if(next<ac.currentTime)next=ac.currentTime+.05;
 while(next<ac.currentTime+.4){const i=step%32,c=m.ch[i/8|0];
  if(i%8===0)c.slice(1).forEach(n=>tone(n,next,len*8.5,.018,'sine',mus));
  if(i%4===0)tone(c[0]-12,next,len*3.2,.05,'sine',mus);
  if(i%2===1)tone(c[1+(i>>1)%3]+12,next,len*1.6,.012,'triangle',mus);
  if(m.mel[i])bell(m.mel[i],next,len*3.5,.04,mus);
  if(i%m.bells===0)jingle(next,theme==='rush'?(i%2?.012:.022):.012,mus);
  if(theme==='rush'&&i%4===0)tone(36,next,.14,.06,'sine',mus,26);
  next+=len;step++}}
export function music(name){if(name&&name!==theme){theme=name;step=0}try{init()}catch(e){return}timer||=setInterval(tick,100);
 if(wind){wind.stop();wind=null}if(S.set.bgm){wind=ac.createBufferSource();wind.buffer=noiseBuf;wind.loop=true;const f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=420;f.Q.value=.7;g.gain.value=theme==='rush'?.045:.016;wind.connect(f).connect(g).connect(mus);wind.start()}}
export function hush(on){if(!ac)return;on?ac.suspend():ac.resume()}
