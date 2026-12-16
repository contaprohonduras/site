// Pure scoring. Equal weight, no statistical or legal validation.
export const checkAreas=[
 {name:'Organización contable',service:'01',tip:'Organice documentos y revise las conciliaciones y partidas pendientes.'},
 {name:'Gestión fiscal',service:'02',tip:'Identifique obligaciones aplicables, fechas y documentación con revisión profesional.'},
 {name:'Gestión financiera',service:'03',tip:'Prepare una proyección de efectivo y revise márgenes por producto o servicio.'},
 {name:'Control interno',service:'03',tip:'Documente autorizaciones, responsables y controles de diferencias.'},
 {name:'Tecnología y automatización',service:'04',tip:'Mapee tareas repetitivas y revise accesos y respaldos.'}
];
export function evaluateCheck(answers){
 if(!Array.isArray(answers)||answers.length!==10||Array.from(answers).some(a=>!['0','1','2','u'].includes(a)))throw new Error('Complete las diez preguntas.');
 const areas=checkAreas.map((a,i)=>{
  const pair=answers.slice(i*2,i*2+2),known=pair.filter(v=>v!=='u');
  const points=known.reduce((sum,v)=>sum+Number(v),0);
  const status=known.length<2?(known.includes('0')?'Revisar y confirmar':'Por confirmar'):points<=1?'Prioridad de revisión':points<4?'Oportunidad de mejora':'Prácticas declaradas establecidas';
  return {...a,points,known:known.length,status,priority:known.includes('0')?0:known.length<2?1:points<4?2:3};
 });
 const known=areas.reduce((s,a)=>s+a.known,0),points=areas.reduce((s,a)=>s+a.points,0);
 const ordered=[...areas].sort((a,b)=>a.priority-b.priority||a.points-b.points);
 return {areas,known,points,max:known*2,priority:ordered[0],service:ordered[0].priority===3?'03':ordered[0].service};
}
export function initBusinessCheck(){
 const form=document.getElementById('business-check-form');if(!form)return;
 const controls=document.getElementById('check-controls'),steps=[...form.querySelectorAll('.cph-check-step')],back=document.getElementById('check-back'),next=document.getElementById('check-next'),error=document.getElementById('check-error'),results=document.getElementById('check-results'),progress=document.getElementById('check-progress'),label=document.getElementById('check-progress-label');
 let index=0;form.reset();controls.disabled=false;
 form.addEventListener('submit',e=>e.preventDefault());
 function show(i,focus=true){
  index=i;steps.forEach((s,j)=>{s.hidden=j!==i});back.disabled=i===0;next.querySelector('.cph-button-label').textContent=i===4?'Ver mis resultados →':'Siguiente →';progress.value=i+1;label.textContent='Área '+(i+1)+' de 5';error.textContent='';if(focus)steps[i].querySelector('h3').focus();
 }
 function selected(n){return form.querySelector('input[name=q'+n+']:checked')?.value}
 function finish(){
  const r=evaluateCheck(Array.from({length:10},(_,n)=>selected(n)));
  document.getElementById('check-summary').textContent=r.known===0?'No hay respuestas evaluables. Confirme su situación antes de interpretar resultados.':r.known===10?'Puntuación orientativa: '+r.points+' de 20 puntos. Revise el resultado por área; no acredita cumplimiento.':'Respuestas evaluables: '+r.known+' de 10. No se calcula puntuación global porque faltan datos por confirmar.';
  const list=document.getElementById('check-area-results');list.replaceChildren();
  for(const a of r.areas){
   const row=document.createElement('article');row.className='cph-check-result';
   const title=document.createElement('h4');title.textContent=a.name;
   const status=document.createElement('strong');status.textContent=a.status;status.dataset.priority=String(a.priority);
   const score=document.createElement('p');score.textContent=a.known===2?a.points+' / 4 puntos declarados':a.known+' de 2 respuestas evaluables';
   const tip=document.createElement('p');tip.textContent=a.tip;row.append(title,status,score);
   if(a.known===2){const meter=document.createElement('progress');meter.max=4;meter.value=a.points;meter.setAttribute('aria-label',a.name+' — puntuación declarada');meter.setAttribute('aria-valuetext',a.points+' de 4 puntos');row.append(meter);}
   row.append(tip);list.append(row);
  }
  document.getElementById('check-contact').href='../?servicio='+r.service+'#contacto';
  form.hidden=true;results.hidden=false;label.textContent='Evaluación completada';progress.value=5;document.getElementById('check-result-title').focus();
 }
 next.addEventListener('click',()=>{for(let n=index*2;n<index*2+2;n++){if(selected(n)===undefined){error.textContent='Responda ambas preguntas antes de continuar.';form.querySelector('input[name=q'+n+']').focus();return;}}if(index<4)show(index+1);else finish();});
 back.addEventListener('click',()=>{if(index>0)show(index-1)});
 document.getElementById('check-restart').addEventListener('click',()=>{form.reset();results.hidden=true;form.hidden=false;show(0)});
 show(0,false);
}
