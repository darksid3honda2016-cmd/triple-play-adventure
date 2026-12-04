/* original synthesised soundtrack and effects (WebAudio, no files) */
import {S} from './core.js';
let ac,master,mus,timer,theme='menu',step=0,next=0,noiseBuf,wind;
function init(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;ac=new A();master=ac.createDynamicsCompressor();master.connect(ac.destination);mus=ac.createGain();mus.gain.value=.8;mus.connect(master);noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const e=ac.createDelay();e.delayTime.value=.33;const f=ac.createGain();f.gain.value=.28;mus.connect(e);e.connect(f);f.connect(e);f.connect(master)}if(ac.state!=='running')ac.resume()}
const hz=n=>440*2**((n-69)/12);
function tone(n,t,len,v,type='triangle',out=master,slide){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(hz(n),t);if(slide)o.frequency.exponentialRampToValueAtTime(hz(slide),t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.03,len/4));g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.05)}
function noise(t,len,v,freq,type='lowpass',out=master){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;f.type=type;f.frequency.value=freq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(f).connect(g).connect(out);s.start(t,0,len+.05)}
const FX={tap:t=>{tone(84,t,.07,.09,'sine');tone(91,t+.04,.09,.06,'sine')},
 shoot:t=>{noise(t,.18,.12,1800,'bandpass');tone(60,t,.18,.1,'sine',master,79)},
 pop:t=>[76,81,85,88].forEach((n,i)=>{tone(n,t+i*.055,.18,.1,'sine');noise(t+i*.055,.03,.08,3000,'highpass')}),
 thud:t=>{tone(40,t,.25,.18,'sine',master,28);noise(t,.2,.12,300)},
 coin:t=>{tone(83,t,.07,.07,'square');tone(88,t+.065,.22,.07,'square')},
 jump:t=>{tone(55,t,.2,.1,'triangle',master,74);noise(t,.15,.07,900)},
 slide:t=>noise(t,.45,.16,1200,'bandpass'),
 turn:t=>noise(t,.16,.1,2600,'bandpass'),
 crash:t=>{noise(t,.6,.35,700);tone(45,t,.5,.2,'sawtooth',master,24)},
 bad:t=>tone(48,t,.18,.08,'sawtooth',master,43),
 find:t=>[72,76,79,84,91].forEach((n,i)=>tone(n,t+i*.07,.4,.08,'sine')),
 win:t=>[60,64,67,72,76,79,84].forEach((n,i)=>{tone(n,t+i*.09,.5,.09);tone(n-12,t+i*.09,.4,.04,'square')}),
 lose:t=>[67,63,60,55].forEach((n,i)=>tone(n,t+i*.17,.4,.1))};
export function sfx(k){if(!S.set.sfx)return;try{init();FX[k]?.(ac.currentTime+.005)}catch(e){}}
/* themes: tempo, chord roots, scale arpeggio, drums */
const T={menu:{bpm:76,ch:[[50,57,62,65],[46,53,58,62],[53,60,65,69],[48,55,60,64]],arp:[0,1,2,3,2,3,1,2],lead:'sine'},
 burst:{bpm:104,ch:[[53,57,60,65],[50,53,57,62],[46,50,53,58],[48,52,55,60]],arp:[3,2,1,2,3,1,0,2],lead:'triangle',beat:1},
 rush:{bpm:148,ch:[[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,59]],arp:[0,2,1,3,0,3,2,3],lead:'square',beat:2},
 secrets:{bpm:62,ch:[[45,52,57,60],[44,52,56,59],[41,48,53,57],[40,47,52,56]],arp:[0,-1,2,-1,3,-1,1,-1],lead:'sine'}};
function tick(){if(!ac||ac.state!=='running'||document.hidden||!S.set.bgm){next=0;return}const m=T[theme],len=30/m.bpm;if(next<ac.currentTime)next=ac.currentTime+.05;
 while(next<ac.currentTime+.4){const c=m.ch[(step/16|0)%4],i=step%8,a=m.arp[i];
  if(step%16===0)c.forEach(n=>tone(n,next,len*16,.022,'sine',mus));
  if(step%4===0)tone(c[0]-12,next,len*3,.07,'triangle',mus);
  if(a>=0)tone(c[a]+12,next,len*2.2,m.lead==='square'?.018:.045,m.lead,mus);
  if(theme==='menu'&&step%32===20)[84,88,91].forEach((n,j)=>tone(n,next+j*.12,1.2,.02,'sine',mus));
  if(m.beat){if(i%4===0)tone(36,next,.16,m.beat*.09,'sine',mus,24);if(i%2===1)noise(next,.04,m.beat*.022,6000,'highpass',mus);if(m.beat>1&&i===4)noise(next,.14,.1,1800,'bandpass',mus)}
  next+=len;step++}}
export function music(name){if(name&&name!==theme){theme=name;step=0}try{init()}catch(e){return}timer||=setInterval(tick,100);
 if(wind){wind.stop();wind=null}if(theme==='rush'&&S.set.bgm){wind=ac.createBufferSource();wind.buffer=noiseBuf;wind.loop=true;const f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=500;f.Q.value=.6;g.gain.value=.07;wind.connect(f).connect(g).connect(master);wind.start()}}
export function hush(on){if(!ac)return;on?ac.suspend():ac.resume()}
