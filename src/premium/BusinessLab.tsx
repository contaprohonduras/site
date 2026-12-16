import {ArrowDown,ArrowUpRight,Calculator,BarChart3,ClipboardCheck,Download,FileSpreadsheet,ShieldCheck,CalendarDays} from 'lucide-react';
import BusinessTools from './BusinessTools';
import BusinessCheck from './BusinessCheck';
import FiscalCalendar from './FiscalCalendar';

const tools=[
 {id:'business-check',Icon:ClipboardCheck,category:'DIAGNÓSTICO',title:'Business Check',desc:'Identifique prioridades en cinco áreas de gestión.',meta:'10 preguntas · 5 áreas',action:'Iniciar evaluación'},
 {id:'isv',Icon:Calculator,category:'FISCALIDAD',title:'Calculadora de ISV',desc:'Agregue o extraiga el impuesto de un importe gravado.',meta:'Tasa previamente determinada',action:'Calcular ISV'},
 {id:'rentabilidad',Icon:BarChart3,category:'FINANZAS',title:'Simulador de rentabilidad',desc:'Explore margen, contribución y punto de equilibrio.',meta:'Modelo de un producto',action:'Simular resultados'},
 {id:'calendario-fiscal',Icon:CalendarDays,category:'AGENDA FISCAL',title:'Calendario fiscal',desc:'Consulte las referencias tributarias por mes y obligación.',meta:'Fuentes SAR · Fechas nominales',action:'Explorar calendario'},
 {id:'control-documental',Icon:FileSpreadsheet,category:'ORGANIZACIÓN',title:'Control documental',desc:'Organice pendientes, responsables y evidencias.',meta:'Plantilla CSV editable',action:'Ver plantilla'}
] as const;

export default function BusinessLab({base,query}:{base:string,query:string}){
 return <div className="cph-lab">
 <section className="cph-lab-hero"><div className="cph-wrap">
 <div className="cph-lab-toolbar"><nav className="cph-crumb" aria-label="Ruta de navegación"><a href={base}>Inicio</a><span aria-hidden="true">/</span><span aria-current="page">Herramientas</span></nav><button type="button" id="lab-theme-toggle" className="cph-lab-theme" aria-pressed="false" hidden><span>Modo oscuro</span><span className="cph-lab-switch" aria-hidden="true"/></button></div>
 <div className="cph-lab-hero-grid"><div><p className="cph-kicker">CONTAPROH / BUSINESS LAB</p><h1>Calcule. Analice.<br/>Decida mejor.</h1><p>Herramientas prácticas para comprender las cifras de su empresa, identificar prioridades y organizar sus próximos pasos.</p><a className="cph-button cph-button-light" href="#laboratorio"><span className="cph-button-label">Explorar herramientas</span><ArrowDown size={17}/></a></div>
 <div className="cph-layered cph-layered-secondary"><aside className="cph-lab-preview"><div className="cph-lab-preview-head"><span>INTELIGENCIA EMPRESARIAL</span><ShieldCheck size={22} strokeWidth={1.5}/></div><strong>Su información.<br/>Sus decisiones.</strong><div className="cph-lab-preview-grid">{tools.map(t=><div key={t.id}><t.Icon size={23} strokeWidth={1.5}/><span>{t.category}</span></div>)}</div><p>Sin registro · Cálculos en su navegador</p></aside></div></div>
 </div></section>
 <section className="cph-section" id="laboratorio"><div className="cph-wrap"><div className="cph-section-title"><div><p className="cph-kicker">SU ESPACIO DE TRABAJO</p><h2>Seleccione una herramienta.</h2></div><p>Empiece por la necesidad de su empresa. Los resultados son orientativos y no sustituyen una revisión profesional.</p></div>
 <div className="cph-lab-tools">{tools.map((t,i)=><article className="cph-lab-card" key={t.id}><div className="cph-lab-card-head"><t.Icon size={29} strokeWidth={1.5}/><span>0{i+1} / {t.category}</span></div><h3>{t.title}</h3><p>{t.desc}</p><small>{t.meta}</small><a href={'#'+t.id}><span>{t.action}</span><ArrowUpRight size={16}/></a></article>)}</div>
 </div></section>
 <BusinessCheck/><FiscalCalendar/><BusinessTools/>
 <section id="control-documental" className="cph-section cph-lab-doc"><div className="cph-wrap"><div className="cph-lab-doc-grid"><div><p className="cph-kicker">RECURSO DESCARGABLE</p><h2>El orden también es control.</h2><p>Utilice la plantilla de seguimiento documental para registrar tareas, responsables, plazos y evidencias. Puede abrirla en Excel y adaptarla a su proceso.</p><a href={base+'plantillas/seguimiento-documental.csv'} download className="cph-button cph-button-primary"><span className="cph-button-label">Descargar plantilla CSV</span><Download size={17}/></a><p className="cph-detail-note">Archivo CSV con encabezados y fila vacía. No se envían datos a CONTAPROH.</p></div><div className="cph-lab-file"><FileSpreadsheet size={32} strokeWidth={1.5}/><span>SEGUIMIENTO DOCUMENTAL</span><div className="cph-lab-sheet" aria-hidden="true"><div>Tarea</div><div>Responsable</div><div>Estado</div>{Array.from({length:3},(_,i)=><div className="cph-lab-sheet-row" key={i}><i/><i/><i/></div>)}</div><small>Vista esquemática · CSV</small></div></div></div></section>
 <section className="cph-section"><div className="cph-wrap"><div className="cph-lab-cta"><div><p className="cph-kicker">DE LOS RESULTADOS A LA ACCIÓN</p><h2>¿Qué significan estas cifras para su negocio?</h2><p>Revise sus supuestos con un profesional y defina sus prioridades.</p></div><a className="cph-button cph-button-light" href={query}><span className="cph-button-label">Analizar mi negocio</span><ArrowUpRight size={17}/></a></div><p className="cph-detail-note">También puede consultar las <a href={base+'recursos/'}>guías de CONTAPROH Insights</a>.</p></div></section>
 </div>;
}
