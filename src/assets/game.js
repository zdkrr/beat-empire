/* Beat Empire 0.8 — репутация, сделки и персонажи симулируются. */
const GENRES=["Рэп", "Дрилл", "Рейдж", "Бум-бэп", "Поп", "Эмо-рэп", "Трэп", "Фонк", "Электроника", "Ритм-н-блюз", "Русский рок", "Альтернатива", "Танцевальная", "Джаз", "Фолк"];
const COLORS=['#8c8fff','#2bb6ad','#e16c9b','#d9ac68','#5fa9e7','#bc79db','#ef895e','#a6b75a','#67d3e2','#f4b0d0','#f17e6e','#aa9bff','#49d9b7','#eac56c','#a9cb88'];
const ROSTER=[[["OSA",9882721],["урал гайсин",17457611],["Джон Гарик",20626921],["NEWLIGHTCHILD",10213190],["A-THIS 52",17140829],["Heronwater",7883696],["VILLIAN",24322167],["ICEGERGERT",11307507],["OG Buda",5880813],["MACAN",3892062]],[["FrozEX",6381151],["TWI#DRILLY",24360562],["flower016",16895309],["blankuito",26403640],["ZMRK",8638990],["POLTABLETKI",4339776],["kizaru",3879764],["TSB",17605075],["OPT",11414527],["L9XO",13703907]],[["Osamason",12803214],["UnoTheActivist",4473183],["Homixide Gang",11578931],["Rich Amiri",8717087],["Cochise",10937209],["Trippie Redd",5088800],["Yeat",6527372],["Ken Carson",6477910],["Destroy Lonely",7082166],["Playboi Carti",4113580]],[["Semo28",18005822],["ASTRO",24261895],["диаскинтест",18617998],["GH93",23608939],["Vienna I",9580942],["ХОПА",6285189],["Старый Гном",4264557],["TumaniYO",5734930],["Doechii",7334819],["Miyagi & Эндшпиль",4611844]],[["HOLLYFLAME",8198857],["MONA",16462671],["NЮ",6467364],["BEARWOLF",21022190],["Ваня Дмитриенко",9376188],["MIA BOYKA",6767066],["Zivert",5007577],["ANNA ASTI",15691816],["Дима Билан",41110],["ARTIK & ASTI",666984]],[["Shiny Ruby",8663530],["LXNER",7992142],["Logmarin",8605295],["ADRIAN HIS",19005142],["TEMNEE",10996869],["quandor",6423945],["Loqiemean",4545156],["Xcho",7251201],["Pharaoh",749990],["madk1d",13992820]],[["Ricky Hil",4138911],["Ro Ransom",3750870],["Ugly God",4639603],["Lex Luger",1333412],["LOVV66",6988798],["ROCKET",5625690],["Yanix",4462686],["Future",18009],["Travis Scott",999165],["Big Baby Tape",5701276]],[["74blade",13479629],["DRAWMEDEATH",13708129],["NVRVYN",23671667],["aeropixel",27094562],["NIGYL",16782935],["KIRXSHA",19681143],["LXSTURY",15668961],["KILLERNXVA",22057513],["REA4E",17292585],["NUEKI",11175741]],[["1NZZiDENT",17936782],["Police In Paris",21518729],["kvmly",19653299],["Astradreamer",20924547],["Izzamuzzic",4477099],["LONOWN",17590207],["NBSPLV",5466847],["Justice",54408],["The Chemical Brothers",82159],["The Prodigy",12674]],[["supwel",12841054],["Marshal Soul",25880562],["Shifty Brent",24834266],["DJ DANI WOO",23187960],["M'Dee",1023815],["JMSN",1141213],["By Индия",8809832],["Keyshia Cole",3544],["Rihanna",3477],["The Weeknd",611169]],[["TRITIA",5379284],["7Б",41213],["Танцы Минус",41050],["Смысловые Галлюцинации",41051],["Мумий Тролль",41098],["Звери",156427],["Сплин",161243],["ДДТ",358612],["Nautilus Pompilius",41138],["КИНО",41075]],[["CUPSIZE",10946087],["БРЕДИШЬ",12374677],["Essecer",23776931],["Джизус",6285536],["Lumen",41123],["Animal ДжаZ",188970],["Skillet",49258],["Evanescence",110173],["Muse",12048],["Nirvana",9262]],[["SlawikXSound",25866428],["Dan Korshunov",5040985],["KASIMOFF",19243678],["D.HASH",10794968],["ONEIL",9987979],["KILLTEQ",10794972],["Little Big",1280361],["DJ SMASH",155946],["INNA",170642],["David Guetta",452]],[["Your Bunny Wrote",8595612],["Solene Noir",24361005],["Fausto Papetti",220025],["Ирина Отиева",233565],["Melody Gardot",2391],["Diana Krall",2885],["Norah Jones",593],["Nina Simone",8616],["Ella Fitzgerald",2678],["Louis Armstrong",688]],[["SOFV",25653126],["VESNAEVA",25487342],["РАТЬ",26260614],["Settlers",2378493],["Много Луны",25807248],["Irma",3168441],["Otyken",5942226],["Eivør",null],["Green Apelsin",11161384],["AY YOLA",23765954]]];

const AUDIENCE=[1128610,2625368,1329831,1996006,7202616,2128537,7102652,10610711,4949510,8514012,23341,18813,2389,28,27734,324646,4014270,326683,261890,150,129276,77930,34264,243317,270581,959994,864814,314916,257202,1415608,45,7,48057,5248,47020,18692,217564,2276661,420416,8738576,6365828,8622429,5029007,6680413,6583954,8329539,11990917,10197036,10630718,12417298,259775,575115,552165,84513,539645,16132,898475,8486712,160,8192206,20675,352,3466,88560,3027603,1628093,4324653,1278739,946029,7009387,631965,149522,102986,121,1570677,373671,183354,57388,109408,629642,3453710,1829132,3590541,1291916,2375744,2122516,2075621,3756028,2197834,2391816,894828,811043,502372,731087,935249,2416007,6208651,32649,5672758,6019652,1986271,3300840,3299058,2798016,4494526,5051715,4955639,3676168,5251972,7537498,1926247,846904,794658,1464558,1131248,1359405,1664493,2061251,1559022,3544249,1365616,3693891,4233907,3530858,4725311,3977593,2018550,5596349,3898264,6681459,644825,357487,535653,434502,885048,439309,629458,683875,1644175,1182640,614400,275564,427998,2568244,263975,2117564,118167,0,987060,2708415];
const PAID_STARS={'MACAN':6500,'Big Baby Tape':3200};
const STARTER_NAMES=[["local.verse", "verseroom"], ["local.drill", "drillroom"], ["local.rage", "rageroom"], ["local.dust", "dustroom"], ["local.orbit", "orbitroom"], ["local.mood", "moodroom"], ["local.trap", "traproom"], ["local.night", "nightroom"], ["local.volt", "voltroom"], ["local.soul", "soulroom"], ["local.riff", "riffroom"], ["local.echo", "echoroom"], ["local.pulse", "pulseroom"], ["local.blue", "blueroom"], ["local.wood", "woodroom"]];
function newArtists(){return ROSTER.flatMap((group,g)=>group.map(([name,sourceId],i)=>{const rep=[-35,-26,-18,-9,0,0,45,59,73,88][i];return {id:1000+g*10+i,name,sourceId,bio:GENRES[g],rep,initialTier:i<4?'low':i<6?'neutral':'high',talent:[48,53,58,63,65,68,76,82,89,94][i],charm:[48,63,69,55,72,76,78,83,89,94][i],fans:[120,240,480,1000,2500,6000,45000,120000,350000,900000][i]+(g*13%17)*(i+1)*3,genre:g,fee:PAID_STARS[name]||0,color:COLORS[g],profile:PAID_STARS[name]?'fame':i>=6?(i===8?'hit':'open'):'open',real:true,signed:false,collabs:0};})).concat(GENRES.flatMap((genre,g)=>[0,1].map(i=>({id:2000+g*2+i,name:STARTER_NAMES[g][i],bio:genre,rep:0,initialTier:'neutral',talent:24+i*8,charm:35+i*8,fans:140+g*17+i*260,genre:g,fee:0,color:COLORS[g],profile:'open',starter:true,real:false,signed:false,collabs:0}))));}
const MARKET=[
 {title:'Нас укроет ночь',artist:'MACAN, Kiliana',aid:[6,8],genre:4,rank:1,listeners:460355,release:'18.12.2026',code:'NIGHT',colors:['#263758','#8da6b3']},
 {title:'ДИНАСТИЯ',artist:'VILLIAN, madk1d',aid:[4,5],genre:0,rank:2,listeners:330048,release:'2026',code:'DYNASTY',colors:['#63413c','#edc57e']},
 {title:'Земляк',artist:'Koss, ПЛУТТО',aid:[12,13],genre:0,rank:3,listeners:290417,release:'2026',code:'ZEMLYAK',colors:['#536347','#dfbc72']},
 {title:'Не виновен',artist:'ICEGERGERT, A-THIS 52',aid:[7,14],genre:0,rank:4,listeners:281325,release:'2026',code:'NOT GUILTY',colors:['#22354c','#b6a3d9']},
 {title:'Terminal C',artist:'MACAN',aid:[6],genre:0,rank:5,listeners:212287,release:'2026',code:'TERMINAL',colors:['#38617c','#afc9db']},
 {title:'Запах духов',artist:'MACAN, Полка',aid:[6,17],genre:4,rank:6,listeners:208898,release:'2026',code:'PERFUME',colors:['#814854','#e5b8a8']},
 {title:'Windows',artist:'Big Baby Tape, kizaru',genre:6,rank:7,listeners:195817,release:'2026',code:'WINDOWS',colors:['#2b4773','#9daef4']},
 {title:'Без названия 2',artist:'MACAN',aid:[6],genre:0,rank:8,listeners:191958,release:'2026',code:'UNTITLED 2',colors:['#6c5146','#e8c9a0']},
 {title:'КИС Ю',artist:'NEXTIME, Даник',aid:[15,16],genre:4,rank:9,listeners:190451,release:'2026',code:'KISS U',colors:['#ab5475','#f3b0ce']},
 {title:'Международная',artist:'Weeka',aid:[11],genre:4,rank:10,listeners:190334,colors:['#316968','#9de5d0']},
 {title:'Last Christmas (из фильма «Рождество на двоих»)',artist:'Wham!',genre:4,rank:11,listeners:179362,colors:['#a93d48','#e8d8ba']},
 {title:'Новогодняя',artist:'Дискотека Авария',genre:4,rank:12,listeners:168994,colors:['#30687b','#f4e3aa']},
 {title:'Весь этот мир',artist:'NEMIGA, Дорогой Дневник',genre:4,rank:13,listeners:162758,colors:['#606b9b','#e2bcb6']},
 {title:'Украсть тебя',artist:'МАЯК X',genre:4,rank:14,listeners:147816,colors:['#697378','#ece1b7']},
 {title:'Шадэ',artist:'By Индия, Xcho, MOT',genre:4,rank:15,listeners:141977,colors:['#776348','#dab994']},
 {title:'Goodbye America',artist:'MACAN',genre:0,rank:16,listeners:140448,colors:['#242d50','#bf8165']},
 {title:'tipa',artist:'MACAN, YASMI',genre:0,rank:17,listeners:135125,colors:['#74619a','#c8bcda']},
 {title:'ЭКСПОНАТ',artist:'MIA BOYKA',genre:4,rank:18,listeners:134213,colors:['#a2468f','#f4d0dc']},
 {title:'Я ТЕБЯ МОГНУ',artist:'ЦУЕФА, Вирсавия, Милана Некрасова, LIZOGUB, Давид Туров',genre:4,rank:19,listeners:125494,colors:['#524979','#ee996f']},
 {title:'Сгореть',artist:'NAVAI',genre:5,rank:20,listeners:123588,colors:['#563640','#e69456']}];

const EQUIP=[
 {name:'Студийные наушники',desc:'+64 к качеству битов',price:90,kind:'q',v:5,stage:0,icon:'◉'},
 {name:'MIDI-контроллер',desc:'+77 к качеству битов',price:135,kind:'q',v:6,stage:0,icon:'▥'},
 {name:'Аудиоинтерфейс',desc:'+77 к качеству битов',price:190,kind:'q',v:6,stage:0,icon:'▣'},
 {name:'Студийные мониторы',desc:'+102 к качеству битов',price:245,kind:'q',v:8,stage:0,icon:'◉'},
 {name:'Быстрый компьютер',desc:'−1 сек к созданию бита',price:300,kind:'speed',v:1,stage:1,icon:'▤'},
 {name:'Вокальный микрофон',desc:'+8 к качеству записей',price:195,kind:'rec',v:8,stage:1,icon:'♩'},
 {name:'Акустические панели',desc:'+8 к качеству записей',price:275,kind:'rec',v:8,stage:1,icon:'▥'},
 {name:'Вокальная кабина',desc:'−3 сек к записи трека',price:420,kind:'recordSpeed',v:3,stage:1,icon:'▣'},
 {name:'Аналоговый синтезатор',desc:'+153 к качеству битов',price:505,kind:'q',v:12,stage:2,icon:'▥'},
 {name:'Профессиональный пульт',desc:'+12 к качеству записей',price:645,kind:'rec',v:12,stage:2,icon:'▤'},
 {name:'Второй рабочий компьютер',desc:'Ещё один слот производства',price:715,kind:'slots',v:1,stage:2,icon:'▤'},
 {name:'Мастеринг-система',desc:'+128 к качеству битов',price:975,kind:'q',v:10,stage:2,icon:'◇'},
 {name:'Оптимизация рабочего места',desc:'−1 сек к созданию бита',price:105,kind:'speed',v:1,stage:0,icon:'▤'},
 {name:'Быстрый SSD',desc:'−2 сек к созданию бита',price:420,kind:'speed',v:2,stage:1,icon:'▤'},
 {name:'Мощный процессор',desc:'−2 сек к созданию бита',price:910,kind:'speed',v:2,stage:2,icon:'▤'}];
