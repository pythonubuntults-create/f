/* js/lobby.js — Терминал в коридоре (canvas): страницы home/bet/prof/wallet/ask, drawLobby */
/* ---- экран-терминал на стене коридора: только на 0 этаже, до начала раунда ---- */
const TW=1280,TH=800,TS=live(TW,TH),tmat=new THREE.MeshBasicMaterial({map:TS.t}),tOff=mat({color:0x040507,metalness:.4,roughness:.1}); // tOff — выключенный телевизор (в игре)
const tFrame=box(3.55,2.3,.05,mFrame,0,1.5,-8.545);
const tp=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.125),tmat);tp.position.set(0,1.5,-8.515);S.add(tp);
const tl=new THREE.PointLight(0xffd9a0,.9,7,2);tl.position.set(0,2.3,-7.2);S.add(tl);
const GOLD='#d9b45a',GOLD2='#f3dc8f',MUT='#8d8570',TXT='#f2efe6',DARK='#1c1405',WMIN=MINB.toFixed(2),SERIF="Georgia,'Times New Roman',serif",SANS='system-ui,-apple-system,Segoe UI,sans-serif';
let UIB=[],pg='home',lobHov='',lobLab='',lobMsg={t:'',c:GOLD2},betStr='10',walTab=0,walMeth=0,walNote='',walStr='',walBad=false,tk='';
const IMG={};['xrocket','cryptobot'].forEach(n=>{const i=new Image();i.onload=()=>{IMG[n]=i;tk='';try{drawLobby()}catch(_){}};i.src='img/'+n+'.jpg'});
const gold=(g,x0,x1)=>{const q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,'#9c7a2a');q.addColorStop(.5,'#f6e29a');q.addColorStop(1,'#b8892f');return q};
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function spt(g,t,x,y,sp2,al){const ch=[...String(t)],ws=ch.map(c=>g.measureText(c).width),w=ws.reduce((a,b)=>a+b,0)+sp2*(ch.length-1);let cx=al==='center'?x-w/2:al==='right'?x-w:x;const sa=g.textAlign;g.textAlign='left';ch.forEach((c,i)=>{g.fillText(c,cx,y);cx+=ws[i]+sp2});g.textAlign=sa}
function fitT(g,t,wt,sz,fam,mx){while(sz>12){g.font=wt+' '+sz+'px '+fam;if(g.measureText(t).width<=mx)return;sz-=2}}
function fline(g,y){const q=g.createLinearGradient(60,0,TW-60,0);q.addColorStop(0,'rgba(217,180,90,0)');q.addColorStop(.5,'rgba(217,180,90,.85)');q.addColorStop(1,'rgba(217,180,90,0)');g.fillStyle=q;g.fillRect(60,y,TW-120,2)}
function bgDraw(g){const r=g.createRadialGradient(TW/2,-120,80,TW/2,320,950);r.addColorStop(0,'#1d1708');r.addColorStop(.5,'#0a0a0e');r.addColorStop(1,'#050507');g.fillStyle=r;g.fillRect(0,0,TW,TH);
    g.strokeStyle=gold(g,0,TW);g.lineWidth=3;rr(g,12,12,TW-24,TH-24,22);g.stroke();g.strokeStyle='rgba(217,180,90,.25)';g.lineWidth=1;rr(g,24,24,TW-48,TH-48,16);g.stroke()}
    function btn(g,id,lab,x,y,w,h,o){o=o||{};const hv=!o.dis&&lobHov===id;if(!o.dis)UIB.push({id,lab,x,y,w,h});
    rr(g,x,y,w,h,o.r||20);
    if(o.gold){g.fillStyle=o.dis?'#3a3322':gold(g,x,x+w);g.shadowColor=GOLD;g.shadowBlur=o.dis?0:hv?38:14}
    else{const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,hv?'#2c2618':'#16181f');q.addColorStop(1,hv?'#1a160c':'#0b0c11');g.fillStyle=q;g.shadowColor=GOLD;g.shadowBlur=hv?26:0}
    g.fill();g.shadowBlur=0;g.lineWidth=hv?4:2;g.strokeStyle=o.gold?(hv?'#fff6d6':GOLD2):hv?GOLD2:'rgba(217,180,90,.35)';g.stroke();return hv}
    function hdr(g,title){btn(g,'back','Назад',58,44,210,68,{r:16});g.fillStyle=GOLD2;g.font='600 24px '+SANS;g.textAlign='center';spt(g,'‹  НАЗАД',163,79,4,'center');
    g.font='bold 52px '+SERIF;g.fillStyle=gold(g,440,840);spt(g,title,TW/2,78,10,'center');
    rr(g,1000,48,222,64,16);g.fillStyle='rgba(255,255,255,.04)';g.fill();g.strokeStyle='rgba(217,180,90,.35)';g.lineWidth=2;g.stroke();
    g.textAlign='left';g.font='600 14px '+SANS;g.fillStyle=MUT;spt(g,'БАЛАНС',1022,68,3,'left');fitT(g,fmt(bal),'bold',30,SANS,180);g.fillStyle=TXT;g.fillText(fmt(bal),1022,94);fline(g,138)}
    const betVal=()=>{const v=Math.round(parseFloat(betStr)*100)/100;return isFinite(v)?v:0};
    const betErr=v=>bal<MINB?'Баланс пуст':!(v>=MINB)?'Минимальная ставка '+fmt(MINB):v>bal?'Недостаточно средств':'';
    function ic(g,id,cx,cy){g.strokeStyle=GOLD;g.fillStyle=GOLD;g.lineWidth=5;g.lineCap='round';
        if(id==='prof'){g.beginPath();g.arc(cx,cy-18,22,0,7);g.stroke();g.beginPath();g.arc(cx,cy+54,46,Math.PI,0);g.stroke()}
        else if(id==='tut'){g.beginPath();g.arc(cx,cy,46,0,7);g.stroke();g.font='bold 56px '+SERIF;g.textAlign='center';g.fillText('?',cx,cy+4)}
        else{rr(g,cx-54,cy-34,108,76,14);g.stroke();g.beginPath();g.moveTo(cx-54,cy-12);g.lineTo(cx+54,cy-12);g.stroke();g.beginPath();g.arc(cx+30,cy+14,8,0,7);g.fill()}g.lineCap='butt'}
        function pHome(g){g.textAlign='left';g.font='bold 76px '+SERIF;g.fillStyle=gold(g,60,420);spt(g,'ЛИФТ',70,90,14,'left');
            rr(g,860,46,350,88,18);g.fillStyle='rgba(255,255,255,.04)';g.fill();g.strokeStyle='rgba(217,180,90,.35)';g.lineWidth=2;g.stroke();
            g.font='600 17px '+SANS;g.fillStyle=MUT;spt(g,'БАЛАНС',886,72,4,'left');fitT(g,fmt(bal),'bold',42,SANS,300);g.fillStyle=TXT;g.fillText(fmt(bal),886,108);
            fline(g,164);
            if(lobMsg.t){g.textAlign='center';g.font='600 30px '+SANS;g.fillStyle=lobMsg.c;g.fillText(lobMsg.t,TW/2,203)}
            btn(g,'play','Играть',70,240,1140,160,{gold:1,r:28});g.fillStyle=DARK;g.font='bold 70px '+SERIF;spt(g,'ИГРАТЬ',TW/2,309,12,'center');g.font='600 25px '+SANS;g.fillStyle='rgba(28,20,5,.75)';g.textAlign='center';g.fillText('Ставка '+fmt(bet),TW/2,372);
            [['prof','ПРОФИЛЬ','Статистика','Профиль'],['tut','ОБУЧЕНИЕ','Тренировка без ставки','Обучение'],['cash','КАССА','Пополнение и вывод','Касса']].forEach((c,i)=>{const x=70+i*390,y=440,w=360,h=290,cx=x+w/2,hv=btn(g,c[0],c[3],x,y,w,h,{r:24});
            ic(g,c[0],cx,y+108);g.textAlign='center';g.fillStyle=hv?'#fff6d6':TXT;g.font='bold 32px '+SANS;spt(g,c[1],cx,y+204,5,'center');g.font='500 21px '+SANS;g.fillStyle=MUT;g.fillText(c[2],cx,y+247);
            if(c[0]==='cash'){rr(g,x+w-100,y+20,76,32,16);g.strokeStyle=GOLD;g.lineWidth=2;g.stroke();g.fillStyle=GOLD;g.font='bold 16px '+SANS;spt(g,'BETA',x+w-62,y+37,3,'center')}})}
            function pBet(g){hdr(g,'СТАВКА');const v=betVal(),err=betErr(v);
                rr(g,60,172,580,134,20);g.fillStyle='rgba(255,255,255,.04)';g.fill();g.strokeStyle='rgba(217,180,90,.5)';g.lineWidth=2;g.stroke();
                g.textAlign='left';g.font='600 17px '+SANS;g.fillStyle=MUT;spt(g,'СУММА СТАВКИ',88,200,4,'left');
                const t='$'+(betStr||'0');g.fillStyle=TXT;fitT(g,t,'bold',74,SERIF,520);g.textAlign='left';g.fillText(t,88,264);
                g.font='500 22px '+SANS;g.textAlign='left';g.fillStyle=err?'#ff7a7a':MUT;g.fillText(err||('Максимальный выигрыш до '+fmt(v*M[N])),62,338);
                [MINB,1,5,10,25,100,'max'].forEach((c,i)=>{const x=60+i*84,sel=c==='max'?(v===bal&&v>=MINB):v===c,hv=btn(g,'ch'+c,c==='max'?'Макс':'$'+c,x,372,76,68,{r:16});
                if(sel){rr(g,x,372,76,68,16);g.strokeStyle=GOLD2;g.lineWidth=4;g.stroke()}
                g.font='bold 22px '+SANS;g.textAlign='center';g.fillStyle=sel||hv?GOLD2:TXT;g.fillText(c==='max'?'MAX':'$'+c,x+38,407)});
                if(bal<MINB){btn(g,'refill','Пополнить баланс',60,480,580,140,{gold:1,r:24});g.fillStyle=DARK;g.font='bold 40px '+SERIF;spt(g,'ПОПОЛНИТЬ БАЛАНС',350,538,4,'center');g.font='600 24px '+SANS;g.textAlign='center';g.fillText('+$1000',350,590)}
                else{const ok=!err;btn(g,'go','Играть',60,480,580,140,{gold:1,dis:!ok,r:24});g.fillStyle=ok?DARK:'#7a705a';g.font='bold 58px '+SERIF;spt(g,'ИГРАТЬ',350,533,10,'center');g.font='600 28px '+SANS;g.textAlign='center';g.fillText(ok?fmt(v):'—',350,590)}
                ['1','2','3','4','5','6','7','8','9','.','0','⌫'].forEach((k,i)=>{const x=700+(i%3)*180,y=172+Math.floor(i/3)*126,hv=btn(g,'k'+(k==='⌫'?'b':k),k==='⌫'?'Стереть':k,x,y,160,110,{r:18});g.fillStyle=hv?GOLD2:TXT;g.font='bold 50px '+SANS;g.textAlign='center';g.fillText(k,x+80,y+57)})}
                function statTile(g,x,y,w,h,l,v){rr(g,x,y,w,h,20);g.fillStyle='rgba(255,255,255,.035)';g.fill();g.strokeStyle='rgba(217,180,90,.25)';g.lineWidth=2;g.stroke();
                    g.textAlign='left';g.font='600 18px '+SANS;g.fillStyle=MUT;spt(g,l,x+30,y+34,4,'left');g.fillStyle=TXT;fitT(g,String(v),'bold',48,SANS,w-60);g.fillText(String(v),x+30,y+84)}
                    function tgName(){try{const u=tg.initDataUnsafe.user;return[u.first_name,u.last_name].filter(Boolean).join(' ')}catch(_){return''}}
                    function pProf(g){hdr(g,'ПРОФИЛЬ');
                        const L=[['БАЛАНС',fmt(bal)],['РАУНДОВ',stats.rounds],['ЗАБРАЛ ВЫИГРЫШ',stats.wins],['ОБОРВАЛОСЬ',stats.falls]],R=[['ИГРОК',tgName()||'Игрок'],['МАКС. ВЫИГРЫШ',fmt(stats.best)],['МАКС. ИКС','x'+(stats.bestX||0).toFixed(2)],['ЛУЧШИЙ ЭТАЖ',stats.floor]];
                        L.forEach((r,i)=>statTile(g,60,172+i*146,560,126,r[0],r[1]));R.forEach((r,i)=>statTile(g,660,172+i*146,560,126,r[0],r[1]))}
                        function icon(g,name,cx,cy,r){const im=IMG[name];g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.closePath();g.clip();
                            if(im){const sc=Math.max(2*r/im.naturalWidth,2*r/im.naturalHeight),w=im.naturalWidth*sc,h=im.naturalHeight*sc;g.drawImage(im,cx-w/2,cy-h/2,w,h)}
                            else{g.fillStyle='#1b1e27';g.fillRect(cx-r,cy-r,2*r,2*r);g.fillStyle=GOLD;g.font='bold '+r+'px '+SANS;g.textAlign='center';g.fillText(name[0].toUpperCase(),cx,cy+2)}
                            g.restore();g.beginPath();g.arc(cx,cy,r,0,7);g.strokeStyle='rgba(217,180,90,.6)';g.lineWidth=3;g.stroke()}
                            function pWallet(g){hdr(g,'КАССА');const dep=walTab===0;
                                rr(g,820,60,88,36,18);g.strokeStyle=GOLD;g.lineWidth=2;g.stroke();g.fillStyle=GOLD;g.font='bold 18px '+SANS;g.textAlign='center';spt(g,'BETA',864,79,3,'center');
                                ['ПОПОЛНЕНИЕ','ВЫВОД'].forEach((t,i)=>{const x=60+i*300,act=walTab===i,hv=btn(g,'tab'+i,t,x,164,280,64,{gold:act,r:18});g.font='bold 22px '+SANS;g.textAlign='center';g.fillStyle=act?DARK:hv?GOLD2:TXT;spt(g,t,x+140,197,3,'center')});
                                g.textAlign='left';g.font='600 17px '+SANS;g.fillStyle=MUT;spt(g,'СПОСОБ',64,254,4,'left');
                                [['xrocket','xRocket'],['cryptobot','CryptoBot']].forEach((m,i)=>{const x=60+i*300,sel=walMeth===i;btn(g,'m'+i,m[1],x,270,280,100,{r:20});
                                if(sel){rr(g,x,270,280,100,20);g.strokeStyle=GOLD2;g.lineWidth=4;g.shadowColor=GOLD;g.shadowBlur=18;g.stroke();g.shadowBlur=0}
                                icon(g,m[0],x+58,320,34);g.textAlign='left';g.fillStyle=TXT;g.font='bold 28px '+SANS;g.fillText(m[1],x+108,306);g.fillStyle=MUT;g.font='500 19px '+SANS;g.fillText('Мин. '+WMIN,x+108,340)});
                                g.textAlign='left';g.font='600 17px '+SANS;g.fillStyle=MUT;spt(g,'СУММА',64,404,4,'left');
                                rr(g,60,422,580,92,20);g.fillStyle='rgba(255,255,255,.04)';g.fill();g.strokeStyle=walBad?'rgba(255,122,122,.8)':'rgba(217,180,90,.5)';g.lineWidth=2;g.stroke();
                                const amt='$'+(walStr||'0');g.fillStyle=walStr?TXT:'#5f5848';fitT(g,amt,'bold',56,SERIF,520);g.textAlign='left';g.fillText(amt,88,470);
                                g.font='500 22px '+SANS;g.textAlign='left';g.fillStyle=walNote?(walBad?'#ff7a7a':GOLD2):MUT;g.fillText(walNote||(dep?'Минимальное пополнение — '+fmt(MINB):'Доступно к выводу '+fmt(bal)+'  ·  мин. '+fmt(MINB)),62,546);
                                const v=walVal();btn(g,'wgo','Подтвердить',60,580,580,110,{gold:1,r:22});g.fillStyle=DARK;g.font='bold 38px '+SERIF;spt(g,dep?'ПОПОЛНИТЬ':'ВЫВЕСТИ',350,624,8,'center');g.font='600 24px '+SANS;g.textAlign='center';g.fillText(v>0?fmt(v):'—',350,664);
                                ['1','2','3','4','5','6','7','8','9','.','0','⌫'].forEach((k,i)=>{const x=700+(i%3)*180,y=172+Math.floor(i/3)*126,hv=btn(g,'q'+(k==='⌫'?'b':k),k==='⌫'?'Стереть':k,x,y,160,110,{r:18});g.fillStyle=hv?GOLD2:TXT;g.font='bold 50px '+SANS;g.textAlign='center';g.fillText(k,x+80,y+57)})}
                                function pAsk(g){g.textAlign='left';g.font='bold 60px '+SERIF;g.fillStyle=gold(g,300,980);spt(g,'ЛИФТ',TW/2,115,16,'center');fline(g,170);
                                    g.textAlign='center';g.font='bold 46px '+SERIF;g.fillStyle=TXT;g.fillText('Пройти обучение?',TW/2,270);
                                    g.font='500 26px '+SANS;g.fillStyle=MUT;g.fillText('Тренировочный раунд: всё как в настоящей игре,',TW/2,342);g.fillText('но деньги не списываются.',TW/2,382);
                                    btn(g,'askY','Пройти',90,480,530,130,{gold:1,r:24});g.fillStyle=DARK;g.font='bold 34px '+SANS;spt(g,'ПРОЙТИ ОБУЧЕНИЕ',355,545,4,'center');
                                    const hv=btn(g,'askN','Пропустить',660,480,530,130,{r:24});g.fillStyle=hv?GOLD2:TXT;g.font='bold 34px '+SANS;spt(g,'ПРОПУСТИТЬ',925,545,4,'center')}
                                    function drawLobby(){const k=[pg,lobHov,bet,betStr,walTab,walMeth,walNote,walStr,walBad,lobMsg.t,bal,stats.rounds,stats.best,!!IMG.xrocket,!!IMG.cryptobot].join('|');if(k===tk)return;tk=k;
                                        const g=TS.g;UIB=[];g.save();g.textBaseline='middle';bgDraw(g);({home:pHome,bet:pBet,prof:pProf,wallet:pWallet,ask:pAsk}[pg]||pHome)(g);g.restore();TS.t.needsUpdate=true}
                                        function uiHit(cx,cy){for(let i=UIB.length-1;i>=0;i--){const b=UIB[i];if(cx>=b.x&&cx<=b.x+b.w&&cy>=b.y&&cy<=b.y+b.h)return b}return null}
                                        function lobAim(){C.getWorldDirection(fw);if(fw.z>-.05)return null;const t=(-8.515-pz)/fw.z;if(t<0||t>7)return null;const hx=px+fw.x*t,hy=camH+fw.y*t;return uiHit((hx+1.7)/3.4*TW,(2.5625-hy)/2.125*TH)}
                                        /* ввод суммы: keyStr — одна логика для ставки (key) и для кассы (wkey) */
                                        const keyStr=(s,c)=>{if(c==='b')return s.slice(0,-1);if(c==='.')return(!s.includes('.')&&s.length<7)?(s||'0')+'.':s;if(s.length>=9)return s;const d=s.split('.')[1];if(d!==undefined&&d.length>=2)return s;return s==='0'?c:s+c};
                                        function key(c){betStr=keyStr(betStr,c)}
                                        function wkey(c){walStr=keyStr(walStr,c);walNote='';walBad=false}
                                        const walVal=()=>{const v=Math.round(parseFloat(walStr)*100)/100;return isFinite(v)?v:0};
                                        const walErr=(v,dep)=>!(v>=MINB)?'Минимальная сумма — '+fmt(MINB):(!dep&&v>bal)?'Недостаточно средств':'';
