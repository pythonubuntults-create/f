/* js/scene.js — three.js: рендерер, сцена, камера, текстуры, материалы, кабина лифта */
/* ---- сцена ---- */
const prMax=Math.min(devicePixelRatio||1,2);let pr=prMax,fA=0,fN=0,lK=-1,lastHint='',lastAng=9,arShow=null,lastAimH=0;
const R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});R.setPixelRatio(pr);R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
const AF=(()=>{try{return Math.min(8,R.capabilities.getMaxAnisotropy())}catch(_){return 4}})(); // анизотропия: экраны не мылятся под углом
const cv=R.domElement;$('app').prepend(cv);
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(72,2,.03,40);C.rotation.order='YXZ';S.background=new THREE.Color(0);
try{const e=new THREE.Scene(),bm=c=>new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide});e.add(new THREE.Mesh(new THREE.BoxGeometry(20,10,20),bm(0x3a414c)));
const l=new THREE.Mesh(new THREE.PlaneGeometry(8,8),new THREE.MeshBasicMaterial({color:0xffffff}));l.rotation.x=Math.PI/2;l.position.y=4.5;e.add(l);
S.environment=new THREE.PMREMGenerator(R).fromScene(e,.04).texture}catch(_){}
const live=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=AF;return{g:c.getContext('2d'),t}};
const cvs=(w,h,fn,rep)=>{const o=live(w,h);fn(o.g,w,h);if(rep){o.t.wrapS=o.t.wrapT=THREE.RepeatWrapping;o.t.repeat.set(rep[0],rep[1])}return o.t};
const brushed=(base,mode)=>cvs(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.fillStyle=Math.random()<.5?`rgba(255,255,255,${Math.random()*.07})`:`rgba(0,0,0,${Math.random()*.07})`;g.fillRect(Math.random()*w,Math.random()*h,1,30+Math.random()*220)}
if(mode===1)for(const x of[0,171,341]){g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x,0,3,h);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x+3,0,1,h)}
if(mode===2){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,0,8,h);g.fillRect(w-8,0,8,h)}});
const tile=(a,rep)=>cvs(512,512,(g,w,h)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){const v=a+((i+j)%2?14:0)+Math.random()*8|0;g.fillStyle=`rgb(${v},${v},${v+4})`;g.fillRect(i*64,j*64,64,64)}g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}},rep);
const ML=[],mat=o=>{const m=new THREE.MeshStandardMaterial(o);ML.push(m);return m};
const mWall=mat({map:brushed('#8d939b',1),metalness:.7,roughness:.38}),mPlain=mat({map:brushed('#9aa0a8',0),metalness:.75,roughness:.32}),mDoor=mat({map:brushed('#a8aeb6',2),metalness:.8,roughness:.3}),
mFloor=mat({map:tile(40,[1,1]),metalness:.2,roughness:.25}),mCeil=mat({color:0x70757e,metalness:.6,roughness:.5}),mRail=mat({color:0xdddddd,metalness:1,roughness:.18}),mMir=mat({color:0x8a95a5,metalness:1,roughness:.04}),
cWall=mat({color:0xd6cfc0,roughness:.9,metalness:0}),cFloor=mat({map:tile(110,[2,4]),roughness:.35,metalness:.1}),cCeil=mat({color:0xf0f0f0,roughness:.9,metalness:0});
const box=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);S.add(o);return o};
box(3.2,.1,3.2,mFloor,0,-.05,0);box(3.2,.1,3.2,mCeil,0,2.55,0);box(3.2,2.5,.1,mWall,0,1.25,1.55);box(.1,2.5,3.1,mWall,-1.55,1.25,-.025);box(.1,2.5,3.1,mWall,1.55,1.25,-.025);
box(.9,2.5,.1,mPlain,-1.05,1.25,-1.5);box(.9,2.5,.1,mPlain,1.05,1.25,-1.5);box(1.2,.4,.1,mPlain,0,2.3,-1.5);
const dL=box(.6,2.1,.05,mDoor,-.3,1.05,-1.57),dR=box(.6,2.1,.05,mDoor,.3,1.05,-1.57);
const lampM=new THREE.MeshBasicMaterial({color:0xfff4e0});box(1.6,.02,1.6,lampM,0,2.49,0);
const rail=(len,x,y,z,rx)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,len,12),mRail);o.position.set(x,y,z);o.rotation[rx?'x':'z']=Math.PI/2;S.add(o)};
rail(2.7,0,.95,1.46,0);rail(2.4,-1.46,.95,.1,1);rail(1.7,1.46,.95,.6,1);
const mir=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1),mMir);mir.position.set(0,1.55,1.49);mir.rotation.y=Math.PI;S.add(mir);