const STAGES=[{name:'Спальня',sub:'01 / СПАЛЬНЯ',price:0,rep:0},{name:'Домашняя студия',sub:'02 / СТУДИЯ',price:290,rep:12},{name:'Независимый лейбл',sub:'03 / ЛЕЙБЛ',price:1170,rep:30}];
const FORMATS=[{name:'Своё видео',desc:'Бесплатная публикация со своим звуком. Раз в минуту на весь лейбл.',cost:0,base:.9,viral:.025,cooldown:60},{name:'Лирик-видео',desc:'Текст и монтаж, больше охват и удержание.',cost:30,base:2,viral:.055,cooldown:15},{name:'Клип / челлендж',desc:'Съёмка и продвижение, больше шанс на тренд.',cost:65,base:3.3,viral:.12,cooldown:15}];
const TITLE_WORDS=[['Тишина','Город','Драйв','Пульс','Огонь','Без правил','Перекрёсток','Миллион шагов'],['На районе','Тени','Холод','Без тормозов','На грани','Тёмный двор'],['Искры','Энергия','На максимуме','Разгон','Вспышка','Вне системы'],['Дневник','Переулки','Старые фото','Чернила','На плёнке','В такт'],['До утра','Твой свет','Рядом','Лето','Бесконечность','Снова вместе'],['Снег внутри','Не звони','Пустые окна','Последний раз','Осколки','Так далеко'],['Наличные','Сквозь дым','На высоте','Новый уровень','Скорость','Без сна'],['Ночной дрифт','Дальний свет','Асфальт','Подземка','Тёмная трасса','До отсечки'],['Горизонт','Частоты','Лунный свет','Невесомость','Вибрации','После полуночи'],['Между нами','Тёплый дождь','Наедине','Медленный танец','Нежность','Твой голос'],['Стены дрожат','Чужие крыши','Ветер с окраин','На проводах'],['Трещины','Сбитый ритм','Против света','Нечёткий контур'],['Не гаси свет','Ритм этажей','До рассвета','Танцуй ещё'],['Синий час','Пустое кафе','Мягкий свет','Дождь на стекле'],['Письмо из леса','За рекой','Тропы','Белый клевер']];
const TITLE_PREFIX=['Вне','После','Без','Вместо','До','Между','Сквозь','Навстречу'];
const TITLE_NOUNS=['времени','сна','шума','света','огней','тишины','дождя','ветра','снов','звёзд','облаков','полуночи','горизонта','прощания','прошлого','будущего'];
const TITLE_SOLO='Пульс|Зарево|Колыбельная|Поздно|Оттепель|Дежавю|Ультрамарин|Кассета|Обрыв|Маяк|Самолёты|Апрель|Бездна|Тишина|Космос|Полдень|Разворот|Шёпот|Искры|Пена|Гудки|Север|Лифт|Портрет|Холодно|Трамвай|Письма|Изнанка|Трафик|Пауза|Дома|Облака|Глубина|Радио|Пыльца|Фейерверк|Лабиринт|Акустика|Невесомость|Секунда|Метель|Кварц|Реликт|Чужие|Знаки|Платформа|Рассвет|Амнезия'.split('|');
const TITLE_LINES='Не буди меня|Три минуты до весны|Свет в твоём окне|Остались на плёнке|Иду на красный|До конца маршрута|Дальше без меня|Города не спят|Встретимся во сне|На другом берегу|Только не молчи|Не ищи меня|Если завтра дождь|Никто не узнает|Почему так тихо?|Всё равно вернусь|Вне зоны доступа|Неизвестный номер|Не тот этаж|Вчера был июль|Пока горят окна|Нас двое|Не отвечай|Мимо кассы|Плавимся|Ну и пусть|Кто здесь?|Ничего лишнего|Руки в карманы|Танцы на кухне|Сотри мой номер|Твой последний лайк|Ночью проще|Время вышло|Дай мне знак|Между нами снег|Смотри под ноги|Забыл ключи|Шум в наушниках|Пять минут тишины|Ни слова о нас|Спи спокойно|Скоро на месте|Снова без сна|Пустой перрон|Дым над водой|А что потом?|На память|Без лишних слов|Вместо письма|Весь мир на паузе|День без тебя|Голос за кадром|Время на двоих|Дыши глубже|Дома не ждут|По встречной|Плыви за мной|Хватит ждать|Где мы теперь?|Вроде бы лето|Только для своих|Держи меня крепче|Отпустило|Вдох, выдох|Больше не больно|С чужого балкона|Люблю и ненавижу|Налево от луны|Над городом|Всё по кругу|Девять жизней'.split('|');
function titleBase(g,r){const mode=r();const choose=xs=>xs[Math.floor(r()*xs.length)];if(mode<.2)return choose(TITLE_SOLO);if(mode<.45)return choose(TITLE_LINES);if(mode<.57)return choose(TITLE_WORDS[g]||TITLE_WORDS[0]);if(mode<.7)return choose(TITLE_PREFIX)+' '+choose(TITLE_NOUNS);if(mode<.82)return choose(['Час','Письмо','Ночь','Дорога','Лето','Дождь','Вечер','Сон','Ветер','Утро','Сигнал'])+' '+choose(['на крыше','без тебя','в апреле','за стеклом','на двоих','в пустоте','в метро','издалека','на повторе','в тумане','вне сети']);if(mode<.91)return choose(['Квартира','Маршрут','Поезд','Переулок','Сектор','Район','Подъезд'])+' №'+(1+Math.floor(r()*99));return String(Math.floor(r()*24)).padStart(2,'0')+':'+String(Math.floor(r()*60)).padStart(2,'0')+choose(['',' • не сплю',' в пути',' на часах']);}
const TITLE_EXTRA='после титров|сердце на авиарежиме|неоновый след|минус один|ошибка 404|ближе к нулю|вторая сторона|без гравитации|тёплый бетон|чёрный экран|последний дубль|полярная ночь|стеклянный город|нечаянно|нулевая точка|светофоры|пустой чат|под кожей|лишний кадр|больше воздуха|другой исход|сохранить как|нет сигнала|тонкая грань|между строк|против течения|на вылет|белый шум|шёлковый дым|мимо орбиты|в кармане звёзды|снова сначала|после дождя|выше крыш|сто причин|уходи красиво|чёрный лёд|пульс района|не слышу|без даты|позывные|на краю|нет ответа|не отпускай|всё горит|пятый этаж|громче слов|наизнанку|песок в часах|бессонные окна|по ту сторону|время не ждёт|без координат|холодные руки|половина луны|кадры без звука|и всё-таки|неон и пепел|просто исчезни|поздний экспресс'.split('|');
function titleVariant(g,r){const raw=r()<.30?TITLE_EXTRA[Math.floor(r()*TITLE_EXTRA.length)]:titleBase(g,r),style=r();return style<.32?raw.toLowerCase():style<.58?raw.toUpperCase():raw[0].toUpperCase()+raw.slice(1);}
function generateTitle(g=0){const used=new Set([...S.tracks,...S.jobs,...S.beats,...S.beatCredits,...S.artists.flatMap(a=>a.releases||[])].map(t=>String(t.title||t.trackTitle||'').toLowerCase()));let title;for(let i=0;i<32;i++){title=titleVariant(g,Math.random);if(!used.has(title.toLowerCase()))return title;}return title+' · '+(S.seq+1);}
const CREATORS=["@luna.moves","@mashavibe","@streetframe","@kira.vision","@nightcut","@dance.anya","@vibe.archive","@pixelboy","@sofie.edit","@city.mood","@nika.mov","@reelghost"];
const USER_FORMATS=['Танцевальный тренд','Эдит под твой звук','Видео из городской жизни','Лирик-видео','Авторский ролик'];
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b)),random=(a,b)=>a+Math.random()*(b-a),int=(a,b)=>Math.floor(random(a,b+1)),pick=a=>a[int(0,a.length-1)];
const ROYALTY_RATE=.019, BEAT_SHARES=[.05,.10,.20,.30], ROYALTY_PERIOD=120;
const GENRE_BEATS=[0,2,4,7,10,14,18,23,29,36,44,53,63,75,90];
function genreUnlocked(g,state=S){return Number.isInteger(g)&&!!GENRES[g]&&(state.made>=GENRE_BEATS[g]||state.learnedGenres.includes(g));}
function genreCount(){return GENRES.filter((_,g)=>genreUnlocked(g)).length;}
function labelListeners(){const streams=S.tracks.reduce((n,t)=>n+(Number(t.streams)||0)*(t.album?1.85:1),0);return streams>0?Math.max(1,Math.round(streams**.88)):0;}
const PRODUCERS=[["erdo",0,460,115,57],["elisha",0,680,165,73],["Amin Swearlow",0,820,200,82],["NIgma prod.",1,340,90,49],["TSB",1,570,140,65],["YOUNG PLUCK BEATZ",1,740,180,77],["CAKEBOY",2,830,200,83],["baggo",2,540,135,63],["prod.by.gash",2,690,170,73],["ELPRESBOY",3,510,125,61],["DJ Premier",3,870,210,86],["The Alchemist",3,790,190,80],["Slava Marlow",4,870,210,86],["Fargo",4,920,220,89],["Галат",4,650,160,70],["dexey!",5,850,205,84],["daybytheday1",5,590,145,66],["Bryte",5,700,170,74],["youngslashprod",6,800,195,81],["Aarne",6,940,225,91],["Waves B",6,690,170,73],["tainiykick",6,760,185,78],["Lastfragment",7,480,120,59],["DVRST",7,880,210,87],["Nateki",7,640,155,70],["nowaycvv",8,770,185,79],["Øneheart",8,900,215,88],["SLAMER LIM",8,570,140,65],["Padillion",9,720,175,75],["notna",9,640,155,70],["Geraprosto",9,490,125,59],["Найтн",10,560,140,64],["Илья JazzOFF",10,680,165,73],["White Punk",10,860,210,85],["Мура",11,570,140,65],["demarcxx",11,740,180,77],["Kolya Funk",12,830,200,83],["DJ GRIZLI",12,650,160,70],["Alex Davia",12,750,180,78],["Гасан Багиров",13,810,195,82],["Алиса Бендер",13,590,145,66],["Ярослав Сапожинский",13,690,170,73],["Владимир Осинский",14,850,205,84],["Павел Паньковский",14,630,155,69],["Кирилл Шульдешов",14,510,125,61]].map(([name,genre,quality,salary,duration],i)=>({id:5000+i,name,genre,quality,salary,duration,fee:Math.round((salary*.85+15)/5)*5}));
const PRODUCER_MIN_TERM=90,PRODUCER_MAX_TERM=900;
function fresh(){return {v:3,newsDemand181:true,career16:true,awards:[],awardPeriod:0,awardsBoost:0,tours:[],tourManager:false,analytics:[],moreUnlocks:{},balance10:true,quality1000:true,producerContracts14:true,personalMade:0,producerPurchases:{},tutorialStep:0,seenUnlocks:{},producerTeam:[],campaignUnlocked:false,ledger:[],promoPlans:[],quiet:true,manager:null,requestAfter:0,industry:[],labelClips:[],labelViews:0,labelPosts:0,personalViews:0,fanViews:0,personalLikes:0,labelLikes:0,fanLikes:0,labelRep:0,labelPaid:0,labelPending:0,loyalty:0,questReady:{},cleanInbox:true,questRewards:{},questNotifications:[],genreSkill:1,learnedGenres:[],conversations:{},beatCredits:[],freeReady:0,money:0,rep:0,followers:0,t:0,quarter:0,pending:0,paid:0,lastPay:0,history:[],stage:0,equipment:[],staff:{engineer:false},genre:0,beats:[],jobs:[],tracks:[],clips:[],artists:newArtists(),legacyArtists:[],trend:0,trendUntil:420,seq:0,sold:0,made:0,totalStreams:0,ugc:0,notifications:[],won:false,career:1,stageName:'',label:'',onboarded:false,sfx:true};}
let S=fresh();
function migrate(old){const now=Object.assign(fresh(),old,{v:3,artists:newArtists(),legacyArtists:[],onboarded:false,sfx:true,label:old.label==='INDEPENDENT'?'':old.label||''});const map={};for(const a of old.artists||[]){const n=now.artists.find(x=>x.name.toLowerCase()===a.name.toLowerCase());if(n){map[a.id]=n.id;n.signed=!!a.signed;n.collabs=a.collabs||0;}else{const legacy={...a,id:3000+a.id};map[a.id]=legacy.id;now.legacyArtists.push(legacy);}}for(const t of now.tracks)if(t.aid!==null)t.aid=map[t.aid]??null;for(const j of now.jobs){if(j.type==='record'&&j.aid!==null)j.aid=map[j.aid]??null;if(j.type==='beat'){const left=Math.max(1,j.end-now.t);j.end=now.t+Math.min(left,10);j.duration=10;}}return now;}
function upgradeSave(old){
  const state=old.v===2?migrate(old):Object.assign(fresh(),old);
  if(old.genreSkill!==1){
    const known=[state.genre,state.autoGenre,...state.beats.map(b=>b.genre),...state.tracks.map(t=>t.genre),...state.jobs.map(j=>j.type==='beat'?j.genre:j.beat?.genre)];
    state.learnedGenres=[...new Set(known.filter(g=>Number.isInteger(g)&&g>0&&g<10))];
  }
  if(!old.quality1000){const seen=new Set();const convert=b=>{if(b&&typeof b.quality==='number'&&!seen.has(b)){seen.add(b);b.quality=clamp(Math.round(b.quality*10),1,1000);}};state.beats.forEach(convert);state.beatCredits.forEach(convert);for(const j of state.jobs){convert(j.beat);(j.album||[]).forEach(convert);}for(const c of Object.values(state.conversations)){convert(c.invite?.beat);convert(c.gift);}for(const t of state.tracks)(t.album||[]).forEach(convert);state.personalMade=state.made;state.tutorialStep=old.onboarded?99:0;state.seenUnlocks={label:!!(state.label||state.manager||state.artists.some(a=>a.signed)),campaign:!!(state.campaignUnlocked||state.totalStreams>=1000),producers:state.stage>=1};state.quality1000=true;}
  const ids=new Set(state.artists.map(a=>a.id));
  state.artists.push(...newArtists().filter(a=>!ids.has(a.id)));
  if(old.career!==1){
    state.stageName=old.label||'';
    state.label='';
  }
  if(!old.cleanInbox){
    for(const [id,c] of Object.entries(state.conversations)){
      const oldMessages=c.messages, unread=new Set(oldMessages.filter(m=>m.from!=='you').slice(Math.max(0,oldMessages.filter(m=>m.from!=='you').length-c.unread)));
      c.messages=oldMessages.filter(m=>!(m.from==='system'&&m.text.startsWith('Заявка на «')&&m.text.endsWith('закрыта: бит уже недоступен.')));
      if(!c.messages.some(m=>m.from!=='you')&&c.messages.every(m=>m.text.startsWith('Отправлен бит «'))&&!c.invite&&!c.gift){delete state.conversations[id];continue;}
      c.unread=c.messages.filter(m=>unread.has(m)).length;
    }
    state.cleanInbox=true;
  }
  for(const c of Object.values(state.conversations))if(c.gift){if(!c.invite)c.invite={beat:c.gift};delete c.gift;}
  for(const c of state.beatCredits)if(c.lost>0&&!c.claim)c.claim={amount:Math.round(c.lost*100)/100,status:'open'};
  const player=state.tracks.reduce((n,t)=>n+(Number(t.streams)||0),0);
  for(const t of state.tracks)if(!t.popularity){const a=state.artists.find(a=>a.id===t.aid),guest=a?audience(a):0,own=Math.round(player**.88);t.popularity={player:own,guest,playerBoost:audienceBoost(own)*3.3,guestBoost:audienceBoost(guest)*4.3};}
  for(const a of state.artists)if(a.signed&&a.signedAt==null)a.signedAt=state.t;
  for(const c of state.beatCredits)if(c.labelShare==null)c.labelShare=false;
  for(const a of state.artists){a.fines=a.fines||0;a.debt=a.debt||0;a.repaid=a.repaid||0;a.recovery=a.recovery||0;}
  if(!old.labelClips)for(const c of state.clips){const key=c.user?'fan':'personal';state[key+'Views']+=c.views;state[key+'Likes']+=c.likes;}
  for(const a of state.artists){a.rate??=10;a.lastRelease=Math.max(a.lastRelease??-60,...(a.releases||[]).map(t=>t.created),...state.tracks.filter(t=>t.aid===a.id).map(t=>t.created),...state.artists.flatMap(x=>(x.releases||[]).filter(t=>t.guestId===a.id).map(t=>t.created)),...state.beatCredits.filter(c=>c.aid===a.id&&c.launched&&c.releaseAt<=state.t).map(c=>c.releaseAt));}
  if(!old.balance10){state.balance10=true;state.requestAfter=state.t+150;state.lastRelease=Math.max(-60,...state.tracks.map(t=>t.created));for(const a of state.artists){a.advanceAfter=state.t+int(180,420);a.promoAfter=state.t+120;}for(const c of state.beatCredits)if(c.releaseAt<=state.t)c.launched=true;
  for(const a of state.artists){let last=a.lastRelease;for(const c of state.beatCredits.filter(c=>c.aid===a.id&&!c.launched).sort((a,b)=>a.releaseAt-b.releaseAt)){c.releaseAt=Math.max(c.releaseAt,last+60);last=c.releaseAt;}}}
  state.producerTeam=Array.isArray(state.producerTeam)?state.producerTeam.filter(e=>PRODUCERS.some(p=>p.id===e.pid)):[];
  // One-time upgrade: remove the old unlimited test employee, preserve existing ready beats.
  state.staff={engineer:!!state.staff?.engineer};delete state.auto;delete state.autoGenre;
  state.jobs=state.jobs.filter(j=>!(j.type==='beat'&&j.producerId==null&&j.auto));
  if(!old.producerContracts14){
    const next=[];
    for(const e of state.producerTeam){const p=PRODUCERS.find(x=>x.id===e.pid),left=Math.max(0,(e.paidUntil||0)-state.t),jobs=state.jobs.filter(j=>j.type==='beat'&&j.producerId===e.pid).sort((a,b)=>a.end-b.end);if(!left&&!jobs.length)continue;
      const end=Math.max(state.t+left,...jobs.map(j=>j.end)),id=++state.seq,space=Math.max(0,24-state.beats.length-state.jobs.filter(j=>j.type==='beat').length),freeTime=Math.max(0,end-Math.max(state.t,...jobs.map(j=>j.end))),extra=Math.min(space,Math.floor(freeTime/p.duration));
      const c={id,pid:e.pid,start:state.t,end,count:jobs.length+extra,done:0,price:0,mode:e.mode==='market'?'market':'stock'};
      for(const j of jobs){j.contractId=id;if(!j.custom)j.auto=c.mode==='market';}
      for(let i=0;i<extra;i++){const due=end-(extra-1-i)*p.duration;state.jobs.push({id:++state.seq,type:'beat',producerId:p.id,creator:p.name,genre:p.genre,qualityBase:p.quality,contractId:id,auto:c.mode==='market',custom:false,targetAid:-1,begin:due-p.duration,end:due,duration:p.duration});}
      if(c.count)next.push(c);else if(left)state.money+=Math.round(p.salary*left/120);
    }state.producerTeam=next;state.producerContracts14=true;
  }
  if(!old.newsDemand181){
    const artists=new Map([...state.artists,...state.legacyArtists].map(a=>[a.id,a]));
    state.industry=(state.industry||[]).filter(n=>{
      const a=artists.get(n.id),other=artists.get(n.other);if(!a)return false;
      if(/мерч|винил|тур|оркестр|фестиваль|фестивале/i.test(n.text))return newsMetrics(a,state.t).listeners>=60000;
      return newsEligible(a,n.type,other,state.t);
    });
    state.newsDemand181=true;
  }
  state.ledger=Array.isArray(state.ledger)?state.ledger:[];state.promoPlans=Array.isArray(state.promoPlans)?state.promoPlans:[];state.campaignUnlocked=!!(state.campaignUnlocked||state.totalStreams>=1000||state.tracks.reduce((n,t)=>n+(t.streams||0),0)>=1000||state.tracks.some(t=>t.campaign)||state.promoPlans.some(p=>p.kind==='own'));
  if(state.promoPlans.length){const count=state.promoPlans.length;state.ledger.unshift({id:++state.seq,text:"Обновление 1.7 · отменены незапущенные планы промо: "+count,amount:0,type:"decision",t:state.t});state.promoPlans=[];}
  if(state.manager){state.manager.autoBudget=0;state.manager.reserve=0;state.manager.autoSpent=0;}
  for(const a of state.artists){if(a.signed){a.contractEnd??=0;a.contractTerm??=0;a.singleInterval??=180;a.nextSingle??=state.t+a.singleInterval;}}
  if(!old.career16){state.trendUntil=Math.max(state.trendUntil||0,state.t+300);state.awardPeriod=Math.floor(state.t/600);for(const t of state.tracks){if(t.album)for(const [i,x] of t.album.entries())x.streams=Math.floor(t.streams/t.album.length)+(i<t.streams%t.album.length?1:0);t.analyticsStart=t.streams||0;}state.career16=true;}
  return state;
}
function loadGame(){try{const raw=(typeof AndroidStore!=='undefined'&&AndroidStore.load())||localStorage.getItem('beat-empire-v3')||localStorage.getItem('beat-empire-v2');if(raw){const old=JSON.parse(raw);if((old.v===3||old.v===2)&&Array.isArray(old.artists)&&Array.isArray(old.tracks))S=upgradeSave(old);}}catch(e){}}
function saveGame(sync=false){try{const val=JSON.stringify(S);if(typeof AndroidStore!=='undefined'){if(sync&&AndroidStore.saveNow)AndroidStore.saveNow(val);else AndroidStore.save(val);}else localStorage.setItem('beat-empire-v3',val);}catch(e){}}

