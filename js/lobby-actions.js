/* js/lobby-actions.js - Действия кнопок терминала (uiAct) и тап по терминалу (tapAt) */
/* экран-терминал: действия кнопок */
function uiAct(id){if(tutL&&!tutAllow(id))return; // в обучении работают только нужные кнопки
    pressId=id;pressT=performance.now();tk='';sfx.click();hap('light');
    if(id==='play'){pg='bet';betFresh=true;betStr=String(Math.max(MINB,Math.min(bet,bal)))}
    else if(id==='prof')pg='prof';
    else if(id==='cash'){pg='wallet';walNote='';walStr='';walBad=false}
    else if(id==='tut')pg='ask';
    else if(id==='back')pg='home';
    else if(id==='set')pg='set';
    else if(/^s[mp]\d$/.test(id)){const k=SPK[+id[2]],j=spIdx(k)+(id[1]==='p'?1:-1);spd[k]=SPS[Math.max(0,Math.min(SPS.length-1,j))];saveSpd()} // шаг скорости - и плюс
    else if(id==='srst'){SPK.forEach(k=>spd[k]=1);saveSpd()}
    else if(/^md\d$/.test(id)){const i=+id[2];if(i!==mode){setMode(i);if(!tutL)saveMode();applyWear(i)}}
    else if(id==='go'){const v=betVal();if(bal<MINB||betErr(v))return;bet=v;pg='home';startRound(tutL)}
    else if(id==='refill'){setBal(bal+1000)}
    else if(id==='chmax'){betStr=String(bal);betFresh=true}
    else if(id.startsWith('ch')){betStr=id.slice(2);betFresh=true}
    else if(id[0]==='k')key(id.slice(1));
    else if(id[0]==='q')wkey(id.slice(1));
    else if(id==='tab0'||id==='tab1'){walTab=+id[3];walNote='';walBad=false}
    else if(id==='m0'||id==='m1')walMeth=+id[1];
    else if(id==='wgo'){const v=walVal(),dep=walTab===0,e=walErr(v,dep); // касса - демо: просто меняем баланс
        if(e){walNote=e;walBad=true;hapN('error')}
        else{setBal(dep?bal+v:bal-v);walNote=(dep?'Баланс пополнен на ':'Выведено ')+fmt(v)+(dep?'':' ('+(walMeth?'CryptoBot':'xRocket')+')');walBad=false;walStr='';hapN('success')}}
        else if(id==='askY'){tutMark();startTutorial()}
        else if(id==='askN'){tutMark();pg='home'}
        if(tutL)tutAfter();drawLobby();updUI()}
        function lobbyPress(){if(st!=='lobby'||!lobHov)return;uiAct(lobHov)}
        function tapAt(x,y){if(st!=='lobby'&&st!=='play')return false; // тап пальцем/кликом: терминал в лобби или кнопка этажа в лифте; true - тап попал в кнопку
            const w=rot?innerHeight:innerWidth,h=rot?innerWidth:innerHeight,lx=rot?y:x,ly=rot?innerWidth-x:y;
            const rc=new THREE.Raycaster();rc.setFromCamera(new THREE.Vector2(lx/w*2-1,-(ly/h*2-1)),C);
            if(st==='lobby'){const hit=rc.intersectObject(tp)[0];if(!hit||!hit.uv)return false;const b=uiHit(hit.uv.x*TW,(1-hit.uv.y)*TH);if(b){uiAct(b.id);return true}return false}
            const hit=rc.intersectObject(pp)[0];if(!hit||!hit.uv)return false;const u=hit.uv.x*256,v=(1-hit.uv.y)*560;
            for(let f=1;f<=N;f++){const[bx,by]=btnXY(f);if(Math.hypot(u-bx,v-by)<44){if(f===step+1&&inCab()){canP=true;pressLift()}return true}}
            return false}
