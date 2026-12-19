/* js/lobby.js - Терминал в коридоре (canvas 1280x800): страницы home/bet/prof/wallet/ask, drawLobby. Дизайн полностью повторяет lobby-design.html */
/* ---- экран-терминал на стене коридора: только на 0 этаже, до начала раунда ---- */
const TW=1280,TH=800,TS=live(TW,TH),tmat=new THREE.MeshBasicMaterial({map:TS.t}),tOff=mat({color:0x040507,metalness:.4,roughness:.1}); // tOff - выключенный телевизор (в игре)
const tFrame=box(3.55,2.3,.05,mFrame,0,1.5,-8.545);
const tp=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.125),tmat);tp.position.set(0,1.5,-8.515);S.add(tp);
const tl=new THREE.PointLight(0xffd9a0,.9,7,2);tl.position.set(0,2.3,-7.2);S.add(tl);
/* ---- палитра и шрифт из lobby-design.html (:root) ---- */
const GOLD2='#f3dc8f',INK='#f2f3f5',BG0='#0e1013',CARD='#181b20',MUT='#868d98',LINE='#2a2e35',OK='#4cd98f',BAD='#ff7a7a',WMIN=MINB.toFixed(2),SANS="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
let UIB=[],pg='home',lobHov='',lobLab='',lobMsg={t:'',c:GOLD2},betStr='10',betFresh=true,walTab=0,walMeth=0,walNote='',walStr='',walBad=false,tk='';
const fmtB=v=>'$'+Number(v).toLocaleString('en-US',{minimumFractionDigits:0,maximumFractionDigits:2}),fmtC=v=>'$'+Number(v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const msgCol=c=>c==='#ff7a7a'?BAD:c==='#6dffaa'?OK:MUT;
/* ---- анимации из макета: easing cubic-bezier(.65,0,.35,1), ползунки вкладок/способов/фишек, плавное наведение, нажатие ----
 ani(ключ, цель, секунды, snap) - плавно ведёт значение к цели; lobMore=true, пока что-то движется (loop*.js тогда перерисовывает терминал каждый кадр) */
const AN={};let LN=0,lobMore=false,SNAP=false,lastPg='',pressId='',pressT=0;
const ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
function ani(k,to,dur,snap){let a=AN[k];if(!a)a=AN[k]={v:to,from:to,to,t0:0,d:dur};if(snap){a.v=a.from=a.to=to;return to}
if(a.to!==to){a.from=a.v;a.to=to;a.t0=LN;a.d=dur}
const p=Math.min(1,(LN-a.t0)/(a.d*1000));if(p<1){lobMore=true;a.v=a.from+(a.to-a.from)*ease(p)}else a.v=a.to;return a.v}
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const x=hex(a),y=hex(b);return'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*t)).join(',')+')'};
const pressK=(id,f)=>{if(id!==pressId)return 1;const d=(LN-pressT)/1000;if(d>=.2)return 1;lobMore=true;return 1-(1-f)*Math.sin(Math.PI*d/.2)}; // :active scale(.985) и т.п.
/* ---- рисование ---- */
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function spt(g,t,x,y,sp2,al){const ch=[...String(t)],ws=ch.map(c=>g.measureText(c).width),w=ws.reduce((a,b)=>a+b,0)+sp2*(ch.length-1);let cx=al==='center'?x-w/2:al==='right'?x-w:x;const sa=g.textAlign;g.textAlign='left';ch.forEach((c,i)=>{g.fillText(c,cx,y);cx+=ws[i]+sp2});g.textAlign=sa}
const fitSz=(g,t,wt,sz,mx)=>{while(sz>14){g.font=wt+' '+sz+'px '+SANS;if(g.measureText(t).width<=mx)return sz;sz-=2}return sz};
/* txt: текст по центру строки y; ls - межбуквенный интервал в em (как letter-spacing в макете) */
const txt=(g,t,x,y,sz,wt,col,al,ls)=>{g.font=wt+' '+sz+'px '+SANS;g.fillStyle=col;g.textAlign=al||'left';if(ls)spt(g,t,x,y,ls*sz,al||'left');else g.fillText(t,x,y)};
const card=(g,x,y,w,h,r,f)=>{rr(g,x,y,w,h,r);g.fillStyle=f||CARD;g.fill()};
const ring=(g,x,y,w,h,r)=>{rr(g,x+1,y+1,w-2,h-2,r-1);g.strokeStyle=INK;g.lineWidth=2;g.stroke()}; // inset 0 0 0 2px ink
/* btn: кнопка = зона для прицела; fn(hv) рисует содержимое (оно сжимается вместе с кнопкой при нажатии).
 pri - белая (плавно светлеет при наведении), none - без фона, sel - выбранная (без рамки), dis - выключ*ена, pk - во сколько сжимается при нажатии */