const uid=()=>++S.seq,bonus=k=>S.equipment.reduce((n,id)=>n+(EQUIP[id].kind===k?EQUIP[id].v:0),0),prodSlots=()=>1+bonus('slots'),recordSlots=()=>1+(S.staff.engineer?1:0),beatBy=id=>S.beats.find(x=>x.id===+id),trackBy=id=>S.tracks.find(x=>x.id===+id),artistBy=id=>S.artists.find(x=>x.id===+id)||S.legacyArtists.find(x=>x.id===+id),repAdjust=v=>S.rep=clamp(Math.round(S.rep+v),-100,100);
function note(text,type='info',sound){S.notifications.unshift({text,type,t:S.t});S.notifications=S.notifications.slice(0,40);if(typeof onNotice==='function'&&(!S.quiet||type==='hot'||(type==='good'&&S.t>=(S.noticeAfter||0)))){S.noticeAfter=S.t+12;onNotice(text,type,sound);}}
function journal(text,amount=0,type='decision'){S.ledger.unshift({id:uid(),text,amount:Math.round(amount*100)/100,type,t:S.t});S.ledger.length=Math.min(100,S.ledger.length);}
function reservedPromo(){return 0;}
function labelUnlocked(){return !!(S.label||S.manager||[...S.artists,...S.legacyArtists].some(a=>a.signed));}
function campaignsUnlocked(){return !!(S.campaignUnlocked||questMetrics().streams>=1000||S.tracks.some(t=>t.campaign));}
function freeCash(){return Math.max(0,S.money);}
function financialSummary(){const all=[...S.artists,...S.legacyArtists];return {advanceLoss:all.reduce((n,a)=>n+(a.advanceLoss||0),0),cash:S.money,reserved:reservedPromo(),free:freeCash(),pending:S.pending,labelPending:S.labelPending,debt:all.reduce((n,a)=>n+(a.debt||0),0),next:120-S.t%120,active:S.tracks.filter(t=>campaignActive(t)).length+all.reduce((n,a)=>n+(a.releases||[]).filter(t=>t.promo?.end>S.t).length,0)+S.beatCredits.filter(t=>t.promo?.end>S.t).length};}
function releaseQueue(){return [...S.jobs.filter(j=>j.type==='record').map(j=>({kind:'record',id:j.id,title:j.title,artist:j.aid==null?stageName():j.outside?artistBy(j.aid)?.name+' × '+stageName():stageName()+' × '+artistBy(j.aid)?.name,due:j.end,aid:j.aid,album:!!j.album,invited:!!j.invited,outside:!!j.outside,promoFormat:j.promoFormat||0})),...S.beatCredits.filter(c=>!c.launched&&c.releaseAt>S.t).map(c=>({kind:'credit',id:c.id,title:c.title,artist:c.artist,due:c.releaseAt,aid:c.aid}))].sort((a,b)=>a.due-b.due);}
function temperament(a){const n=(Math.imul(a.id,31)>>>0)%4;return ['Ценит качество','Ориентирован на гонорар','Ценит сроки','Хочет творческую свободу'][n];}
function chatImportant(a){const c=S.conversations[a.id];return !!(a.tourRequest||c?.contract||c?.invite||c?.follow||c?.waiting||a.request||a.issue||(!S.manager&&a.promoRequest)||S.beats.some(b=>offerState(b,a.id)?.status==='bargain')||S.beatCredits.some(x=>x.aid===a.id&&['open','refused','court'].includes(x.claim?.status)));}
function dialogueReply(id,action){const a=artistBy(id),c=a&&conversation(id);if(!a||!c?.follow||c.waiting)return fail('Нет вопроса для ответа');if(!['together','honest','later'].includes(action))return fail('Выбери ответ');const f=c.follow;delete c.follow;let delta=action==='together'?3:action==='honest'?2:0;if(action==='together'&&temperament(a)==='Ценит качество')delta+=2;if(action==='honest'&&temperament(a)==='Ценит сроки')delta+=2;message(id,'you',action==='together'?'Давай продолжим работать в этом направлении.':action==='honest'?'Разберём результат и улучшим следующий релиз.':'Сейчас занят, вернёмся к этому позже.');c.waiting={due:S.t+replyDelay(a),delta,title:f.title,action,success:f.success};journal('Ответ '+a.name+' по «'+f.title+'»');saveGame();return ok('Ответ отправлен');}
function dialogueTick(){for(const a of S.artists){const c=S.conversations[a.id];if(!c)continue;if(c.waiting&&c.waiting.due<=S.t){const w=c.waiting;delete c.waiting;const d=changeTrust(a,w.delta);message(a.id,'artist',(w.action==='later'?['Хорошо, не буду торопить.','Окей, бро, напиши позже.'][a.id%2]:w.action==='honest'?'Согласен. '+(temperament(a)==='Ценит сроки'?'Главное, не затягивать со следующим релизом.':'Учтём результат и подберём звук.'):'Отлично. '+(temperament(a)==='Ценит качество'?'Только давай держать качество.':'Продолжим работу.'))+trustMessage(d));if(w.success&&w.action==='together'&&!c.invite&&trust(a)>=35){const b=S.beats.find(b=>b.genre===a.genre&&b.quality>=55);c.invite=b?{ownId:b.id}:{beat:null};message(a.id,'artist',b?'Мне нравится «'+b.title+'». Запишем на нём фит?':'Давай запишем новый фит. Подберём бит.');}saveGame();}}}
function followup(a,t,success){if(!a)return;const c=conversation(a.id);if(c.follow||c.waiting||(c.followAfter||0)>S.t)return;c.follow={title:t.title,success};c.followAfter=S.t+240;message(a.id,'artist',(success?'«'+t.title+'» хорошо заходит. Продолжим в этом духе?':'«'+t.title+'» пока слабее ожиданий. Как думаешь, что делать дальше?'));}
function contractTick(){for(const a of S.artists){if(!a.signed||!a.contractEnd)continue;const left=a.contractEnd-S.t;if(left<=0){if(left===0&&a.singleInterval&&S.t>=a.nextSingle&&!releaseWait(a)&&!(a.breakUntil>S.t))npcRelease(a);manageArtist(a.id,'release');journal('Срок договора истёк · '+a.name);message(a.id,'artist','Срок договора закончился. Можем обсудить новый.');}else if(left<=60&&!a.endWarned){a.endWarned=true;message(a.id,'system','До окончания договора '+left+' сек. Новые начисления прекратятся.');if(S.manager)managerMessage('Скоро заканчивается контракт '+a.name+'.');}}}
const ok=text=>({ok:true,text}),fail=text=>({ok:false,text});
function beatDuration(){return Math.max(3,10-bonus('speed')-Math.min(3,Math.floor((S.personalMade||0)/18)));}
function naturalQuality(){return Math.min(300,20+Math.floor((S.personalMade||0)*5.6));}
function personalQuality(practice=0){return clamp(Math.round(naturalQuality()+bonus('q')*600/47+random(-5,5)+practice*.5-2),1,Math.min(bonus('q')?900:300,naturalQuality()+Math.round(bonus('q')*600/47)+5));}
function manualBeatJobs(){return S.jobs.filter(j=>j.type==='beat'&&j.producerId==null);}
function availableBeatSpace(){return Math.max(0,24-S.beats.length-S.jobs.filter(j=>j.type==='beat').length);}
function producerBy(id){return PRODUCERS.find(p=>p.id===+id);}
function employeeBy(id){return S.producerTeam.find(e=>e.pid===+id);}
function producerCatalog(p){const cycle=Math.floor(S.t/240);return Array.from({length:6},(_,i)=>{const key=p.id+'-'+cycle+'-'+i,quality=clamp(p.quality+(i-2)*23,1,1000),title=TITLE_WORDS[p.genre][(i+cycle+p.id)%TITLE_WORDS[p.genre].length]+' / '+(i+1);return {key,quality,title,price:Math.round((24+quality*.085+(i%2)*12)/5)*5,bought:!!S.producerPurchases[key]};});}
function buyProducerBeat(id,key){const p=producerBy(id),b=p&&producerCatalog(p).find(x=>x.key===key);if(!b||b.bought)return fail('Бит уже продан или каталог обновился');if(!availableBeatSpace())return fail('Каталог заполнен');if(freeCash()<b.price)return fail('Не хватает денег');S.money-=b.price;S.producerPurchases[key]=true;S.beats.unshift({id:uid(),title:b.title,genre:p.genre,quality:b.quality,creator:p.name,producerId:p.id,created:S.t,listed:false});journal('Куплен бит «'+b.title+'» · '+p.name,-b.price);saveGame();return ok('Бит в студии · доступен для релиза или перепродажи');}
function producerJobs(id){return S.jobs.filter(j=>j.type==='beat'&&j.producerId===+id).sort((a,b)=>a.end-b.end);}
function producerLimit(){return S.stage>=2?20:S.stage>=1?6:0;}
function producerActive(e){return !!e&&e.end>S.t&&e.done<e.count;}
function producerContractQuote(id,term,count,fast=false){const p=producerBy(id);term=Number(term);count=Number(count);const interval=fast?60:90;if(!p||!Number.isInteger(term)||term<PRODUCER_MIN_TERM||term>PRODUCER_MAX_TERM||term%30!==0||!Number.isInteger(count)||count<1||count>Math.floor(term/interval))return null;const price=Math.round((p.salary*.36*count+p.salary*.14*term/120)*(fast?1.35:1)/5)*5;return {p,term,count,price,interval,fast};}
function producerContractError(id,term,count,fast=false){const q=producerContractQuote(id,term,count,fast);if(!q)return 'Количество битов не помещается в срок';if(S.stage<1)return 'Нужна домашняя студия';if(employeeBy(id))return 'У продюсера уже есть действующий договор';if(S.producerTeam.length>=producerLimit())return 'Расширь студию для большей команды';if(producerJobs(id).length)return 'Сперва дождись текущих заказов';if(availableBeatSpace()<q.count)return 'Освободи '+(q.count-availableBeatSpace())+' мест в каталоге';if(freeCash()<q.price)return 'Не хватает '+moneyAmount(q.price-freeCash())+' свободных средств';return '';}
function moneyAmount(n){return '$'+Math.ceil(n);}
function producerSign(id,term,count,mode='stock',fast=false){const q=producerContractQuote(id,term,count,fast),err=producerContractError(id,term,count,fast);if(err)return fail(err);if(!['stock','market'].includes(mode))return fail('Выбери режим доставки');const {p,price}=q,end=S.t+q.term,c={id:uid(),pid:p.id,start:S.t,end,count:q.count,done:0,price,mode,interval:q.interval,fast:q.fast};S.money-=price;S.producerTeam.push(c);
 for(let i=1;i<=q.count;i++){const due=S.t+q.interval*i;S.jobs.push({id:uid(),type:'beat',producerId:p.id,creator:p.name,genre:p.genre,qualityBase:p.quality,contractId:c.id,auto:mode==='market',custom:false,targetAid:-1,begin:due-q.interval,end:due,duration:q.interval});}
 journal('Контракт · '+p.name+' · '+q.count+' битов / '+q.term+' сек.',-price);saveGame(true);return ok('Контракт подписан · '+q.count+' битов за '+q.term+' сек.');}
function producerMode(id,mode){const e=employeeBy(id);if(!producerActive(e)||!['stock','market'].includes(mode))return fail('Нет активного договора');e.mode=mode;for(const j of producerJobs(id))if(j.contractId===e.id&&!j.custom)j.auto=mode==='market';saveGame();return ok('Режим доставки изменён');}
function producerFire(id){const e=employeeBy(id);if(!e)return fail('Нет договора');S.producerTeam=S.producerTeam.filter(x=>x!==e);S.jobs=S.jobs.filter(j=>j.contractId!==e.id);journal('Досрочно завершён контракт · '+producerBy(id).name);saveGame(true);return ok('Контракт завершён · готовые биты остались у тебя');}
function producerAssignable(id){const e=employeeBy(id);return producerActive(e)?producerJobs(id).find(j=>j.contractId===e.id&&!j.custom):null;}
function producerOrder(id,title,aid=-1){const p=producerBy(id),e=employeeBy(id),jobs=producerJobs(id);if(!p||S.stage<1)return fail('Нужна домашняя студия');aid=Number(aid);if(aid!==-1&&!artistBy(aid)?.signed)return fail('Артист не на твоём лейбле');title=String(title||'').trim().slice(0,32);if(!title)return fail('Укажи название будущего трека');if(producerActive(e)){const job=producerAssignable(id);if(!job)return fail('Все биты по договору уже назначены');job.custom=true;job.trackTitle=title;job.targetAid=aid;job.auto=false;journal('Назначен бит по контракту «'+title+'» · '+p.name);saveGame(true);return ok('Бит по контракту · готов через '+Math.max(0,job.end-S.t)+' сек.');}
 if(jobs.length>=2)return fail('У продюсера уже два заказа');if(!availableBeatSpace())return fail('Нет места в каталоге');if(freeCash()<p.fee)return fail('Не хватает денег на заказ');const begin=Math.max(S.t,...jobs.map(j=>j.end)),duration=Math.max(14,Math.round(p.duration*.55)),end=begin+duration;S.money-=p.fee;S.jobs.push({id:uid(),type:'beat',producerId:p.id,creator:p.name,genre:p.genre,qualityBase:p.quality,auto:false,custom:true,trackTitle:title,targetAid:aid,begin,end,duration});journal('Заказ продакшна «'+title+'» · '+p.name,-p.fee);saveGame(true);return ok('Заказ принят · '+(end-S.t)+' сек.');}
function producerTick(){if(S.t%240===0){const cycle=Math.floor(S.t/240);for(const k of Object.keys(S.producerPurchases))if(+k.split('-')[1]<cycle)delete S.producerPurchases[k];}for(const e of S.producerTeam.slice()){if(e.done>=e.count||e.end<=S.t){S.producerTeam=S.producerTeam.filter(x=>x!==e);journal('Контракт выполнен · '+producerBy(e.pid).name+' · '+e.done+'/'+e.count+' битов');note('Контракт завершён: '+producerBy(e.pid).name+' · '+e.done+' битов','good');saveGame(true);}}}
function assignLabelBeat(id,aid,title){const b=beatBy(id),a=artistBy(aid);if(!b||!a?.signed)return fail('Бит или артист недоступны');const fee=distributionCost();if(freeCash()<fee)return fail('На выпуск нужно $55');const delay=Math.max(18,releaseWait(a),a.lastRelease==null?0:a.lastRelease+60-S.t);const releaseAt=S.t+delay,tid=uid(),name=String(title||b.trackTitle||'').trim().slice(0,32)||generateTitle(b.genre);S.money-=fee;closeOffers(b);S.beats=S.beats.filter(x=>x.id!==b.id);S.beatCredits.unshift({id:tid,title:name,aid:a.id,artist:a.name,genre:b.genre,created:S.t,releaseAt,reach:audience(a),factors:releaseFactors(tid,a,b,a.genre!==b.genre),experiment:a.genre!==b.genre,quality:b.quality,streams:0,pending:0,paid:0,share:0,fee:0,disputed:1,lost:0,labelOrder:true,producer:b.creator||stageName()});journal('Выпуск лейбла «'+name+'» · '+a.name,-fee);message(a.id,'you','Готовим «'+name+'» на бите '+(b.creator||stageName())+'.');message(a.id,'artist','Принял продакшн! Поставил релиз через '+delay+' игровых сек.');saveGame();return ok('Релиз выйдет автоматически');}

function beginBeat(genre,auto=false,practice=0){genre=+genre;if(!genreUnlocked(genre))return fail('Этот жанр ещё не открыт');if(manualBeatJobs().length>=prodSlots())return fail('Все места заняты');if(!availableBeatSpace())return fail('Каталог заполнен. Продай или используй биты.');const time=beatDuration();S.jobs.push({id:uid(),type:'beat',genre,auto:false,practice:clamp(+practice||0,-5,9),end:S.t+time,duration:time});saveGame();return ok('Бит в работе');}
function beatPrice(b){return Math.round(9+b.quality*.052+(b.genre===S.trend?5:0));}
function listBeat(id){const b=beatBy(id);if(!b)return fail('Бит уже использован');if(b.listed){b.listed=false;saveGame();return ok('Бит снят с продажи');}b.listed=true;b.marketCheck=S.t+8;saveGame();return ok('Бит на бирже. Покупатель не гарантирован.');}
function discardBeat(id){const b=beatBy(id);if(!b)return fail('Бит уже использован');closeOffers(b);S.beats=S.beats.filter(x=>x.id!==b.id);saveGame();return ok('Бит удалён');}
function chartHits(){return S.tracks.filter(t=>t.best<=20).length;}
function starHits(){return S.tracks.filter(t=>t.aid!==null&&artistBy(t.aid)?.rep>=55&&(t.best<=20||t.streams>=20000)).length;}
const FRIEND=75;
const tones=['Мягкий','Дружеский','Тактичный','Резкий','Сдержанный','Энергичный'];
const related=[[1,2,3,5,6],[0,2,6,7],[0,1,6,7,8],[0,9,13],[5,8,9,12],[0,4,6,9,11],[0,1,2,5,7],[1,2,6,8,12],[2,7,12,14],[3,4,5,13],[11,14],[5,10,14],[4,7,8],[3,9,14],[8,10,11,13]];
const profileCache=new Map();
function traits(a){if(!profileCache.has(a.id)){const n=Math.imul(a.id,1597334677)>>>0;profileCache.set(a.id,{tone:n%tones.length,reach:.78+(n>>>5)%55/100,staying:.75+(n>>>12)%60/100,experimental:.16+(n>>>22)%71/100,phrase:(n>>>9)%6});}const traits=profileCache.get(a.id);return a.mood==null?traits:{...traits,tone:a.mood};}
function monthly(a){return AUDIENCE[a.id-1000]||0;}
function audience(a){if(a.starter)return Math.max(1,a.fans);const base=monthly(a);if(!base)return Math.max(2000,a.fans);const initial=[120,240,480,1000,2500,6000,45000,120000,350000,900000][(a.id-1000)%10]+(a.genre*13%17)*((a.id-1000)%10+1)*3;return Math.max(2000,base)+Math.max(0,a.fans-initial);}
// Compress platform-scale audience for the short in-game release cycle.
function audienceBoost(n){return Math.log1p(Math.max(0,n)/2000)/Math.log(501);}
function releaseAudience(a){const player=labelListeners(),guest=a?audience(a):0;return {player,guest,playerBoost:audienceBoost(player)*3.3,guestBoost:audienceBoost(guest)*4.3};}
function organicRate(t,a){const f=factors(t),pop=t.popularity||releaseAudience(a);return (.07+t.quality*.004+pop.playerBoost+pop.guestBoost)*f.reach*Math.max(.05,Math.exp(-(S.t-t.created)/(680*f.staying)));}
function genreFit(a,g){return a.genre===g?'home':(related[a.genre]||[]).includes(g)?'near':'far';}
const speech={
 genre:['Извини, {{b}} мне не совсем подходит по жанру.','Бро, {{b}} не в мой вайб. Давай что-нибудь ближе к моему звуку.','Спасибо за {{b}}. Не хочу обидеть, но это не тот жанр, в котором я сейчас работаю.','Нет. {{b}} вообще мимо моего звука.','{{b}} не подходит по жанру.','Ход интересный, но для меня {{b}} слишком далеко от моего звука!'],
 criticism:['Спасибо, что прислал. В {{b}} я пока не слышу себя.','Бро, {{b}} мне не зашёл. Попробуем другой?','Не хочу задеть, но {{b}}, на мой слух, пока сыроват.','{{b}} — ну и каша. Не беру.','{{b}} не беру. Нужно доработать.','Идея есть, но {{b}} ещё совсем не дожат!'],
 later:['Мне понравился {{b}}, но я сейчас не готов взяться.','Бро, {{b}} качает! Но сейчас не успею.','У {{b}} хороший звук. Пока не возьмусь, но спасибо, что прислал.','{{b}} норм. Сейчас не беру.','{{b}} удачный. Вернусь к работе позже.','{{b}} звучит бодро! Сохраняю идею на потом.'],
 more:['Можешь прислать ещё что-нибудь в духе {{b}}?','Вот это кач! Скинь ещё что-то типа {{b}}, бро.','В {{b}} есть интересная идея. Буду рад ещё паре вариантов.','{{b}} неплох. Кидай ещё.','Пришли ещё вариантов в духе {{b}}.','Есть искра! Давай ещё биты в духе {{b}}!'],
 accepted:['Мне нравится {{b}}, беру.','Бро, {{b}} мой, давай работать!','Спасибо за {{b}}. Этот вариант мне подходит.','{{b}} беру.','Подтверждаю: забираю {{b}}.','О, вот это да! Забираю {{b}}!'],
 experiment:['Давай попробуем {{b}}. Для меня это новое направление.','Бро, {{b}} вообще не мой обычный звук, но го эксперимент!','{{b}} вне моего привычного жанра. Именно поэтому хочу попробовать.','{{b}} не мой жанр, но ладно, попробую.','Согласен. {{b}} пойдёт как эксперимент.','Новый жанр? Отлично, беру {{b}} на эксперимент!'],
 beat:['Хочу поделиться: {{b}}. Если тебе подойдёт, забирай.','Бро, держи {{b}}! Можешь использовать для своего трека.','Предлагаю тебе {{b}}. Если будет к месту, используй в своём релизе.','Держи {{b}}. Нужен — забирай.','Предлагаю бит {{b}} для твоего релиза.','Лови {{b}}! Мне кажется, у тебя на нём получится классный трек.'],
 invite:['Давай попробуем записать совместный трек.','Бро, погнали делать фит!','Есть идея для совместной записи, если тебе интересно.','Хочу фит. Если ты за — сделаем.','Предлагаю записать фит.','Давай сделаем совместку! Есть отличная идея.']
};
function voice(a,type,title){const p=traits(a),t=String(title||'');const sentence=speech[type][p.tone].replace('{{b}}','«'+t+'»');if(type==='genre'||type==='criticism'){const extra=['',' Может, в другой раз.',' Оставлю на потом.',' Сейчас пас.',' Давай другой вариант.',' Попробуй ещё.'][p.phrase];return sentence+extra;}
  if(!['later','more','accepted','experiment'].includes(type))return sentence;return sentence+(['',' По звуку уже есть идея.','',' Скажу прямо.','',' Держи в курсе.'][p.phrase]);}
