/* js/input.js - Управление: джойстик, обзор, клавиатура, fit() и поворот экрана */
/* ---- управление и поворот экрана ---- */
let rot=false,skipped=false,jx=0,jy=0,jid=null,lid=null,lx=0,ly=0;const K={},loc=(x,y)=>rot?[y,-x]:[x,y],joy=$('joy'),kn=$('knob');
function jmove(e){const r=joy.getBoundingClientRect();let[dx,dy]=loc(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2));const l=Math.hypot(dx,dy),m=45;if(l>m){dx*=m/l;dy*=m/l}kn.style.transform=`translate(${dx}px,${dy}px)`;jx=dx/m;jy=dy/m}
joy.addEventListener('pointerdown',e=>{jid=e.pointerId;joy.setPointerCapture(jid);jmove(e)});joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e)});
const jend=e=>{if(e.pointerId===jid){jid=null;jx=jy=0;kn.style.transform=''}};joy.addEventListener('pointerup',jend);joy.addEventListener('pointercancel',jend);
/* ---- ПК: мышь без зажатия (Pointer Lock). Esc - вернуть курсор. Если браузер не даёт захват - остаётся обычное перетаскивание ---- */
let plFail=false,plEver=false,softLook=false,smx=0,smy=0;
const plOn=()=>document.pointerLockElement===cv,plWant=()=>isPC&&!plFail&&!!cv.requestPointerLock;
/* softOn - запасной режим, если браузер не даёт захватить мышь: курсор скрыт, поворот зависит от положения мыши относительно центра */
function softOn(){softLook=true;smx=smy=0;cv.style.cursor='none'}
function softOff(){softLook=false;smx=smy=0;cv.style.cursor=''}
function plFallback(){if(!plEver){plFail=true;softOn()}}
function plReq(){try{const p=cv.requestPointerLock();p&&p.catch&&p.catch(plFallback)}catch(_){plFallback()}setTimeout(()=>{if(!plOn())plFallback()},500)}
document.addEventListener('pointerlockchange',()=>{if(plOn())plEver=true});document.addEventListener('pointerlockerror',plFallback);
document.addEventListener('mousemove',e=>{if(softLook){smx=(e.clientX/innerWidth-.5)*2;smy=(e.clientY/innerHeight-.5)*2;return}if(!plOn()||Math.abs(e.movementX)>250||Math.abs(e.movementY)>250)return;yaw-=e.movementX*.0025;pitch=clamp(pitch-e.movementY*.0025,-1.2,1.2)});
document.documentElement.addEventListener('mouseleave',()=>{smx=smy=0});
let tapT=0,tapD=0;
cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&isPC){if(e.button!==0)return;if(plOn()||softLook){press();return} // ПК: клик при включённой мыши = нажать то, на что смотришь
if(tapAt(e.clientX,e.clientY))return;if(plWant())plReq();else softOn();return}
if(lid===null){lid=e.pointerId;lx=e.clientX;ly=e.clientY;tapT=performance.now();tapD=0;cv.setPointerCapture(lid)}});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==lid)return;const[dx,dy]=loc(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY;tapD+=Math.abs(dx)+Math.abs(dy);yaw-=dx*.005;pitch=clamp(pitch-dy*.005,-1.2,1.2)});
const lend=e=>{if(e.pointerId===lid){lid=null;if(e.type==='pointerup'&&tapD<10&&performance.now()-tapT<400)tapAt(e.clientX,e.clientY)}};cv.addEventListener('pointerup',lend);cv.addEventListener('pointercancel',lend);
const kk=e=>(e.code||e.key||'').replace(/^Key/,'').toLowerCase(); // по физической клавише: WASD работают и на русской раскладке
addEventListener('keydown',e=>{
    if(softLook&&e.key==='Escape'){softOff();return}
    if(st==='lobby'&&(pg==='bet'||pg==='wallet')){const k=e.key,bt=pg==='bet',kf=bt?key:wkey;let h=true;if(/^[0-9]$/.test(k))kf(k);else if(k==='.'||k===',')kf('.');else if(k==='Backspace')kf('b');else if(k==='Enter')uiAct(bt?'go':'wgo');else if(k==='Escape')uiAct('back');else h=false;if(h){drawLobby();return}}
    K[kk(e)]=1;if(e.key===' '||e.key==='Enter')press()});addEventListener('keyup',e=>{K[kk(e)]=0});addEventListener('blur',()=>{for(const k in K)K[k]=0;smx=smy=0});
    function fit(){const pw=innerWidth,ph=innerHeight,por=ph>pw;if(!por)skipped=false;rot=por&&skipped;const w=rot?ph:pw,h=rot?pw:ph,a=$('app');
        a.style.width=w+'px';a.style.height=h+'px';a.style.transform=rot?`translateX(${pw}px) rotate(90deg)`:'';R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();
        $('rot').classList.toggle('hide',!por||skipped);if(!por&&!locked){try{tg.lockOrientation();locked=true}catch(_){}}}
        $('rskip').onclick=()=>{skipped=true;fit()};addEventListener('resize',fit);
