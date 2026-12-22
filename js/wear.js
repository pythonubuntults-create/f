/* js/wear.js - Износ кабины по режиму игры: 0 - новая, 1 - грязноватая и старая, 2 - сломанная.
 Ч ем выше шанс обрыва в режиме, тем хуже лифт внутри: декали грязи на стенах и полу, трещины на зеркале, тусклый мигающий свет,                                                                     *
 на уровне 2 ещё свисающая плитка потолка и провода. Экраны и панель кнопок учитывают wearLvl в panels.js. applyWear(уровень) вызывает main.js, терминал и round.js */
let wearLvl=0,wearBase=1,wearDip=1,wearNext=0,wearUntil=0;
const rnd0=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}; // повторяемый случайный набор
/* ---- текстуры грязи (прозрачные, кладутся поверх стен) ---- */
const grimeWall=l=>cvs(512,512,(g,w,h)=>{const r=rnd0(11+l);
    let q=g.createLinearGradient(0,h,0,h*.45);q.addColorStop(0,`rgba(25,18,10,${l===1?.45:.7})`);q.addColorStop(1,'rgba(25,18,10,0)');g.fillStyle=q;g.fillRect(0,0,w,h); // копоть снизу
    for(let i=0;i<(l===1?36:80);i++){const x=r()*w,y=r()*h*.6,len=60+r()*300,wd=1+r()*(l===1?4:8),q2=g.createLinearGradient(0,y,0,y+len);q2.addColorStop(0,`rgba(60,40,20,${.05+r()*.1})`);q2.addColorStop(1,'rgba(60,40,20,0)');g.fillStyle=q2;g.fillRect(x,y,wd,len)} // подтёки
    for(let i=0;i<(l===1?10:28);i++){const x=r()*w,y=r()*h,rad=12+r()*(l===1?30:55),q3=g.createRadialGradient(x,y,0,x,y,rad);q3.addColorStop(0,`rgba(130,64,22,${l===1?.3:.5})`);q3.addColorStop(1,'rgba(130,64,22,0)');g.fillStyle=q3;g.fillRect(x-rad,y-rad,rad*2,rad*2)} // ржавчина
    g.lineCap='round';for(let i=0;i<(l===1?14:40);i++){const x=r()*w,y=r()*h,a=r()*6.28,len=20+r()*90;g.strokeStyle=`rgba(235,235,235,${.12+r()*.2})`;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len);g.stroke()} // царапины
});
/* облако мелкой неровной грязи: случайные пиксели малого холста растягиваются со сглаживанием (получаются органические разводы, а не круги) */
const noiseLayer=(g,w,h,r,cell,alpha,col)=>{const n=Math.ceil(w/cell),s=document.createElement('canvas');s.width=s.height=n;const sg=s.getContext('2d');for(let y=0;y<n;y++)for(let x=0;x<n;x++){sg.fillStyle=`rgba(${col},${(r()*alpha).toFixed(3)})`;sg.fillRect(x,y,1,1)}g.imageSmoothingEnabled=true;g.drawImage(s,0,0,w,h)};
const grimeFloor=l=>cvs(512,512,(g,w,h)=>{const r=rnd0(31+l);
    noiseLayer(g,w,h,r,24,l===1?.2:.3,'25,18,10');noiseLayer(g,w,h,r,6,l===1?.16:.26,'25,18,10'); // неравномерная грязь крупно и мелко
    for(const [x0,y0,x1,y1] of [[0,0,90,0],[w,0,w-90,0],[0,0,0,90],[0,h,0,h-90]]){const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,`rgba(20,14,8,${l===1?.4:.6})`);q.addColorStop(1,'rgba(20,14,8,0)');g.fillStyle=q;g.fillRect(0,0,w,h)} // грязь у стен
    for(let i=0;i<(l===1?30:80);i++){g.fillStyle=`rgba(235,235,235,${.08+r()*.12})`;g.fillRect(r()*w,r()*h,2+r()*14,1)} // царапины
    for(let i=0;i<(l===1?80:160);i++){g.fillStyle=`rgba(190,180,160,${.1+r()*.15})`;g.fillRect(r()*w,r()*h,1+r()*1.5,1+r()*1.5)}}); // пыль
