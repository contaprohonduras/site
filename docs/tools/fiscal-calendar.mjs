// Source-backed nominal rules only. No effective due-date claims or automatic legal updates.
export const FISCAL_SOURCES={general:'https://www.sar.gob.hn/impuestos-y-declaraciones-20997/',pacta:'https://www.sar.gob.hn/pagos-a-cuenta/'};
export const FISCAL_REVIEW='2026-12-15';
export const FISCAL_RULES=[
 {code:'DMC',day:8,title:'Declaración Mensual de Compras',description:'Período anterior. Aplica a los sujetos definidos por el SAR; no a toda empresa.',source:FISCAL_SOURCES.general},
 {code:'ISV',day:10,title:'Impuesto Sobre Ventas',description:'Período anterior. Para responsables de la declaración de ISV.',source:FISCAL_SOURCES.general},
 {code:'DMR',day:10,title:'Declaración Mensual de Retenciones',description:'Período anterior. Para agentes de retención sujetos a la declaración.',source:FISCAL_SOURCES.general},
 {code:'ISR',day:30,months:[3],title:'ISR anual',description:'Período fiscal ordinario anterior. Verifique la obligación y el plazo aplicable.',source:FISCAL_SOURCES.general},
 {code:'PACTA',day:30,months:[3],title:'Liquidación anual de ISR / cuarta cuota',description:'Referencia del régimen de pagos a cuenta; confirme saldo y obligación en Oficina Virtual.',source:FISCAL_SOURCES.pacta},
 {code:'PACTA',day:30,months:[5],title:'Primera cuota de pagos a cuenta',description:'Para contribuyentes adheridos al régimen; confirme en Oficina Virtual.',source:FISCAL_SOURCES.pacta},
 {code:'PACTA',day:30,months:[8],title:'Segunda cuota de pagos a cuenta',description:'Para contribuyentes adheridos al régimen; confirme en Oficina Virtual.',source:FISCAL_SOURCES.pacta},
 {code:'PACTA',day:31,months:[11],title:'Tercera cuota de pagos a cuenta',description:'Para contribuyentes adheridos al régimen; confirme en Oficina Virtual.',source:FISCAL_SOURCES.pacta}
];
export function fiscalEntries(year,month,filter='all'){
 if(!Number.isInteger(year)||year<2026||year>2027||!Number.isInteger(month)||month<0||month>11)return [];
 return FISCAL_RULES.filter(r=>(!r.months||r.months.includes(month))&&(filter==='all'||r.code===filter)).map(r=>({...r,year,month})).sort((a,b)=>a.day-b.day);
}
export function initFiscalCalendar(){
 const root=document.getElementById('calendario-fiscal');if(!root)return;
 const get=id=>document.getElementById('fiscal-'+id),months=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Tegucigalpa',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());
 const part=k=>Number(parts.find(p=>p.type===k)?.value);
 const today={year:part('year'),month:part('month')-1,day:part('day')};
 let year=Math.min(2027,Math.max(2026,today.year)),month=today.month,selected=null,filter='all';
 const make=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el};
 const agenda=()=>{
  const entries=fiscalEntries(year,month,filter).filter(e=>selected===null||e.day===selected);
  get('agenda-title').textContent=selected===null?'Obligaciones':selected+' de '+months[month].toLowerCase();
  get('count').textContent=String(entries.length);
  get('all').hidden=selected===null;
  get('status').textContent=(selected===null?'Referencias del mes':'Referencias del día')+' · '+(year===2027?'Proyección sin validar':'Confirmar fechas efectivas');
  const list=get('list');list.replaceChildren();
  if(!entries.length){list.append(make('p','cph-fiscal-empty','No hay referencias en esta selección. Esto no confirma ausencia de obligaciones.'));return;}
  for(const e of entries){
   const article=make('article','cph-fiscal-event'),date=make('div','cph-fiscal-date'),body=make('div');
   date.append(make('strong','',String(e.day).padStart(2,'0')),make('small','',months[month].slice(0,3)));
   const link=make('a','','Ver fuente SAR');link.href=e.source;link.target='_blank';link.rel='noopener noreferrer';
   body.append(make('span','cph-fiscal-code',e.code+' · REFERENCIA'),make('h4','',e.title),make('p','',e.description),link);
   article.append(date,body);list.append(article);
  }
 };
 const grid=()=>{
  get('period-title').textContent=months[month]+' '+year;get('month').value=String(month);get('year').value=String(year);
  get('prev').disabled=year===2026&&month===0;get('next').disabled=year===2027&&month===11;
  get('today').disabled=today.year<2026||today.year>2027;
  const container=get('grid');container.replaceChildren();
  for(const d of ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'])container.append(make('div','cph-fiscal-weekday',d));
  const first=(new Date(Date.UTC(year,month,1)).getUTCDay()+6)%7,days=new Date(Date.UTC(year,month+1,0)).getUTCDate(),entries=fiscalEntries(year,month,filter);
  for(let i=0;i<first;i++){const blank=make('div','cph-fiscal-blank');blank.setAttribute('aria-hidden','true');container.append(blank);}
  for(let d=1;d<=days;d++){
   const matches=entries.filter(e=>e.day===d),button=make('button','cph-fiscal-day');button.type='button';button.dataset.day=String(d);button.dataset.events=String(matches.length>0);button.dataset.today=String(today.year===year&&today.month===month&&today.day===d);
   button.setAttribute('aria-pressed',String(selected===d));button.setAttribute('aria-label',d+' de '+months[month]+' de '+year+', '+matches.length+' referencias'+(button.dataset.today==='true'?', hoy':''));
   button.append(make('strong','',String(d)));if(matches.length){const tags=make('div','cph-fiscal-tags');for(const e of matches)tags.append(make('span','',e.code));button.append(tags);}
   container.append(button);
  }
  const trailing=(7-(first+days)%7)%7;for(let i=0;i<trailing;i++){const blank=make('div','cph-fiscal-blank');blank.setAttribute('aria-hidden','true');container.append(blank);}
  agenda();
 };
 const setPeriod=(y,m)=>{if(y<2026||y>2027)return;year=y;month=m;selected=null;grid()};
 const move=delta=>{const next=new Date(Date.UTC(year,month+delta,1));setPeriod(next.getUTCFullYear(),next.getUTCMonth())};
 get('prev').addEventListener('click',()=>move(-1));get('next').addEventListener('click',()=>move(1));
 get('month').addEventListener('change',e=>setPeriod(year,Number(e.target.value)));get('year').addEventListener('change',e=>setPeriod(Number(e.target.value),month));
 get('today').addEventListener('click',()=>setPeriod(today.year,today.month));
 get('filter').addEventListener('change',e=>{filter=e.target.value;selected=null;grid()});
 get('all').addEventListener('click',()=>{selected=null;for(const b of get('grid').querySelectorAll('button'))b.setAttribute('aria-pressed','false');agenda()});
 get('grid').addEventListener('click',e=>{const b=e.target.closest('button[data-day]');if(!b)return;selected=selected===Number(b.dataset.day)?null:Number(b.dataset.day);for(const cell of get('grid').querySelectorAll('button'))cell.setAttribute('aria-pressed',String(Number(cell.dataset.day)===selected));agenda()});
 grid();get('fallback').hidden=true;get('controls').hidden=false;get('workspace').hidden=false;
}
