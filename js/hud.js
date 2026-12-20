/* js/hud.js - Синхронизация интерфейса: updUI, подсказки обучения, стрелка, fade */
function arrowTarget(){if(pz>-1.25)return[BX,btnPos(step+1)[0]];if(pz<-1.7&&Math.hypot(px,pz+1.45)>.6)return[0,-1.45];return[0,-.5]}
const btnXY=f=>[84+((f-1)%2)*88,480-Math.floor((f-1)/2)*92]; // центр кнопки этажа на текстуре панели 256x560
function btnPos(f){const cx=84+((f-1)%2)*88,cy=480-Math.floor((f-1)/2)*92;return[-.8+(cx/256-.5)*.5,1.3+(.5-cy/560)*1.1]}
const inCab=()=>Math.abs(px)<=1.25&&pz>=-1.25; // игрок внутри кабины
function aim(){if(step>=N||pz<-1.2)return false;C.getWorldDirection(fw);if(fw.x<.1)return false;const t=(BX-px)/fw.x;if(t<0||t>1.6)return false;const[bz,by]=btnPos(step+1);return Math.hypot(pz+fw.z*t-bz,camH+fw.y*t-by)<.09}
const PC_TIP='ПК: ходить - W A S D, поворот - мышь с зажатой левой кнопкой.\nУдобный размер окна: нажми кнопку полного экрана справа вверху и потяни окно за углы.';
function hintText(){if(tutOn&&st==='play'&&performance.now()<tipUntil)return PC_TIP;
    if(!tutOn||st!=='play')return'';
    if(pz<-1.3)return'Вернись в лифт';
    if(canP)return'Нажми «Нажать кнопку»';
    if(Math.hypot(px-1.5,pz+.8)<1.6)return'Наведи точку на светящуюся кнопку';
    return step?'Забери выигрыш или подойди к панели, чтобы ехать выше':'Подойди к панели справа от двери'}
    function btnTxt(id,main,sub){const e=$(id),h='<b>'+main+'</b>'+(sub?'<s>'+sub+'</s>':'');if(e._h!==h){e._h=h;e.innerHTML=h}} // надпись фиксированная, сумма - второй строкой
    function tvSync(){const on=step===0;tp.visible=tFrame.visible=on;endDeco.forEach(m=>m.visible=!on);sp.visible=!on} // телевизор только на 0 этаже
    function updUI(){const p=st==='play',lob=st==='lobby',inG=p||st==='busy'||st==='over';
        $('floor').innerHTML='<span class="l">Этаж</span><span class="v">'+step+'<i> / '+N+'</i></span>';$('floor').classList.toggle('hide',!inG);$('cash').classList.toggle('hide',!inG);
        const scr=inG||st==='exit';tp.material=scr?tOff:tmat;wp.material=scr?(wallDead?wCrack:wm):wOff;tvSync(); // экраны: в игре телевизор выключен, в лобби выключен экран в лифте
        if(lob){btnTxt('press','Выбрать');$('press').disabled=!lobHov;$('press').classList.toggle('ready',!!lobHov)}
        else{btnTxt('press','Нажать кнопку');$('press').disabled=!(p&&canP);$('press').classList.toggle('ready',p&&canP)}
        $('press').classList.toggle('hide',st==='enter'||st==='exit');
        $('cash').disabled=!p;btnTxt('cash',step?'Забрать':'Отменить',step?fmt(bet*mult):'');$('cash').classList.toggle('cancel',!step);$('cross').classList.toggle('on',lob?!!lobHov:canP);
        drawPanel(st==='busy'?2:canP?1:0);drawWall()}
        function fade(c,o,t){const f=$('fade');f.style.transition='opacity '+t+'s';f.style.background=c;f.style.opacity=o}
