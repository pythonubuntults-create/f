/* js/panels.js - Табло этажа, знак, панель кнопок, экран на стене кабины */
/* табло, панель, знак */
const DS=live(512,184),PN=live(512,1120),SG=live(512,512); // в 2 раза больше пикселей, рисуем с масштабом 2 (setTransform)
const dm=new THREE.MeshBasicMaterial({map:DS.t}),pm=new THREE.MeshBasicMaterial({map:PN.t}),sm=new THREE.MeshBasicMaterial({map:SG.t});
const dp=new THREE.Mesh(new THREE.PlaneGeometry(.5,.18),dm);dp.position.set(0,2.3,-1.44);S.add(dp);
const pp=new THREE.Mesh(new THREE.PlaneGeometry(.5,1.1),pm);pp.position.set(1.49,1.3,-.8);pp.rotation.y=-Math.PI/2;S.add(pp);
function disp(t,a){const g=DS.g;g.setTransform(2,0,0,2,0,0);g.fillStyle='#050505';g.fillRect(0,0,256,92);g.fillStyle='#ff5a2a';g.shadowColor='#ff3a00';g.shadowBlur=14;g.font='bold 62px system-ui,monospace';g.textAlign='center';g.textBaseline='middle';g.fillText((a||'')+' '+t,128,48);g.shadowBlur=0;if(wearLvl){const r=rnd0(5);for(let i=0;i<8;i++){const x=r()*256,y=r()*92,rad=12+r()*26,q=g.createRadialGradient(x,y,0,x,y,rad);q.addColorStop(0,'rgba(60,40,20,.28)');q.addColorStop(1,'rgba(60,40,20,0)');g.fillStyle=q;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
if(wearLvl>1){g.fillStyle='#050505';g.fillRect(100,0,5,92);g.fillRect(0,64,256,3)}}DS.t.needsUpdate=true}
function sign(n){const g=SG.g;g.setTransform(2,0,0,2,0,0);g.fillStyle='#1d4d3c';g.fillRect(0,0,256,256);g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(10,10,236,236);g.fillStyle='#fff';g.font='bold 170px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(n,128,136);SG.t.needsUpdate=true}
let pk='';function drawPanel(sel){const off=!(st==='play'||st==='busy'||st==='over'||st==='exit'),k=sel+':'+step+':'+st+':'+wearLvl;if(k===pk)return;pk=k;const g=PN.g;g.setTransform(2,0,0,2,0,0);g.fillStyle='#3b4048';g.fillRect(0,0,256,560);g.strokeStyle='#14171c';g.lineWidth=8;g.strokeRect(4,4,248,552);g.textAlign='center';g.textBaseline='middle';g.font='bold 34px system-ui';
    for(let f=1;f<=N;f++){const x=84+((f-1)%2)*88,y=480-Math.floor((f-1)/2)*92,t=!off&&f===step+1&&(st==='play'||st==='busy');g.beginPath();g.arc(x,y,32,0,7);g.fillStyle=t&&sel===2?'#ffb43a':t&&sel===1?'#5a4318':'#1d2026';g.fill();g.lineWidth=5;g.strokeStyle=t?(sel===2?'#fff2c4':sel===1?'#ffffff':'#ffb43a'):off?'#4a4f58':'#7b828d';g.stroke();g.fillStyle=t&&sel===2?'#3a2200':off?'#5d636d':f<=step?'#4cd98f':'#e6e9ee';g.fillText(f,x,y+2)}
    if(wearLvl){const r=rnd0(77);for(let i=0;i<(wearLvl===1?10:22);i++){const x=r()*256,y=r()*560,rad=10+r()*30,q=g.createRadialGradient(x,y,0,x,y,rad);q.addColorStop(0,`rgba(40,28,14,${.18+r()*.2})`);q.addColorStop(1,'rgba(40,28,14,0)');g.fillStyle=q;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
    if(wearLvl>1)[4,7].forEach(f=>{if(f===step+1&&(st==='play'||st==='busy'))return;const x=84+((f-1)%2)*88,y=480-Math.floor((f-1)/2)*92;g.fillStyle='rgba(10,8,8,.72)';g.beginPath();g.arc(x,y,31,0,7);g.fill();g.strokeStyle='rgba(120,60,40,.8)';g.lineWidth=3;g.beginPath();g.moveTo(x-18,y-22);g.lineTo(x+2,y+4);g.lineTo(x+16,y+24);g.stroke()})} // сгоревшие кнопки
    const on=st==='play'; // лампа: зелёная, только когда двери открыты и можно выбирать этаж
    g.fillStyle=on?'#35e07f':'#d8323a';g.shadowColor=on?'#2bff8a':'#ff2a2a';g.shadowBlur=on?22:10;g.beginPath();g.arc(128,44,18,0,7);g.fill();g.shadowBlur=0;PN.t.needsUpdate=true}
    /* экран на стене рядом с панелью кнопок */
    const WS=live(1280,800),wm=new THREE.MeshBasicMaterial({map:WS.t}),mFrame=mat({color:0x12151a,metalness:.6,roughness:.45}),wOff=mat({color:0x06080c,metalness:.5,roughness:.12}); // wOff - выключенный экран
    box(.04,.9,1.4,mFrame,1.48,1.6,.2);
    const wp=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.8125),wm);wp.position.set(1.455,1.6,.2);wp.rotation.y=-Math.PI/2;S.add(wp);
    /* табло с трещинами: появляется при обрыве, когда загораются красные фонари */
    const crackTex=()=>cvs(640,400,(g,W,H)=>{g.fillStyle='#04060a';g.fillRect(0,0,W,H);
        const q=g.createLinearGradient(0,0,W,H);q.addColorStop(0,'rgba(255,255,255,.07)');q.addColorStop(.45,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(255,255,255,.04)');g.fillStyle=q;g.fillRect(0,0,W,H);
        g.lineCap='round';g.lineJoin='round';
        const seg=(x1,y1,x2,y2,w)=>{g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=w+2;g.beginPath();g.moveTo(x1+1,y1+1);g.lineTo(x2+1,y2+1);g.stroke();g.strokeStyle='rgba(215,230,245,.85)';g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
        const crack=(x,y,a,n,w)=>{for(let i=0;i<n&&x>0&&x<W&&y>0&&y<H;i++){const l=12+Math.random()*22,na=a+(Math.random()-.5)*.5,nx=x+Math.cos(na)*l,ny=y+Math.sin(na)*l;seg(x,y,nx,ny,w);if(Math.random()<.16&&w>.8)crack(nx,ny,na+(Math.random()<.5?-1:1)*(.5+Math.random()*.7),Math.floor(n*.35),w*.65);x=nx;y=ny;a=na}};
        const cx=W*.42,cy=H*.46,K=11;for(let i=0;i<K;i++)crack(cx,cy,i/K*Math.PI*2+Math.random()*.3,16+Math.random()*14|0,2.2);
        for(const r of[34,70,115,170])for(let i=0;i<K;i++)if(Math.random()<.7){const a0=i/K*Math.PI*2,a1=(i+1)/K*Math.PI*2;g.strokeStyle='rgba(215,230,245,.5)';g.lineWidth=1;g.beginPath();g.moveTo(cx+Math.cos(a0)*r*(1+Math.random()*.1),cy+Math.sin(a0)*r*.9);g.lineTo(cx+Math.cos(a1)*r*(1+Math.random()*.1),cy+Math.sin(a1)*r*.9);g.stroke()}});
    const wCrack=mat({map:crackTex(),metalness:.3,roughness:.22});
    function wallBreak(){wallDead=true;wp.material=wCrack}
    let wk='';
    function ff(g,t,w,sz,mx){while(sz>10){g.font=w+' '+sz+'px system-ui';if(g.measureText(t).width<=mx)return;sz-=2}}
    function drawWall(){const k=bet+':'+step+':'+practice+':'+wearLvl;if(k===wk)return;wk=k;const g=WS.g,cur=bet*M[step],nx=step<N?bet*M[step+1]:0;
        g.save();g.scale(2,2);g.textBaseline='middle';g.fillStyle=BG0;g.fillRect(0,0,640,400); // табло в стиле макета: палитра, карточки, без рамок
        g.textAlign='left';g.font='500 20px '+SANS;g.fillStyle=MUT;const lab=practice?'Обучение':'Ставка';g.fillText(lab,24,34);const w=g.measureText(lab).width;g.font='700 32px '+SANS;g.fillStyle=INK;g.fillText(fmt(bet),24+w+12,34);
        g.textAlign='right';g.fillText('Этаж '+step+'/'+N,616,34);
        g.textAlign='left';g.font='500 17px '+SANS;g.fillStyle=MUT;g.fillText('Текущий выигрыш',24,88);g.fillText('Следующий этаж',336,88);
        let t=step?fmt(cur):'-';g.fillStyle=step?OK:'#4a5059';ff(g,t,'700',50,285);g.fillText(t,24,126);
        t=step<N?fmt(nx):'Макс';g.fillStyle=INK;ff(g,t,'700',50,270);g.fillText(t,336,126);
        const cw=(592-40)/5,ch=92,gp=10;
        for(let f=1;f<=N;f++){const c=(f-1)%5,r=(f-1)/5|0,x=24+c*(cw+gp),y=176+r*(ch+gp),done=f<=step,nxt=f===step+1;
            rr(g,x,y,cw,ch,12);g.fillStyle=done?'#13271f':CARD;g.fill();if(nxt){rr(g,x+1,y+1,cw-2,ch-2,11);g.strokeStyle=INK;g.lineWidth=2;g.stroke()}
            g.textAlign='left';g.font='500 14px '+SANS;g.fillStyle=MUT;g.fillText(f,x+14,y+19);
            const xs='x'+M[f].toFixed(2);g.fillStyle=done?OK:INK;ff(g,xs,'700',24,cw-20);g.fillText(xs,x+14,y+46);
            const am=fmt(bet*M[f]);g.fillStyle=done?'#8fcfb0':MUT;ff(g,am,'500',17,cw-24);g.fillText(am,x+14,y+72)}
            if(wearLvl){const r=rnd0(91);g.lineCap='round';for(let i=0;i<(wearLvl===1?8:20);i++){const x=r()*640,y=r()*400,a=r()*6.28,l=10+r()*50;g.strokeStyle=`rgba(255,255,255,${.06+r()*.1})`;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
            for(let i=0;i<(wearLvl===1?5:9);i++){const x=r()*640,y=r()*400,rad=20+r()*50,q=g.createRadialGradient(x,y,0,x,y,rad);q.addColorStop(0,'rgba(30,24,16,.28)');q.addColorStop(1,'rgba(30,24,16,0)');g.fillStyle=q;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
            if(wearLvl>1){g.strokeStyle='rgba(235,242,250,.85)';g.lineWidth=1.6;g.lineJoin='round';[[570,0,520,60,490,70,440,150],[520,60,560,110,555,170],[490,70,430,60,380,95]].forEach(p=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()});g.fillStyle='#000';g.fillRect(250,0,3,400);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(0,250,640,2)}} // царапины, пятна, трещина и битые пиксели
            g.restore();WS.t.needsUpdate=true}