function releaseFactors(id,a,b,experiment=false){const n=Math.imul(id,1103515245)>>>0,p=a?traits(a):{reach:1,staying:1};return {reach:+(p.reach*(.83+(n%38)/100)*(experiment?1.09:1)).toFixed(2),staying:+(p.staying*(.85+((n>>>8)%31)/100)).toFixed(2),conversion:+(.85+((n>>>17)%38)/100).toFixed(2)};}
const factors=t=>t.factors||{reach:1,staying:1,conversion:1};
function trust(a){return a.trust??clamp((a.collabs||0)*12,0,45);}
function changeTrust(a,delta){const before=trust(a);a.trust=clamp(before+delta,-100,100);return a.trust-before;}
function releaseWait(a){if(!a)return 0;const due=Math.max(a.lastRelease??-60,...S.jobs.filter(j=>j.type==='record'&&(j.aid===a.id||j.album?.some(x=>x.guestId===a.id))).map(j=>j.end),...S.beatCredits.filter(c=>c.aid===a.id&&c.releaseAt>S.t).map(c=>c.releaseAt));return Math.max(0,due+60-S.t);}
function relationship(a){const n=trust(a);return n>=FRIEND?'Дружба':n>=20?'Доверие':n<0?'Напряжённые':'Нейтральные';}
function conversation(aid){return S.conversations[aid]||=( {messages:[],unread:0,invite:null,inviteAfter:0} );}
function message(aid,from,text){const c=conversation(aid);c.messages.push({from,text,time:S.t});if(c.messages.length>100){const dropped=c.messages.shift();if(dropped.from!=='you'&&c.unread)c.unread=Math.min(c.unread,c.messages.filter(m=>m.from!=='you').length);}if(from!=='you')c.unread++;}
function markRead(aid){const c=S.conversations[aid];if(c?.unread){c.unread=0;saveGame();}}
function trustMessage(delta){return delta?' · Отношения '+signed(delta):'';}
function stageName(){return S.stageName||'Новый артист';}
function fitStyle(a){if(a.starter)return 'free';return a.profile==='fame'?'fame':['free','paid','quality','exchange','free','quality','paid'][((a.id%7)+7)%7];}
function fitPolicy(a){return {free:'Может сделать бесплатный фит, даже с новичком.',paid:'Соглашается на фит за гонорар.',quality:'Готов к бесплатному фиту, если бит подходит и достаточно хорош.',exchange:'Готов на бесплатный фит в обмен на подходящий бит.',fame:'Фит за гонорар или бесплатно при известности либо дружбе.'}[fitStyle(a)];}
function artistTerms(a,b,kind){
  const fit=genreFit(a,b.genre),match=fit==='home',quality=b.quality/10,rel=trust(a),style=fitStyle(a),p=traits(a);
  if(a.starter)return {chance:kind==='feature'&&(a.nextFit>S.t||releaseWait(a))?0:match?clamp(.65+quality*.003,.65,.9):.12,fee:0,reason:'Начинающий · готов к простому биту',match,fit};
  const minimum=a.signed?0:Math.min(650,120+Math.round(Math.max(0,Math.log10(audience(a)/1000))*85));if(b.quality<minimum)return {chance:0,fee:0,reason:'Нужно качество от '+minimum+'/1000',match,fit};
  const famous=rel>=FRIEND||(S.rep>=35&&starHits()>=1)||(S.rep>=60&&chartHits()>=2);
  let chance=0,fee=0,reason='';
  if(kind==='send'){
    if(style==='fame'&&!famous&&!a.signed){chance=0;reason='Для сделки нужны известность или доверие';}
    else{chance=.61+(quality-50)*.006+(match?.15:-.12)-(a.profile==='hit'?.17:0);reason='Смотрит на качество и жанр бита';}
  }else if(a.signed){chance=.83+(match?.10:0);reason='Артист твоего лейбла, гостевой куплет без доплаты';}
  else if(style==='paid'||(style==='fame'&&!famous)){
    const base=a.fee||Math.max(30,Math.round((a.talent*.8+Math.max(0,a.rep)*1.25)/5)*5);
    fee=Math.max(15,Math.round(base*(1-clamp(rel/200,0,.4))));chance=.78+(match?.10:0)+(quality-55)*.003;
    reason='Фит за гонорар'+(rel>0?' · скидка за доверие':'');
  }else if(style==='quality'||style==='exchange'){
    const min=(style==='exchange'?47:62)-Math.max(0,Math.floor(rel/8));
    chance=quality>=min+(fit==='far'?7:0)?.72+(quality-min)*.006:0;
    reason=(style==='exchange'?'Без гонорара за подходящий бит':'Бесплатно при хорошем бите')+' · качество от '+(10*(min+(fit==='far'?7:0)));
  }else{chance=.67+(match?.15:-.09)+(quality-50)*.006;reason=style==='fame'?'Бесплатно благодаря известности или дружбе':'Готов к бесплатному фиту, даже с новичком';}
  if(a.signed&&kind==='send')chance+=.20;
  if(kind==='send')chance*=1-.75*clamp(Math.log10(audience(a)/10000)/3,0,1);
  if(chance>0)chance+=rel*.0013;const motive=temperament(a);if(motive==='Ценит качество')chance*=clamp(.65+quality*.005,.65,1.15);if(motive==='Ценит сроки'&&rel<0)chance*=.8;if(motive==='Хочет творческую свободу'&&!match)chance*=1.13;if(motive==='Ориентирован на гонорар'&&kind==='feature'&&!a.signed){fee=Math.max(fee,75);reason+=' · важен гонорар';}
  const star=clamp(Math.log10(audience(a)/20000)/2.5,0,1);if(!a.signed)chance*=kind==='feature'?1-.62*star:1-.26*star;
  if(kind==='feature'&&!a.signed&&star>.55&&!famous){fee=Math.max(fee,Math.round(star*star*1800));reason='Гонорар за гостевой куплет · '+fee+' $';}
  if(kind==='feature'&&(a.nextFit>S.t||releaseWait(a))){chance=0;reason='Следующий фит через '+Math.max(releaseWait(a),a.nextFit-S.t||0)+' сек.';}
  if(!match){
    const experiment=(fit==='near'?.32:.10)+p.experimental*(fit==='near'?.39:.24);
    chance*=experiment*clamp((quality-34)/40,.13,1.10);
    reason+=' · '+(fit==='near'?'Смежный жанр':'Далёкий жанр')+', возможен эксперимент';
  }
  return {chance:clamp(chance,0,match?.78:fit==='near'?.43:.19),fee,reason,match,fit};
}
function repEffect(a){return a.rep>=65?5:a.rep>=30?3:a.rep>=10?1:a.rep<0?-4:0;}
function signed(n){return n>0?'+'+n:String(n);}
function artistChance(a,b,kind){return artistTerms(a,b,kind).chance;}
function distributionCost(){return 55;}
function firstSoloCost(){return !S.tracks.length&&!S.jobs.some(j=>j.type==='record')?50:distributionCost();}
// Invitations are initiated by the other artist. For an outside act their team funds the release.
function recordingTerms(a,b,invited=false){
 const tr=a&&!invited?artistTerms(a,b,'feature'):{chance:1,fee:0,reason:''};
 const outside=!!(invited&&a&&!a.signed),distribution=outside?0:a?distributionCost():firstSoloCost();
 const campaign=invited?.promoFormat?FORMATS[invited.promoFormat]:null,promo=campaign?.cost||0;
 return {...tr,outside,distribution,firstDiscount:!a&&distribution<distributionCost(),promo,promoName:campaign?.name||'',total:distribution+tr.fee+promo,share:a?(a.signed?.87:.65):1};
}
function recordDelay(a,invited=false){const base=Math.max(8,19-bonus('recordSpeed')-(S.staff.engineer?3:0));const guestWait=invited?releaseWait(a):0;const playerWait=Math.max(0,(S.lastRelease??-60)+60-S.t,...S.jobs.filter(j=>j.type==='record').map(j=>j.end+60-S.t));const queued=invited&&(guestWait>0||playerWait>0||S.jobs.some(j=>j.type==='record'));return Math.max(base,guestWait,playerWait,queued?60:0);}

function offerState(b,aid){return b?.offers?.find(o=>o.aid===+aid);}
function canPitch(b,a){return !!b&&!!a&&!(a.nextPitch>S.t)&&!releaseWait(a)&&!offerState(b,a.id)&&artistTerms(a,b,'send').chance>0;}
function replyDelay(a){return Math.max(6,int(10,30)-Math.round(trust(a)/9));}
function sendOffers(id,aids){
  const b=beatBy(id);if(!b)return fail('Бит уже забрали или использовали');
  const eligible=[...new Set(aids.map(Number))].map(artistBy).filter(a=>canPitch(b,a));
  if(!eligible.length)return fail('Новых доступных адресатов нет');
  b.offers ||= [];
  for(const a of eligible){a.nextPitch=S.t+60;b.offers.push({aid:a.id,due:S.t+replyDelay(a),chance:artistTerms(a,b,'send').chance,status:'pending'});}
  saveGame();return ok('Отправлено заявок: '+eligible.length+' · ответы в переписке');
}
function pitchBeat(id,aid){return sendOffers(id,[aid]);}
function recordPitch(a,b){message(a.id,'you','Отправлен бит «'+b.title+'» · '+GENRES[b.genre]+' · качество '+b.quality);}
function closeOffers(b,winner){for(const [id,c] of Object.entries(S.conversations))if(c.invite?.ownId===b.id){
 if(c.invite.discovered){if(+id!==winner){message(+id,'system','Бит «'+b.title+'» больше недоступен. Приглашение на этот бит закрыто.');c.inviteAfter=S.t+360;}c.invite=null;}
 else c.invite={...c.invite,ownId:null};
}for(const o of b.offers||[])if(o.aid!==winner&&['pending','bargain'].includes(o.status))o.status='closed';}
function bargainFor(aid,id,ask){
 const a=artistBy(aid),b=beatBy(id),o=offerState(b,aid);if(!a||!o||o.status!=='bargain')return fail('Предложение уже не действует');if(releaseWait(a))return fail('Артист занят · ещё '+releaseWait(a)+' сек.');
 if(ask==='skip'){o.status='declined';message(a.id,'you','Пока не продаю этот бит.');saveGame();return ok('Сделка отменена');}
 const price=ask==='more'?Math.round(o.price*1.5):o.price;
 message(a.id,'you','За «'+b.title+'» хочу $'+price+'.');
 if(ask==='more'&&Math.random()>.3+traits(a).experimental*.3+trust(a)*.002){o.status='declined';message(a.id,'artist',voice(a,'later',b.title)+' За такую сумму не возьму.');saveGame();return ok('Артист отказался');}
 return acceptBeat(a,b,o,price,0);
}
function acceptBeat(a,b,o,price,share){
 if(releaseWait(a)){o.status='declined';return fail('Артист уже готовит релиз');}const delta=changeTrust(a,price?6:5),id=uid();
 const c={id,title:generateTitle(b.genre),aid:a.id,artist:a.name,genre:b.genre,producer:b.creator||stageName(),created:S.t,releaseAt:S.t+18,reach:audience(a),factors:releaseFactors(id,a,b,a.genre!==b.genre),experiment:a.genre!==b.genre,quality:b.quality,streams:0,pending:0,paid:0,share,fee:price,disputed:0,lost:0};
 S.beatCredits.unshift(c);journal(a.name+" принял бит «"+b.title+"»",price);if(price){S.money+=price;S.sold++;}
 o.status='accepted';closeOffers(b,a.id);S.beats=S.beats.filter(x=>x.id!==b.id);repAdjust(repEffect(a));a.collabs++;
 message(a.id,'artist',voice(a,a.genre===b.genre?'accepted':'experiment',b.title)+' '+(price?'Плачу $'+price+' сразу, без доли.':'Без аванса, твоя доля — '+Math.round(share*100)+'% роялти за трек.')+trustMessage(delta));
 note(a.name+(price?' купил бит за $'+price:' взял бит · твоя доля '+Math.round(share*100)+'%'),'good');saveGame();return ok('Сделка закрыта');
}
function rejectOffer(o,a,b){
  const roll=Math.random(),crit=clamp(.24+(60-b.quality/10)*.006+(a.genre===b.genre?0:.12)-trust(a)*.0015,.08,.54);
  if(roll<.18){o.status='silent';return;}
  recordPitch(a,b);
  if(a.genre!==b.genre&&roll<.53){o.status='genre';message(a.id,'artist',voice(a,'genre',b.title));return;}
  if(roll<.18+crit){o.status='criticism';const delta=changeTrust(a,-7);message(a.id,'artist',voice(a,'criticism',b.title)+trustMessage(delta));return;}
  if(roll<.78){o.status='later';message(a.id,'artist',voice(a,'later',b.title));return;}
  o.status='more';message(a.id,'artist',voice(a,'more',b.title));
}
function processOffers(){
  for(const b of S.beats.slice()){
    const due=(b.offers||[]).filter(o=>o.status==='pending'&&o.due<=S.t).sort((a,b)=>a.due-b.due);
    for(const o of due){
      const a=artistBy(o.aid);if(!a){o.status='closed';continue;}
      if(releaseWait(a)){o.status='declined';continue;}if(Math.random()>=o.chance){rejectOffer(o,a,b);continue;}
      recordPitch(a,b);
      const roll=Math.random(),price=Math.round(beatPrice(b)*(1+Math.min(2,audienceBoost(audience(a)))));
      if(roll<.16){o.status='bargain';o.price=price;message(a.id,'artist',voice(a,'later',b.title)+' Могу заплатить $'+price+' за бит. Обсудим?');saveGame();continue;}
      if(roll<.46)acceptBeat(a,b,o,price,0);else acceptBeat(a,b,o,0,pick(BEAT_SHARES));
      break;
    }
  }
}
// Cold invitations start with an actual release; friendship and album invitations still exist separately.
function discoveryBeat(a){return {id:uid(),genre:a.genre,title:generateTitle(a.genre),quality:clamp(470+Math.round(a.talent*3)+int(-75,75),400,925),creator:a.name};}
function offerDiscoveredFit(a,t){
 const c=conversation(a.id);if(c.invite)return false;
 const own=S.beats.filter(b=>!b.listed&&b.genre===a.genre&&!(b.targetAid>0)),roll=Math.random();
 const mode=roll<.28&&own.length?'specific':roll<.52?'provided':'any';
 const b=mode==='specific'?pick(own):mode==='provided'?discoveryBeat(a):null;
 const promoFormat=Math.random()<.30?(Math.random()<.76?1:2):0;
 const inv=c.invite={discovered:true,source:t.id,releaseTitle:t.title,mode,beat:mode==='provided'?b:null,ownId:mode==='specific'?b.id:null,promoFormat,expires:S.t+int(240,360)};
 t.fitInterest=(t.fitInterest||0)+1;c.lastDiscoveryTrack=t.id;
 const openings=[
  'Послушал «'+t.title+'». Твоя подача зацепила — давай запишем фит?',
  'Слушай, «'+t.title+'» у меня на репите. Хочу сделать с тобой трек.',
  'Наткнулся на «'+t.title+'» и сразу придумал свой куплет. Поработаем вместе?',
  'Мне скинули «'+t.title+'». У тебя свой почерк — хочется попробовать совместку.',
  'Я ищу новый голос для совместки, и «'+t.title+'» звучит как раз в тему.',
  'Услышал «'+t.title+'» и понял, что наши голоса сработают вместе. Запишемся?',
  'Давно хотел попробовать другой звук. После «'+t.title+'» решил написать тебе.'
 ];
 if(t.streams>=1000)openings.push('Вижу, «'+t.title+'» пошёл по слушателям. Давай попробуем совместный релиз?');
 if(t.genre===a.genre)openings.push('В «'+t.title+'» ты классно попал в наш звук. Хочу обменяться куплетами.');
 const details=mode==='specific'?['Только на твоём бите «'+b.title+'» — на него уже есть идея.','Я слышу этот фит именно на «'+b.title+'». Другой бит не хочу.']:mode==='provided'?['С меня бит «'+b.title+'». Послушай, что думаешь.','Бит уже готов: «'+b.title+'». Если подходит, пишемся.']:['На какой бит — вообще не важно. Выбирай любой свой.','По биту решай сам. Мне интересно записаться именно с тобой.','Скинь любой свой бит, на котором тебе комфортно. Я подстроюсь.'];
 const condition=promoFormat?['Есть условие: выпускаем только с промо — «'+FORMATS[promoFormat].name+'» за $'+FORMATS[promoFormat].cost+'.','Без промо не выпускаю. Давай запланируем «'+FORMATS[promoFormat].name+'» за $'+FORMATS[promoFormat].cost+' на день релиза.']:[];
 message(a.id,'artist',pick(openings)+' '+pick(details)+(condition.length?' '+pick(condition):''));
 note(a.name+' предлагает фит после «'+t.title+'»','good','advance-request');saveGame();return !!inv;
}
function discoveryTick(){
 if(!S.tracks.length||S.t<(S.nextDiscovery||0))return false;
 const sources=S.tracks.filter(t=>S.t-t.created>=40&&S.t-t.created<=1800&&(t.fitInterest||0)<2).slice(0,8);
 if(!sources.length)return false;
 if(Object.values(S.conversations).filter(c=>c.invite?.discovered).length>=2)return false;
 const t=sources.sort((x,y)=>(Number(y.fitInterest===1)*-110+y.created+Math.min(90,Math.log1p(y.streams||0)*9))-(Number(x.fitInterest===1)*-110+x.created+Math.min(90,Math.log1p(x.streams||0)*9)))[0];
 const listeners=labelListeners(),limit=Math.max(14000,listeners*31+(t.streams||0)*8+Math.max(0,S.rep)*1500);
 const pool=S.artists.filter(a=>{
   const c=S.conversations[a.id];
   return a.id!==t.aid&&!(t.album||[]).some(x=>x.guestId===a.id)&&!(a.breakUntil>S.t)&&!a.albumQueued&&!c?.invite&&c?.lastDiscoveryTrack!==t.id&&S.t>=(c?.discoveredAfter||0)&&trust(a)>-20&&!S.jobs.some(j=>j.type==='record'&&j.aid===a.id)&&(a.starter||a.signed||audience(a)<=limit)&& (a.genre===t.genre||traits(a).experimental>.46);
 });
 if(!pool.length){S.nextDiscovery=S.t+30;return false;}
 const weights=pool.map(a=>(a.genre===t.genre?3.5:1)*(a.signed?1.26:1)*(1+Math.max(0,trust(a))/100));
 let r=Math.random()*weights.reduce((x,y)=>x+y,0),i=0;while(i<pool.length-1&&(r-=weights[i])>=0)i++;
 S.nextDiscovery=S.t+int(180,300);S.nextArtistOffer=Math.max(S.nextArtistOffer||0,S.t+65);
 const c=conversation(pool[i].id);c.discoveredAfter=S.t+int(600,930);
 return offerDiscoveredFit(pool[i],t);
}
function tickInvites(){
  for(const [id,c] of Object.entries(S.conversations))if(c.invite?.discovered&&c.invite.expires<=S.t){c.invite=null;message(+id,'system','Срок предложения фита истёк.');saveGame();}
  if(discoveryTick())return;
  for(const a of S.artists){
    if(trust(a)<FRIEND)continue;
    const c=conversation(a.id);if(S.t<(c.inviteAfter||0)||c.invite||S.t<(S.nextArtistOffer||0))continue;
    if(!c.inviteAfter){c.inviteAfter=S.t+int(35,110);continue;}
    const beat=()=>({id:uid(),genre:a.genre,title:generateTitle(a.genre),quality:clamp(540+Math.round(a.talent*2.5)+int(-80,80),400,950),creator:a.name});
    if(!a.albumQueued&&(!a.albumOfferedAt||S.t-a.albumOfferedAt>600)&&Math.random()<.25){offerAlbumFit(a);S.nextArtistOffer=S.t+150;saveGame();break;}
    const roll=Math.random();
    const own=S.beats.find(b=>b.genre===a.genre&&!b.listed);
    c.invite=roll<.3&&own?{beat:null,ownId:own.id}: {beat:roll<.62?beat():null};
    const title=c.invite.beat?.title||own?.title;
    message(a.id,'artist',voice(a,'invite')+(c.invite.beat?' У меня есть бит «'+title+'».':c.invite.ownId?' Мне нравится твой бит «'+title+'». Запишем на нём?':' Давай выберем бит вместе.'));note(a.name+' предложил фит · посмотри переписку','good');
    S.nextArtistOffer=S.t+120;saveGame();break;
  }
}
function respondInvite(aid,action,beatId,title){
  const a=artistBy(aid),c=S.conversations[aid],inv=c?.invite;
  if(!a||!inv||inv.expires!=null&&inv.expires<=S.t)return fail('Приглашение уже закрыто');
  if(action==='review'){
    if(!inv.beat||inv.reviewed)return fail('Ты уже оценил этот бит');
    inv.reviewed=true;message(aid,'you','Посмотрел характеристики бита. Мне подходит!');
    message(aid,'artist','Класс. Если захочешь записаться вместе, предложение открыто.');
    saveGame();return ok('Ответ отправлен');
  }
  if(action==='decline'){message(aid,'you','Спасибо, пока пропущу.');c.invite=null;c.inviteAfter=S.t+int(150,240);saveGame();return ok('Приглашение закрыто');}
  if(inv.discovered&&inv.mode==='specific'&&+beatId!==+inv.ownId)return fail('Артист согласен только на выбранный им бит');
  const b=inv.beat||beatBy(inv.ownId)||beatBy(beatId);if(!b)return fail('Сначала выбери свой готовый бит');
  if(inv.discovered&&!inv.beat&&(b.listed||b.targetAid>0))return fail('Этот бит на бирже или уже отложен для другого релиза');
  const result=startTrack(b.id,a.id,title,inv);
  if(result.ok){if(inv.albumDraft){const j=S.jobs.at(-1);j.albumDraft=inv.albumDraft;a.albumQueued=true;}c.invite=null;c.inviteAfter=S.t+int(150,240);saveGame();}
  return result;
}
function tickBeatCredits(){
  for(const c of S.beatCredits){
    const age=S.t-c.releaseAt;if(age<0||age>=900&&!labelBoost(c))continue;
    const a=artistBy(c.aid);
    if(!c.launched){if(a&&S.t<(a.lastRelease??-60)+60){c.releaseAt=a.lastRelease+60;continue;}c.launched=true;if(a)a.lastRelease=S.t;c.labelShare=!!a?.signed;if(c.labelShare)labelLaunch(a,c);message(c.aid,'artist','Вышел «'+c.title+'» на твоём бите. '+(c.labelOrder?'Продакшн: '+c.producer+'.':c.share?'Твоя доля: '+Math.round(c.share*100)+'%.':'Гонорар уже у тебя.'));note(c.artist+': вышел «'+c.title+'» на твоём бите','good');}
    if(age===200&&a)followup(a,c,c.streams>=1500);
    if(!c.viral&&age<140&&Math.random()<.00025*(.5+c.quality/1000)){c.viral=true;c.viralAt=S.t;note('Вирусный хит · '+c.artist+' — «'+c.title+'»','hot');message(c.aid,'artist','«'+c.title+'» разлетается! Слушатели подхватили наш трек.');}
    const f=factors(c),base=1.1+Math.pow(Math.max(0,c.reach||0)/1000,.63)*.8+c.quality*.0018;
    const surge=c.viral?1+14*Math.exp(-Math.max(0,S.t-c.viralAt)/220):1;
    const value=base*f.reach*surge*Math.exp(-age/(310*f.staying))*random(.8,1.2)+labelBoost(c);
    const streams=Math.floor(value)+(Math.random()<value%1?1:0);c.streams+=streams;
    const royalty=streams*ROYALTY_RATE*c.share;c.pending+=royalty;S.pending+=royalty;if(c.labelShare)addLabelRoyalty(a,streams,c.share);
    if(!c.labelOrder&&!c.hitNoted&&c.streams>=50000&&a){c.hitNoted=true;
      if(Math.random()<.10+trust(a)*.001){c.bonus=1000;S.money+=c.bonus;journal('Бонус за хит · '+c.title,c.bonus,'income');message(a.id,'artist',voice(a,'accepted',c.title)+' Настоящий хит! Спасибо за бит, вот тебе ещё $1 000.');note('Бонус за хит · +$1 000','good');}
      else message(a.id,'artist','У «'+c.title+'» уже 50 000 стримов. Спасибо за бит!');saveGame();}
  }
}
function startTrack(id,aid,title,invite=null){const b=invite?.beat||beatBy(id),a=aid===null?null:artistBy(aid);if(!b)return fail('Бит уже использован');if(aid!==null&&!a)return fail('Артист недоступен');if(!invite&&S.jobs.filter(j=>j.type==='record'&&!j.invited).length>=recordSlots())return fail('Студия занята');if(S.tracks.length+S.jobs.filter(j=>j.type==='record').length>=100)return fail('Каталог заполнен');if(!invite&&a&&releaseWait(a))return fail('Артист занят · ещё '+releaseWait(a)+' сек.');if(!invite&&a&&a.nextFit>S.t)return fail('Следующий запрос через '+(a.nextFit-S.t)+' сек.');if(!invite&&a&&b.fitAttempts?.includes(a.id))return fail('Этот артист уже отказался от фита на этот бит');const tr=recordingTerms(a,b,invite),fee=tr.total,time=recordDelay(a,!!invite);if(freeCash()<fee)return fail(tr.promo?'Не хватает денег на обязательное промо и выпуск':'Не хватает денег на выпуск'+(tr.fee?' и гостевой куплет':''));if(a&&!invite)a.nextFit=S.t+95;if(a&&!invite&&(!tr.chance||Math.random()>=tr.chance)){(b.fitAttempts ||= []).push(a.id);message(a.id,'you','Предложен фит на бите «'+b.title+'».');message(a.id,'artist',voice(a,!tr.match?'genre':'later',b.title));saveGame();return fail(a.name+': отказ от фита. Деньги не списаны.');}S.money-=fee;journal((invite?"Принят фит «":"Запись «")+(title||b.title)+"»"+(tr.outside?" · выпуск оплачивает "+a.name:""),-(fee-tr.promo));if(tr.promo)journal('Предоплата промо фита · «'+(title||b.title)+'»',-tr.promo);closeOffers(b,invite?a?.id:undefined);S.beats=S.beats.filter(x=>x.id!==b.id);if(a){const delta=changeTrust(a,invite?9:8);repAdjust(repEffect(a));a.collabs++;message(a.id,'you',invite?'Приглашение на фит принято.':'Предложен фит на бите «'+b.title+'».');message(a.id,'artist',invite?((time>=60?'Договорились! Поставим фит в график. Выпустим через пару игровых недель (примерно '+time+' сек. игры).':'Отлично, записываемся! Релиз примерно через '+time+' сек. игры.')+(tr.outside?' Выпуск и дистрибуцию оплачивает моя команда.':' Выпуск за нашим лейблом.'))+trustMessage(delta):voice(a,a.genre!==b.genre?'experiment':'invite',b.title)+trustMessage(delta));}S.jobs.push({id:uid(),type:'record',beat:{id:b.id,title:b.title,genre:b.genre,quality:b.quality,creator:b.creator||''},experiment:!!a&&a.genre!==b.genre,aid:a?a.id:null,performer:stageName(),imprint:tr.outside?'':S.label,invited:!!invite,outside:tr.outside,promoFormat:tr.promo?invite.promoFormat:0,releaseShare:invite?tr.share:null,title:(title||'').trim().slice(0,32)||generateTitle(b.genre),end:S.t+time,duration:time});saveGame();return ok(invite?'Фит согласован · выход через '+time+' сек.': 'Запись и дистрибуция начались');}
function validArtistTerm(term){return term===0||Number.isInteger(term)&&term>=180&&term<=1800&&term%60===0;}
function validArtistInterval(n){return Number.isInteger(n)&&n>=90&&n<=360&&n%30===0;}
function contractPrice(a,rate=10,term=0,interval=180){const base=(a.starter?110:450)+Math.max(0,a.rep)*16+Math.pow(audience(a)/1000,.65)*34;return Math.round(base*(term?clamp(.65+(term-180)/2400,.65,1.15):1)*(1+Math.max(0,rate-10)*.042)*(1+Math.max(0,180-interval)/360)*(1-clamp(trust(a)/300,0,.25))/10)*10;}
function contractChance(a,amount,rate,term=0,interval=180){const ratio=amount/contractPrice(a,rate,term,interval);if(ratio<.65)return 0;return clamp(.48+(ratio-1)*.52+trust(a)*.0015+S.labelRep*.001+(traits(a).experimental-.5)*.15-(rate-10)*.011,.01,.88);}
function contractBlock(a){if(!a||a.signed)return 'Уже в лейбле';if(S.stage<1)return 'Нужна домашняя студия';if(S.manager?.offer?.aid===a.id)return 'Предложение ждёт решения в чате менеджера';if(a.rivalEnd>S.t)return 'Контракт с '+COMPANIES[a.rivalId]+' · ещё '+clockCareer(a.rivalEnd-S.t);if(a.nextContract>S.t)return 'Новое предложение через '+(a.nextContract-S.t)+' сек.';return '';}
function signArtist(a,name,amount,rate,term=0,interval=180){
 S.money-=amount;a.rivalEnd=0;a.labelAlbum=false;a.nextAlbum=S.t+(term?Math.min(180,Math.max(110,term-70)):180);a.contractTerm=term;a.contractEnd=term?S.t+term:0;a.singleInterval=interval;a.nextSingle=S.t+interval;a.endWarned=false;journal("Подписан "+a.name+" · "+rate+"% · "+(term?term+" сек.":"без срока"),-amount);S.label=name;labelAdjust(repEffect(a));a.signed=true;a.signedAt=S.t;a.fines=0;a.rate=rate;a.promoAfter=S.t+120;a.advanceAfter=S.t+int(240,480);a.request=0;delete a.advanceOffer;delete a.advanceFlightAt;conversation(a.id).contract=null;
 message(a.id,'artist','По рукам! «'+name+'» · аванс $'+amount+' · лейблу '+rate+'% · '+(term?term+' сек.':'бессрочно')+' · сингл каждые '+interval+' сек.'+trustMessage(changeTrust(a,8)));saveGame();return ok('Контракт подписан');
}
function contractTalk(aid,label,amount,rate=10,term=0,interval=180){
 const a=artistBy(aid),error=contractBlock(a);if(error)return fail(error);
 const c=conversation(a.id),prev=c.contract,name=S.label||prev?.label||String(label||'').trim().slice(0,24);
 if(!name)return fail('Придумай отдельное название лейбла');if(name.toLowerCase()===stageName().toLowerCase())return fail('Название лейбла должно отличаться от сценического имени');
 term=Number(term);interval=Number(interval);if(!validArtistTerm(term)||!validArtistInterval(interval)||(term&&interval>term))return fail("Проверь срок и частоту синглов");rate=Number(rate);if(!Number.isInteger(rate)||rate<5||rate>45)return fail('Выбери ставку от 5 до 45%');amount=Number(amount);if(!Number.isSafeInteger(amount)||amount<1||amount>99999999)return fail('Укажи аванс в целых долларах');
 if(prev&&amount<=prev.amount&&rate>=(prev.rate??10)&&!(term>0&&(!prev.term||term<prev.term))&&interval<=(prev.interval||180))return fail('Увеличь аванс или снизь долю лейбла');if(freeCash()<amount)return fail('Не хватает денег. Аванс списывается только при подписании.');
 const p=traits(a),floor=contractPrice(a,rate,term,interval),ratio=amount/floor,rel=trust(a),tone=p.tone;
 message(a.id,'you','Предлагаю $'+amount+' авансом за контракт с «'+name+'» · лейблу '+rate+'% · '+(term?term+' сек.':'без срока')+' · сингл каждые '+interval+' сек.');
 const rival=clamp(.05+.18*(1-p.experimental)-rel*.001-S.labelRep*.0006,.02,.35);
 const chance=contractChance(a,amount,rate,term,interval);
 const finish=(text)=>{c.contract=null;a.nextContract=S.t+300;message(a.id,'artist',text);saveGame();return ok('Переговоры завершены');};
 if(!prev&&Math.random()<rival)return finish(['Спасибо, но я пока остаюсь на своём лейбле.','Бро, у меня уже есть лейбл, менять не хочу.','Ценю предложение, но у меня действующий контракт.','Нет. Мой лейбл лучше.','Я уже подписан. Не перейду.','У меня отличная команда, пока никуда не ухожу!'][tone]);
 if(Math.random()<chance&&ratio>=.65){return signArtist(a,name,amount,rate,term,interval);}
 if(prev)return finish(['Прости, но даже так мне мало.','Бро, всё равно мало. Давай в другой раз.','Благодарю, но мы не сошлись по сумме.','Нет, всё ещё мало. Закончили.','Условия не подходят. Отказываюсь.','Не сложилось, оставим на будущее!'][tone]);
 const want=Math.max(amount+1,Math.ceil(Math.max(floor*1.1,amount*(1.12+.32*p.experimental))/10)*10);
 c.contract={floor,label:name,amount,want,rate,term,interval};message(a.id,'artist',['Можешь предложить немного больше?','Бро, давай поднимем аванс.','Не хочу обидеть, но рассчитывал на большее.','Мало. Добавь.','Пересмотри сумму.','Давай попробуем ещё раз!'][tone]+' Я бы хотел $'+want+'.');saveGame();return ok('Ответ в переписке');
}
function endContract(aid){const c=S.conversations[aid];if(!c?.contract)return fail('Переговоры закрыты');c.contract=null;message(aid,'you','Оставим разговор о контракте на потом.');artistBy(aid).nextContract=S.t+180;saveGame();return ok('Завершено');}
function resolveClaim(id,action){
 const c=S.beatCredits.find(t=>t.id===+id),a=c&&artistBy(c.aid),claim=c?.claim;
 if(!a||!claim)return fail('Претензия не найдена');
 const amt=claim.amount,reply=(txt)=>message(a.id,'artist',txt),settle=(text)=>{S.money+=amt;journal('Возврат роялти · '+c.title,amt,'income');S.paid+=amt;c.paid+=amt;c.lost=0;claim.status='resolved';message(a.id,'system',text+' · +$'+amt.toFixed(2));note('Роялти возвращены · +$'+amt.toFixed(2),'good');};
 if(action==='ask'&&claim.status==='open'){
 message(a.id,'you','Почему ты не выплатил мне $'+amt.toFixed(2)+' за «'+c.title+'»? Бит мой, мы договорились о доле.');
 if(Math.random()<.28+trust(a)*.002){reply('Моя ошибка. Перевожу долг.');settle('Спор урегулирован');changeTrust(a,6);}else{claim.status='refused';reply(['Понимаю, но сейчас я не готов вернуть деньги.','Бро, по отчёту у меня всё выплачено.','Не согласен с суммой. Давай сверим расчёты.','Ничего не должен. Разбирайся сам.','Не признаю задолженность.','Здесь что-то не сходится! Оспариваю сумму.'][traits(a).tone]);}
 }else if(action==='court'&&claim.status==='refused'){
 message(a.id,'you','Подаю иск по треку «'+c.title+'». Прикладываю договор и отчёт о стримах.');claim.status='court';claim.due=S.t+20;message(a.id,'system','Игровой суд принял иск. Решение через 20 секунд.');
 }else return fail('Этот этап уже закрыт');saveGame();return ok('Ответ в переписке');
}
function courtTick(){for(const c of S.beatCredits){const cl=c.claim;if(cl?.status!=='court'||cl.due>S.t)continue;
 const win=Math.random()<.8;cl.status=win?'resolved':'lost';if(win){S.money+=cl.amount;journal('Решение суда · '+c.title,cl.amount,'income');S.paid+=cl.amount;c.paid+=cl.amount;c.lost=0;}
 const text='Игровой суд · «'+c.title+'»: '+(win?'иск удовлетворён. Возвращено $'+cl.amount.toFixed(2):'иск отклонён. Выплаты не будет.');message(c.aid,'system',text);note(text,win?'good':'hot');saveGame();}}

