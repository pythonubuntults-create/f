/* js/panels.js — Табло этажа, знак, панель кнопок, экран на стене кабины */
/* табло, панель, знак */
const DS=live(256,92),PN=live(256,560),SG=live(256,256);
const dm=new THREE.MeshBasicMaterial({map:DS.t}),pm=new THREE.MeshBasicMaterial({map:PN.t}),sm=new THREE.MeshBasicMaterial({map:SG.t});
const dp=new THREE.Mesh(new THREE.PlaneGeometry(.5,.18),dm);dp.position.set(0,2.3,-1.44);S.add(dp);
const pp=new THREE.Mesh(new THREE.PlaneGeometry(.5,1.1),pm);pp.position.set(1.49,1.3,-.8);pp.rotation.y=-Math.PI/2;S.add(pp);
function disp(t,a){const g=DS.g;g.fillStyle='#050505';g.fillRect(0,0,256,92);g.fillStyle='#ff5a2a';g.shadowColor='#ff3a00';g.shadowBlur=14;g.font='bold 62px system-ui,monospace';g.textAlign='center';g.textBaseline='middle';g.fillText((a||'')+' '+t,128,48);g.shadowBlur=0;DS.t.needsUpdate=true}
function sign(n){const g=SG.g;g.fillStyle='#1d4d3c';g.fillRect(0,0,256,256);g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(10,10,236,236);g.fillStyle='#fff';g.font='bold 170px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(n,128,136);SG.t.needsUpdate=true}
let pk='';function drawPanel(sel){const off=!(st==='play'||st==='busy'||st==='over'),k=sel+':'+step+':'+st;if(k===pk)return;pk=k;const g=PN.g;g.fillStyle='#3b4048';g.fillRect(0,0,256,560);g.strokeStyle='#14171c';g.lineWidth=8;g.strokeRect(4,4,248,552);g.textAlign='center';g.textBaseline='middle';g.font='bold 34px system-ui';
    for(let f=1;f<=N;f++){const x=84+((f-1)%2)*88,y=480-Math.floor((f-1)/2)*92,t=!off&&f===step+1&&(st==='play'||st==='busy');g.beginPath();g.arc(x,y,32,0,7);g.fillStyle=t&&sel===2?'#ffb43a':t&&sel===1?'#5a4318':'#1d2026';g.fill();g.lineWidth=5;g.strokeStyle=t?(sel===2?'#fff2c4':sel===1?'#ffffff':'#ffb43a'):off?'#4a4f58':'#7b828d';g.stroke();g.fillStyle=t&&sel===2?'#3a2200':off?'#5d636d':f<=step?'#4cd98f':'#e6e9ee';g.fillText(f,x,y+2)}
    const on=st==='play'; // лампа: зелёная, только когда двери открыты и можно выбирать этаж
    g.fillStyle=on?'#35e07f':'#d8323a';g.shadowColor=on?'#2bff8a':'#ff2a2a';g.shadowBlur=on?22:10;g.beginPath();g.arc(128,44,18,0,7);g.fill();g.shadowBlur=0;PN.t.needsUpdate=true}
    /* экран на стене рядом с панелью кнопок */
    const WS=live(640,400),wm=new THREE.MeshBasicMaterial({map:WS.t}),mFrame=mat({color:0x12151a,metalness:.6,roughness:.45}),wOff=mat({color:0x06080c,metalness:.5,roughness:.12}); // wOff — выключенный экран
    box(.04,.9,1.4,mFrame,1.48,1.6,.2);
    const wp=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.8125),wm);wp.position.set(1.455,1.6,.2);wp.rotation.y=-Math.PI/2;S.add(wp);
    let wk='';
    function ff(g,t,w,sz,mx){while(sz>10){g.font=w+' '+sz+'px system-ui';if(g.measureText(t).width<=mx)return;sz-=2}}
    function drawWall(){const k=bet+':'+step+':'+practice;if(k===wk)return;wk=k;const g=WS.g,W=640,H=400,cur=bet*M[step],nx=step<N?bet*M[step+1]:0;
        g.fillStyle='#04070b';g.fillRect(0,0,W,H);g.strokeStyle='#6b5520';g.lineWidth=4;g.strokeRect(2,2,W-4,H-4);g.textBaseline='middle';
        g.textAlign='left';g.font='600 24px system-ui';g.fillStyle='#8fa0b5';const lab=practice?'ОБУЧЕНИЕ':'СТАВКА';g.fillText(lab,24,34);const w=g.measureText(lab).width;g.font='bold 34px system-ui';g.fillStyle='#fff';g.fillText(fmt(bet),24+w+14,34);
        g.textAlign='right';g.fillText('ЭТАЖ '+step+'/'+N,W-24,34);
        g.fillStyle='#1c2430';g.fillRect(24,60,W-48,2);
        g.textAlign='left';g.font='600 20px system-ui';g.fillStyle='#8fa0b5';g.fillText('ТЕКУЩИЙ ВЫИГРЫШ',24,86);g.fillText('СЛЕДУЮЩИЙ ЭТАЖ',336,86);
        let t=step?fmt(cur):'—';g.fillStyle=step?'#4cff9a':'#3a4350';ff(g,t,'bold',54,285);g.fillText(t,24,138);
        t=step<N?fmt(nx):'МАКС';g.fillStyle='#ffc857';ff(g,t,'bold',54,270);g.fillText(t,336,138);
        g.fillStyle='#1c2430';g.fillRect(24,176,W-48,2);
        const cw=110,ch=92,gp=10;
        for(let f=1;f<=N;f++){const c=(f-1)%5,r=(f-1)/5|0,x=24+c*(cw+gp),y=192+r*(ch+gp),done=f<=step,nxt=f===step+1;
            g.fillStyle=done?'#0f3324':nxt?'#3d2c0c':'#10151c';g.fillRect(x,y,cw,ch);g.lineWidth=nxt?4:2;g.strokeStyle=nxt?'#ffc857':done?'#2a8a5c':'#26303c';g.strokeRect(x+1,y+1,cw-2,ch-2);
            g.textAlign='center';g.font='600 17px system-ui';g.fillStyle='#8fa0b5';g.fillText(f,x+cw/2,y+17);
            g.font='bold 24px system-ui';g.fillStyle=done?'#4cff9a':nxt?'#ffc857':'#d4dbe5';g.fillText('x'+M[f].toFixed(2),x+cw/2,y+44);
            const am=fmt(bet*M[f]);g.fillStyle=done?'#9be8c0':nxt?'#ffe0a0':'#8fa0b5';ff(g,am,'bold',22,cw-12);g.fillText(am,x+cw/2,y+73)}
            WS.t.needsUpdate=true}
