/* js/audio.js — Звук: синтез (tone/noise/clk, sfx) и mp3 из sounds/ (SND, sPlay, sStop) */
/* ---- звук ---- */
let AC;const au=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(_){}if(AC&&AC.state==='suspended')AC.resume();return AC};
function tone(f,d,type='sine',v=.15,f2=f){const a=au();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(f2,1),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d)}
function noise(d,fc=800,v=.3){const a=au();if(!a)return;const n=a.sampleRate*d|0,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type='lowpass';f.frequency.value=fc;g.gain.value=v;s.buffer=b;s.connect(f).connect(g).connect(a.destination);s.start()}
function clk(f,d,v){const a=au();if(!a)return;const n=a.sampleRate*d|0,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const s=a.createBufferSource(),q=a.createBiquadFilter(),g=a.createGain();q.type='bandpass';q.frequency.value=f;q.Q.value=.8;g.gain.value=v*2;s.buffer=b;s.connect(q).connect(g).connect(a.destination);s.start()}
/* mp3 из папки sound/. Длительности берутся из самих файлов, числа - запасные */
const SND={},DUR={run:4.6,ding:1.9,open:2.7,falls:6.1};
['run','ding','open','falls'].forEach(n=>{const a=new Audio('sounds/'+n+'.mp3');a.preload='auto';SND[n]=a});
const spR=n=>{const v=+spd[n];return v>=.25&&v<=4?v:1}; // скорость из настроек
const dur=n=>{const d=SND[n].duration;return (d&&isFinite(d)?d:DUR[n])*1000/spR(n)};
function sPlay(n){const a=SND[n];try{a.volume=1;a.pause();a.currentTime=0;a.preservesPitch=true;a.playbackRate=spR(n);const p=a.play();p&&p.catch&&p.catch(()=>{})}catch(_){}}
function sStop(n,ms=0){const a=SND[n];if(!ms){a.pause();a.currentTime=0;a.volume=1;return}
let v=1;const t=setInterval(()=>{v-=.1;if(v<=0){clearInterval(t);a.pause();a.currentTime=0;a.volume=1}else a.volume=v},ms/10)}
let unlocked=false;
function sUnlock(){if(unlocked)return;unlocked=true;Object.values(SND).forEach(a=>{a.muted=true;const p=a.play();const done=()=>{a.pause();a.currentTime=0;a.muted=false};if(p&&p.then)p.then(done).catch(()=>{a.muted=false});else done()})}
const sfx={click:()=>clk(1800,.02,.25),press:()=>{clk(1400,.04,.8);tone(170,.08,'sine',.4,60);setTimeout(()=>clk(2200,.025,.35),75)},
win:()=>[523,659,880].forEach((f,i)=>setTimeout(()=>tone(f,.25,'triangle',.18),i*90)),
coin:()=>{tone(988,.08,'square',.09);setTimeout(()=>{tone(1319,.45,'square',.08);tone(2638,.35,'sine',.07)},70);[0,90,170,260,350].forEach((t,i)=>setTimeout(()=>{clk(5200+i*400,.05,.3);tone(3000+i*350,.06,'sine',.05)},120+t))}}; // coin - звон монеты при «Забрать»
