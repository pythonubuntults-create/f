/* js/dust.js — Эффект обрыва: туман и частицы пыли */
/* пыль при обрыве: туман + частицы от стен */
S.fog=new THREE.FogExp2(0x4a382d,0);
const DN=450,dPos=new Float32Array(DN*3),dVel=new Float32Array(DN*3);
const dTex=cvs(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
const dGeo=new THREE.BufferGeometry();dGeo.setAttribute('position',new THREE.BufferAttribute(dPos,3));
const dMat=new THREE.PointsMaterial({map:dTex,color:0xa38c78,size:.45,transparent:true,opacity:0,depthWrite:false,fog:false});
const dust=new THREE.Points(dGeo,dMat);dust.frustumCulled=false;dust.visible=false;S.add(dust);
let dustK=0,dustT=0;
function dustBurst(){for(let i=0;i<DN;i++){const j=i*3,w=Math.random()*4|0,a=(Math.random()*2-1)*1.45,sp=.3+Math.random()*1.4;let x=a,z=a,vx=0,vz=0;
if(w===0){x=-1.45;vx=1}else if(w===1){x=1.45;vx=-1}else if(w===2){z=1.45;vz=-1}else{z=-1.45;vz=1}
dPos[j]=x;dPos[j+1]=Math.random()*2.5;dPos[j+2]=z;dVel[j]=vx*sp+(Math.random()-.5)*.4;dVel[j+1]=.4+Math.random()*1.6;dVel[j+2]=vz*sp+(Math.random()-.5)*.4}
dGeo.attributes.position.needsUpdate=true;dust.visible=true}