function buyEquip(id){id=+id;const e=EQUIP[id];if(!e||S.equipment.includes(id))return fail('Уже куплено');if(S.stage<e.stage)return fail('Нужна студия следующего уровня');if(freeCash()<e.price)return fail('Недостаточно денег');S.money-=e.price;journal(e.name,-e.price);S.equipment.push(id);saveGame();return ok('Куплено: '+e.name);}
function expand(){const n=STAGES[S.stage+1];if(!n)return fail('Максимальный уровень');if(freeCash()<n.price)return fail('Недостаточно денег');S.money-=n.price;journal("Расширение студии",-n.price);S.stage++;saveGame();return ok('Студия расширена');}
function hire(kind){const price=420;if(kind!=='engineer')return fail('Нанимай битмейкеров по контракту');if(S.staff[kind])return fail('Уже в команде');if(S.stage<1)return fail('Нужна домашняя студия');if(freeCash()<price)return fail('Недостаточно денег');S.money-=price;journal("Найм сотрудника",-price);S.staff[kind]=true;saveGame();return ok('Сотрудник принят');}
function promoCost(t,f){return t.album&&f.cost?Math.max(30,f.cost*3):f.cost;}
function clipAvailability(t,format){const f=FORMATS[format];if(!t||!f)return {ok:false,text:'Выбери релиз',wait:0};const left=Math.max(0,(format===0?(S.freeReady||0):(t.clipReady||0))-S.t);if(left)return {ok:false,text:'Доступно через '+left+' сек.',wait:left};if(freeCash()<promoCost(t,f))return {ok:false,text:'Не хватает '+Math.ceil(promoCost(t,f)-freeCash())+' $',wait:0};const active=S.clips.filter(c=>c.tid===t.id&&!c.user&&S.t-c.created<190);if(active.length>=4){const wait=Math.min(...active.map(c=>190-(S.t-c.created)));return {ok:false,text:'Видео уже продвигаются · '+wait+' сек.',wait};}return {ok:true,text:format===0?'Готово к публикации':'Можно опубликовать',wait:0};}
function postClip(tid,format,song){const t=trackBy(tid),f=FORMATS[+format];if(!t||!f)return fail('Выбери релиз');const state=clipAvailability(t,+format);if(!state.ok)return fail(state.text);S.money-=promoCost(t,f);if(promoCost(t,f))journal("TikTok · «"+t.title+"»",-promoCost(t,f));if(+format===0)S.freeReady=S.t+f.cooldown;else t.clipReady=S.t+f.cooldown;launchClip(t,+format,song);saveGame();return ok('Видео опубликовано. Продвижение началось.');}
function launchClip(t,format,song){const f=FORMATS[format];t.promoSpent=(t.promoSpent||0)+promoCost(t,f);const a=t.aid===null?null:artistBy(t.aid);const score=clamp(.015+t.quality*.0007+(t.genre===S.trend?.035:0)+f.viral+(a?a.charm*.00045:0),.02,.29);const c={id:uid(),tid:t.id,song:song!==''&&song!=null&&t.album?.[+song]?+song:null,format:+format,user:false,name:'@'+(stageName().toLowerCase().replace(/[^a-zа-яё0-9_]+/gi,'').slice(0,20)||'артист'),kind:f.name,created:S.t,views:0,likes:0,rate:f.base*(5+t.quality*.15+Math.sqrt(S.followers)*.17),viral:Math.random()<score,announced:false,boost:int(25,60)};S.clips.unshift(c);t.posts++;return c;}
function addUserClip(t){const c={id:uid(),tid:t.id,format:int(0,2),user:true,name:pick(CREATORS),kind:pick(USER_FORMATS),created:S.t,views:0,likes:0,rate:random(6,23)*(1+t.quality/150),viral:Math.random()<.07,announced:false,boost:int(20,65)};S.clips.unshift(c);t.ugc++;S.ugc++;if(t.ugc===1)note('Первый фанатский ролик под «'+t.title+'»!','good');}
function releaseJob(j){if(j.type==='beat'){const q=j.producerId!=null?clamp(Math.round((j.qualityBase||600)+random(-35,35)+(j.custom?15:0)),1,1000):personalQuality(j.practice||0);if(j.producerId==null)S.personalMade++;const b={id:uid(),genre:j.genre,quality:q,created:S.t,title:j.custom?j.trackTitle:generateTitle(j.genre),creator:j.creator||'',producerId:j.producerId,trackTitle:j.custom?j.trackTitle:'',targetAid:j.custom?j.targetAid:null,listed:!!j.auto,marketCheck:S.t+8};if(j.producerId!=null){const e=employeeBy(j.producerId);if(e&&j.contractId===e.id)e.done=Math.min(e.count,e.done+1);if(j.custom)journal('Продакшн готов · «'+b.title+'» · '+b.creator);}S.beats.unshift(b);const opens=GENRE_BEATS.indexOf(S.made+1);const known=genreUnlocked(opens);S.made++;if(opens>=0&&!known)note('Новый жанр открыт: '+GENRES[opens],'good');else if(!j.auto)note('Бит готов · '+GENRES[b.genre]+' · качество '+q,'good');}
else{const b=j.beat,a=j.aid===null?null:artistBy(j.aid),id=uid();const qual=clamp(Math.round(b.quality*.068+(a?a.talent:46)*.32+bonus('rec')+(a&&a.genre===b.genre?5:0)),10,100);const t={id,title:j.title,aid:j.aid,popularity:releaseAudience(a),factors:releaseFactors(id,a,b,j.experiment),experiment:!!j.experiment,producer:b.creator||'',artist:a?(j.outside?a.name+' × '+(j.performer||stageName()):(j.performer||stageName())+' × '+a.name):j.performer||stageName(),imprint:j.imprint||'',outside:!!j.outside,genre:b.genre,beatQuality:b.quality,quality:qual,created:S.t,streams:0,views:0,ugc:0,posts:0,pending:0,paid:0,clipReady:0,window:[],milestone:0,best:21,last:0,rate:0,share:j.releaseShare??(a?(a.signed?.87:.65):1)};if(j.album){t.album=j.album;S.loyalty=clamp(S.loyalty+Math.round(4+qual/15),0,100);}
S.lastRelease=S.t;if(a)a.lastRelease=S.t;if(t.album)for(const x of t.album){const guest=artistBy(x.guestId);if(guest){guest.lastRelease=S.t;changeTrust(guest,3);}}S.tracks.unshift(t);if(j.promoFormat&&FORMATS[j.promoFormat]?.cost){launchClip(t,j.promoFormat);t.clipReady=S.t+FORMATS[j.promoFormat].cooldown;t.fitPromo=j.promoFormat;journal('Промо запущено при релизе · «'+t.title+'»');}if(j.albumDraft&&a){delete a.albumQueued;npcAlbum(a,j.albumDraft,t);}if(j.invited&&a){message(a.id,'artist','Наш фит «'+t.title+'» вышел! '+(t.fitPromo?'Промо уже запущено, как и договорились.':'Теперь посмотрим, как его примут слушатели.'));journal('Вышел согласованный фит «'+t.title+'»');}note('«'+t.title+'» вышел! '+(t.fitPromo?'Промо запущено.':'Теперь продвигай звук.'),'good');}}
const duoIds=[1006,1059];
const duoHits=[{title:'Сигнал' ,artist:'VILLIAN, madk1d',genre:0,rank:21,listeners:179000},{title:'Без связи',artist:'madk1d, VILLIAN',genre:0,rank:22,listeners:158000}];
function marketScore(m){return Math.round(m.listeners*.012*(1+.07*Math.min(1,S.t/120)*Math.sin(S.t/90+m.rank*1.7)));}
function marketTracks(){return [...MARKET,...duoHits].map(m=>({...m,score:marketScore(m),rival:true,id:-m.rank,streams:Math.round(m.listeners*1.6+marketScore(m)*S.t/120)}));}
function chart(){const dynamic=S.artists.flatMap(a=>(a.releases||[]).filter(t=>!t.album&&S.t-t.created<720).map(t=>({...t,artist:a.name,rival:true,score:(t.window||[]).reduce((n,x)=>n+x,0)})));return [...marketTracks(),...dynamic,...S.tracks.map(t=>({...t,score:t.window.reduce((n,x)=>n+x,0),rival:false}))].sort((a,b)=>b.score-a.score).slice(0,20).map((t,i)=>({...t,rank:i+1}));}
function payRoyalties(){
  let withheld=0;
  for(const c of S.beatCredits){
    if(c.pending<.01||c.disputed!==0)continue; // existing 0.5 credits keep their terms
    const a=artistBy(c.aid);if(!a)continue;
    const risk=clamp(.065-trust(a)*.0006,.02,.13);
    if(Math.random()>=risk)continue;
    c.disputed=1;c.lost=(c.lost||0)+c.pending;withheld+=c.pending;c.claim={amount:Math.round(c.lost*100)/100,status:'open'};
    message(a.id,'system','Спор по «'+c.title+'»: за этот период артист не выплатил $'+c.pending.toFixed(2)+'. Следующие начисления идут по прежней ставке.'+trustMessage(changeTrust(a,-22)));
    c.pending=0;note('Спор о роялти · '+a.name+' · детали в переписке','hot');
  }
  const paid=Math.round(Math.max(0,S.pending-withheld)*100)/100;
  S.money+=paid;if(paid)journal("Выплата роялти",paid,"income");S.paid+=paid;S.lastPay=paid;S.quarter++;
  for(const t of [...S.tracks,...S.beatCredits]){t.paid+=t.pending;t.pending=0;}
  const recovered=S.artists.reduce((cents,a)=>cents+collectAdvance(a),0);
  S.money+=recovered/100;if(recovered)journal("Возврат авансов",recovered/100,"income");if(recovered)note('Возврат авансов · +$'+(recovered/100).toFixed(2),'good');
  const labelIncome=Math.round(S.labelPending*100)/100;S.labelPaid+=labelIncome;S.labelPending=0;S.pending=0;S.history.unshift({quarter:S.quarter,amount:paid,t:S.t,withheld,labelIncome,recovered:recovered/100});S.history=S.history.slice(0,20);
  if(paid>0&&!withheld&&!recovered)note('Роялти зачислены · +$'+paid.toFixed(2),'good');
  saveGame();
}
function tick(){S.t++;advanceTick();contractTick();if(S.t%5===0)dialogueTick();
for(const j of S.jobs)if(j.type==='record'){const a=artistBy(j.aid);j.end=Math.max(j.end,(a?.lastRelease??-60)+60,(S.lastRelease??-60)+60,...(j.album||[]).filter(x=>x.guestId).map(x=>(artistBy(x.guestId)?.lastRelease??-60)+60));}
const done=S.jobs.filter(j=>j.end<=S.t);S.jobs=S.jobs.filter(j=>j.end>S.t);for(const j of done){if(j.type==='record'&&S.lastRelease===S.t){j.end=S.t+60;S.jobs.push(j);continue;}releaseJob(j);}
processOffers();tickBeatCredits();courtTick();careerAlbumsTick();industryTick();rivalTick();tourTick();if(S.t%5===0)tickInvites();
for(const b of [...S.beats])if(b.listed&&S.t>=b.marketCheck){b.marketCheck=S.t+int(12,21);const chance=.08+b.quality*.00035+(b.genre===S.trend?.09:0);if(Math.random()<chance){const p=beatPrice(b);S.money+=p;journal("Продажа бита «"+b.title+"»",p,"income");S.sold++;closeOffers(b);S.beats=S.beats.filter(x=>x.id!==b.id);note('Покупатель на бирже · +$'+p,'good');}}
if(S.t>=S.trendUntil){S.trend=(S.trend+int(1,GENRES.length-1))%GENRES.length;S.trendUntil=S.t+int(360,540);note('Новый тренд: '+GENRES[S.trend]);}
const viewMap={},paidViewMap={},songViews={};for(const c of S.clips){const age=S.t-c.created;if(age>400)continue;const t=trackBy(c.tid);if(!t)continue;let rate=c.rate*Math.min(1,age/12)*Math.exp(-age/(c.viral?210:90));if(c.viral&&age>=c.boost){rate*=c.user?9:14;if(!c.announced){c.announced=true;note('Звук «'+t.title+'» набирает популярность','hot');}}if(t.genre===S.trend)rate*=1.24;const v=Math.max(0,Math.round(rate*random(.68,1.32)));const likes=Math.round(v*random(.04,.10));c.views+=v;c.likes+=likes;const key=c.user?'fan':'personal';S[key+'Views']+=v;S[key+'Likes']+=likes;t.views+=v;viewMap[t.id]=(viewMap[t.id]||0)+v;if(c.song!=null){const m=songViews[t.id]??={};m[c.song]=(m[c.song]||0)+v;}if(!c.user&&c.format>0)paidViewMap[t.id]=(paidViewMap[t.id]||0)+v;}
for(const t of S.tracks){const views=viewMap[t.id]||0,age=S.t-t.created,a=t.aid===null?null:artistBy(t.aid);const f=factors(t),base=organicRate(t,a);const conversion=(.025+t.quality*.0006)*f.conversion;const paidRate=campaignRate(t),trendFactor=t.genre===S.trend?1.12:1;const val=(base+views*conversion+paidRate)*trendFactor*(t.album?.78:1)*(1+S.loyalty*.003)*awardReach(null)*(a?awardReach(a):1)*random(.78,1.23);const l=Math.floor(val)+(Math.random()<val%1?1:0);t.last=l;t.streams+=l;spreadAlbum(t,l,songViews[t.id]);t.sources??={organic:0,video:0,promo:0};const sum=base+views*conversion+paidRate||1;t.sources.video+=l*views*conversion/sum;t.promoVideoStreams=(t.promoVideoStreams||0)+l*(paidViewMap[t.id]||0)*conversion/sum;t.sources.promo+=l*paidRate/sum;t.promoAttributed=(t.promoAttributed||0)+l*paidRate/sum;t.sources.organic+=l*base/sum;if(age===120&&a)followup(a,t,t.streams>=1000);S.totalStreams+=l;t.window.push(l);if(t.window.length>120)t.window.shift();t.rate=t.window.reduce((s,n)=>s+n,0)/Math.max(1,t.window.length);const royalty=l*ROYALTY_RATE*t.share;t.pending+=royalty;S.pending+=royalty;
if(views>0&&t.ugc<50&&t.views>1500&&Math.random()<Math.min(.125,views*.00015)*(t.genre===S.trend?1.2:1))addUserClip(t);
const milestones=[1000,5000,20000,60000,150000,400000,1000000];while(t.milestone<milestones.length&&t.streams>=milestones[t.milestone]){const n=milestones[t.milestone];S.followers+=Math.round(n*.025);repAdjust(t.milestone===0?1:2);if(a){a.fans+=Math.round(n*.015);a.rep=clamp(a.rep+1,-100,100);}t.milestone++;note('«'+t.title+'» · '+n.toLocaleString('ru-RU')+' стримов','good');}}
if(S.t%5===0)chart().forEach(x=>{if(x.rival)return;const t=trackBy(x.id);if(x.rank<t.best){t.best=x.rank;if(x.rank===1&&!S.won){S.won=true;repAdjust(6);note('№1 В ЧАРТЕ!','hot');}else if(x.rank<=10&&x.rank%5===0)note('«'+t.title+'» вошёл в TOP '+x.rank,'good');}});
if(!S.campaignUnlocked&&S.totalStreams>=1000){S.campaignUnlocked=true;note('Открыты глобальные рекламные кампании','hot');saveGame();}if(S.t%ROYALTY_PERIOD===0)payRoyalties();producerTick();if(S.clips.length>300){const keep=S.clips.filter(c=>S.t-c.created<400);S.clips=[...keep,...S.clips.filter(c=>S.t-c.created>=400).slice(0,Math.max(0,300-keep.length))];}checkQuests();awardTick();analyticsTick();if(S.t%5===0)saveGame();}
function objective(){if(!S.made)return ['Сделай первый бит','Выбери жанр, пройди мини-игру и запусти создание бита.'];if(!S.sold&&!S.tracks.length&&freeCash()<distributionCost())return ['Найди покупателя','Выставь бит на биржу. Продажа может занять время.'];if(!S.tracks.length)return ['Выпусти первый трек','Накопи $55 на дистрибуцию и используй бит.'];if(!S.tracks.some(t=>t.posts))return ['Продвигай релиз','Опубликуй бесплатное видео в TikTok. Повтор — через минуту.'];if(!S.ugc)return ['Поймай волну','Продвигай хорошие треки; фанатские видео появляются не сразу.'];if(!S.paid)return ['Получи роялти','Выплаты раз в 120 секунд активной игры.'];if(S.stage===0)return ['Развивай студию','Накопи деньги на расширение студии и первые контракты.'];if(!S.won)return ['Войди в чарты','Сильные фиты и продвижение помогут.'];return ['Развивай карьеру','Пробуй новые жанры и сотрудничества.'];}

