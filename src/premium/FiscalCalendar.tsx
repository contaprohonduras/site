import { CalendarDays, ChevronLeft, ChevronRight, ExternalLink, ShieldCheck, ListFilter } from 'lucide-react';

export default function FiscalCalendar(){
 return <section id="calendario-fiscal" className="cph-section cph-fiscal">
 <div className="cph-wrap">
  <div className="cph-section-title"><div><p className="cph-kicker">CONTAPROH / FISCAL CALENDAR</p><h2>Su agenda tributaria.</h2></div><p>Visualice las fechas de referencia del SAR y organice su revisión fiscal por período y tipo de obligación.</p></div>
  <div className="cph-fiscal-shell">
   <div className="cph-fiscal-banner"><div className="cph-fiscal-brand"><CalendarDays size={30} strokeWidth={1.5}/><div><strong>Calendario fiscal</strong><small>HONDURAS · PLANIFICACIÓN TRIBUTARIA</small></div></div><a href="https://oficinavirtual.sar.gob.hn/calendario-fiscal/" target="_blank" rel="noopener noreferrer"><span>Consultar SAR</span><ExternalLink size={16}/></a></div>
   <div className="cph-fiscal-source"><ShieldCheck size={19} aria-hidden="true"/><div><strong>Referencia normativa · No sincronizado</strong><p>Reglas generales consultadas el 15/12/2026. Fechas nominales: confirme días inhábiles, prórrogas, vigencia y obligaciones asignadas en la Oficina Virtual. No constituye el calendario oficial completo.</p></div></div>
   <div id="fiscal-controls" className="cph-fiscal-controls" hidden>
    <div className="cph-fiscal-period"><button type="button" id="fiscal-prev" aria-label="Mes anterior"><ChevronLeft size={20}/></button><label><span className="sr-only">Mes</span><select id="fiscal-month" aria-label="Mes">{['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'].map((m,i)=><option key={m} value={i}>{m}</option>)}</select></label><label><span className="sr-only">Año</span><select id="fiscal-year" aria-label="Año"><option>2026</option><option>2027</option></select></label><button type="button" id="fiscal-next" aria-label="Mes siguiente"><ChevronRight size={20}/></button><button type="button" id="fiscal-today" className="cph-fiscal-today">Hoy</button></div>
    <label className="cph-fiscal-filter"><ListFilter size={17}/><span className="sr-only">Filtrar obligación</span><select id="fiscal-filter" aria-label="Filtrar obligación"><option value="all">Todas las obligaciones</option><option value="ISV">ISV</option><option value="DMC">Compras (DMC)</option><option value="DMR">Retenciones (DMR)</option><option value="ISR">ISR anual</option><option value="PACTA">Pagos a cuenta</option></select></label>
   </div>
   <div id="fiscal-workspace" className="cph-fiscal-workspace" hidden>
    <div className="cph-fiscal-main"><div className="cph-fiscal-monthhead"><h3 id="fiscal-period-title"></h3><small>Fechas nominales</small></div><div id="fiscal-grid" className="cph-fiscal-grid" role="group" aria-label="Días del mes"></div><div className="cph-fiscal-legend"><span><i/> Fecha de referencia</span><span><i/> Hoy</span><span><i/> Día seleccionado</span></div></div>
    <aside className="cph-fiscal-agenda"><div className="cph-fiscal-agenda-head"><div><p className="cph-kicker">AGENDA DEL PERÍODO</p><h3 id="fiscal-agenda-title">Obligaciones</h3></div><strong id="fiscal-count" aria-label="Cantidad de referencias">0</strong></div><button type="button" id="fiscal-all" hidden>Ver mes completo</button><p id="fiscal-status" className="cph-fiscal-status" role="status"></p><div id="fiscal-list" className="cph-fiscal-list"></div></aside>
   </div>
   <div id="fiscal-fallback" className="cph-fiscal-fallback"><h3>Reglas generales de referencia</h3><p>ISV: día 10; DMC: día 8; DMR: día 10 del mes siguiente; ISR anual: 30 de abril; pagos a cuenta: 30 de junio, 30 de septiembre, 31 de diciembre y liquidación anual el 30 de abril. Consulte su caso y las fechas efectivas en el SAR.</p></div>
   <div className="cph-fiscal-foot"><div><strong>Fuentes oficiales</strong><p>Consulte los requisitos y avisos antes de presentar o pagar.</p></div><div><a href="https://www.sar.gob.hn/impuestos-y-declaraciones-20997/" target="_blank" rel="noopener noreferrer">Impuestos y declaraciones <ExternalLink size={13}/></a><a href="https://www.sar.gob.hn/pagos-a-cuenta/" target="_blank" rel="noopener noreferrer">Pagos a cuenta <ExternalLink size={13}/></a><a href="https://www.sar.gob.hn/comunicados-y-avisos/" target="_blank" rel="noopener noreferrer">Comunicados SAR <ExternalLink size={13}/></a></div></div>
  </div>
 </div>
 </section>
}
