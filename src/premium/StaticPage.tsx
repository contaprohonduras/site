import { Calculator, FileText, ShieldCheck, Workflow, Check } from 'lucide-react';
import { pages } from './pages';
import BusinessLab from './BusinessLab';
import Insights from './Insights';
import ERPShowcase from './ERPShowcase';
import type { SitePage } from './pages';
import { contact, services } from './content';
import Contact from './Contact';
import { offers } from './conversion';

export default function StaticPage({page}:{page:SitePage}){
 const base='../'.repeat(page.path.split('/').filter(Boolean).length);
 const link=(path:string)=>base+path;
 const offer=offers[pages.indexOf(page)];
 const query='#contacto'; const PanelIcon=({ '01':Calculator,'02':FileText,'03':ShieldCheck,'04':Workflow } as const)[page.service as '01'|'02'|'03'|'04'] ?? ShieldCheck;
 return <div className="cph-site cph-detail" id="inicio">
 <a className="cph-skip" href="#contenido">Saltar al contenido</a>
 <header className="cph-header"><div className="cph-wrap cph-nav">
 <a className="cph-brand" href={base} aria-label="CONTAPROH, inicio"><span className="cph-mark" aria-hidden="true">CPH</span><span><strong>CONTAPROH</strong><small>Contadores Profesionales de Honduras</small></span></a>
 <nav aria-label="Principal" className="cph-detail-nav"><a href={base+'#servicios'}>Servicios</a><a href={base+'#tecnologia'}>Tecnología</a><a href={link('recursos/')}>Recursos</a><a className="cph-button cph-button-primary" href={query}><span className="cph-button-label">Hablemos</span> ↗</a></nav>
 </div></header>
 <main id="contenido">
 {page.path==='recursos/'?<Insights base={base} query={query}/>:page.path==='herramientas/'?<BusinessLab base={base} query={query}/>:page.path==='tecnologia/erp/'?<ERPShowcase base={base} query={query}/>:<>
 <section className="cph-detail-hero"><div className="cph-wrap">
 <nav className="cph-crumb" aria-label="Ruta de navegación"><a href={base}>Inicio</a><span aria-hidden="true">/</span><span>{page.section}</span><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span></nav>
 <div className="cph-service-hero-grid"><div><p className="cph-kicker cph-kicker-light">{page.section.toUpperCase()} / CONTAPROH</p><h1>{page.title}</h1><p className="cph-detail-lead">{offer.hook}</p><p className="cph-detail-benefit">{offer.benefit}</p>
 <div className="cph-actions"><a className="cph-button cph-button-light" href={query}><span className="cph-button-label">{offer.cta}</span> ↗</a><a className="cph-button cph-button-outline" href="#alcance"><span className="cph-button-label">Conocer el alcance ↓</span></a></div>
 </div><div className="cph-layered cph-layered-secondary"><aside className="cph-service-hero-panel"><PanelIcon size={36} strokeWidth={1.5} aria-hidden="true"/><p className="cph-kicker">CONTAPROH / {page.section.toUpperCase()}</p><strong>{page.title}</strong><ul>{page.scope.map(item=><li key={item}><Check size={17} strokeWidth={1.5} aria-hidden="true"/>{item}</li>)}</ul></aside></div></div></div></section>
 <section className="cph-section" id="alcance"><div className="cph-wrap">
 <div className="cph-detail-grid">{[{n:'01',title:'Áreas de trabajo',items:page.scope},{n:'02',title:'Resultados esperados',items:page.deliverables},{n:'03',title:'Información de partida',items:page.inputs}].map(c=><article className="cph-detail-card" key={c.n}><span>{c.n}</span><h2>{c.title}</h2><ul>{c.items.map(x=><li key={x}>{x}</li>)}</ul></article>)}</div>
 <p className="cph-detail-note">El alcance, los entregables y las condiciones de cada servicio se definen de acuerdo con las necesidades de su empresa. No envíe información confidencial por formularios públicos.</p>
 </div></section>

 <section className="cph-section cph-method"><div className="cph-wrap"><p className="cph-kicker">EXPLORE CONTAPROH</p><h2>Soluciones relacionadas</h2><div className="cph-related">{pages.filter(p=>p.path!==page.path).map(p=><a key={p.path} href={link(p.path)}><span>{p.section}</span><strong>{p.title}</strong><span aria-hidden="true">↗</span></a>)}</div></div></section>
 <section className="cph-section cph-contact"><div className="cph-wrap cph-detail-cta"><div><p className="cph-kicker">CONVERSEMOS</p><h2>{offer.hook}</h2><p>{offer.benefit} Revisemos su caso antes de definir el alcance.</p></div><a className="cph-button cph-button-light" href={query}><span className="cph-button-label">{offer.cta}</span> ↗</a></div></section>
 </>}
 <Contact selectedService={services.find(s=>s.number===page.service)?.title ?? services[0].title}/>
</main>
 <footer className="cph-footer"><div className="cph-wrap"><div className="cph-footer-main"><strong>CONTAPROH</strong><div><a href={base}>Inicio</a><a href={link('recursos/')}>Recursos</a><a href={link('herramientas/')}>Herramientas</a><a href={'mailto:'+contact.email}>{contact.email}</a></div></div><div className="cph-footer-bottom"><span>Contadores Profesionales de Honduras · {contact.city}</span><a className="cph-back-top" href="#inicio">Volver al inicio <span className="cph-top-arrow" aria-hidden="true">↑</span></a></div></div></footer>
 </div>;
}
