/* js/panels.js - Табло этажа, знак, панель кнопок, экран на стене кабины */
/* табло, панель, знак */
const DS=live(256,92),PN=live(256,560),SG=live(256,256);
const dm=new THREE.MeshBasicMaterial({map:DS.t}),pm=new THREE.MeshBasicMaterial({map:PN.t}),sm=new THREE.MeshBasicMaterial({map:SG.t});
const dp=new THREE.Mesh(new THREE.PlaneGeometry(.5,.18),dm);dp.position.set(0,2.3,-1.44);S.add(dp);
const pp=new THREE.Mesh(new THREE.PlaneGeometry(.5,1.1),pm);pp.position.set(1.49,1.3,-.8);pp.rotation.y=-Math.PI/2;S.add(pp);
function disp(t,a){const g=DS.g;g.fillStyle='#050505';g.fillRect(0,0,256,92);g.fillStyle='#ff5a2a';g.shadowColor='#ff3a00';g.shadowBlur=14;g.font='bold 62px system-ui,monospace';g.textAlign='center';g.textBaseline='middle';g.fillText((a||'')+' '+t,128,48);g.shadowBlur=0;DS.t.needsUpdate=true}
function sign(n){const g=SG.g;g.fillStyle='#1d4d3c';g.fillRect(0,0,256,256);g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(10,10,236,236);g.fillStyle='#fff';g.font='bold 170px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(n,128,136);SG.t.needsUpdate=true}
let pk='';function drawPanel(sel){const off=!(st==='play'||st==='busy'||st==='over'||st==='exit'),k=sel+':'+step+':'+st;if(k===pk)return;pk=k;const g=PN.g;g.fillStyle='#3b4048';g.fillRect(0,0,256,560);g.strokeStyle='#14171c';g.lineWidth=8;g.strokeRect(4,4,248,552);g.textAlign='center';g.textBaseline='middle';g.font='bold 34px system-ui';
    for(let f=1;f<=N;f++){const x=84+((f-1)%2)*88,y=480-Math.floor((f-1)/2)*92,t=!off&&f===step+1&&(st==='play'||st==='busy');g.beginPath();g.arc(x,y,32,0,7);g.fillStyle=t&&sel===2?'#ffb43a':t&&sel===1?'#5a4318':'#1d2026';g.fill();g.lineWidth=5;g.strokeStyle=t?(sel===2?'#fff2c4':sel===1?'#ffffff':'#ffb43a'):off?'#4a4f58':'#7b828d';g.stroke();g.fillStyle=t&&sel===2?'#3a2200':off?'#5d636d':f<=step?'#4cd98f':'#e6e9ee';g.fillText(f,x,y+2)}
    const on=st==='play'; // лампа: зелёная, только когда двери открыты и можно выбирать этаж
    g.fillStyle=on?'#35e07f':'#d8323a';g.shadowColor=on?'#2bff8a':'#ff2a2a';g.shadowBlur=on?22:10;g.beginPath();g.arc(128,44,18,0,7);g.fill();g.shadowBlur=0;PN.t.needsUpdate=true}
    /* экран на стене рядом с панелью кнопок */
    const WS=live(640,400),wm=new THREE.MeshBasicMaterial({map:WS.t}),mFrame=mat({color:0x12151a,metalness:.6,roughness:.45}),wOff=mat({color:0x06080c,metalness:.5,roughness:.12}); // wOff - выключенный экран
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
    function drawWall(){const k=bet+':'+step+':'+practice;if(k===wk)return;wk=k;const g=WS.g,W=640,H=400,cur=bet*M[step],nx=step<N?bet*M[step+1]:0;
        g.fillStyle='#04070b';g.fillRect(0,0,W,H);g.strokeStyle='#6b5520';g.lineWidth=4;g.strokeRect(2,2,W-4,H-4);g.textBaseline='middle';
        g.textAlign='left';g.font='600 24px system-ui';g.fillStyle='#8fa0b5';const lab=practice?'ОБУЧЕНИЕ':'СТАВКА';g.fillText(lab,24,34);const w=g.measureText(lab).width;g.font='bold 34px system-ui';g.fillStyle='#fff';g.fillText(fmt(bet),24+w+14,34);
        g.textAlign='right';g.fillText('ЭТАЖ '+step+'/'+N,W-24,34);
        g.fillStyle='#1c2430';g.fillRect(24,60,W-48,2);
        g.textAlign='left';g.font='600 20px system-ui';g.fillStyle='#8fa0b5';g.fillText('ТЕКУЩИЙ ВЫИГРЫШ',24,86);g.fillText('СЛЕДУЮЩИЙ ЭТАЖ',336,86);
        let t=step?fmt(cur):'-';g.fillStyle=step?'#4cff9a':'#3a4350';ff(g,t,'bold',54,285);g.fillText(t,24,138);
        t=step<N?fmt(nx):'МАКС';g.fillStyle='#ffc857';ff(g,t,'bold',54,270);g.fillText(t,336,138);
        g.fillStyle='#1c2430';g.fillRect(24,176,W-48,2);
        const cw=110,ch=92,gp=10;
        for(let f=1;f<=N;f++){const c=(f-1)%5,r=(f-1)/5|0,x=24+c*(cw+gp),y=192+r*(ch+gp),done=f<=step,nxt=f===step+1;
            g.fillStyle=done?'#0f3324':nxt?'#3d2c0c':'#10151c';g.fillRect(x,y,cw,ch);g.lineWidth=nxt?4:2;g.strokeStyle=nxt?'#ffc857':done?'#2a8a5c':'#26303c';g.strokeRect(x+1,y+1,cw-2,ch-2);
            g.textAlign='center';g.font='600 17px system-ui';g.fillStyle='#8fa0b5';g.fillText(f,x+cw/2,y+17);
            g.font='bold 24px system-ui';g.fillStyle=done?'#4cff9a':nxt?'#ffc857':'#d4dbe5';g.fillText('x'+M[f].toFixed(2),x+cw/2,y+44);
            const am=fmt(bet*M[f]);g.fillStyle=done?'#9be8c0':nxt?'#ffe0a0':'#8fa0b5';ff(g,am,'bold',22,cw-12);g.fillText(am,x+cw/2,y+73)}
            WS.t.needsUpdate=true}