function btn(g,id,lab,x,y,w,h,o,fn){o=o||{};const hv=!o.dis&&lobHov===id;if(!o.dis)UIB.push({id,lab,x,y,w,h});
const k=o.dis?1:pressK(id,o.pk||.985);g.save();if(k!==1){g.translate(x+w/2,y+h/2);g.scale(k,k);g.translate(-x-w/2,-y-h/2)}
const hA=ani('h'+id,hv?1:0,.15,SNAP),f=o.pri?mix(INK,'#ffffff',hA):o.none?null:o.fill||CARD;if(f)card(g,x,y,w,h,o.r||18,f);
if(fn)fn(hv);if(hv&&!o.pri&&!o.none&&!o.sel)ring(g,x,y,w,h,o.r||18);g.restore();return hv}
function hdrBal(g){txt(g,'Баланс',1200,64,16,500,MUT,'right');txt(g,fmtB(bal),1200,97,34,600,INK,'right',-.02)}
function hdrBack(g){btn(g,'back','Назад',72,44,170,50,{none:1},hv=>txt(g,'‹ Назад',80,69,18,500,hv?INK:MUT))}
const hdrTtl=(g,t)=>txt(g,t,80,118,44,700,INK,'left',-.03);
const betVal=()=>{const v=Math.round(parseFloat(betStr)*100)/100;return isFinite(v)?v:0};
const betErr=v=>bal<MINB?'Баланс пуст':!(v>=MINB)?'Минимальная ставка '+fmt(MINB):v>bal?'Недостаточно средств':'';
function icon(g,id,ox,oy){g.save();g.translate(ox,oy);g.strokeStyle=INK;g.fillStyle=INK;g.lineWidth=2;g.lineCap='round';g.lineJoin='round';g.beginPath();
    if(id==='prof'){g.arc(28,20,9,0,7);g.moveTo(10,48);g.bezierCurveTo(10,38,18,32,28,32);g.bezierCurveTo(38,32,46,38,46,48)}
    else if(id==='tut'){g.arc(28,28,20,0,7);g.moveTo(22,23);g.bezierCurveTo(22,19,25,17,28,17);g.bezierCurveTo(31,17,34,19,34,22.5);g.bezierCurveTo(34,27.5,28,27.5,28,32);g.stroke();g.beginPath();g.arc(28,40,.8,0,7);g.fill()}
    else{rr(g,6,14,44,30,6);g.moveTo(6,24);g.lineTo(50,24);g.moveTo(36,35);g.lineTo(44,35)}
    g.stroke();g.restore()}
    /* ---- главная ---- */
    function pHome(g){txt(g,'Лифт',80,81,34,700,INK,'left',-.02);hdrBal(g);
        if(lobMsg.t)txt(g,lobMsg.t,80,138,20,500,msgCol(lobMsg.c));
        btn(g,'play','Играть',80,170,1120,190,{pri:1,r:20,pk:.99},()=>txt(g,'Играть',136,265,64,700,BG0,'left',-.03));
        [['prof','Профиль','Статистика',80],['tut','Обучение','Тренировка без ставки',464],['cash','Касса','Пополнение и вывод',848]].forEach(c=>{const x=c[3],y=400;
            btn(g,c[0],c[1],x,y,352,260,{r:20},()=>{icon(g,c[0],x+36,y+36);txt(g,c[1],x+36,563,30,600,INK,'left',-.02);txt(g,c[2],x+36,601,19,400,MUT);
                if(c[0]==='cash'){g.font='500 15px '+SANS;const pw=g.measureText('бета').width+26,px=x+324-pw;rr(g,px+.5,y+30.5,pw-1,30,15);g.strokeStyle=LINE;g.lineWidth=1;g.stroke();txt(g,'бета',px+pw/2,y+45.5,15,500,MUT,'center')}})})}
                /* ---- ставка ---- */
                function pBet(g){hdrBack(g);hdrTtl(g,'Ставка');hdrBal(g);const v=betVal(),err=betErr(v);
                    card(g,80,190,560,140,20);txt(g,'Сумма ставки',112,222,17,500,MUT);const t='$'+(betStr||'0');txt(g,t,112,277,fitSz(g,t,700,64,496),700,INK,'left',-.03);
                    txt(g,err||('Максимальный выигрыш до '+fmtB(v*M[N])),80,358,20,500,err?BAD:MUT);
                    /* фишки: фон -> рамка наведения -> белая плашка (плавно ездит, .5с) -> текст */
                    const CH=[MINB,.1,1,5,10,'max'],cw=(560-50)/6;let si=-1;CH.forEach((c,i)=>{if(c==='max'?(v===bal&&v>=MINB):v===c)si=i});
                    const hov=[];CH.forEach((c,i)=>{const x=80+i*(cw+10);btn(g,'ch'+c,'',x,386,cw,64,{r:14,sel:1},h=>{hov[i]=h;const ha=ani('hc'+i,h&&i!==si?1:0,.2,SNAP);if(ha>.01){g.save();g.globalAlpha=ha;ring(g,x,386,cw,64,14);g.restore()}})});
                    const tx=ani('cx',si>=0?80+si*(cw+10):(AN.cx?AN.cx.to:80),.5,SNAP),co=ani('co',si>=0?1:0,.25,SNAP);g.save();g.globalAlpha=co;card(g,tx,386,cw,64,14,INK);g.restore();
                    CH.forEach((c,i)=>{const x=80+i*(cw+10),lab=c==='max'?'Макс':'$'+c,pk=pressK('ch'+c,.93);g.save();if(pk!==1){g.translate(x+cw/2,418);g.scale(pk,pk);g.translate(-x-cw/2,-418)}
                    txt(g,lab,x+cw/2,418,22,600,mix(INK,BG0,ani('cs'+i,i===si?1:0,.5,SNAP)),'center');g.restore()});
                    const ok=!err;g.save();if(!ok)g.globalAlpha=.3;btn(g,'go','Играть',80,474,560,130,{pri:1,r:18,dis:!ok},()=>txt(g,'Играть',360,539,40,600,BG0,'center'));g.restore();
                    const kw=(520-24)/3;['1','2','3','4','5','6','7','8','9','.','0','⌫'].forEach((k,i)=>{const x=680+(i%3)*(kw+12),y=190+Math.floor(i/3)*116;
                        btn(g,'k'+(k==='⌫'?'b':k),k==='⌫'?'Стереть':k,x,y,kw,104,{r:18,pk:.97},()=>txt(g,k,x+kw/2,y+52,44,600,INK,'center'))})}
                        /* ---- профиль ---- */
                        function tgName(){try{const u=tg.initDataUnsafe.user;return[u.first_name,u.last_name].filter(Boolean).join(' ')}catch(_){return''}}
                        function pProf(g){hdrBack(g);hdrTtl(g,'Профиль');const nm=tgName()||'Игрок',tot=stats.wins+stats.falls,pct=tot?stats.wins/tot:0;
                            g.beginPath();g.arc(124,234,44,0,7);g.fillStyle=INK;g.fill();txt(g,[...nm][0].toUpperCase(),124,236,36,700,BG0,'center');
                            txt(g,nm,80,322,fitSz(g,nm,700,40,430),700,INK,'left',-.02);txt(g,'Telegram',80,361,19,400,MUT);
                            txt(g,'Баланс',80,436,18,500,MUT);txt(g,fmtB(bal),80,489,64,700,INK,'left',-.03);
                            txt(g,'Успешных раундов',80,592,18,500,MUT);txt(g,Math.round(pct*100)+'%',510,589,28,700,INK,'right');
                            card(g,80,621,430,10,5,'#3a2326');if(pct>0)card(g,80,621,Math.max(10,430*pct),10,5,OK);
                            txt(g,'Забрал '+stats.wins,80,652,17,500,MUT);txt(g,'Оборвалось '+stats.falls,510,652,17,500,MUT,'right');
                            [['Раундов',stats.rounds],['Оборот',fmtC(stats.turnover||0)],['Забрал выигрыш',stats.wins],['Оборвалось',stats.falls],['Макс. выигрыш',fmtC(stats.best)],['Макс. икс','x'+(stats.bestX||0).toFixed(2)],['Лучший этаж',stats.floor]].forEach((r,i)=>{
                                const top=190+(i?57+(i-1)*73:0),ct=i?top+16:top,h=i?73:57;txt(g,r[0],606,ct+27,22,500,MUT);txt(g,String(r[1]),1200,ct+20,40,600,INK,'right',-.02);g.fillStyle=LINE;g.fillRect(606,top+h-1,594,1)})}
                                /* ---- касса ---- */
                                function pWallet(g){hdrBack(g);hdrTtl(g,'Касса');hdrBal(g);const dep=walTab===0;
                                    card(g,80,190,560,72,18);card(g,86+ani('seg',walTab,.5,SNAP)*277,196,271,60,13,INK); // белая плашка вкладок ездит
                                    ['Пополнение','Вывод'].forEach((t,i)=>{const x=86+i*277,sel=walTab===i;btn(g,'tab'+i,t,x,196,271,60,{none:1},hv=>{if(hv&&!sel)ring(g,x,196,271,60,13);txt(g,t,x+135.5,227,22,600,mix(MUT,BG0,ani('sg'+i,sel?1:0,.5,SNAP)),'center')})});
                                    txt(g,'Способ',80,291,18,500,MUT);card(g,80,310,560,96,20);ring(g,80+ani('mt',walMeth,.5,SNAP)*280,310,280,96,20); // рамка способа ездит
                                    [['x','xRocket'],['C','CryptoBot']].forEach((m,i)=>{const x=80+i*280,sel=walMeth===i;btn(g,'m'+i,m[1],x,310,280,96,{none:1},hv=>{const ha=ani('hm'+i,hv&&!sel?1:0,.3,SNAP);if(ha>.01){g.save();g.globalAlpha=ha*.6;ring(g,x,310,280,96,20);g.restore()}
                                    g.beginPath();g.arc(x+46,358,24,0,7);g.fillStyle='#262a31';g.fill();txt(g,m[0],x+46,359,21,700,INK,'center');
                                    txt(g,m[1],x+86,346,25,600,INK);txt(g,'Мин. '+WMIN,x+86,375,16,400,MUT)})});
                                    txt(g,'Сумма',80,435,18,500,MUT);card(g,80,454,560,88,20);txt(g,'$'+walStr,112,498,44,700,INK,'left',-.02);txt(g,'мин. '+WMIN,608,498,19,500,MUT,'right');
                                    btn(g,'wgo','Подтвердить',80,558,560,84,{pri:1,r:18},()=>txt(g,dep?'Пополнить':'Вывести',360,600,26,600,BG0,'center'));
                                    txt(g,walNote||((dep?'Минимальный депозит - ':'Минимальный вывод - ')+WMIN),360,674,20,500,walNote?(walBad?BAD:INK):MUT,'center');
                                    const kw=(520-24)/3;['1','2','3','4','5','6','7','8','9','.','0','⌫'].forEach((k,i)=>{const x=680+(i%3)*(kw+12),y=190+Math.floor(i/3)*128;
                                        btn(g,'q'+(k==='⌫'?'b':k),k==='⌫'?'Стереть':k,x,y,kw,116,{r:18,pk:.97},()=>txt(g,k,x+kw/2,y+58,44,600,INK,'center'))})}
                                        /* ---- вопрос про обучение (открывается плиткой «Обучение») ---- */
                                        function pAsk(g){hdrBack(g);txt(g,'Пройти обучение?',640,259,52,700,INK,'center',-.03);
                                            txt(g,'Тренировочный раунд: всё как в настоящей игре,',640,327,24,400,MUT,'center');txt(g,'но деньги не списываются.',640,363,24,400,MUT,'center');
                                            btn(g,'askY','Пройти обучение',80,470,550,120,{pri:1,r:18},()=>txt(g,'Пройти обучение',355,531,30,600,BG0,'center'));
                                            btn(g,'askN','Пропустить',650,470,550,120,{r:18},()=>txt(g,'Пропустить',925,531,30,600,INK,'center'))}
                                            function drawLobby(){const k=[pg,lobHov,bet,betStr,walTab,walMeth,walNote,walStr,walBad,lobMsg.t,lobMsg.c,bal,stats.rounds,stats.wins,stats.falls,stats.best,stats.bestX,stats.floor,stats.turnover].join('|');if(k===tk)return;tk=k;
                                                LN=performance.now();lobMore=false;SNAP=pg!==lastPg;lastPg=pg;
                                                const g=TS.g;UIB=[];g.save();g.textBaseline='middle';g.fillStyle=BG0;g.fillRect(0,0,TW,TH);({home:pHome,bet:pBet,prof:pProf,wallet:pWallet,ask:pAsk}[pg]||pHome)(g);g.restore();TS.t.needsUpdate=true}
                                                function uiHit(cx,cy){for(let i=UIB.length-1;i>=0;i--){const b=UIB[i];if(cx>=b.x&&cx<=b.x+b.w&&cy>=b.y&&cy<=b.y+b.h)return b}return null}
                                                function lobAim(){C.getWorldDirection(fw);if(fw.z>-.05)return null;const t=(-8.515-pz)/fw.z;if(t<0||t>7)return null;const hx=px+fw.x*t,hy=camH+fw.y*t;return uiHit((hx+1.7)/3.4*TW,(2.5625-hy)/2.125*TH)}
                                                /* ввод суммы (как typeInto в макете): keyStr - одна логика для ставки (key) и кассы (wkey) */
                                                const keyStr=(s,c)=>{if(c==='b'){const r=s.slice(0,-1);return(s==='0.'||r==='0')?'':r}if(c==='.')return(!s.includes('.')&&s.length<7)?(s||'0')+'.':s;if(s.length>=9)return s;const d=s.split('.')[1];if(d!==undefined&&d.length>=2)return s;return s==='0'?c:s+c};
                                                function key(c){if(betFresh&&(c==='.'||/^\d$/.test(c)))betStr='';betFresh=false;betStr=keyStr(betStr,c)}
                                                function wkey(c){walStr=keyStr(walStr,c);walNote='';walBad=false}
                                                const walVal=()=>{const v=Math.round(parseFloat(walStr)*100)/100;return isFinite(v)?v:0};
                                                const walErr=(v,dep)=>!(v>=MINB)?'Минимальная сумма - '+fmt(MINB):(!dep&&v>bal)?'Недостаточно средств':'';
