// Cada fila corresponde al tema de resources.js. La explicación se muestra tras responder.
const checks = `¿3 * 12500 da 37500 en Python?|Sí|El asterisco multiplica números. Prueba también con cero unidades.
¿input() devuelve un número si escribes 4?|No|Devuelve texto. Convierte con int y contempla entradas inválidas.
¿cantidad > stock permite detectar una venta exactamente igual al stock como excesiva?|No|El operador > excluye la igualdad. Si vendes lo disponible, quedan cero unidades.
¿productos[-1] obtiene el último elemento de una lista no vacía?|Sí|Los índices negativos cuentan desde el final.
¿range(3) incluye el número 3?|No|El límite final se excluye. Recorre 0, 1 y 2.
¿inventario.get("X", 0) devuelve 0 si X no existe?|Sí|get permite indicar el valor que se usará cuando falta la clave.
¿Un while True se detiene por sí solo al seleccionar salir?|No|La opción necesita una acción como break que termine el ciclo.
¿Imprimir un cálculo equivale a devolver su resultado con return?|No|print muestra información. return entrega el valor a quien llamó la función.
¿int("dos") provoca ValueError?|Sí|El texto no representa un entero válido. Puedes capturar la excepción y volver a preguntar.
¿json.load lee desde un archivo abierto?|Sí|load acepta el archivo y loads acepta una cadena con JSON.
¿Una prueba que siempre compara 10 con 10 comprueba el descuento de una venta?|No|Compara la salida real de la función con el resultado esperado.
¿El bloque if __name__ == "__main__" se ejecuta al importar normalmente un módulo?|No|Ese bloque está destinado a la ejecución directa.
¿git add guarda los cambios seleccionados para el próximo commit?|Sí|Actualiza el área de preparación. Repite add si vuelves a modificar el archivo.
¿DictWriter escribe automáticamente los encabezados al construirlo?|No|Llama a writeheader antes de escribir las filas.
¿El atributo for de label puede apuntar al id del campo?|Sí|Así se asocian el texto y el control, incluso si están separados.
¿Una cuadrícula con tres columnas fijas de 400 px cabe en una pantalla de 360 px?|No|Usa columnas adaptables o cambia a una columna con una consulta de medios.
¿preventDefault en submit puede evitar la recarga del formulario?|Sí|Cancela la acción predeterminada de un evento cancelable.
¿filter cambia por sí solo la longitud del arreglo original?|No|Devuelve otro arreglo con los elementos seleccionados.
¿localStorage sincroniza los datos entre dos computadores?|No|El almacenamiento pertenece al navegador y al origen de la página.
¿Un HTTP 404 siempre hace que fetch rechace la promesa?|No|Comprueba response.ok antes de procesar la respuesta.
¿reduce con suma e inicio 0 devuelve 0 en un arreglo vacío?|Sí|Sin elementos, el acumulador conserva su valor inicial.
¿Puedo pasar valores a una consulta de sqlite3 usando marcadores ? y una tupla?|Sí|Envía la consulta y los valores como argumentos separados de execute.
¿WHERE cantidad = 0 devuelve también filas donde cantidad es NULL?|No|La ausencia de valor se comprueba con IS NULL.
¿INNER JOIN incluye productos sin ventas coincidentes?|No|Usa LEFT JOIN desde productos para conservarlos.
¿DictReader puede obtener las claves desde la primera fila del CSV?|Sí|Si no se proporcionan nombres, toma los encabezados de esa fila.
¿8 aciertos en 10 casos representan 80 % de exactitud?|Sí|Divide aciertos por el total y revisa también en qué clases falló.
¿Conviene confirmar la copia antes de que termine writeText?|No|Espera a que se resuelva la promesa y maneja los errores.
¿Una guía reproducible debería incluir cómo ejecutar las pruebas?|Sí|Permite a otra persona verificar la instalación con un resultado esperado.
¿Path.iterdir recorre automáticamente todos los subdirectorios?|No|Devuelve los hijos inmediatos. Para una búsqueda recursiva puedes usar rglob.
¿Para sumar bytes basta con contar el número de archivos de cada extensión?|No|Acumula el tamaño de cada archivo en el grupo de su extensión.
¿Conviene sacar la construcción del conjunto del tiempo medido si solo comparas consultas repetidas?|Sí|La preparación y la búsqueda miden costos distintos. Documenta ambos si importa la creación.
¿La mediana de 1, 2 y 90 es 2?|Sí|La mediana ocupa el centro de los valores ordenados.
¿Que exista el encabezado precio garantiza que cada fila tenga un precio válido?|No|Comprueba cada valor, su tipo y las restricciones del negocio.
¿Puedo representar permisos con un conjunto y verificar pertenencia con in?|Sí|Cada operación permitida se representa una sola vez.
¿Sumar timedelta(days=1) a una fecha puede cambiar el mes?|Sí|El cálculo tiene en cuenta los límites del calendario.
¿Un mensaje DEBUG aparece siempre con nivel mínimo WARNING?|No|El umbral descarta los mensajes de menor gravedad.
¿Se puede calcular un porcentaje sobre cero tareas sin tratar ese caso?|No|Define el resultado para una colección vacía antes de dividir.
¿Que un archivo tenga extensión .json garantiza que su contenido se pueda cargar?|No|Comprueba el formato y maneja JSONDecodeError.
¿assertRaises permite verificar un error esperado?|Sí|La prueba falla si no se produce la excepción especificada.
¿Probar la instalación en una carpeta limpia ayuda a detectar dependencias olvidadas?|Sí|Evita depender accidentalmente de archivos locales previos.
¿Una ruta GET debería eliminar tareas al consultarlas?|No|Una consulta GET debe poder realizarse sin provocar ese cambio de estado.
¿Un campo obligatorio sin valor por defecto puede omitirse de un cuerpo válido?|No|FastAPI valida la entrada según el modelo declarado.
¿PATCH se usa habitualmente para cambios parciales?|Sí|Conserva los campos omitidos al aplicar solo las actualizaciones recibidas.
¿TestClient permite comprobar el estado HTTP de una respuesta?|Sí|Compara status_code y valida también el cuerpo.
¿Una clave foránea activa puede impedir una tarea con identificador de usuario inexistente?|Sí|Activa la comprobación en cada conexión SQLite y prueba el rechazo.
¿COUNT(*) devuelve cero para un usuario sin tareas en un LEFT JOIN agrupado por usuario?|No|La fila del usuario se conserva. Cuenta la columna no nula del identificador de tarea.
¿rollback puede deshacer cambios todavía pendientes de una transacción?|Sí|Revierte la transacción pendiente. No deshace un commit anterior.
¿Ocultar un botón es suficiente para impedir una edición ajena?|No|El servidor debe comprobar el permiso sobre el recurso solicitado.
¿Un archivo recibido con nombre .csv garantiza que las columnas sean correctas?|No|Valida encabezados, tipos y filas antes de guardar.
¿Medir antes y después de procesar una solicitud permite estimar su tiempo en servidor?|Sí|Usa un reloj monotónico y distingue esa medida del tiempo de red.
¿Una paginación sin orden estable puede repetir resultados?|Sí|Define un orden determinista con desempate por identificador.
¿Un entorno virtual ayuda a aislar versiones de paquetes?|Sí|Cada proyecto puede instalar su propio conjunto de dependencias.
¿Un error de red y una respuesta 404 siempre se manejan igual en fetch?|No|Captura el fallo de conexión y verifica por separado el estado HTTP.
¿Resolver un conflicto implica revisar el resultado combinado antes del commit?|Sí|Elimina marcadores, comprueba la intención de ambas ramas y prueba el resultado.
¿Una integración continua puede detectar una regresión que cubren sus pruebas?|Sí|El flujo debe ejecutar las pruebas y comunicar el fallo.
¿Las etiquetas de FastAPI ayudan a agrupar operaciones en la documentación?|Sí|Agrupa rutas con tags por función o recurso.
¿head muestra de forma predeterminada todas las filas de un conjunto grande?|No|Muestra una muestra inicial. Usa info para revisar tipos y conteos.
¿Reemplazar todos los datos ausentes por cero es siempre válido?|No|Una cantidad desconocida y una cantidad nula pueden tener significados diferentes.
¿Se debe ajustar el vectorizador antes de separar los datos de prueba?|No|Ajusta únicamente con entrenamiento y transforma la prueba sin volver a ajustar.
¿TF-IDF reduce el peso relativo de términos muy comunes en los documentos?|Sí|La frecuencia inversa favorece términos que distinguen documentos.
¿La regresión logística se puede usar para clasificar mensajes?|Sí|Estima probabilidades de clase a partir de las características.
¿La sensibilidad mide cuántos positivos reales detectaste?|Sí|Divide verdaderos positivos por todos los positivos reales.
¿Un falso positivo es un ejemplo negativo que el modelo marcó como positivo?|Sí|Revisa estas predicciones junto a los falsos negativos.
¿Conviene identificar unidades en los ejes de una gráfica de tiempos?|Sí|Evita confundir milisegundos con segundos.
¿Se debe cargar un modelo pickle de procedencia desconocida?|No|La deserialización puede ejecutar código. Trabaja con artefactos propios y verificados.
¿Una imagen y un contenedor en ejecución son exactamente lo mismo?|No|La imagen sirve como plantilla para crear contenedores.
¿Un cambio en la similitud de los textos demuestra por sí solo una caída de exactitud?|No|Es una señal de cambio. Comprueba el desempeño con ejemplos etiquetados.
¿Un promedio global puede ocultar fallos en una clase pequeña?|Sí|Compara el informe de cada categoría con el promedio macro.
¿Añadir documentos al contexto garantiza respuestas correctas?|No|La recuperación y la generación pueden fallar por separado. Mide ambas.
¿El solapamiento entre fragmentos puede conservar contexto en los cortes?|Sí|También puede duplicar información. Compara varios tamaños.
¿La búsqueda semántica puede recuperar frases con palabras distintas y sentido similar?|Sí|Compara representaciones vectoriales de la consulta y los documentos.
¿RRF necesita que ambos buscadores usen la misma escala de puntuación?|No|Combina posiciones en los rankings en lugar de puntuaciones crudas.
¿Que una respuesta incluya una cita demuestra que la fuente la respalda?|No|Lee el fragmento y contrasta cada afirmación con la fuente.
¿Subir el umbral de aceptación puede aumentar las respuestas omitidas?|Sí|Evalúa el equilibrio entre errores y abstenciones.
¿Una evaluación reproducible necesita criterios definidos antes de puntuar?|Sí|Fija ejemplos, reglas y resultados esperados para comparar versiones.
¿Conviene invalidar una respuesta almacenada si cambia el documento de origen?|Sí|Puedes incluir la versión del documento en la clave de caché.
¿Borrar un dato de la pantalla garantiza que desapareció de los registros?|No|Revisa también los archivos de registro y su política de conservación.
¿queue.join espera a que se marquen como procesadas las tareas añadidas?|Sí|Llama a task_done por cada elemento procesado.
¿APIRouter permite separar endpoints en módulos?|Sí|Incluye los routers en la aplicación principal y prueba los prefijos.
¿Una guía de instalación y una explicación de arquitectura cumplen el mismo objetivo?|No|Una permite ejecutar pasos y la otra explica las decisiones del diseño.`.split('\n').map(row=>row.split('|'))
function labQuestion(n){
 const [question,answer,why]=checks[n]
 const result=state.answers[n]
 return `<section class="challenge"><span class="tag">Comprueba lo aprendido</span><h3>${question}</h3>
 <div class="flex"><button onclick="answerCheck(${n},true)">Sí</button><button onclick="answerCheck(${n},false)">No</button></div>
 <div role="status">${result?`<b>${result.ok?'Correcto':'Para repasar'} · ${answer}</b><p>${why}</p>`:''}</div></section>`
}
function answerCheck(n,yes){
 const ok=yes===(checks[n][1]==='Sí')
 const previous=state.answers[n]
 state.answers[n]={ok,attempts:(previous?.attempts||0)+1,first:previous?.first??ok}
 save()
 document.querySelector('dialog .challenge').outerHTML=labQuestion(n)
 render()
}
function labDay(n){return n<28?n:(n-24)*7}
function openLab(n){
 if(n<0)n=Math.floor(Math.random()*checks.length)
 const d=labDay(n)
 openBox(stamp(Math.floor(d/7)),`<h2>${resources[n][1]}</h2>${lessonLink(n,'Consulta la fuente')}<p>${lessons[d][1]}</p>${labQuestion(n)}<button class="primary" onclick="modal.close();go(0,${d});task(2)">Abrir sesión →</button>`)
}
function incorrect(){return checks.map((_,n)=>n).filter(n=>state.answers[n]?.ok===false)}
function labHome(){
 const tested=Object.values(state.answers),errors=incorrect()
 return `<div class="between"><h1>Laboratorio</h1><button class="primary" onclick="openLab(${errors[0]??checks.findIndex((_,i)=>!state.answers[i])})">${errors.length?'Repasar errores':'Siguiente reto'} →</button></div>
 <p>Busca por concepto, herramienta o tema. Abre una ficha para estudiar y responder.</p>
 <div class="labstats">${[[tested.length+'/80','Temas practicados'],[tested.filter(t=>t.first).length,'Aciertos al primer intento'],[errors.length,'Para repasar']].map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join('')}</div>
 <div class="filters"><input type="search" id="searchTopics" placeholder="Buscar Python, API, datos…" aria-label="Buscar tema" oninput="filterLab()"><select aria-label="Etapa" id="stage" onchange="filterLab()"><option value="">Todas las etapas</option>${stages.map(x=>'<option>'+x+'</option>').join('')}</select><select aria-label="Estado" id="statusLab" onchange="filterLab()"><option value="">Todos los temas</option><option>Sin practicar</option><option>Para repasar</option><option>Acertados</option></select></div><div class="topics"></div>`
}
function filterLab(){
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 const query=norm(document.querySelector('#searchTopics').value||'')
 const phase=document.querySelector('#stage').value
 const status=document.querySelector('#statusLab').value
 document.querySelector('.topics').innerHTML=checks.map(([question],n)=>{
  const d=labDay(n),w=Math.floor(d/7),title=lessons[d][0].split(' · ')[0]
  const label=state.answers[n]?(state.answers[n].ok?'Acertados':'Para repasar'):'Sin practicar'
  if((phase&&phase!==stages[stage(w)])||(status&&status!==label)||!norm([title,resources[n],question,syllabus[w][5]].join(' ')).includes(query))return ''
  return `<button class="panel topic" onclick="openLab(${n})"><small>${stamp(w)} · Día ${d+1}</small><h3>${title}</h3><p>${resources[n][1]}</p><span class="tag">${label} ↗</span></button>`
 }).join('')||'<p>Prueba otro término o cambia los filtros.</p>'
}
function weeklyPanel(){
 const w=week(),s=syllabus[w]
 const criteria=['Puedo demostrar que funciona','Probé al menos un caso de error','Puedo explicarlo en inglés']
 return `<section class="panel week delivery"><span class="tag">Entrega · Semana ${w+1}</span><h2>${s[4]}</h2><p>Tu objetivo es ${s[5]}.</p>${criteria.map((c,i)=>`<label><input type="checkbox" ${state.evidence[w+'-'+i]?'checked':''} onchange="state.evidence['${w}-${i}']=this.checked;save()">${c}</label>`).join('')}<label>Enlace o referencia de tu proyecto<input id="proof" placeholder="Repositorio, demo o nombre del archivo" oninput="state.projects[${w}]=this.value;save()"></label></section>`
}
function backupPanel(){
 return `<section class="panel week"><h2>Tu avance</h2><p>Se guarda en este navegador. Descarga una copia para continuar en otro equipo. La copia incluye tus notas y referencias de proyectos.</p><div class="flex"><button class="primary" onclick="downloadProgress()">Descargar copia</button><button onclick="document.querySelector('#restore').click()">Restaurar</button></div><input type="file" hidden id="restore" accept=".json" onchange="readBackup(this.files[0]);this.value=''"></section>`
}
function downloadProgress(){
 const blob=new Blob([JSON.stringify({ritmo:1,data:state})],{type:'application/json'})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob)
 a.download='Ritmo-'+new Date().toISOString().slice(0,10)+'.json'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
