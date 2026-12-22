/* js/loop.js - Главный цикл loop(): движение, прицел, двери, свет, пыль, камера, рендер */
/* ---- цикл ---- */
let last=performance.now(),lastH=0,lobT=0;
function loop(now){requestAnimationFrame(loop);const raw=(now-last)/1000,dt=Math.min(.05,raw);last=now;let bob=0;fA+=raw;fN++;if(fA>1.5){const f=fN/fA;if(now>4000&&raw<.5){if(f<30&&pr>1){pr=Math.max(1,pr-.25);R.setPixelRatio(pr);fit()}else if(f>50&&pr<prMax){pr=Math.min(prMax,pr+.25);R.setPixelRatio(pr);fit()}}fA=fN=0}
if((st==='play'||st==='busy'||st==='lobby')&&!fall&&!crash){let ix=jx+(K.d?1:0)-(K.a?1:0),iy=jy+(K.s?1:0)-(K.w?1:0);const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}
const c=Math.cos(yaw),s=Math.sin(yaw),op=doorP>.85&&st!=='busy',ok=(x,z)=>(Math.abs(x)<=1.25&&z>=-1.25&&z<=1.25)||(op&&Math.abs(x)<=.5&&z<-1.25&&z>=-1.7)||(Math.abs(x)<=1.8&&z<-1.7&&z>=-8.2);
const nx=px+(ix*c+iy*s)*1.8*dt,nz=pz+(-ix*s+iy*c)*1.8*dt;if(ok(nx,pz))px=nx;if(ok(px,nz))pz=nz;if(l>.08)bob=Math.abs(Math.sin(now/170))*.025}
if(st==='lobby'){const b=lobAim(),a=b?b.id:'';if(a!==lobHov){lobHov=a;lobLab=b?b.lab:'';if(a&&now-lastAimH>400){lastAimH=now;hap('light')}drawLobby();updUI()}}
if(st==='lobby'&&lobMore&&now-lobT>28){lobT=now;tk='';drawLobby()} // анимация терминала ~30 к/с
if(st==='play'){const a=aim();if(a!==canP){canP=a;if(a&&now-lastAimH>400){lastAimH=now;hap('light')}updUI()}}
const ht=hintText();if(ht!==lastHint){lastHint=ht;$('hint').textContent=ht;$('hint').classList.toggle('hide',!ht)}
const sa=st==='play'&&!canP;if(sa!==arShow){arShow=sa;if(sa)arFresh=true;$('arrow').classList.toggle('hide',!sa)}
if(sa){const[tx,tz]=arrowTarget(),dx=tx-px,dz=tz-pz;if(Math.hypot(dx,dz)>.12){const ang=Math.atan2(dx*Math.cos(yaw)-dz*Math.sin(yaw),-dx*Math.sin(yaw)-dz*Math.cos(yaw));
    if(arFresh){arAng=ang;arFresh=false}else{let d=ang-arAng;d=Math.atan2(Math.sin(d),Math.cos(d));arAng+=d*Math.min(1,dt*10)}
    if(Math.abs(arAng-lastAng)>.01){lastAng=arAng;$('arrow').style.transform=`rotate(${arAng}rad)`}}}
    yaw+=((K.arrowleft?1:0)-(K.arrowright?1:0))*1.8*dt;pitch=clamp(pitch+((K.arrowup?1:0)-(K.arrowdown?1:0))*1.5*dt,-1.2,1.2);
    doorP+=Math.sign(doorT-doorP)*Math.min(Math.abs(doorT-doorP),dt*doorSpd);dL.position.x=-(.3+.6*doorP);dR.position.x=.3+.6*doorP;
    if(flick)lightK=Math.random()<.45?.08:1;
    wearTick(now);const lkE=lightK*wearDip*wearBase;if(lkE!==lK){lK=lkE;lamp.intensity=1.5*lK;lampM.color.setScalar(.12+.88*lK);pm.color.setScalar(.2+.8*lK);dm.color.setScalar(.2+.8*lK);wm.color.setScalar(.2+.8*lK);ML.forEach(m=>m.envMapIntensity=.08+.92*lK)}
    if(dustK>.005||dustT){dustK+=(dustT-dustK)*Math.min(1,dt*2.5);dMat.opacity=dustK*.75;S.fog.density=dustK*.38;
        if(dustK>.01){const dm2=Math.max(0,1-dt*.9);for(let i=0;i<DN;i++){const j=i*3;dPos[j]+=dVel[j]*dt;dPos[j+1]+=dVel[j+1]*dt;dPos[j+2]+=dVel[j+2]*dt;dVel[j]=dVel[j]*dm2+(Math.random()-.5)*.6*dt;dVel[j+2]=dVel[j+2]*dm2+(Math.random()-.5)*.6*dt;if(dPos[j+1]>2.6)dPos[j+1]-=2.6}dGeo.attributes.position.needsUpdate=true}
        dust.visible=dustK>.01}
        if((ride||fall)&&now-lastH>(fall?220:500)){lastH=now;hap(fall?'rigid':'soft')}
        camH+=((crash?.4:1.65)-camH)*Math.min(1,dt*5);roll+=((crash?.9:0)-roll)*Math.min(1,dt*4);const sh=shake*.06;
        C.position.set(px+(Math.random()-.5)*sh+Math.sin(now/230)*.004*ride,camH+bob+(Math.random()-.5)*sh,pz);C.rotation.set(pitch,yaw,roll+(Math.random()-.5)*shake*.02);avaPlace();R.render(S,C)}
