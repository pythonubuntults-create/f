/* js/ride.js - Поездка лифта: двери, pressLift (успех или обрыв), обработчики #press/#cash */
const door=to=>{doorSpd=1000/dur('open');doorT=to;sPlay('open');return wait(dur('open'))};
async function pressLift(){if(st!=='play'||!canP||!inCab())return;st='busy';au();sfx.press();hap('heavy');updUI();
    const win=await rollStep(step);await wait(500/spR('run'));
    await door(0); // open.mp3: двери закрываются ровно за время звука
    ride=1;disp(step,'▲');sPlay('run');
    if(win){await wait(dur('run')); // run.mp3: едем
        ride=0;shake=.25;sPlay('ding');hapN('success');step++;mult=M[step];disp(step,'');sign(step);updUI();
        await wait(350/spR('ding'));shake=0;await wait(Math.max(0,dur('ding')-350/spR('ding'))); // ding.mp3
        await door(1); // open.mp3: двери открываются
        if(step===N)return cashOut();st='play';updUI()}
        else{await wait(Math.min(2300/spR('run'),dur('run')-300)); // немного едем и обрыв
            sStop('run',300);sPlay('falls');const T=dur('falls');
            shake=.35;flick=1;await wait(T*.18); // треск, мигает свет
            flick=0;lightK=0;red.intensity=1;disp('','');wallBreak();ride=0;fall=1;shake=1.4;hapN('error');dustBurst();dustT=1;await wait(T*.67); // падение
            fall=0;shake=1.8;crash=1;hap('heavy');dustBurst();fade('#fff',1,0);setTimeout(()=>{$('fade').style.transition='background .9s';$('fade').style.background='#000'},60);await wait(T*.15+400/spR('falls')); // удар
            st='over';if(practice)toLobby('Обучение: лифт сорвался. Деньги не списывались',GOLD2);else{stats.falls++;stats.floor=Math.max(stats.floor,step);saveStats();toLobby('Лифт сорвался  −'+fmt(bet),'#ff7a7a')}}}
            function press(){if(st==='lobby')return lobbyPress();return pressLift()}
            $('press').onclick=press;$('cash').onclick=()=>{if(st!=='play')return;if(step>0)cashOut();else cancelRound()};