function validBackup(data){
 const integer=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max
 const ids=a=>Array.isArray(a)&&a.every(x=>integer(x,233))
 const dict=o=>o&&typeof o==='object'&&!Array.isArray(o)
 const bool=x=>typeof x==='boolean'
 const string=x=>typeof x==='string'
 const session=k=>/^\d+-[0-3]$/.test(k)&&integer(+k.split('-')[0],391)
 const index=(k,max)=>/^\d+$/.test(k)&&integer(+k,max)
 if(!dict(data)||!ids(data.miss)||!dict(data.done)||!dict(data.notes)||!dict(data.quiz))return false
 if(data.start&&(!string(data.start)||!/^\d{4}-\d\d-\d\d$/.test(data.start)||isNaN(Date.parse(data.start))))return false
 const rules={
  notes:(k,v)=>session(k)&&string(v),done:(k,v)=>session(k)&&bool(v),
  ratings:(k,v)=>session(k)&&['0','1','2','3'].includes(v),
  answers:(k,v)=>index(k,79)&&dict(v)&&bool(v.ok)&&bool(v.first)&&integer(v.attempts,1e7),
  classes:(k,v)=>index(k,55)&&integer(v,weekly(+k)),
  projects:(k,v)=>index(k,55)&&string(v),
  evidence:(k,v)=>session(k)&&bool(v),
  vocab:(k,v)=>index(k,391)&&Array.isArray(v)&&v.length===2&&v.every(x=>integer(x,10)),
  hits:(k,v)=>index(k,233)&&Array.isArray(v)&&v.every(x=>integer(x,391)),
  quiz:(k,v)=>index(k,391)&&dict(v)&&ids(v.queue)&&integer(v.correct,234)&&(!v.failed||ids(v.failed))
 }
 return Object.keys(data).every(field=>['miss','start'].includes(field)||(Object.hasOwn(rules,field)&&dict(data[field])&&Object.entries(data[field]).every(([k,v])=>rules[field](k,v))))
}
async function readBackup(file){
 if(!file)return
 try{
  const {ritmo,data}=JSON.parse(await file.text())
  if(ritmo!==1||!validBackup(data))throw Error()
  const n=Object.values(data.done).filter(Boolean).length
  if(!confirm('La copia contiene '+n+' sesiones completadas. Reemplazará el avance de este navegador. ¿Restaurarla?'))return
  localStorage.setItem('ritmo1',JSON.stringify(data))
  location.reload()
 }catch{alert('No se pudo restaurar. Verifica que sea una copia válida de RITMO y que haya espacio disponible.')}
}
function projectHistory(){
 const weeks=syllabus.map((_,w)=>w).filter(w=>state.projects[w]||[0,1,2].some(i=>state.evidence[w+'-'+i]))
 return `<details class="panel"><summary>Proyectos registrados · ${weeks.length}</summary>${weeks.map(w=>`<button class="row" onclick="go(0,${w*7+6});document.querySelector('.delivery').scrollIntoView({block:'center'})">Semana ${w+1} · ${syllabus[w][4]} · ${[0,1,2].filter(i=>state.evidence[w+'-'+i]).length}/3 →</button>`).join('')||'<p>Registra tu primer proyecto en la entrega semanal de Hoy.</p>'}</details>`
}
