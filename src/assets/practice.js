const exercises=[
 ['Ритм','Прямой грув','Кик Клэп Кик Клэп'],['Ритм','Двойной удар','Кик Кик Хэт Снейр'],['Ритм','Ответ баса','Кик Бас Клэп Бас Кик'],['Ритм','Ломаный такт','Хэт Кик Хэт Снейр Бас'],
 ['Сведение','Ударные впереди',['Кик','Клэп','Хэт'],[80,60,30]],['Сведение','Место для баса',['Кик','Бас','Хэт'],[70,65,25]],['Сведение','Мелодия на первом плане',['Кик','Бас','Мелодия'],[55,45,75]],['Сведение','Мягкий фон',['Клэп','Пэд','Бас'],[50,30,60]],
 ['Мастеринг','Плотный мастер',['Компрессор','Сатурация','Клиппер']],['Мастеринг','Мягкий мастер',['Компрессор','Лимитер']],['Мастеринг','Чистый низ',['Фильтр','Компрессор','Лимитер']],['Мастеринг','Яркий верх',['Эквалайзер','Сатурация','Лимитер']],
 ['Мелодия','Вверх по ступеням','До Ми Соль Ля'],['Мелодия','Ночной мотив','Ля До Ре Ми До'],['Мелодия','Ответ','Соль Ми Фа Ре До'],['Мелодия','Волна','Ре Фа Ля Соль Ре'],
 ['Аккорд','До мажор','До Ми Соль'],['Аккорд','Ля минор','Ля До Ми'],['Аккорд','Ре минор','Ре Фа Ля'],['Аккорд','Соль мажор','Соль Си Ре']
];
let practice=null;
const keysNat=['До','Ре','Ми','Фа','Соль','Ля','Си'];
const hz=[261.63,293.66,329.63,349.23,392,440,493.88];
function playPad(key,volume=1,octave=1){
 if(!S.sfx)return;
 try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;const ctx=sfxContext||(sfxContext=new Audio());if(ctx.state==='suspended')ctx.resume().catch(()=>{});const now=ctx.currentTime;
 const voice=(freq,end,len,amp,shape='sine')=>{const src=ctx.createOscillator(),env=ctx.createGain();src.type=shape;src.frequency.setValueAtTime(freq,now);src.frequency.exponentialRampToValueAtTime(end,now+Math.min(.075,len));env.gain.setValueAtTime(.001,now);env.gain.linearRampToValueAtTime(amp*volume,now+.004);env.gain.exponentialRampToValueAtTime(.0001,now+len);src.connect(env).connect(ctx.destination);src.start(now);src.stop(now+len+.01);};
 const noise=(time,span,cut,amp,type='highpass')=>{const b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*span),ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),env=ctx.createGain();src.buffer=b;filter.type=type;filter.frequency.value=cut;env.gain.setValueAtTime(amp*volume,time);env.gain.exponentialRampToValueAtTime(.0001,time+span);src.connect(filter).connect(env).connect(ctx.destination);src.start(time);};
 if(key==='Кик')voice(155,46,.34,.48);else if(key==='Бас')voice(76,65,.4,.25,'triangle');else if(key==='Хэт')noise(now,.09,7500,.24);else if(key==='Снейр'){voice(210,133,.18,.21,'triangle');noise(now,.2,1100,.29);}else if(key==='Клэп'){for(let i=0;i<3;i++)noise(now+i*.013,.045,1300,.3,'bandpass');noise(now+.039,.18,1400,.28,'bandpass');}else if(keysNat.includes(key)){const f=hz[keysNat.indexOf(key)]*octave;voice(f,f,.52,.15);voice(f*2,f*2,.24,.055);}else if(key==='Пэд'){voice(220,220,.6,.1);voice(330,330,.6,.08);}else if(key==='Мелодия')voice(493,493,.38,.16,'triangle');else playSfx('select');
 }catch(e){}
}
function beginPractice(){
 if(!genreUnlocked(S.genre)||S.jobs.filter(j=>j.type==='beat').length>=prodSlots()||S.beats.length>=24)return result(fail('Проверь свободное место в студии и каталоге'),false);
 const index=(S.exerciseIndex??S.made)%exercises.length;
 practice={index,genre:S.genre,seq:[],levels:[45,45,45],errors:0};openSheet('Собери бит','<div id="practice"></div>');practiceView();
}
function practiceView(){
 const p=practice,[kind,name,data,targets]=exercises[p.index],mix=!!targets,master=kind==='Мастеринг',chord=kind==='Аккорд',notes=kind==='Мелодия'||chord,steps=mix?[]:master?data:data.split(' ');
 const help=mix?'Выведи каждый канал на метку. Допуск ±5. Нажми на название, чтобы услышать звук.':master?'Подключи эффекты по порядку.':chord?'Выбери три ноты в любом порядке. В конце они прозвучат вместе.':notes?'Сыграй по нотам на клавишах.':'Повтори рисунок. Следующий удар подсвечен.';
 const keys=master?['Фильтр','Компрессор','Сатурация','Эквалайзер','Клиппер','Лимитер']:notes?keysNat:['Кик','Клэп','Хэт','Снейр','Бас'];
 const mixer=mix?`<div class="console">${data.map((label,i)=>`<div class="channel" style="--accent:${['#9aceff','#65e8c1','#ffb56a'][i]}"><b id="level${i}">${p.levels[i]}</b><span class="ref">Цель ${targets[i]}</span><div class="console-track"><div class="meter"><i id="meter${i}" style="height:${p.levels[i]}%"></i></div><i class="target" style="bottom:${targets[i]}%"></i><input aria-label="${label}" type="range" min="0" max="100" step="5" data-level="${i}" value="${p.levels[i]}"></div>${btn(label,'monitor','secondary mini',`data-id="${i}"`)}</div>`).join('')}</div>${btn('Проверить микс','mix-check','primary wide')}`:'';
 $('practice').innerHTML=`<div class="eyebrow">${kind} · ${p.index+1}/${exercises.length}</div><h3>${name}</h3><p class="hint">${help}</p>`+(mix?mixer:`<div class="steps">${steps.map((x,i)=>`<span class="${(chord?p.seq.includes(x):i<p.seq.length)?'done':!chord&&i===p.seq.length?'next':''}">${x}</span>`).join('')}</div><div class="${notes?'piano':'pads'}">${keys.map(x=>btn(x,'pad','secondary'+(chord&&p.seq.includes(x)?' played':''),`data-id="${x}"`)).join('')}</div>`)+`<p class="hint">${p.errors?'Ошибок: '+p.errors+' · продолжай с текущего шага.':'Без ошибок: +9 к качеству.'} Затем начнётся работа · ${beatDuration()} сек.</p>`;
}
function practiceAction(key){
 const p=practice;if(!p||!$('practice'))return;
 const [kind,,data,targets]=exercises[p.index];
 if(targets){if(!targets.every((x,i)=>Math.abs(x-p.levels[i])<=5)){p.errors++;notify('Подстрой уровни до ±5 от цели','bad');return;}}
 else{const seq=Array.isArray(data)?data:data.split(' '),chord=kind==='Аккорд';playPad(key);if(chord&&p.seq.includes(key))return;if(chord?!seq.includes(key):key!==seq[p.seq.length]){p.errors++;practiceView();return;}p.seq.push(key);if(p.seq.length<seq.length){practiceView();return;}if(chord)seq.forEach((v,i)=>playPad(v,.65,keysNat.indexOf(v)<keysNat.indexOf(seq[0])?2:1));}
 const q=Math.max(-5,9-p.errors*3),r=beginBeat(p.genre,false,q);if(r.ok){S.exerciseIndex=(p.index+1)%exercises.length;saveGame();r.text='Бит в работе · качество '+signed(q);}practice=null;result(r);
}
document.addEventListener('input',e=>{if(!practice||e.target.dataset.level===undefined)return;const i=+e.target.dataset.level;practice.levels[i]=+e.target.value;$('level'+i).textContent=e.target.value;$('meter'+i).style.height=e.target.value+'%';});
