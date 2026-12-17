const main=document.querySelector('main'), modal=document.querySelector('dialog')
const state=JSON.parse(localStorage.getItem('ritmo1')||'{"done":{},"notes":{},"miss":[],"quiz":{}}')
state.projects??={}
state.evidence??={}
state.answers??={}
state.ratings??={}
state.classes??={}
state.hits??={}
function save(){
 try{localStorage.setItem('ritmo1',JSON.stringify(state))}
 catch{alert('Tu avance reciente no se pudo guardar. Descarga una copia desde Progreso.')}
}
const labels=['Hoy','Mi ruta','Verbos','Progreso','Laboratorio']
const areas=['Verbos en inglés','Inglés tech','Programación','Inteligencia artificial']
const colors=['#d9f1e4','#fcebc9','#dfeaff','#eee4ff']
const inks=['#15704e','#95591b','#355db0','#7752b4']
const paths=['M3 4Q8 3 12 6Q16 3 21 4V20Q16 19 12 22Q8 19 3 20ZM12 6V22','M2 12H22M12 2C5 8 5 16 12 22C19 16 19 8 12 2M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12','M7 6L1 12L7 18M17 6L23 12L17 18M14 3L10 21','M10 3Q10 12 1 12Q10 12 10 22Q10 12 19 12Q10 12 10 3ZM19 1V7M16 4H22M19 17V21M17 19H21']
const times=[45,15,75,45]
const complete=d=>times.every((_,i)=>state.done[d+'-'+i])
const current=()=>{let n=lessons.findIndex((_,d)=>!complete(d));return n<0?391:n}
let day=current(),page=0,card=0
const week=()=>Math.floor(day/7)
const dayVerbs=d=>idsFor(d).map(i=>verbs[i])
const words=d=>(lessons[d][4]+(d<28?','+syllabus[Math.floor(d/7)][3]:'')).split(',').map(w=>w.split('='))
function go(p,d=current()){page=p;day=d;card=0;render();window.scrollTo(0,0)}
function entry(v){return '<div class="entry"><small>Repasos acertados: '+(state.hits[verbs.indexOf(v)]?.length||0)+'</small><b>'+v.slice(0,3).join(' · ')+'</b>'+v[3]+'<p>'+v[6]+' — '+v[7]+'</p><small>He/she: '+v[4]+' · -ing: '+v[5]+'</small></div>'}
function render(){
document.querySelector('nav').innerHTML=[0,1,2,4,3].map(i=>`<button class="${page===i?'active':''}" onclick="go(${i})">${labels[i]}</button>`).join('')
let lesson=lessons[day], titles=[day<112?'Verbos · '+syllabus[week()][0]:syllabus[week()][0],words(day).slice(0,3).map(w=>w[0]).join(' · ')+'…',lesson[0],lesson[2]]
areas[0]=day<112?"Verbos y gramática":"Gramática y expresión";times[0]=day<112?45:30;times[1]=60-times[0];let done=times.map((_,i)=>!!state.done[day+'-'+i]), count=done.filter(Boolean).length,next=done.indexOf(false)
let total=lessons.filter((_,d)=>complete(d)).length
const focus=times.reduce((sum,t,i)=>sum+(done[i]?0:t),0)
let agenda=titles.map((t,i)=>`<div class="row" onclick="task(${i})"><div class="icon" style="background:${colors[i]};color:${inks[i]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[i]}"/></svg></div><div class="grow"><small>${areas[i]}</small><h3>${t}</h3></div><span class="pill ${done[i]?'done':''}">${done[i]?'✓ Listo':times[i]+' min'}</span><button class="arrow" aria-label="Abrir ${areas[i]}" onclick="event.stopPropagation();task(${i})">›</button></div>`).join('')
if(page===0){
main.innerHTML=`<div class="hero">${document.querySelector('#land').innerHTML}<div class="tag">${stamp(week())} · Semana ${week()+1}/56 · Día ${day%7+1}</div><h1>Hola, Stiven</h1><p>${count===4?'Completaste las cuatro sesiones.':day<112?'Practica '+dayVerbs(day).length+' verbos y avanza en tu proyecto.':'Hoy trabajas '+syllabus[week()][0].toLowerCase()+'.'}</p><button class="primary" onclick="${next>=0?'task('+next+')':total===392?'go(3)':'go(0)'}">${next<0?total===392?'Ver progreso':'Continuar ruta':next===0?(day<112?'Practicar verbos':'Practicar gramática'):'Continuar sesión'} &nbsp; →</button></div>
<div class="grid"><section><div class="between"><h2>Plan del día</h2><span class="muted">${focus?focus+' min pendientes':'Día completo'}</span></div><div class="statsline"><span>${total}/392 días completos</span><button onclick="go(4)">Laboratorio · ${incorrect().length} por repasar →</button></div>${agenda}${weeklyPanel()}</section><aside><div class="panel"><div class="between"><h3>Progreso del día</h3><b>${count*25}%</b></div><div class="bar"><div style="width:${count*25}%"></div></div><small>${count} de 4 sesiones completadas</small><div class="days">${Array.from({length:7},(_,i)=>{let d=week()*7+i;return `<button class="${day===d?'selected':''}" onclick="go(0,${d})">Día<b>${complete(d)?'✓':i+1}</b></button>`}).join('')}</div></div>${tracker(week())}<div class="panel card"></div></aside></div>`
flash(false)
document.querySelector('#proof').value=state.projects[week()]||''
}
if(page===4){main.innerHTML=labHome();filterLab()}
if(page===1)main.innerHTML=route()
if(page===2){
main.innerHTML=`<h1>Verbos</h1><p>234 verbos irregulares · Busca cualquier forma o su traducción.</p><input placeholder="Buscar un verbo…" aria-label="Buscar verbo" oninput="lookup(this.value)"><button class="primary" onclick="practice(verbs.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,10))">Practicar 10 al azar</button><button onclick="reviewWeak()">Reforzar pendientes</button> ${state.miss.length?'<button onclick="practice([...state.miss])">Repasar errores ('+state.miss.length+')</button>':''}<section id="list"></section>`;lookup('')
}
if(page===3){
let mins=Object.keys(state.done).filter(k=>state.done[k]).reduce((n,k)=>n+(parseInt(k)<112?[45,15,75,45]:[30,30,75,45])[k.split('-')[1]],0)
main.innerHTML=`<h1>Progreso</h1>${backupPanel()}<h2>Entregas · ${syllabus.filter((_,w)=>[0,1,2].every(i=>state.evidence[w+"-"+i])).length}/56</h2>${projectHistory()}${techProgress()}${overview()}<h2>Verbos · ${verbs.filter((v,i)=>(state.hits[i]||[]).length>=3).length}/234</h2><p>Cuenta un verbo cuando aciertas ambas formas en tres días de estudio distintos. Los errores quedan para repasar. Esta medida evalúa memoria escrita.</p><p>${total} de 392 días completos · ${Math.floor(mins/60)} h ${mins%60} min de estudio planificado completado</p>${['Verbos y gramática',...areas.slice(1)].map((a,i)=>{let n=lessons.filter((_,d)=>state.done[d+'-'+i]).length;return `<div class="panel week"><div class="between"><h3>${a}</h3>${n}/392</div><div class="bar"><div style="width:${100*n/392}%"></div></div></div>`}).join('')}<h2>Bitácora</h2><section id="log"></section>`
let log=document.querySelector('#log');log.textContent='Tus notas aparecerán aquí.'
for(let key of Object.keys(state.notes).sort((a,b)=>parseInt(a)-parseInt(b))){
if(!state.notes[key].trim())continue
if(!log.children.length)log.textContent=''
let [d,i]=key.split('-'),line=document.createElement('div');line.className='entry';line.textContent='Día '+(+d+1)+' · '+areas[i]+' — '+state.notes[key];log.append(line)
}
}
main.insertAdjacentHTML('beforeend','<p class="notice">El avance se guarda en este navegador. Hoy abre tu primer día pendiente.</p>')
}
function reviewWeak(){
let ids=verbs.map((_,i)=>i).filter(i=>(state.hits[i]||[]).length<3 && !state.hits[i]?.includes(day));if(!ids.length){openBox('Repaso','<p>Ya practicaste todos los pendientes de este día.</p>');return}
ids.sort((a,b)=>(state.hits[a]?.length||0)-(state.hits[b]?.length||0))
practice(ids.slice(0,12))
}
function lookup(q){document.querySelector('#list').innerHTML=verbs.filter(v=>v.slice(0,6).join(' ').toLowerCase().includes(q.trim().toLowerCase())).map(entry).join('')||'Sin coincidencias'}
function flash(show){
let v=dayVerbs(day)[card]
document.querySelector('.card').innerHTML=`<div class="tag">Verbo del día · ${card+1}/${dayVerbs(day).length}</div><h1>${v[0]}</h1><p>${show?v[1]+' · '+v[2]+'<br>'+v[6]:v[3]}</p><button onclick="${show?'card=(card+1)%dayVerbs(day).length;flash(false)':'flash(true)'}">${show?'Siguiente →':'Ver formas'}</button>`
}
function openBox(title,body){
modal.innerHTML='<div class="between"><span class="tag">'+title+'</span><button aria-label="Cerrar" onclick="modal.close()">✕</button></div>'+body
if(!modal.open)modal.showModal();modal.scrollTop=0
}
function mentorPrompt(d){
 const prompt='Actúa como mi tutor de IA. Mi objetivo es '+lessons[d][2]+'. '+lessons[d][3]+' Antes de darme una solución, pídeme que proponga un primer intento. Evalúa mi respuesta con un ejemplo verificable y señala qué debería comprobar de forma independiente.'
 return '<details class="challenge"><summary>Practicar con un tutor de IA</summary><p>'+prompt+'</p><button onclick="copyPrompt(this)">Copiar instrucción</button></details>'
}
async function copyPrompt(button){
 try{await navigator.clipboard.writeText(button.previousElementSibling.textContent);button.textContent='Copiado ✓'}
 catch{button.textContent='Selecciona el texto y cópialo manualmente'}
}
function mark(i,value){state.done[day+'-'+i]=value;save();modal.close();render()}
function task(i){
let k=day+'-'+i,l=lessons[day],content
if(i===0){
let ids=[...new Set([...idsFor(day),...state.miss.slice(0,4)])]
let s=syllabus[week()]
content=`<h2>${s[0]}</h2><p>${s[1]}</p><b>${s[2]}</b><p>${drills[day%7]}</p><p>${day<91?(day%7===6?'Prueba semanal de 18 verbos.':'Los tres primeros son nuevos. Repasa los demás.'):day<112?'Prueba acumulativa de A2. Intenta responder sin pistas.':'Aplica la regla en frases propias y repasa tres irregulares.'}</p><details><summary>Estudiar los ${ids.length} verbos</summary>${ids.map(j=>entry(verbs[j])).join('')}</details><button class="primary" onclick="practice([${ids}],true)">${state.quiz[day]?'Retomar práctica':'Practicar formas'}</button>`
}else if(i===1){
content='<h2>Vocabulario en contexto</h2><p>'+vocabSteps[day%7]+'</p><p>Selecciona tres palabras nuevas de tu lectura. Anota significado, combinación habitual y ejemplo propio en la bitácora.</p>'+words(day).map(w=>'<details><summary>'+w[0]+'</summary>'+w[1]+'</details>').join('')
}else{
content='<h2>'+l[i===2?0:2]+'</h2><p>'+l[i===2?1:3]+'</p>'+studyGuide(day,i)+(i===2?labQuestion(techIndex(day)):mentorPrompt(day))+assessment(k)
}
if(i===1)content+='<button class="primary" onclick="vocabularyQuiz()">Prueba de vocabulario</button>'+(state.vocab?.[day]?'<p>Última prueba: '+state.vocab[day].join('/')+'</p>':'')
openBox(areas[i]+' · '+times[i]+' min',content+'<p>Mis notas</p><textarea aria-label="Mis notas" placeholder="'+(i>=2?'Prueba, resultado esperado y real, enlace a tu trabajo y dudas…':'Anota tus frases, dudas o resultados…')+'"></textarea>'+(state.done[k]?'<button onclick="mark('+i+',false)">Volver a dejar pendiente</button>':i||day>=112?'<button class="primary" onclick="mark('+i+',true)">Completar sesión ✓</button>':''))
let note=modal.querySelector('textarea');note.value=state.notes[k]||'';note.oninput=()=>{state.notes[k]=note.value;save()}
}
function practice(ids,daily=false){
let q=daily&&state.quiz[day]||{queue:ids,correct:0}
function draw(){
if(!q.queue.length){
if(daily){delete state.quiz[day];if(day<112)state.done[day+'-0']=true}
save();render();openBox('Práctica completada','<h2>¡Bien hecho!</h2><p>Acertaste las dos formas de '+q.correct+' verbos. Revisa tus frases y completa la actividad de gramática en tus notas.</p><button class="primary" onclick="'+(daily?'task(0)':'modal.close()')+'">'+(daily?'Ir a mis notas':'Cerrar')+'</button>');return}
let id=q.queue[0],v=verbs[id]
openBox('Verbos · '+q.queue.length+' pendientes','<div class="word">'+v[0]+' · '+v[3]+'</div><form autocomplete="off"><label>Pasado simple<input required spellcheck="false"></label><label>Participio pasado<input required spellcheck="false"></label><small>Si hay variantes, escribe una de ellas.</small><p></p><button class="primary">Comprobar</button></form>')
let form=modal.querySelector('form'),fields=[...form.querySelectorAll('input')]
fields[0].focus()
form.onsubmit=e=>{
e.preventDefault()
let ok=fields.every((f,j)=>v[j+1].toLowerCase().split('/').map(x=>x.trim()).includes(f.value.trim().toLowerCase()))
q.queue.shift()
state.miss=state.miss.filter(n=>n!==id)
if(ok){
q.correct++
if(!q.failed?.includes(id))state.hits[id]=[...new Set([...(state.hits[id]||[]),day])]
}else{q.failed??=[];q.failed.push(id);q.queue.push(id);state.miss.push(id)}
if(daily)state.quiz[day]=q
save()
form.innerHTML='<h3>'+(ok?'✓ Correcto':'Vuelve a intentarlo al final')+'</h3>'+entry(v)+'<button class="primary">Continuar →</button>'
form.onsubmit=e=>{e.preventDefault();draw()};form.querySelector('button').focus()
}
}
draw()
}
render()
function vocabularyQuiz(){
const pool=Array.from({length:Math.min(4,week()+1)},(_,i)=>words(day-i*7)).flat()
const questions=[...new Map(pool.map(pair=>[pair[0],pair])).values()].sort(()=>Math.random()-.5).slice(0,10)
let index=0,score=0
function ask(){
if(index===questions.length){
state.vocab??={}
state.vocab[day]=[score,index]
save()
openBox('Vocabulario','<h2>'+score+' de '+index+' aciertos</h2><p>Vuelve a la sesión para registrar las palabras que quieres recordar.</p><button class="primary" onclick="task(1)">Volver</button>')
return
}
let [word,meaning]=questions[index]
let others=[...new Set(pool.map(p=>p[1]))].filter(x=>x!==meaning).sort(()=>Math.random()-.5).slice(0,3)
let options=[meaning,...others].sort(()=>Math.random()-.5)
openBox('Vocabulario · '+(index+1)+'/'+questions.length,'<h2>'+word+'</h2><p>Elige la traducción en este contexto.</p>'+options.map(x=>'<button class="row" style="width:100%">'+x+'</button>').join(''))
modal.querySelectorAll('.row').forEach((button,i)=>button.onclick=()=>{
let correct=options[i]===meaning
if(correct)score++
index++
openBox('Vocabulario','<h2>'+(correct?'¡Correcto!':'Repasa esta palabra')+'</h2><p>'+word+' · '+meaning+'</p><button class="primary">Continuar →</button>')
modal.querySelector('.primary').onclick=ask
})
}
ask()
}