const QUESTS=[
 ['beat1','Первый грув','beats',1,50],['beat5','Биты каждый день','beats',5,75],['beat15','Набитая рука','beats',15,125],['beat40','Машина грува','beats',40,225],['beat90','Архитектор звука','beats',90,400],
 ['sale1','Первый покупатель','sales',1,50],['sale5','Своя клиентура','sales',5,100],['sale20','Поставщик битов','sales',20,300],
 ['release1','Первый релиз','releases',1,50],['release5','Дискография','releases',5,150],['release15','Большой каталог','releases',15,350],
 ['stream1k','Первая тысяча','streams',1000,50],['stream5k','На повторе','streams',5000,100],['stream20k','Сарафанное радио','streams',20000,200],['stream100k','Выход в массы','streams',100000,450],['stream500k','Полмиллиона','streams',500000,1000],['stream1m','Миллион прослушиваний','streams',1000000,2000],
 ['video1','Свой первый ролик','posts',1,50],['video10','Лента знает тебя','posts',10,150],['ugc1','Подхватили звук','ugc',1,75],['ugc25','Фанатское движение','ugc',25,350],
 ['collab1','Совместный звук','collabs',1,75],['collab5','Пять совместок','collabs',5,200],['friend1','Музыкальная дружба','friends',1,100],['friend5','Свои в индустрии','friends',5,350],
 ['genre5','Пять направлений','genres',5,150],['genre15','Универсальный продюсер','genres',15,600],['equip1','Первое улучшение','equipment',1,50],['equip4','Студия растёт','equipment',4,200],
 ['studio1','Домашняя студия','stage',1,100],['studio2','Серьёзный подход','stage',2,350],['label1','Свой лейбл','signed',1,150],['label5','Пять контрактов','signed',5,800],
 ['royalty100','Доход со звука','paid',100,100],['top10','Первая десятка','top10',1,500],['top1','На вершине','top1',1,2000]
].map(([id,title,metric,goal,reward])=>({id,title,metric,goal,reward}));
function questMetrics(){const all=[...S.artists,...S.legacyArtists];return {beats:S.made,sales:S.sold,releases:S.tracks.length,streams:Math.max(S.totalStreams||0,S.tracks.reduce((n,t)=>n+(t.streams||0),0)),posts:S.tracks.reduce((n,t)=>n+(t.posts||0),0),ugc:S.ugc||0,collabs:S.tracks.filter(t=>t.aid!==null).length,friends:all.filter(a=>trust(a)>=FRIEND).length,genres:genreCount(),equipment:S.equipment.length,stage:S.stage,signed:all.filter(a=>a.signed).length,paid:S.paid,top10:S.tracks.some(t=>t.best<=10)?1:0,top1:S.won||S.tracks.some(t=>t.best===1)?1:0};}
function questProgress(){return QUESTS.filter(q=>S.questReady[q.id]||S.questRewards[q.id]).length;}
function checkQuests(){const counts=questMetrics(),earned=QUESTS.filter(q=>!S.questRewards[q.id]&&!S.questReady[q.id]&&counts[q.metric]>=q.goal);if(earned.length){for(const q of earned){S.questReady[q.id]=true;S.questNotifications.push(q.id);}saveGame();}if(S.questNotifications.length&&S.t>=(S.questNoticeAfter||0)){const q=QUESTS.find(q=>q.id===S.questNotifications.shift());if(q&&!S.questRewards[q.id])note('Квест выполнен · '+q.title+' · забери $'+q.reward,'good');S.questNoticeAfter=S.t+4;}}
function claimQuest(id){const q=QUESTS.find(x=>x.id===id);if(!q||S.questRewards[id]||!S.questReady[id])return fail('Награда недоступна');S.questRewards[id]={time:S.t,reward:q.reward};delete S.questReady[id];S.money+=q.reward;journal("Квест · "+q.title,q.reward,"income");saveGame();return ok('Награда · +$'+q.reward);}
const CAMPAIGNS=[['Таргетированная реклама',650,100,21],['Баннеры по городу',1800,150,43],['Промо на музыкальных площадках',4800,180,92],['Большой перформанс',12000,240,210]];
function campaignCost(t,plan){return plan[1]*(t.album?2:1);}
function campaignActive(t){return !!t.campaign&&S.t<t.campaign.end;}
function startCampaign(id,kind){if(!campaignsUnlocked())return fail('Кампании откроются после 1 000 стримов');const t=trackBy(id),plan=CAMPAIGNS[+kind];if(!t||!plan)return fail('Выбери трек и кампанию');if(campaignActive(t))return fail('Кампания ещё идёт');if(t.streams<10)return fail('Нужны первые 10 стримов');if(freeCash()<campaignCost(t,plan))return fail('Недостаточно денег');
 const rate=t.window.slice(-30).reduce((a,b)=>a+b,0)/30,heat=clamp(rate/15,0,2.5),hit=Math.random()<.025+.055*heat+.025*kind;
 S.money-=campaignCost(t,plan);t.promoSpent=(t.promoSpent||0)+campaignCost(t,plan);journal(plan[0]+" · «"+t.title+"»",-campaignCost(t,plan));t.campaign={kind:+kind,start:S.t,end:S.t+plan[2],heat,hit};t.campaigns=(t.campaigns||0)+1;note(plan[0]+' · «'+t.title+'»','good');saveGame();return ok('Реклама запущена');}
function campaignRate(t){if(!campaignActive(t))return 0;const c=t.campaign,age=S.t-c.start,plan=CAMPAIGNS[c.kind];if(c.hit&&age>=8&&!c.announced){c.announced=true;note('Мегахит! «'+t.title+'» подхватили слушатели','hot');}return plan[3]*(1+c.heat)*Math.min(1,age/8)*(c.announced?7:1);}
function discography(a){const actual=S.tracks.filter(t=>!a||t.aid===a.id).map(t=>({...t,guest:a?stageName():artistBy(t.aid)?.name,own:true}));if(!a)return actual.slice(0,10);
 const credits=S.beatCredits.filter(c=>c.aid===a.id&&S.t>=c.releaseAt).map(c=>({...c,credit:true}));const npc=(a.releases||[]).map(t=>({...t,guest:artistBy(t.guestId)?.name||'',npc:true}));const guest=S.artists.flatMap(x=>(x.releases||[]).filter(t=>t.guestId===a.id||t.album?.some(y=>y.guestId===a.id)).map(t=>({...t,guest:x.name,feature:true,label:false})));const ranks=new Map(chart().map(t=>[t.id,t.rank]));const shared=marketTracks().filter(t=>t.artist.split(', ').some(n=>n.toLowerCase()===a.name.toLowerCase())).map(t=>({...t,guest:t.artist.split(', ').filter(n=>n!==a.name).join(', '),streams:t.streams,chartRank:ranks.get(t.id)}));const out=[...shared,...[...actual,...credits,...npc,...guest].sort((a,b)=>b.created-a.created)].slice(0,10);
 const used=new Set(out.map(t=>t.title));const count=a.starter?1+a.id%2:4+a.id%7;for(let i=0;i<count&&out.length<10;i++){let seed=(Math.imul(a.id+17,2654435761)+Math.imul(i+1,2246822519))>>>0;
 let title=titleVariant(a.genre,()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;});if(used.has(title))title=TITLE_WORDS[a.genre][i%TITLE_WORDS[a.genre].length];if(used.has(title))continue;used.add(title);
 const partner=S.artists[(a.id-1000+1+(seed>>>16)%9)%S.artists.length];out.push({id:-a.id*100-i,title,genre:a.genre,streams:Math.round(audience(a)*(.12+((seed>>>12)%650)/100)),guest:seed%3===0?partner.name:'',fiction:true});}return out;}