const mirTex=l=>cvs(512,284,(g,w,h)=>{const r=rnd0(51+l);
    if(l===1){for(let i=0;i<9;i++){const x=r()*w,y=r()*h,rad=30+r()*60,q=g.createRadialGradient(x,y,0,x,y,rad);q.addColorStop(0,'rgba(40,35,30,.3)');q.addColorStop(1,'rgba(40,35,30,0)');g.fillStyle=q;g.fillRect(x-rad,y-rad,rad*2,rad*2)}return}
    const cx=w*.62,cy=h*.4;g.fillStyle='rgba(15,12,10,.85)';g.beginPath();g.moveTo(w,0);g.lineTo(w*.8,0);g.lineTo(w,h*.35);g.closePath();g.fill(); // выбитый угол
    g.lineCap='round';g.lineJoin='round';for(let i=0;i<10;i++){let x=cx,y=cy,a=i/10*6.28+r()*.3;g.beginPath();g.moveTo(x,y);for(let k=0;k<7+r()*6;k++){a+=(r()-.5)*.6;x+=Math.cos(a)*(14+r()*24);y+=Math.sin(a)*(14+r()*24);g.lineTo(x,y)}g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=3.5;g.stroke();g.strokeStyle='rgba(240,245,255,.85)';g.lineWidth=1.6;g.stroke()}});
const GW={},GF={},GM={},get=(c,f,l)=>c[l]||(c[l]=f(l));
/* ---- декали и сломанные детали ---- */
const dm0={transparent:true,depthWrite:false,roughness:.9,metalness:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2},dWallM=mat(dm0),dFloorM=mat(dm0),dMirM=mat(dm0);
const dec=(w,h,m,x,y,z,rx,ry)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,0);o.visible=false;S.add(o);return o};
const decs=[dec(3,2.5,dWallM,0,1.25,1.499,0,Math.PI),dec(3,2.5,dWallM,-1.499,1.25,0,0,Math.PI/2),dec(3,2.5,dWallM,1.499,1.25,0,0,-Math.PI/2),dec(.9,2.5,dWallM,-1.05,1.25,-1.449,0,0),dec(.9,2.5,dWallM,1.05,1.25,-1.449,0,0),
dec(3,3,dFloorM,0,.003,0,-Math.PI/2,0),dec(1.8,1,dMirM,0,1.55,1.484,0,Math.PI)];
const mBlack=new THREE.MeshBasicMaterial({color:0x0a0a0a}),broken=[box(.9,.01,.9,mBlack,-.7,2.495,-.4),box(.9,.03,.9,mPlain,-.78,2.38,-.4)]; // дыра в потолке и свисающая плитка
broken[1].rotation.z=.5;
for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.5,6),mBlack);c.position.set(-.45+i*.08,2.25,-.25+i*.07);c.rotation.z=.12*(i-1);S.add(c);broken.push(c)} // провода
broken.forEach(m=>m.visible=false);
/* applyWear(l): l=0 новая, 1 грязноватая, 2 сломанная */
function applyWear(l){wearLvl=l;wearBase=[1,.9,.78][l];
    dWallM.map=l?get(GW,grimeWall,l):null;dFloorM.map=l?get(GF,grimeFloor,l):null;dMirM.map=l?get(GM,mirTex,l):null;[dWallM,dFloorM,dMirM].forEach(m=>m.needsUpdate=true);
    decs.forEach(d=>d.visible=l>0);broken.forEach(m=>m.visible=l>1);
    const tint=[0xffffff,0xd9cfbd,0xb3a794][l];[mWall,mPlain,mDoor,mFloor].forEach(m=>m.color.setHex(tint));
    lK=-1;pk='';wk='';try{disp(step,'')}catch(_){}try{updUI()}catch(_){}}
    /* мигание света в кабине (вызывает loop): на уровне 2 чаще и сильнее */
    function wearTick(now){if(wearLvl<1||flick||fall||crash||pz<-1.45){wearDip=1;if(now>wearNext)wearNext=now+1500;return}
    if(wearDip<1){if(now>wearUntil)wearDip=1}else if(now>wearNext){wearDip=.3;wearUntil=now+70+Math.random()*(wearLvl>1?170:80);wearNext=now+(wearLvl>1?2200+Math.random()*4800:7000+Math.random()*9000)}}
