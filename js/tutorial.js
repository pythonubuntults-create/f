/* js/tutorial.js - Обучение. Сначала экскурсия по терминалу в лобби (баланс $1,000 не настоящий): профиль, касса, настройки, режим и ставка.
 П отом тренировочный раунд в лифте (подсказки hintText), он заканчивается выигрышем или обрывом - тогда всё возвращается к*ак было (toLobby -> endTutorial).
 Шаги TUT: t - текст, hi - какие кнопки подсвечивать, ok - какие нажатия разрешены, go - страница, куда нужно попасть, next - есть кнопка «Далее», to - куда вернуть после «Далее» */
const TUT=[
    {t:'Добро пожаловать в обучение! Это терминал: наводи прицел на кнопку и нажимай «Выбрать» (на ПК - клик по кнопке). Баланс в обучении - $1,000, он не настоящий.',ok:()=>false,next:1},
    {t:'Начнём с профиля. Нажми «Профиль».',hi:['prof'],ok:id=>id==='prof',go:'prof'},
{t:'Профиль: аватарка и ID из Telegram, баланс, процент успешных раундов и вся статистика - сыграно раундов, оборот, лучший выигрыш и этаж.',ok:()=>false,next:1,to:'home'},
{t:'Теперь касса. Нажми «Касса».',hi:['cash'],ok:id=>id==='cash',go:'wallet'},
{t:'Касса: пополнение и вывод. Выбери способ, введи сумму цифрами и нажми «Пополнить» или «Вывести». Сейчас это тест, баланс просто меняется. Попробуй и жми «Далее».',ok:id=>/^(m[01]|tab[01]|q.|wgo)$/.test(id),next:1,to:'home'},
{t:'Дальше настройки. Нажми «Настройки».',hi:['set'],ok:id=>id==='set',go:'set'},
{t:'Здесь меняется скорость лифта: двери, подъём, прибытие и обрыв. x1 - как задумано, больше - быстрее. Попробуй «+» или «-» и жми «Далее». После обучения скорость вернётся прежней.',ok:id=>/^(s[mp]\d|srst)$/.test(id),next:1,to:'home'},
{t:'Теперь сама игра. Нажми «Играть».',hi:['play'],ok:id=>id==='play',go:'bet'},
{t:'Выбери режим: чем выше шанс обрыва, тем больше иксы, но лифт внутри старее. Для обучения хватит «Стандарта». Переключи режим и жми «Далее».',hi:['md1','md2'],ok:id=>/^md\d$/.test(id),next:1},
{t:'Выбери ставку: быстрые суммы или цифры справа. Потом нажми «Играть». Дальше обучение в самом лифте.',hi:['go'],ok:id=>/^(md\d|ch.*|k.|go)$/.test(id)}];
let tutBal=0,tutBet=10,tutMode=0,tutSpd='',tutHi=[];
function startTutorial(){tutL=true;tutS=0;tutBal=bal;tutBet=bet;tutMode=mode;tutSpd=JSON.stringify(spd);setBal(1000);bet=10;setMode(0);applyWear(0);pg='home';lobMsg={t:'',c:GOLD2};tk='';tutShow();updUI()}
function endTutorial(msg){if(!tutL)return;tutL=false;setBal(tutBal);bet=tutBet;setMode(tutMode);applyWear(mode);try{Object.assign(spd,JSON.parse(tutSpd));saveSpd()}catch(_){}tutHi=[];if(msg)lobMsg={t:msg,c:GOLD2};tk='';tutShow()}
const tutAllow=id=>{const s=TUT[tutS];return!!(s&&s.ok&&s.ok(id))};
function tutAfter(){const s=TUT[tutS];if(s&&s.go&&pg===s.go){tutS++;tutShow()}} // после действия: попали на нужную страницу - следующий шаг
function tutNext(){const s=TUT[tutS];if(!tutL||!s||!s.next)return;if(s.to)pg=s.to;tutS++;tk='';drawLobby();tutShow()}
function tutShow(){const on=tutL&&st==='lobby',s=TUT[tutS],e=$('tut');e.classList.toggle('hide',!on||!s);tutHi=on&&s&&s.hi?s.hi:[];if(!on||!s)return;
    $('tp').textContent='Обучение, шаг '+(tutS+1)+' из '+TUT.length;$('tc').textContent=s.t;$('tnext').classList.toggle('hide',!s.next)}
    $('tnext').onclick=tutNext;$('tskip').onclick=()=>{if(tutL){endTutorial('Обучение закрыто');pg='home';drawLobby();updUI()}};
