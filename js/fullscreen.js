/* js/fullscreen.js — Кнопка «окно / полный экран» (только ПК) */
/* кнопка «окно / полный экран»: только на ПК */
const isTgP=()=>{try{return !!(tg&&tg.platform&&tg.platform!=='unknown')}catch(_){return false}};
const isPC=(()=>{try{if(isTgP())return!['android','ios'].includes(tg.platform)}catch(_){}try{return matchMedia('(hover:hover) and (pointer:fine)').matches}catch(_){return false}})();
const isFS=()=>{try{if(isTgP()&&tg.isFullscreen!==undefined)return!!tg.isFullscreen}catch(_){}return!!document.fullscreenElement};
const SV='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="';
function fsIcon(){$('fs').innerHTML=SV+(isFS()?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5')+'"/></svg>'}
$('fs').onclick=()=>{try{if(isTgP()&&tg.isVersionAtLeast('8.0')){isFS()?tg.exitFullscreen():tg.requestFullscreen();setTimeout(fsIcon,300);return}}catch(_){}
try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(_){}};
$('fs').classList.toggle('hide',!isPC);try{tg.onEvent('fullscreenChanged',fsIcon)}catch(_){}try{document.addEventListener('fullscreenchange',fsIcon)}catch(_){}fsIcon();