function labelAdjust(delta){S.labelRep=clamp(S.labelRep+delta,-100,100);}
function addLabelRoyalty(a,streams,producerShare=0){const rate=(a?.rate??10)/100,cash=streams*ROYALTY_RATE*rate;S.labelPending+=cash;S.pending+=cash;if(a){a.labelEarned=(a.labelEarned||0)+cash;if(a.debt>0)a.recovery=Math.min(a.debt,(a.recovery||0)+streams*ROYALTY_RATE*(1-rate-producerShare));}}
// Estimates in game seconds; this is a forecast, not a guarantee of repayment.
function advanceCapacity(a){
 const n=audience(a),interval=a.singleInterval||180;
 const horizon=a.contractEnd?clamp(a.contractEnd-S.t,0,660):660;
 const typical=2+Math.pow(n/1000,.56)*.6;
 const steady=typical*traits(a).reach*clamp(235/interval,.65,2.1);
 const share=1-(a.rate??10)/100;
 return Math.max(0,Math.round(steady*horizon*ROYALTY_RATE*share*.85));
}
function advanceAssessment(a){
 if(a.advanceOffer)return a.advanceOffer;
 return judgeAdvance(a,a.request,false);
}
function judgeAdvance(a,amount,outlier){
 const capacity=advanceCapacity(a),ratio=amount/Math.max(20,capacity);
 const risk=outlier||ratio>1.45?'high':ratio>.80||trust(a)<-10||a.rep<-30?'medium':'low';
 return {capacity,outlier,risk};
}
function requestAdvance(a){
 if(!a.signed||a.debt||a.request||a.contractEnd&&a.contractEnd-S.t<=70)return false;
 const n=audience(a),capacity=advanceCapacity(a);
 const typical=clamp(18+Math.pow(n/1000,.59)*10,20,9000);
 const ordinary=clamp(typical,20,Math.max(25,capacity*1.12));
 const outlier=Math.random()<(n<40000?.095:.028);
 const raw=outlier?Math.max(ordinary*random(4,8),n<40000?random(500,1800):600):ordinary*random(.57,1.36);
 const step=raw>=1000?50:raw>=200?10:5;
 const amount=Math.max(15,Math.round(Math.min(24000,raw)/step)*step);
 a.request=amount;a.advanceOffer=judgeAdvance(a,amount,outlier);
 const ask=outlier?['Надо срочно оплатить студию и клип. Ты можешь перевести полную сумму?','Бро, нашёл команду на клип, но нужен весь бюджет сразу.','Команда ждёт оплату за видео. Можешь авансом?','Нужна полная предоплата за запись и клип.','Мне срочно нужен бюджет на релиз и видео.','Хочу большой клип: попросили оплатить всё заранее.']:['Можешь выдать аванс на запись?','Бро, нужны деньги на студию.','Можно взять аванс на съёмку клипа?','Нужен аванс на следующий трек.','Нужен бюджет на запись.','Давай запишем новый материал! Нужен аванс.'];
 message(a.id,'artist',ask[traits(a).tone]+' $'+amount+' верну из своих роялти.');
 note(a.name+' просит аванс · $'+amount,'good','advance-request');saveGame();return true;
}
function answerAdvance(id,yes){
 const a=artistBy(id);if(!a?.signed||!a.request)return fail('Запрос закрыт');
 const amount=a.request,info=advanceAssessment(a);
 if(yes&&freeCash()<amount)return fail('Не хватает денег');
 a.request=0;delete a.advanceOffer;a.advanceAfter=S.t+int(420,720);
 if(yes){
   a.debt=amount;a.recovery=0;S.money-=amount;
   if(info.outlier&&Math.random()<clamp(.46-trust(a)*.002-a.rep*.0015,.18,.72))a.advanceFlightAt=S.t+int(35,90);
   journal('Аванс · '+a.name,-amount);changeTrust(a,4);
   message(id,'you','Выдаю $'+amount+' под будущие роялти.');message(id,'artist','Спасибо! Верну из своей доли.');
 }else{
   message(id,'you',info.risk==='high'?'Не готов выделить столько: будущих роялти может не хватить.':'Сейчас не могу выдать аванс.');
   journal('Отказ в авансе · '+a.name+' · $'+amount);changeTrust(a,info.risk==='high'?-1:-3);
 }
 saveGame();return ok(yes?'Аванс выдан':'Запрос отклонён');
}
function collectAdvance(a){
 if(!a.recovery||!a.debt)return 0;
 const cents=Math.min(Math.round(a.debt*100),Math.floor(a.recovery*100+1e-7));
 if(cents<=0)return 0;
 a.recovery=Math.max(0,a.recovery-cents/100);a.debt=Math.max(0,Math.round(a.debt*100-cents)/100);
 a.repaid=(Math.round((a.repaid||0)*100)+cents)/100;
 message(a.id,'system','Возврат аванса: $'+(cents/100).toFixed(2)+' · Остаток $'+a.debt.toFixed(2));
 if(!a.debt){a.recovery=0;delete a.advanceFlightAt;a.advanceAfter=S.t+int(420,720);}
 return cents;
}
function closeAdvance(a){
 const cents=collectAdvance(a),loss=Math.round((a.debt||0)*100)/100;
 if(cents){S.money+=cents/100;journal('Возврат аванса · '+a.name,cents/100,'income');}
 if(loss){
   a.advanceLoss=Math.round(((a.advanceLoss||0)+loss)*100)/100;
   journal('Невозврат аванса · '+a.name+' · $'+loss.toFixed(2));
   message(a.id,'system','Непогашенный остаток аванса: $'+loss.toFixed(2)+'. Списан как потеря; повторного списания с баланса нет.');
 }
 a.debt=0;a.recovery=0;a.request=0;delete a.advanceOffer;delete a.advanceFlightAt;
}
function advanceTick(){
 for(const a of S.artists){
   if(!a.signed||!a.advanceFlightAt||a.advanceFlightAt>S.t)continue;
   // If the advance was already recovered through earnings there is no default.
   if(a.debt-(a.recovery||0)<.01){delete a.advanceFlightAt;continue;}
   message(a.id,'artist','Я прекращаю работу с лейблом. Возвращать остаток аванса не буду.');
   a.rep=clamp(a.rep-12,-100,100);changeTrust(a,-25);
   industryNews(a,'Досрочный уход с лейбла · невозврат аванса','scandal',null,true);
   manageArtist(a.id,'release');a.nextContract=S.t+900;note('Артист покинул лейбл · аванс не возвращён','hot','advance-loss');saveGame();
 }
}
const LABEL_PROMO=[['Плейлисты',45,60,8],['Таргет',160,90,25],['Премьера клипа',500,120,70]];
function labelVideo(a,t,kind,song){const lead=t.album?.[song]||t.album?.[0],c={id:uid(),tid:t.id,aid:a.id,artist:a.name,title:lead?.title||t.title,albumTitle:lead?t.title:null,genre:lead?.genre??t.genre,created:S.t,kind,views:0,likes:0,format:2,rate:Math.sqrt(audience(a))*.2+(kind==='Клип артиста'?4:25)};S.labelClips.unshift(c);S.labelClips.length=Math.min(60,S.labelClips.length);S.labelPosts++;}
function labelVideosTick(){for(const c of S.labelClips){const age=S.t-c.created;if(age>180)continue;const views=Math.round(c.rate*Math.exp(-age/70)*random(.7,1.3)),likes=Math.round(views*random(.05,.13));c.views+=views;c.likes+=likes;S.labelViews+=views;S.labelLikes+=likes;}}
function labelPromo(id,tid,kind,song){const a=artistBy(id),t=a?.releases?.find(x=>x.id===+tid)||S.beatCredits.find(x=>x.aid===+id&&x.id===+tid&&x.labelShare&&x.releaseAt<=S.t),plan=LABEL_PROMO[+kind];if(!a?.signed||!t||!(t.label||t.labelShare)||!plan)return fail('Релиз не на твоём лейбле');if(t.promo&&t.promo.end>S.t)return fail('Промо уже идёт');if(freeCash()<plan[1])return fail('Не хватает денег');S.money-=plan[1];journal(plan[0]+" · "+a.name+" · «"+t.title+"»",-plan[1]);const songIndex=song!==''&&song!=null&&t.album?.[+song]?+song:t.album?0:null;t.promo={kind:+kind,end:S.t+plan[2],factor:random(.6,1.6),song:songIndex};industryNews(a,plan[0]+' · «'+t.title+'» · промо от лейбла','label',null,true);if(a.promoRequest===t.id){delete a.promoRequest;message(a.id,S.manager?'system':'you',(S.manager?'Лейбл запускает промо: ':'Запускаю промо: ')+plan[0]+'.');message(a.id,'artist','Спасибо! Посмотрим, как зайдёт.');}labelVideo(a,t,plan[0],songIndex);changeTrust(a,2);saveGame();return ok('Продвижение запущено');}
function labelBoost(t){const base=t.promo&&S.t<t.promo.end?LABEL_PROMO[t.promo.kind][3]*t.promo.factor:0;return base+(t.videoUntil>S.t?3:0);}
function labelLaunch(a,t){labelVideo(a,t,'Клип артиста');t.videoUntil=S.t+90;if(!a.promoRequest&&!(a.promoAfter>S.t)&&!(S.requestAfter>S.t)&&S.artists.filter(x=>x.promoRequest).length<(S.manager?3:1)&&Math.random()<.22){a.promoRequest=t.id;a.promoAfter=S.t+360;S.requestAfter=S.t+(S.manager?75:150);a.promoBudget=pick([160,500,500]);if(S.manager){if(!S.manager.plan.length)S.manager.next=Math.max(S.manager.next,S.t+95);message(a.id,'artist','«'+t.title+'» уже в TikTok. Передал заявку на промо Лере.');return;}message(a.id,'artist','«'+t.title+'» уже в TikTok. Поможешь с промо?');note(a.name+' просит промо · «'+t.title+'»','good');}}
function labelCatalog(a){return [...(a.releases||[]).filter(t=>t.label),...S.beatCredits.filter(c=>c.aid===a.id&&c.labelShare&&c.releaseAt<=S.t)].sort((x,y)=>y.created-x.created);}
function declinePromo(id){const a=artistBy(id);if(!a?.promoRequest)return fail('Запрос закрыт');delete a.promoRequest;message(id,'you','Давай пока без платного промо.');changeTrust(a,-2);saveGame();return ok('Запрос отклонён');}
function newsMetrics(a,now=S.t){
 const listeners=audience(a),recent=(a.releases||[]).filter(t=>now-t.created<=720).reduce((n,t)=>n+(t.streams||0),0);
 const demand=listeners*.18+Math.max(0,a.fans||0)*.20+recent*.60;
 return {listeners,demand};
}
function newsEligible(a,type,other=null,now=S.t){
 if(!a)return false;
 const {listeners,demand}=newsMetrics(a,now),floor=type==='change'?80000:type==='life'?18000:type==='scandal'?25000:12000;
 const own=listeners>=floor&&demand>=floor*.18;
 if(own)return true;
 if(other&&type==='release'){const peer=newsMetrics(other,now);return peer.listeners>=65000&&peer.demand>=15000;}
 return false;
}
function industryNews(a,text,type='release',other=null,related=false){
 const relevant=newsEligible(a,type,other);if(!relevant&&!related)return null;
 const scope=relevant?'scene':'label';
 const n={id:a.id,other:other?.id,text,type,scope,time:S.t,newsId:uid()};
 S.industry.unshift(n);S.industry.length=Math.min(40,S.industry.length);return n;
}
function npcRelease(a,partner=null,event='normal'){
 if(!a||releaseWait(a))return;if(partner&&releaseWait(partner))partner=null;a.lastRelease=S.t;if(partner)partner.lastRelease=S.t;const id=uid(),breach=event==='breach'&&a.signed,scandal=event==='scandal',label=!!a.signed&&!breach;
 const t={id,title:generateTitle(a.genre),genre:a.genre,created:S.t,streams:0,guestId:partner?.id||null,label,breach,company:rivalCompany(a),window:[],reach:audience(a)+(partner?audience(partner)*.5:0),factor:traits(a).reach*random(.65,1.45)};
 (a.releases||=[]).unshift(t);if(a.releases.filter(x=>!x.album).length>30){let i=a.releases.map(x=>!x.album).lastIndexOf(true);const [old]=a.releases.splice(i,1);if(old.id===a.promoRequest)delete a.promoRequest;}if(label)labelLaunch(a,t);
 const flop=event==='flop',delta=scandal||breach||flop?-int(4,12):int(-2,4);if(flop)t.factor*=.16;a.rep=clamp(a.rep+delta,-100,100);if(a.signed)labelAdjust(scandal||breach||flop?-5:delta>0?1:0);
 const desc='«'+t.title+'»'+(partner?' × '+partner.name:'');if(!breach&&!scandal&&!flop)industryNews(a,desc+(label?' · '+S.label:'')+(delta?' · репутация '+signed(delta):''),label?'label':'release',partner);
 if(breach||scandal||flop){a.mood=(traits(a).tone+int(1,5))%6;const issue=breach?'Нарушение эксклюзива: '+desc+' вышел на другом лейбле.':(flop?'Провал релиза ':'Скандал вокруг ')+desc+' · репутация артиста '+signed(delta)+'.';industryNews(a,issue,'scandal');
 if(a.signed){a.issue={text:issue,fee:breach?350:150};message(a.id,'system',issue+' Репутация лейбла −5. Решение в разделе «Карьера и лейбл».');note(a.name+' · '+issue+' Проверь лейбл.','hot');}}
 else if(Math.random()<.05){a.mood=(traits(a).tone+1)%6;industryNews(a,'Новый стиль общения: '+tones[a.mood].toLowerCase(),'change');}
 return t;
}
function jointEvent(a,b,kind){if(!a||!b||a===b||!newsEligible(a,'life')||!newsEligible(b,'life'))return;const delta=kind==='wedding'?2:kind==='split'?-2:1;for(const x of [a,b]){x.rep=clamp(x.rep+delta,-100,100);if(x.signed)labelAdjust(Math.sign(delta));}industryNews(a,kind==='wedding'?'Свадьба · оба получили +2 репутации':kind==='split'?'Расставание · обоим −2 репутации':'Совместное выступление · обоим +1 репутации','life',b);}
const LIFE_NEWS=[
 ['Радио впервые поставило трек в эфир',2,18000,3200],['Записан подкаст о начале карьеры',1,18000,3200],['Клип снят одним дублем',1,18000,3200],['Небольшой акустический сет в клубе',1,18000,3800],['Стрим с разбором своих битов',1,24000,4500],['Встреча с фанатами в маленьком клубе',2,28000,6500],['Выпущен сборник неизданных демо',1,30000,6500],['Открыта собственная студия',2,45000,9000],['Первый ограниченный тираж мерча по предзаказу',2,60000,19500],['Собран первый виниловый тираж',1,80000,22000],['Выступление на крыше · первый аншлаг',3,85000,25000],['Клип получил приз зрительских симпатий',3,90000,24000],['Трек попал в саундтрек игры',3,120000,30000],['Спор с организатором из-за гонорара',-2,130000,30000],['Вышла новая коллекция мерча',2,180000,50000],['Анонс тура по пяти городам',2,230000,70000],['Выступление без фонограммы на фестивале',2,250000,75000],['Репетиции с живым оркестром',1,380000,115000],['Анонс большого тура · добавлены даты',3,650000,180000]
];
function lifeOptions(a){const {listeners,demand}=newsMetrics(a);return LIFE_NEWS.filter(([text,,min,need])=>listeners>=min&&demand>=need&&!S.industry.slice(0,14).some(n=>n.text.startsWith(text)));}
function personalEvent(a,kind){
 if(!newsEligible(a,'life'))return;
 const {listeners,demand}=newsMetrics(a);
 const options={wedding:['Свадьба! Поклонники поздравляют пару',2,240000,45000],divorce:['Развод. Пара объявила о расставании',-2,240000,45000],support:['Публичное обращение к поклонникам вызвало спор',-3,105000,24000],charity:['Благотворительный концерт для детской студии',3,60000,14000],travel:['Пауза в работе после серии релизов',0,85000,15000],pet:['Поклонники выбирают имя щенку артиста',1,400000,75000],move:['Артист показал новую домашнюю студию',1,42000,10000],live:['Срыв прямого эфира после спора с фанатами',-3,100000,23000],birthday:['На встрече с поклонниками отметили день рождения',1,110000,30000],school:['Бесплатный мастер-класс для новичков',2,30000,6200]};
 const opt=options[kind],entry=opt&&listeners>=opt[2]&&demand>=opt[3]&&!S.industry.slice(0,14).some(n=>n.text.startsWith(opt[0]))?opt:pick(lifeOptions(a));
 if(!entry)return;
 const [text,delta]=entry,before=a.rep;
 a.rep=clamp(a.rep+delta,-100,100);if(opt===entry&&(kind==='wedding'||kind==='divorce'))a.married=kind==='wedding';
 const change=a.rep-before,n=industryNews(a,text+(change?' · Репутация '+signed(change):''),'life');
 if(n)n.reaction=change>0?'Поздравить':change<0?'Поддержать':'';
 if(a.signed&&change)labelAdjust(Math.sign(change));if(opt===entry&&kind==='travel')a.breakUntil=S.t+60;
 if(opt===entry&&(kind==='support'||kind==='live'))a.mood=(traits(a).tone+1)%6;if(change>0)a.fans+=Math.round(listeners*.001*change);
}
function sceneLifeTick(){
 const pool=S.artists.filter(a=>newsEligible(a,'life')&&S.t-(a.lifeNewsAt??-180)>=180);
 if(!pool.length)return;
 let a=pick(pool);if(Math.random()<.54){const b=pick(pool);if(newsMetrics(b).demand>newsMetrics(a).demand)a=b;}
 a.lifeNewsAt=S.t;
 if(Math.random()<.14&&newsMetrics(a).demand>=22000){const peers=pool.filter(x=>x!==a&&x.genre===a.genre&&newsMetrics(x).demand>=8500);if(peers.length){jointEvent(a,pick(peers),'concert');return;}}
 personalEvent(a,Math.random()<.74?'news':pick([a.married?'divorce':'wedding','support','charity','pet','move','travel','live','birthday','school']));
}
function reactToNews(id){const n=S.industry.find(n=>n.newsId===+id),a=n&&artistBy(n.id);if(!a||!n.reaction||n.reacted)return fail('Событие недоступно');n.reacted=true;const delta=changeTrust(a,2);message(a.id,'you',n.reaction==='Поздравить'?'Поздравляю! Рад за тебя.':'Держись, всё наладится.');message(a.id,'artist',['Спасибо за поддержку.','Спасибо, бро!','Очень ценю это.','Спасибо.','Принято, спасибо.','О, спасибо!'][traits(a).tone]+trustMessage(delta));if(a.rep<0)repAdjust(-1);saveGame();return ok('Ответ отправлен'+(a.rep<0?' · репутация −1':''));}
function managerMessage(text,from='manager'){const m=S.manager;m.messages.push({text,from,time:S.t});m.messages=m.messages.slice(-60);if(from==='manager')m.unread++;}
function hireManager(){if(!S.label||S.manager)return fail('Менеджер уже нанят или нет лейбла');if(freeCash()<350)return fail('Нужно $350');S.money-=350;journal("Менеджер нанят",-350);S.manager={level:1,messages:[],unread:0,next:S.t+30,plan:[],offer:null,searchAt:0,reportAt:S.t+240};managerMessage('Я Лера, менеджер лейбла. Соберу заявки артистов и предложу бюджет. Без твоего разрешения не потрачу ни доллара.');saveGame();return ok('Лера в команде');}
function managerPlan(){return S.artists.filter(a=>a.signed&&a.promoRequest&&labelCatalog(a).some(t=>t.id===a.promoRequest&&!(t.promo?.end>S.t))).map(a=>({aid:a.id,tid:a.promoRequest,amount:a.promoBudget||500}));}
const managerCosts=[0,700,1400];
function upgradeManager(){const m=S.manager;if(!m||m.level>=3)return fail('Улучшение недоступно');const price=managerCosts[m.level];if(freeCash()<price)return fail('Не хватает денег');S.money-=price;journal("Улучшение менеджера",-price);m.level++;m.searchAt=S.t+15;managerMessage(m.level===2?'Теперь могу договариваться с артистами. Выбери кого-нибудь в его профиле.':'Начинаю самостоятельно искать артистов. Сначала уточню условия, потом спрошу тебя.');saveGame();return ok('Уровень '+m.level);}
function managerNegotiate(id){const m=S.manager,a=artistBy(id);if(!m||m.level<2)return fail('Нужен 2-й уровень менеджера');if(m.offer||m.target)return fail('Сначала заверши текущие переговоры');if(!a||contractBlock(a)||S.conversations[a.id]?.contract)return fail('Сейчас переговоры недоступны');m.target={aid:a.id,due:S.t+20};m.searchAt=S.t+180;managerMessage('Обсуждаю условия с '+a.name+'. Вернусь с ответом через 20 секунд.');saveGame();return ok('Переговоры начались');}
function managerContracts(m){if(m.level<2||m.offer)return;
 if(m.target){if(m.target.due>S.t)return;const a=artistBy(m.target.aid);m.target=null;if(!a||contractBlock(a)||S.conversations[a.id]?.contract){managerMessage('Сделка больше не актуальна.');return;}
 const rate=pick([10,15,20,25]),amount=Math.ceil(contractPrice(a,rate)*(.95+traits(a).experimental*.3)/50)*50;
 if(Math.random()<.17){a.nextContract=S.t+240;managerMessage(a.name+' пока не планирует менять лейбл.');}else{const term=pick([300,600,1200]);const adjusted=Math.ceil(amount*(term===600?.85:1)/10)*10;m.offer={aid:a.id,amount:adjusted,rate,term,interval:180};managerMessage(a.name+' готов подписаться за $'+adjusted+'. Лейблу — '+rate+'% с новых релизов · '+(term?term/60+' игровых минут':'бессрочно')+'. Подписываем?');}saveGame();return;}
 if(m.level===3&&m.searchAt<=S.t){m.searchAt=S.t+180;const pool=S.artists.filter(a=>!contractBlock(a)&&!S.conversations[a.id]?.contract&&contractPrice(a,15)<=freeCash()*.8);if(pool.length)managerNegotiate(pick(pool).id);}}
function managerDecision(yes){const m=S.manager,o=m?.offer;if(!o)return fail('Нет предложения');const a=artistBy(o.aid);if(!a||a.signed)return fail('Предложение устарело');if(yes&&freeCash()<o.amount)return fail('Не хватает денег');m.offer=null;m.searchAt=S.t+180;managerMessage(yes?'Подписываем.':'Не подписываем.','you');if(yes){signArtist(a,S.label,o.amount,o.rate,o.term||0,o.interval||180);managerMessage(a.name+' в команде. Аванс $'+o.amount+' выплачен.');}else{a.nextContract=S.t+180;managerMessage('Хорошо, отказалась от сделки.');}saveGame();return ok(yes?'Контракт подписан':'Предложение отклонено');}
function managerTick(){const m=S.manager;if(!m)return;managerContracts(m);if(S.t>=m.reportAt){m.reportAt=S.t+240;const h=S.history.slice(0,2);if(h.some(x=>x.labelIncome||x.recovered))managerMessage('За два квартала: доход лейбла $'+h.reduce((n,x)=>n+(x.labelIncome||0),0).toFixed(2)+' · возврат авансов $'+h.reduce((n,x)=>n+(x.recovered||0),0).toFixed(2)+'. Баланс $'+S.money.toFixed(2)+'.');}m.plan=m.plan.filter(x=>artistBy(x.aid)?.promoRequest===x.tid);if(m.plan.length){return;}if(m.next>S.t)return;const list=managerPlan();if(!list.length)return;m.plan=list;m.next=S.t+120;managerMessage('Запросов: '+list.length+' · общая смета '+list.reduce((n,x)=>n+x.amount,0)+' $. Сколько выделишь? Распределю по релизам.');saveGame();}
function fundManager(value,automatic=false){const m=S.manager,amount=Number(value);if(!m?.plan.length)return fail('Нет активной сметы');if(!Number.isSafeInteger(amount)||amount<0||amount>freeCash())return fail('Проверь сумму и свободный баланс');let left=amount,count=0;const receipts=[];const list=m.plan.filter(x=>artistBy(x.aid)?.promoRequest===x.tid);if(amount&&amount<45)return fail('Минимум $45 или откажись');managerMessage(automatic?'Использую разрешённый автолимит: до $'+amount+'.':amount?'Бюджет: $'+amount+'.':'В этот раз без промо.',automatic?'manager':'you');for(const [i,x] of list.entries()){const a=artistBy(x.aid),limit=Math.min(x.amount,Math.floor(left/(list.length-i)));const plan=limit>=500?2:limit>=160?1:limit>=45?0:-1;if(plan>=0&&labelPromo(x.aid,x.tid,plan).ok){left-=LABEL_PROMO[plan][1];count++;receipts.push(a.name+' · '+LABEL_PROMO[plan][0]+' · $'+LABEL_PROMO[plan][1]);}else if(!automatic&&a.promoRequest===x.tid){delete a.promoRequest;message(a.id,'system','Менеджер закрыл заявку: в этот раз без промо.');}}
 m.plan=[];m.next=S.t+120;managerMessage((receipts.length?receipts.join('\n')+'\n':'')+'Продвинуто: '+count+' · потрачено $'+(amount-left)+'. '+(left?'Остаток $'+left+' у тебя.':'Смета закрыта.'));saveGame();return ok('Потрачено $'+(amount-left));}
