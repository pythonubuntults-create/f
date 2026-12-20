/* js/round.js - Жизненный цикл раунда: resetLift, startRound, toLobby, cashOut, cancelRound */
function resetLift(){Object.keys(SND).forEach(n=>sStop(n));dustT=0;dustK=0;dMat.opacity=0;S.fog.density=0;dust.visible=false;doorSpd=1.1;step=0;mult=1;roll=0;camH=1.65;crash=0;lightK=1;flick=0;ride=0;fall=0;shake=0;red.intensity=0;doorP=1;doorT=1;canP=false;disp(0,'');sign(0);tvSync();wallDead=false}
async function startRound(pr){if(st!=='lobby')return;practice=!!pr;st='enter';lobHov='';au();sUnlock();sfx.click();hap('medium');
    if(practice){rbet=bet;bet=10;tutOn=true;rmode=mode;setMode(0);applyWear(0)}else{setBal(bal-bet);stats.rounds++;stats.turnover=Math.round(((stats.turnover||0)+bet)*100)/100;saveStats();tutOn=false}
    lobMsg={t:'',c:GOLD2};updUI();fade('#000',1,.5);await wait(550);resetLift();px=0;pz=.8;yaw=0;pitch=0;st='play';tipUntil=practice&&isPC?performance.now()+18000:0;updUI();fade('#000',0,.8);try{tg.enableClosingConfirmation()}catch(_){}}
    async function toLobby(t,c){st='exit';try{tg.disableClosingConfirmation()}catch(_){}if(practice){bet=rbet;practice=false;setMode(rmode);applyWear(mode)}tutOn=false;lobMsg={t,c};updUI();fade('#000',1,.5);await wait(550);
    resetLift();px=0;pz=-5.2;yaw=0;pitch=0;lobHov='';lobLab='';pg='home';st='lobby';drawLobby();updUI();fade('#000',0,.9)}
    function cashOut(){if(st==='over'||st==='lobby'||st==='exit')return;st='over';const w=Math.round(bet*mult*100)/100;try{sfx.coin()}catch(_){try{sfx.win()}catch(__){}}hapN('success');
    if(practice){setTimeout(()=>toLobby('Обучение пройдено. Деньги не списывались',GOLD2),700);return}
    setBal(bal+w);stats.wins++;stats.best=Math.max(stats.best,w);stats.bestX=Math.max(stats.bestX,mult);stats.floor=Math.max(stats.floor,step);saveStats();
    setTimeout(()=>toLobby('Забрал +'+fmt(w)+'  (x'+mult.toFixed(2)+')','#6dffaa'),700)}
    function cancelRound(){if(st!=='play'||step>0)return;st='over';hap('light'); // отмена до первой поездки: ставка возвращается
        if(practice){toLobby('Обучение отменено. Деньги не списывались',GOLD2);return}
        setBal(bal+bet);stats.rounds=Math.max(0,stats.rounds-1);stats.turnover=Math.max(0,Math.round(((stats.turnover||0)-bet)*100)/100);saveStats();toLobby('Ставка возвращена  +'+fmt(bet),GOLD2)}
