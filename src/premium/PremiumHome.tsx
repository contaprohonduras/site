import { useEffect, useRef, useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { ArrowUpRight, Menu, X, Check, BarChart3, ShieldCheck, Layers3, Calculator, FileText, Workflow, Laptop, Mail, Phone, Search, ClipboardList } from 'lucide-react';
import { contact, services, steps, whatsappLink } from './content';
import './tokens.css';
import './premium.css';
import './detail.css';
import './motion.css';
import './methodology.css';
import './about.css';
import './insights.css';
import './lab.css';
import './check-premium.css';
import './erp-showcase.css';
import './services-insights.css';
import './heading-reference.css';
import './trust-floating.css';
import './premium-system.css';
import './faq.css';
import './layered-panels.css';
import './lab-theme.css';
import './navigation.css';
import './brand-accents.css';
import './fiscal-calendar.css';
import './adaptive-motion.css';
import FAQ from './FAQ';
import { pages } from './pages';
import { offers } from './conversion';

const nav = [{id:'servicios',label:'Servicios'},{id:'metodologia',label:'Metodología'},{id:'tecnologia',label:'Tecnología'},{id:'nosotros',label:'Nosotros'}];
const serviceIcons = [Calculator, FileText, ShieldCheck, Laptop];

function Brand() {
  return <a className="cph-brand" href="#inicio" aria-label="CONTAPROH, inicio"><span className="cph-mark" aria-hidden="true">CPH</span><span><strong>CONTAPROH</strong><small>Contadores Profesionales de Honduras</small></span></a>;
}
function Header() {
  const [open,setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header=useRef<HTMLElement>(null);
  useEffect(()=>{
    const el=header.current, site=el?.closest<HTMLElement>('.cph-site');
    if(!el||!site)return;
    const update=()=>site.style.setProperty('--cph-anchor-offset',el.getBoundingClientRect().height+'px');
    update();
    const observer=new ResizeObserver(update);
    observer.observe(el);
    return ()=>{observer.disconnect();site.style.removeProperty('--cph-anchor-offset');};
  },[]);

  const [activeSection,setActiveSection]=useState('inicio');
  useEffect(()=>{
    // Same visibility rule as the original repository, batched per animation frame.
    const sections=['servicios','metodologia','tecnologia','nosotros','preguntas-frecuentes','contacto'].map(id=>document.getElementById(id)).filter((el):el is HTMLElement=>!!el);
    let frame=0;
    const update=()=>{
      frame=0;
      const current=sections.find(el=>{const rect=el.getBoundingClientRect();return rect.top<=100&&rect.bottom>=100;});
      setActiveSection(current?.id ?? 'inicio');
    };
    const schedule=()=>{if(!frame)frame=window.requestAnimationFrame(update);};
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);if(frame)window.cancelAnimationFrame(frame);};
  },[]);

  useEffect(() => {
    if(!open) return;
    const key = (event: KeyboardEvent) => { if(event.key==='Escape'){ setOpen(false); toggle.current?.focus(); } };
    window.addEventListener('keydown',key); return () => window.removeEventListener('keydown',key);
  },[open]);
  return <header className="cph-header" ref={header}><div className="cph-wrap cph-nav"><Brand/><button ref={toggle} type="button" className="cph-menu" aria-label={open?'Cerrar menú':'Abrir menú'} aria-controls="cph-navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav id="cph-navigation" aria-label="Principal" className={open?'cph-links is-open':'cph-links'}>{nav.map(item=><a key={item.id} href={'#'+item.id} aria-current={activeSection===item.id?'location':undefined} onClick={()=>setOpen(false)}><span className="cph-nav-label">{item.label}</span></a>)}<a className="cph-button cph-button-primary" href="#contacto" aria-current={activeSection==='contacto'?'location':undefined} onClick={()=>setOpen(false)}><span className="cph-button-label">Hablemos</span> <ArrowUpRight size={16}/></a></nav></div></header>;
}
function FinancialIllustration() {
  return <div className="cph-illustration" role="img" aria-label="Ilustración conceptual de un panel de gestión con indicadores contables, fiscales y financieros, sin datos de clientes.">
    <div className="cph-illustration-top"><span><i/> CONTAPROH / INTELIGENCIA FINANCIERA</span><span>Concepto ilustrativo</span></div>
    <div className="cph-illustration-body"><div className="cph-panel-heading"><div><small>GESTIÓN EMPRESARIAL</small><h2>Una visión integral.</h2></div><BarChart3 size={26}/></div>
    <div className="cph-metrics">{['Contabilidad','Cumplimiento','Finanzas'].map((v,i)=><div key={v}><small>{v}</small><strong>{['Orden','Control','Visión'][i]}</strong><span style={{width:[72,86,62][i]+'%'}}/></div>)}</div>
    <div className="cph-chart"><div><strong>Información para decidir</strong><small>Visualización conceptual</small></div><svg viewBox="0 0 360 130" aria-hidden="true"><path d="M0 20H360 M0 55H360 M0 90H360 M0 125H360" stroke="#dce4e2" fill="none"/>{[32,48,40,62,53,76,61,89,78,103,92,117].map((v,i)=><g key={i} className="cph-chart-bar"><rect className="cph-bar-hit" x={8+i*29} y={Math.max(0,125-v-5)} width="16" height={v+Math.min(5,125-v)} fill="transparent"/><rect className="cph-bar-value" x={8+i*29} y={125-v} width="16" height={v} rx="2" fill={i>7?'#007f75':'#b7d6d1'}/></g>)}</svg></div>
    <div className="cph-panel-footer"><Check size={15}/> Procesos conectados · Información confiable</div></div>
  </div>;
}
function Contact({selectedService, setSelectedService}: {selectedService:string;setSelectedService:(value:string)=>void}) {
  const [notice,setNotice]=useState('');
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    const name=String(data.get('nombre')||'').trim();
    const message=String(data.get('mensaje')||'').trim();
    if(!name||!message){setNotice('Escriba su nombre y una breve consulta.');return;}
    const text=[
      'Hola, equipo de CONTAPROH.',
      'Me gustaría recibir información sobre sus servicios.',
      '',
      '*Nombre:* '+name,
      '*Servicio de interés:* '+String(data.get('servicio')),
      '',
      '*Consulta:*',
      message,
      '',
      'Gracias por su atención.'
    ].join('\n');
    const a=document.createElement('a');a.href=whatsappLink(text);a.target='_blank';a.rel='noopener noreferrer';a.click();
    setNotice('Complete el envío en WhatsApp. Sus datos permanecen aquí por si necesita volver a intentarlo.');
  }
  return <section id="contacto" className="cph-contact cph-section"><div className="cph-wrap cph-contact-grid"><div><p className="cph-kicker">CONVERSEMOS</p><h2>El siguiente paso empieza con una conversación.</h2><p>No necesita tener toda su documentación lista para iniciar una conversación. Cuéntenos su necesidad principal y revisaremos las alternativas y el alcance del servicio.</p><a className="cph-contact-link" href={'tel:'+contact.phone.replace(/[^+\d]/g,'')}><Phone size={18}/><span className="cph-motion-label">{contact.phone}</span></a><a className="cph-contact-link" href={'mailto:'+contact.email}><Mail size={18}/><span className="cph-motion-label">{contact.email}</span></a><p className="cph-location">{contact.city}</p></div><div className="cph-layered cph-layered-form"><form className="cph-form" onSubmit={submit}><fieldset className="cph-contact-fields" disabled={!ready}><label htmlFor="cph-name">Nombre</label><input id="cph-name" name="nombre" autoComplete="name" required maxLength={100}/><label htmlFor="cph-service">Servicio de interés</label><select id="cph-service" name="servicio" value={selectedService} onChange={e=>setSelectedService(e.target.value)}>{services.map(s=><option key={s.number}>{s.title}</option>)}<option>Otro / necesito orientación</option></select><label htmlFor="cph-message">¿Cómo podemos ayudarle?</label><textarea id="cph-message" name="mensaje" rows={4} required maxLength={800}/><p className="cph-privacy">Al continuar, su nombre, servicio y consulta se incorporarán a un enlace de WhatsApp, un servicio externo de Meta. Revise el mensaje antes de enviarlo. Evite incluir datos fiscales, bancarios o documentos confidenciales. CONTAPROH no recibe la consulta hasta que usted la envía en WhatsApp.</p><button className="cph-button cph-button-primary" type="submit"><span className="cph-button-label">Continuar en WhatsApp</span> <ArrowUpRight size={18}/></button><p className="cph-form-status" role="status">{notice}</p></fieldset><noscript><p>Para usar este formulario, habilite JavaScript. También puede contactar por teléfono o correo mediante los enlaces de esta sección.</p></noscript></form></div></div></section>;
}
// Mirror the original repository's programmatic scroll, keeping accessible anchors.
function navigateSection(event:MouseEvent<HTMLDivElement>){
  if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const source=event.target;
  if(!(source instanceof Element))return;
  const link=source.closest<HTMLAnchorElement>('a[href^="#"]');
  if(!link||link.classList.contains('cph-skip')||link.target||link.hasAttribute('download'))return;
  const href=link.getAttribute('href');
  if(!href||href.length<2)return;
  const target=document.getElementById(href.slice(1));
  if(!target)return;
  event.preventDefault();
  if(window.location.hash!==href){
    try{window.history.pushState(null,'',href);}catch{/* scrolling still works in local preview */}
  }
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({behavior:reduced?'instant':'smooth'});
  if(event.detail===0){
    if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
  }
}
export default function PremiumHome(){
  useEffect(() => {
    let active = true;
    let dispose: (() => void) | undefined;
    const moduleUrl = new URL('motion/interface.mjs?v=2', document.baseURI).href;
    void import(/* @vite-ignore */ moduleUrl).then(({ initAdaptiveMotion }) => {
      if (active) dispose = initAdaptiveMotion(document.querySelector('.cph-site'));
    }).catch(() => { /* Motion is optional; content stays visible. */ });
    return () => { active = false; dispose?.(); };
  }, []);
  const [selectedService,setSelectedService]=useState<string>("Otro / necesito orientación");
  useEffect(()=>{const id=new URLSearchParams(window.location.search).get('servicio');const match=services.find(s=>s.number===id);if(match)setSelectedService(match.title);},[]);
  return <div className="cph-site" id="inicio" onClick={navigateSection}><a className="cph-skip" href="#contenido">Saltar al contenido</a><Header/><main id="contenido">
    <section className="cph-hero"><div className="cph-wrap cph-hero-grid"><div><p className="cph-kicker cph-kicker-light">CONTABILIDAD · ESTRATEGIA · TECNOLOGÍA</p><h1>Contabilidad que<br/>impulsa <span>su<br/>negocio.</span></h1><p className="cph-hero-copy">Somos su aliado estratégico en contabilidad, gestión fiscal y tecnología empresarial. Ayudamos a las MIPYME hondureñas a organizar sus recursos, fortalecer sus controles y tomar mejores decisiones.</p><div className="cph-actions"><a href="#contacto" className="cph-button cph-button-light"><span className="cph-button-label">Solicitar diagnóstico</span> <ArrowUpRight size={18}/></a></div><p className="cph-hero-note">Comience por contarnos qué necesita resolver. Definiremos juntos el alcance de la asesoría.</p></div><div className="cph-layered cph-layered-hero"><FinancialIllustration/></div></div></section>
    <div className="cph-trust"><div className="cph-wrap cph-trust-grid">{[{icon:ShieldCheck,text:'Criterio profesional'},{icon:FileText,text:'Enfoque hondureño'},{icon:Layers3,text:'Tecnología aplicada'},{icon:BarChart3,text:'Visión empresarial'}].map(({icon:Icon,text})=><div key={text}><Icon size={21}/><span>{text}</span></div>)}</div></div>
    <section id="servicios" className="cph-section"><div className="cph-wrap"><p className="cph-kicker">NUESTRAS SOLUCIONES</p><div className="cph-section-title"><h2>Más que llevar su contabilidad.</h2><p>Cuatro áreas de trabajo conectadas por un mismo propósito: ordenar la información y fortalecer la gestión de su empresa.</p></div><div className="cph-services">{services.map((s,i)=>{const Icon=serviceIcons[i];return <article className="cph-service" key={s.number}><div className="cph-service-top"><Icon size={30} strokeWidth={1.5} aria-hidden="true"/><span>{["CONTABILIDAD","FISCALIDAD","GESTIÓN EMPRESARIAL","TECNOLOGÍA"][i]}</span></div><h3>{s.title}</h3><p className="cph-service-hook">{offers[i].hook}</p><p>{offers[i].benefit}</p><ul>{s.items.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><a className="cph-service-action" href={pages[i].path}><span className="cph-motion-label">{offers[i].cta}</span><ArrowUpRight size={16}/></a></article>;})}</div></div></section>
    <section id="metodologia" className="cph-section cph-method"><div className="cph-wrap">
      <p className="cph-kicker">NUESTRA METODOLOGÍA</p>
      <div className="cph-section-title"><h2>Del diagnóstico a la acción.</h2><p>No necesita llegar con todas las respuestas. Empezamos por identificar qué le está costando tiempo, dinero o control.</p></div>
      <ol className="cph-journey" aria-label="Etapas de nuestra metodología">{steps.map((s,i)=>{const Icon=[Search,ClipboardList,BarChart3][i];return <li className="cph-journey-step" key={s.n}><div className="cph-journey-rail" aria-hidden="true"><span className="cph-journey-number">{s.n}</span></div><div className="cph-journey-body"><Icon className="cph-journey-icon" size={29} strokeWidth={1.5} aria-hidden="true"/><h3>{s.title}</h3><p>{s.text}</p></div></li>})}</ol>
      <div className="cph-check-feature"><div><p className="cph-feature-kicker">CONTAPROH BUSINESS CHECK</p><h3>¿Cómo está su empresa hoy?</h3><p>Identifique sus prioridades en cinco áreas de gestión y descubra oportunidades de mejora antes de definir un plan de trabajo.</p><div className="cph-feature-meta"><span><Check size={15} aria-hidden="true"/> 10 preguntas</span><span><Check size={15} aria-hidden="true"/> Sin registro</span><span><Check size={15} aria-hidden="true"/> Resultados inmediatos</span></div></div><a href="herramientas/#business-check" className="cph-button cph-button-primary cph-feature-action"><span className="cph-button-label">Iniciar Business Check</span> <ArrowUpRight size={16}/></a></div>
    </div></section>
    <section id="tecnologia" className="cph-section cph-tech"><div className="cph-wrap cph-tech-grid"><div className="cph-layered cph-layered-tech"><div className="cph-tech-visual" aria-hidden="true"><Workflow size={64} strokeWidth={1}/><div>DATOS <span>→</span> PROCESOS <span>→</span> DECISIONES</div><div className="cph-tech-lines"><i/><i/><i/></div></div></div><div><p className="cph-kicker">TECNOLOGÍA EMPRESARIAL</p><h2>La contabilidad también evoluciona.</h2><p>¿Sigue copiando datos entre hojas, sistemas y reportes? Revisamos sus flujos de trabajo para identificar qué conviene automatizar y qué controles debe conservar.</p><div className="cph-erp"><strong>CONTAPROH ERP</strong><span>En desarrollo</span><p>Proyecto de plataforma empresarial. No disponible para contratación en esta etapa.</p></div><a className="cph-text-link" href="#contacto" onClick={()=>setSelectedService(services[3].title)}><span className="cph-motion-label">Evaluar mi automatización</span> <ArrowUpRight size={17}/></a><div className="cph-resource-links"><a href="tecnologia/erp/">Conocer el proyecto ERP</a><a href="recursos/">Centro de conocimiento</a><a href="herramientas/">Herramientas</a></div></div></div></section>

    <section id="nosotros" className="cph-section cph-about"><div className="cph-wrap">
      <div className="cph-about-grid">
        <div className="cph-about-copy">
          <p className="cph-kicker">QUIÉNES SOMOS</p>
          <h2>Conocimiento contable.<br/>Perspectiva empresarial.</h2>
          <p className="cph-about-highlight">Somos CONTAPROH, un equipo de Contadores Públicos y Asesores en Administración de Empresas, especializado en soluciones contables, fiscales, administrativas y tecnológicas para la MIPYME hondureña.</p>
          <p>Más que un proveedor, un aliado estratégico. Construimos relaciones profesionales a largo plazo, con atención personalizada y soluciones adaptadas a las necesidades de cada empresa.</p>
          <a className="cph-text-link cph-about-action" href="#contacto" onClick={()=>setSelectedService("Otro / necesito orientación")}><span className="cph-motion-label">Conocer cómo podemos ayudar</span><ArrowUpRight size={17}/></a>
        </div>
        <div className="cph-layered cph-layered-about"><div className="cph-about-identity" aria-hidden="true">
          <div className="cph-about-edition">IDENTIDAD CORPORATIVA <span>HONDURAS</span></div>
          <div className="cph-about-brand"><div className="cph-about-monogram">CPH</div><strong>CONTAPROH</strong><p>Contadores Profesionales de Honduras</p><i/></div>
          <div className="cph-about-signature">CONTABILIDAD <span>·</span> ESTRATEGIA <span>·</span> TECNOLOGÍA</div>
        </div>
      </div>
      </div>
      <div className="cph-about-purpose">
        <article><p className="cph-kicker">NUESTRA MISIÓN</p><h3>Fortalecer la gestión empresarial.</h3><p>Asesoramos a nuestros clientes y les brindamos herramientas para administrar sus recursos, cumplir sus obligaciones y aprovechar oportunidades de crecimiento.</p></article>
        <article><p className="cph-kicker">NUESTRA VISIÓN</p><h3>Ser una firma de referencia en Honduras.</h3><p>Contribuir al desarrollo y transformación de la micro, pequeña y mediana empresa mediante servicios profesionales y soluciones integrales de calidad.</p></article>
      </div>
      <div className="cph-about-principles"><p className="cph-kicker">NUESTROS VALORES</p><ul><li key="Integridad"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z M9 12l2 2 4-4"/></svg>Integridad</li><li key="Respeto"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg>Respeto</li><li key="Disciplina"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 3H5a2 2 0 0 0-2 2v16h18V5a2 2 0 0 0-2-2h-4 M9 2h6v4H9z M8 12l2 2 4-4 M8 17h8"/></svg>Disciplina</li><li key="Trabajo en equipo"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M22 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8"/></svg>Trabajo en equipo</li><li key="Excelencia"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3 1.2-6.9-5-4.9 6.9-1L12 2Z"/></svg>Excelencia</li></ul></div>
      <div className="cph-about-values" aria-label="Nuestro enfoque profesional">
        <article><ShieldCheck size={27} strokeWidth={1.5} aria-hidden="true"/><div><h3>Criterio profesional</h3><p>Información ordenada y análisis para decidir con fundamento.</p></div></article>
        <article><FileText size={27} strokeWidth={1.5} aria-hidden="true"/><div><h3>Enfoque hondureño</h3><p>Gestión contable y fiscal según las necesidades de su empresa.</p></div></article>
        <article><Workflow size={27} strokeWidth={1.5} aria-hidden="true"/><div><h3>Innovación aplicada</h3><p>Tecnología al servicio de procesos más eficientes y controlados.</p></div></article>
      </div>
    </div></section>
    <FAQ/>
    <Contact selectedService={selectedService} setSelectedService={setSelectedService}/>
  </main><footer className="cph-footer"><div className="cph-wrap"><div className="cph-footer-main"><Brand/><div>{nav.map(n=><a href={'#'+n.id} key={n.id}>{n.label}</a>)}<a href="recursos/">Recursos</a><a href="herramientas/">Herramientas</a><a href="#preguntas-frecuentes">Preguntas frecuentes</a><a href="#contacto">Contacto</a></div></div><div className="cph-footer-bottom"><span>© {new Date().getFullYear()} CONTAPROH · Honduras</span><a className="cph-back-top" href="#inicio">Volver al inicio <span className="cph-top-arrow" aria-hidden="true">↑</span></a></div></div></footer></div>;
}