function industryTick(){labelVideosTick();
 for(const a of S.artists){if(!a.signed||!a.singleInterval||S.t<(a.nextSingle||0)||releaseWait(a)||(a.breakUntil>S.t))continue;if(npcRelease(a,null,!a.issue&&Math.random()<.04?'breach':'normal')){a.nextSingle=S.t+a.singleInterval;saveGame();}}
 if(S.t%35===0)sceneLifeTick();
 if(S.t%5===0){for(const a of S.artists){if(!a.signed||a.request||a.debt)continue;if(!a.advanceAfter)a.advanceAfter=S.t+int(240,480);else if(S.t>=a.advanceAfter&&!S.artists.some(x=>x.request)&&requestAdvance(a))break;}managerTick();}
 if(S.t%8===0){const pool=S.artists.filter(a=>!a.signed),a=pool.length?pick(pool):null;if(a&&!(a.breakUntil>S.t)){const b=Math.random()<.34?pick(pool):null;const roll=Math.random();npcRelease(a,b!==a?b:null,!a.issue&&roll<.045?'scandal':!a.issue&&a.signed&&roll<.095?'breach':!a.issue&&roll<.15?'flop':'normal');}}
 if(S.t%5!==0)return;
 for(const a of S.artists){if(!a.releases)continue;for(const t of a.releases){const age=S.t-t.created;if(age>720&&!labelBoost(t))continue;const n=Math.round(((2+Math.pow(t.reach/1000,.56)*.6)*t.factor*awardReach(a)*(t.genre===S.trend?1.12:1)*Math.exp(-age/260)*random(.75,1.25)+labelBoost(t))*5);t.streams+=n;spreadAlbum(t,n,t.promo?.song!=null&&t.promo.end>S.t?{[t.promo.song]:1}:null);(t.window??=[]).push(n);if(t.window.length>24)t.window.shift();if(t.label)addLabelRoyalty(a,n);if(age<=5||t.album)a.fans+=Math.round(n*.012);}}
}
function manageArtist(id,action){const a=artistBy(id);if(!a?.signed)return fail('Артист не на лейбле');if(action==='fine'&&a.issue){const fee=a.issue.fee;S.money+=fee;journal("Штраф · "+a.name,fee,"income");labelAdjust(2);changeTrust(a,-15);a.fines=(a.fines||0)+1;a.issue=null;message(a.id,'system','Штраф №'+a.fines+' · $'+fee+'.');if(a.fines>=2&&Math.random()<clamp(.24*(a.fines-1)-trust(a)*.003,0,1)){message(a.id,'artist','Опять штраф? Я так больше не работаю. Ухожу с лейбла.');industryNews(a,'Уход с лейбла после '+a.fines+' штрафов','scandal',null,true);labelAdjust(-3);manageArtist(id,'release');note(a.name+' ушёл с лейбла после штрафов','hot');return ok('Штраф получен. Артист ушёл.');}if(a.fines>=2)message(a.id,'artist','Ещё один штраф — и я подумаю об уходе.');saveGame();return ok('Штраф получен · +$'+fee);}
 if(action==='release'){journal("Договор завершён · "+a.name);closeAdvance(a);a.signed=false;a.contractEnd=0;a.tourRequest=false;delete a.promoRequest;a.request=0;a.issue=null;for(const t of a.releases||[]){t.label=false;delete t.promo;delete t.videoUntil;}for(const c of S.beatCredits)if(c.aid===a.id){c.labelShare=false;delete c.promo;delete c.videoUntil;}a.nextContract=S.t+180;message(a.id,'system','Контракт завершён. Новых начислений лейблу не будет.');saveGame();return ok('Контракт завершён');}return fail('Нет нарушения');}
function startAlbum(ids,title,guests={}){const beats=[...new Set(ids.map(Number))].map(beatBy);if(beats.length<3||beats.length>5||beats.some(b=>!b))return fail('Выбери от 3 до 5 готовых битов');if(S.jobs.filter(j=>j.type==='record').length>=recordSlots()||S.tracks.length+S.jobs.filter(j=>j.type==='record').length>=100)return fail('Нет места в студии или каталоге');const selectedGuests=beats.map(b=>guests[b.id]?artistBy(guests[b.id]):null);if(beats.some((b,i)=>guests[b.id]&&!selectedGuests[i])||selectedGuests.some(a=>a&&(!a.signed&&trust(a)<FRIEND||releaseWait(a))))return fail('Гость занят или пока не согласен на совместную работу');const cost=beats.length*55;if(freeCash()<cost)return fail('Не хватает денег на выпуск');S.money-=cost;journal("Запись альбома",-cost);for(const b of beats)closeOffers(b);S.beats=S.beats.filter(b=>!beats.includes(b));const duration=Math.max(beats.length*12,(S.lastRelease??-60)+60-S.t,...S.jobs.filter(j=>j.type==='record').map(j=>j.end+60-S.t));S.jobs.push({type:'record',id:uid(),title:title.trim().slice(0,32)||generateTitle(beats[0].genre),beat:{genre:beats[0].genre,quality:Math.round(beats.reduce((n,b)=>n+b.quality,0)/beats.length)},album:beats.map(b=>({title:b.title,genre:b.genre,quality:b.quality,streams:0,guestId:guests[b.id]?+guests[b.id]:null})),aid:null,performer:stageName(),imprint:S.label,end:S.t+duration,duration});saveGame();return ok('Запись альбома началась');}
// Career simulation, albums, independent companies, awards and tours.
const COMPANIES=['NORTH SOUND','VOID MUSIC','WAVE ROOM','AFTER HOURS','PULSE RECORDS'];
const CITIES=[['Самара',145,160,11,.97],['Казань',250,215,13,1.07],['Екатеринбург',385,270,15,1.00],['Новосибирск',490,315,15,.89],['Москва',1190,540,20,1.16],['Санкт-Петербург',910,450,18,1.04],['Краснодар',290,230,13,.93],['Нижний Новгород',320,250,14,1.02]];
function rivalCompany(a){return a?.signed?S.label:(a?.rivalEnd>S.t?COMPANIES[a.rivalId]:'Независимый артист');}
function albumTracks(t){return t.album||[];}
function albumTotal(t){return (t.streams||0)+(t.album||[]).reduce((n,x)=>n+(x.playerTrackId?(trackBy(x.playerTrackId)?.streams||0):0),0);}
function allAlbums(){return [...S.tracks.filter(t=>t.album).map(t=>({t,a:null})),...S.artists.flatMap(a=>(a.releases||[]).filter(t=>t.album).map(t=>({t,a})))].sort((a,b)=>b.t.created-a.t.created);}
function albumEntry(id){return allAlbums().find(x=>x.t.id===+id);}
function spreadAlbum(t,n,views){if(!t.album)return;const songs=t.album.filter(x=>!x.playerTrackId);if(!songs.length)return;let left=n;const sum=views?Object.values(views).reduce((a,b)=>a+b,0):0;if(sum){for(const [i,v] of Object.entries(views)){const x=t.album[i];if(!x||x.playerTrackId)continue;const extra=Math.floor(n*.5*v/sum);x.streams=(x.streams||0)+extra;left-=extra;}}const each=Math.floor(left/songs.length),rest=left%songs.length;for(let i=0;i<songs.length;i++){const x=songs[i];x.streams=(x.streams||0)+each+(i<rest?1:0);}}
function makeAlbumDraft(a){const count=int(4,7),songs=[],titles=new Set();for(let i=0;i<count;i++){const guest=i>0&&Math.random()<.45?pick(S.artists.filter(x=>x.id!==a.id&&x.genre===a.genre&&!releaseWait(x)&&!songs.some(y=>y.guestId===x.id))):null;let title=generateTitle(a.genre);if(titles.has(title.toLowerCase()))title+=' · '+(i+1);titles.add(title.toLowerCase());songs.push({title,genre:a.genre,quality:clamp(a.talent*7+int(30,200),100,985),guestId:guest?.id||null,streams:0});}return {title:generateTitle(a.genre),songs};}
function npcAlbum(a,draft=null,playerTrack=null){if(!a||(!playerTrack&&releaseWait(a)))return null;const d=draft||makeAlbumDraft(a);const songs=d.songs.map(x=>({...x,guestId:x.guestId&&!releaseWait(artistBy(x.guestId))?x.guestId:null}));if(playerTrack){const i=clamp(d.guestIndex??0,0,songs.length-1);songs[i]={...songs[i],title:playerTrack.title,guestId:null,playerTrackId:playerTrack.id,playerGuest:stageName(),streams:0};}
 const t={id:uid(),title:d.title,genre:a.genre,created:S.t,streams:0,album:songs,label:!!a.signed,albumLabel:a.signed?S.label:'',company:rivalCompany(a),reach:audience(a),factor:traits(a).reach*random(.68,1.25)*1.6,window:[]};a.lastRelease=S.t;for(const x of songs){const guest=artistBy(x.guestId);if(guest)guest.lastRelease=S.t;}a.nextAlbum=S.t+int(720,1080);a.albumCount=(a.albumCount||0)+1;(a.releases||=[]).unshift(t);if(playerTrack){playerTrack.albumParent=t.id;playerTrack.albumTitle=t.title;}
 if(t.label){a.labelAlbum=true;labelLaunch(a,t);if(!a.tourRequest){a.tourRequest=true;message(a.id,'artist','Альбом «'+t.title+'» вышел! Организуем тур? Открой «Туры» в кабинете лейбла.');}}
 industryNews(a,'Альбом «'+t.title+'» · '+songs.length+' треков','release');if(a.signed||playerTrack)note(a.name+' выпустил альбом «'+t.title+'»','good');return t;}
function offerAlbumFit(a){const c=conversation(a.id);if(c.invite||a.albumQueued)return false;const draft=makeAlbumDraft(a),i=int(0,draft.songs.length-1);draft.guestIndex=i;const b=draft.songs[i];c.invite={albumDraft:draft,expires:S.t+180,beat:{id:uid(),genre:b.genre,title:b.title,quality:b.quality,creator:a.name}};a.albumOfferedAt=S.t;message(a.id,'artist','Пишу личный альбом «'+draft.title+'». Хочу пригласить тебя на '+(i+1)+'-й трек — «'+b.title+'». Запишемся?');note(a.name+' приглашает на альбом','good');return true;}
function careerAlbumsTick(){for(const a of S.artists){const c=S.conversations[a.id];if(c?.invite?.albumDraft&&c.invite.expires<=S.t){c.invite=null;c.inviteAfter=S.t+240;message(a.id,'artist','Закрываю треклист альбома. Сделаем фит в другой раз!');}if(a.albumQueued)continue;if(a.nextAlbum==null)a.nextAlbum=S.t+(a.signed?int(120,240):int(260,1050));if(a.signed&&!a.labelAlbum&&a.signedAt!=null)a.nextAlbum=Math.min(a.nextAlbum,a.signedAt+200);}
 if(S.t%5)return;const ready=S.artists.filter(a=>S.t>=a.nextAlbum&&!releaseWait(a)&&!a.albumQueued&&!(a.breakUntil>S.t)&&!S.conversations[a.id]?.invite?.albumDraft).sort((a,b)=>Number(b.signed)-Number(a.signed)||a.nextAlbum-b.nextAlbum);const a=ready[0];if(!a)return;if(trust(a)>=FRIEND&&!S.conversations[a.id]?.invite&&S.t>=(S.nextArtistOffer||0)&&(!a.albumOfferedAt||S.t-a.albumOfferedAt>600)){offerAlbumFit(a);S.nextArtistOffer=S.t+150;a.nextAlbum=S.t+120;return;}npcAlbum(a);}
function rivalTick(){if(S.t%30)return;const eligible=S.artists.filter(a=>!a.signed&&!(a.rivalEnd>S.t)&&!(a.nextContract>S.t)&&!S.conversations[a.id]?.contract&&S.manager?.target?.aid!==a.id&&S.manager?.offer?.aid!==a.id);if(!eligible.length)return;const a=pick(eligible);a.rivalId=int(0,COMPANIES.length-1);a.rivalEnd=S.t+int(180,420);industryNews(a,'Подписан на '+COMPANIES[a.rivalId]+' · '+clockCareer(a.rivalEnd-S.t),'label');}
function clockCareer(s){return Math.ceil(s/60)+' мин';}
function companyStandings(){const out=COMPANIES.map((name,i)=>({name,artists:S.artists.filter(a=>!a.signed&&a.rivalId===i&&a.rivalEnd>S.t),streams:0})),own=S.label?{name:S.label,artists:S.artists.filter(a=>a.signed),own:true,streams:S.tracks.filter(t=>t.imprint===S.label).reduce((n,t)=>n+(t.streams||0),0)}:null;for(const a of S.artists)for(const t of a.releases||[]){const c=(own&&(t.label||t.albumLabel===S.label))?own:out.find(x=>x.name===t.company);if(c)c.streams+=albumTotal(t);}if(own)out.push(own);return out.sort((a,b)=>b.streams-a.streams);}
function awardReach(a){return 1+Math.min(.18,(a?a.awardsBoost:S.awardsBoost)||0);}
function grantAward(a,key,title,detail,boost=.025){if(S.awards.some(x=>x.key===key))return;S.awards.unshift({key,aid:a?.id??null,title,detail,time:S.t,label:a?.signed?S.label:a?null:S.label});if(a)a.awardsBoost=Math.min(.18,(a.awardsBoost||0)+boost);else S.awardsBoost=Math.min(.18,(S.awardsBoost||0)+boost);if(!a||a.signed)note((a?.name||stageName())+' · '+title,'good');}
function awardTick(){if(S.t%15)return;for(const {t,a} of [...S.tracks.filter(t=>!t.album).map(t=>({t,a:null})),...allAlbums(),...S.artists.flatMap(a=>(a.releases||[]).filter(t=>!t.album&&!t.fiction).map(t=>({t,a})))]){if(albumTotal(t)>=10000&&!t.gold){t.gold=true;grantAward(a,'gold'+t.id,'Золотой релиз',t.title,.01);}if(albumTotal(t)>=50000&&!t.platinum){t.platinum=true;grantAward(a,'plat'+t.id,'Платиновый релиз',t.title,.02);}}
 const period=Math.floor(S.t/600);if(period>0&&period>S.awardPeriod){S.awardPeriod=period;const list=[{a:null,n:S.tracks.filter(t=>t.created>S.t-600).reduce((n,t)=>n+t.streams,0)},...S.artists.map(a=>({a,n:(a.releases||[]).filter(t=>t.created>S.t-600).reduce((n,t)=>n+t.streams,0)}))].sort((a,b)=>b.n-a.n);if(list[0].n>0)grantAward(list[0].a,'month'+period,'Артист месяца','Премия #'+period,.045);const breakthrough=list.filter(x=>x.n>=1000&&(!x.a||x.a.starter)).sort((a,b)=>b.n-a.n)[0];if(breakthrough)grantAward(breakthrough.a,'break'+period,'Прорыв месяца','Премия #'+period,.035);if(period%6===0&&list[0].n>0)grantAward(list[0].a,'year'+period,'Артист года','Игровой год '+period/6,.06);}
 if(S.tracks.length)grantAward(null,'first-release','Первый релиз','Начало карьеры',0);if(S.tracks.some(t=>t.album))grantAward(null,'first-album','Дебютный альбом','Первая большая работа',.015);if(S.won)grantAward(null,'number-one','№1 в чарте','Карьерный рекорд',.025);}
function tourBlock(a){if(!a?.signed)return 'Нужен действующий контракт';if(!a.labelAlbum&&!(a.releases||[]).some(t=>t.album&&t.label))return 'Сначала выпусти альбом на своём лейбле';if(a.debt>0)return 'Не погашен аванс · $'+a.debt.toFixed(2);if(S.tours.some(t=>t.aid===a.id&&!t.done))return 'Уже в туре';if(a.tourAfter>S.t)return 'Следующий тур через '+clockCareer(a.tourAfter-S.t);return '';}
function cityEstimate(a,i){const c=CITIES[i];if(!a||!c)return null;const demand=Math.max(8,Math.round(Math.sqrt(audience(a))*.44*c[4]*(.78+((a.id*17+i*29+a.genre*11)%43)/100)*(1+Math.max(0,a.rep)*.003)*awardReach(a)));const tickets=Math.min(c[2],demand);const gross=tickets*c[3],share=.32;return {i,name:c[0],tickets,capacity:c[2],price:c[3],cost:c[1],gross,share,net:Math.round(gross*share)-c[1]};}
function tourEstimate(a,ids){return [...new Set(ids.map(Number))].map(i=>cityEstimate(a,i)).filter(Boolean);}
function tourAutoRoute(a,budget){let cash=Math.min(freeCash(),Math.max(0,Number(budget)||0)),list=[];for(const c of CITIES.map((_,i)=>cityEstimate(a,i)).sort((a,b)=>b.net-a.net)){if(c.net<=0||c.cost>cash||list.length>=4)continue;list.push(c.i);cash-=c.cost;}return list;}
function hireTourManager(){if(!S.label||S.tourManager)return fail('Менеджер уже нанят или нет лейбла');if(freeCash()<600)return fail('Нужно $600');S.money-=600;S.tourManager=true;journal('Тур-менеджер',-600);saveGame();return ok('Тур-менеджер нанят');}
function startTour(id,ids){const a=artistBy(id),block=tourBlock(a);if(block)return fail(block);const stops=tourEstimate(a,ids);if(!stops.length||stops.length>5||stops.length!==ids.length)return fail('Выбери от 1 до 5 разных городов');const cost=stops.reduce((n,x)=>n+x.cost,0);if(freeCash()<cost)return fail('Не хватает свободных средств');S.money-=cost;S.tours.unshift({id:uid(),aid:a.id,name:a.name,stops:stops.map((x,i)=>({...x,due:S.t+60*(i+1)})),cost,revenue:0,done:false,started:S.t});a.tourRequest=false;journal('Тур · '+a.name,-cost);message(a.id,'system','Тур согласован: '+stops.map(x=>x.name).join(' → ')+'.');saveGame();return ok('Маршрут забронирован');}
function tourTick(){let changed=false;for(const t of S.tours){if(t.done)continue;const a=artistBy(t.aid);for(const stop of t.stops){if(stop.done||S.t<stop.due)continue;const sold=Math.min(stop.capacity,Math.max(0,Math.round(stop.tickets*random(.70,1.30))));const revenue=Math.round(sold*stop.price*(stop.share??.55));stop.done=true;changed=true;stop.sold=sold;stop.revenue=revenue;t.revenue+=revenue;S.money+=revenue;if(a)a.fans+=Math.round(sold*.18);journal('Концерт · '+t.name+' · '+stop.name,revenue,'income');note(t.name+' · '+stop.name+' · +$'+revenue,'good');}if(t.stops.every(x=>x.done)){t.done=true;if(a){a.tourAfter=S.t+420;message(a.id,'artist','Тур завершён! Итог лейбла: $'+(t.revenue-t.cost)+'.');}grantAward(a,'tour'+t.id,'Тур завершён',t.stops.length+' городов',.01);}}if(changed)saveGame();}
function analyticsTick(){if(S.t%30)return;S.analytics.push({t:S.t,streams:S.totalStreams,listeners:labelListeners()});if(S.analytics.length>61)S.analytics.shift();}

loadGame();
