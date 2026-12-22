/* js/state.js - Глобальное состояние игры (st, step, mult, позиция игрока, камера, двери…) */
/* ---- игра ---- */
let st='lobby',step=0,mult=1,canP=false,px=0,pz=-5.2,yaw=0,pitch=0,roll=0,camH=1.65,shake=0,lightK=1,flick=0,ride=0,fall=0,crash=0,doorP=1,doorT=1,doorSpd=1.1,locked=false,tipUntil=0,wallDead=false,tutL=false,tutS=0;
const PP=new THREE.Vector3(1.5,1.3,-.8),vv=new THREE.Vector3(),fw=new THREE.Vector3();
const BX=1.49;let practice=false,rbet=10,rmode=0,arAng=0,arFresh=true;
