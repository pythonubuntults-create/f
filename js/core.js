/* js/core.js — Telegram WebApp (tg), хелперы $, wait, clamp, вибро hap/hapN */
const tg=window.Telegram&&Telegram.WebApp,$=id=>document.getElementById(id),wait=ms=>new Promise(r=>setTimeout(r,ms)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
try{if(tg){tg.ready();tg.expand();tg.disableVerticalSwipes&&tg.disableVerticalSwipes();tg.setHeaderColor&&tg.setHeaderColor('#000000');tg.setBackgroundColor&&tg.setBackgroundColor('#000000');tg.requestFullscreen&&tg.isVersionAtLeast('8.0')&&tg.requestFullscreen()}}catch(e){}
const hap=(t='light')=>{try{tg.HapticFeedback.impactOccurred(t)}catch(_){}},hapN=t=>{try{tg.HapticFeedback.notificationOccurred(t)}catch(_){}};
