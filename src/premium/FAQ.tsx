import {Plus,Minus,ArrowUpRight} from 'lucide-react';

const questions = [
 {question:'¿Qué servicios ofrece CONTAPROH?',answer:'Contabilidad financiera, gestión fiscal, consultoría empresarial y tecnología y automatización. Definimos el alcance según las necesidades y los procesos de su empresa.'},
 {question:'¿Puedo solicitar asesoría si mi contabilidad está atrasada?',answer:'Puede plantearnos su situación actual. La revisión inicial permite identificar documentos pendientes, riesgos y prioridades para definir el alcance de trabajo.'},
 {question:'¿Cómo se determinan los honorarios?',answer:'La propuesta se define de acuerdo con el alcance, las necesidades y las condiciones del servicio. Puede solicitar una revisión de su caso antes de contratar.'},
 {question:'¿Pueden ayudarme a automatizar procesos en Excel?',answer:'La tecnología y automatización forman parte de nuestros servicios. Podemos evaluar sus registros, conciliaciones y reportes para identificar oportunidades de mejora sin perder controles ni trazabilidad.'},
 {question:'¿CONTAPROH ERP está disponible para contratación?',answer:'CONTAPROH ERP es un proyecto de plataforma empresarial en desarrollo. Actualmente no está disponible para contratación. Puede compartir sus necesidades para orientar la evolución del proyecto.'},
 {question:'¿Qué información debo compartir para comenzar?',answer:'Indique el servicio que le interesa y describa brevemente su necesidad. No envíe información confidencial mediante formularios públicos. La documentación necesaria se define según el alcance de la revisión.'}
] as const;

export default function FAQ(){
 return <section id="preguntas-frecuentes" className="cph-section cph-faq" aria-labelledby="cph-faq-title"><div className="cph-wrap cph-faq-grid">
  <div className="cph-faq-intro"><p className="cph-kicker">PREGUNTAS FRECUENTES</p><h2 id="cph-faq-title">Claridad antes de decidir.</h2><p>Resolvemos las consultas habituales sobre nuestros servicios, tecnología y el proceso de atención.</p><a className="cph-text-link cph-faq-contact" href="#contacto"><span className="cph-motion-label">¿Tiene otra consulta? Hablemos</span><ArrowUpRight size={17} aria-hidden="true"/></a></div>
  <div className="cph-faq-list">{questions.map(({question,answer})=><details className="cph-faq-item" key={question}><summary><span>{question}</span><span className="cph-faq-indicator" aria-hidden="true"><Plus className="cph-faq-plus" size={19} strokeWidth={1.7}/><Minus className="cph-faq-minus" size={19} strokeWidth={1.7}/></span></summary><div className="cph-faq-answer"><p>{answer}</p></div></details>)}</div>
 </div></section>;
}
