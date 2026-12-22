/* js/storage.js — Сохранение: статистика, флаг обучения, баланс (localStorage + tg.CloudStorage) */
/* ---- статистика профиля ---- */
const stats={rounds:0,wins:0,falls:0,best:0,bestX:0,floor:0,turnover:0};
try{Object.assign(stats,JSON.parse(localStorage.getItem('lift_stats')||'{}'))}catch(_){}
try{tg.CloudStorage.getItem('lift_stats',(e,v)=>{if(!e&&v)try{const o=JSON.parse(v);if((o.rounds||0)>stats.rounds)Object.assign(stats,o)}catch(_){}})}catch(_){}
const saveStats=()=>{const j=JSON.stringify(stats);try{localStorage.setItem('lift_stats',j)}catch(_){}try{tg.CloudStorage.setItem('lift_stats',j)}catch(_){}};

/* ---- обучение: спрашиваем один раз (на экране в лобби) ---- */
let tutOn=false,tutAsked=false;
try{tutAsked=localStorage.getItem('lift_tut')==='1'}catch(_){}
try{tg.CloudStorage.getItem('lift_tut',(e,v)=>{if(!e&&v==='1'){tutAsked=true;try{if(pg==='ask'){pg='home';drawLobby()}}catch(_){}}})}catch(_){}
function tutMark(){tutAsked=true;try{localStorage.setItem('lift_tut','1')}catch(_){}try{tg.CloudStorage.setItem('lift_tut','1')}catch(_){}}

/* ---- баланс ---- */
let bal=1000,bet=10;const BETS=[1,5,10,25,100],fmt=n=>'$'+n.toFixed(2);
function setBal(v){bal=Math.round(v*100)/100;$('bal').innerHTML='<span class="l">Баланс</span><span class="v">'+(typeof fmtB==='function'?fmtB(bal):fmt(bal))+'</span>';if(!tutL){try{localStorage.setItem('lift_bal',bal)}catch(_){}try{tg.CloudStorage.setItem('lift_bal',String(bal))}catch(_){}}try{drawLobby()}catch(_){}} // в обучении баланс не сохраняем
try{const s=localStorage.getItem('lift_bal');if(s)bal=+s}catch(_){}
try{tg.CloudStorage.getItem('lift_bal',(e,v)=>{if(!e&&v)setBal(+v)})}catch(_){}

/* ---- настройки: скорость лифта (1 = как задумано) и выбранный режим игры ---- */
const spd={open:1,run:1,ding:1,falls:1};
try{Object.assign(spd,JSON.parse(localStorage.getItem('lift_spd')||'{}'))}catch(_){}
try{tg.CloudStorage.getItem('lift_spd',(e,v)=>{if(!e&&v)try{Object.assign(spd,JSON.parse(v));try{drawLobby()}catch(_){}}catch(_){}})}catch(_){}
const saveSpd=()=>{const j=JSON.stringify(spd);try{localStorage.setItem('lift_spd',j)}catch(_){}try{tg.CloudStorage.setItem('lift_spd',j)}catch(_){}};
try{const m=+localStorage.getItem('lift_mode');if(m>=0&&m<MODES.length)setMode(m|0)}catch(_){}
try{tg.CloudStorage.getItem('lift_mode',(e,v)=>{const m=+v;if(!e&&v&&m>=0&&m<MODES.length){setMode(m|0);try{applyWear(mode)}catch(_){}try{drawLobby()}catch(_){}}})}catch(_){}
const saveMode=()=>{try{localStorage.setItem('lift_mode',mode)}catch(_){}try{tg.CloudStorage.setItem('lift_mode',String(mode))}catch(_){}};
