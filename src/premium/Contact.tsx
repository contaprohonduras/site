import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, Phone, Mail } from 'lucide-react';
import { contact, services, whatsappLink } from './content';
export default function Contact({selectedService, setSelectedService}: {selectedService:string;setSelectedService?:(value:string)=>void}) {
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
  return <section id="contacto" className="cph-contact cph-section"><div className="cph-wrap cph-contact-grid"><div><p className="cph-kicker">CONVERSEMOS</p><h2>El siguiente paso empieza con una conversación.</h2><p>No necesita tener toda su documentación lista para iniciar una conversación. Cuéntenos su necesidad principal y revisaremos las alternativas y el alcance del servicio.</p><a className="cph-contact-link" href={'tel:'+contact.phone.replace(/[^+\d]/g,'')}><Phone size={18}/><span className="cph-motion-label">{contact.phone}</span></a><a className="cph-contact-link" href={'mailto:'+contact.email}><Mail size={18}/><span className="cph-motion-label">{contact.email}</span></a><p className="cph-location">{contact.city}</p></div><div className="cph-layered cph-layered-form"><form className="cph-form" onSubmit={submit}><fieldset className="cph-contact-fields" disabled={!ready}><label htmlFor="cph-name">Nombre</label><input id="cph-name" name="nombre" autoComplete="name" required maxLength={100}/><label htmlFor="cph-service">Servicio de interés</label><select id="cph-service" name="servicio" defaultValue={setSelectedService?undefined:selectedService} value={setSelectedService?selectedService:undefined} onChange={e=>setSelectedService?.(e.target.value)}>{services.map(s=><option key={s.number}>{s.title}</option>)}<option>Otro / necesito orientación</option></select><label htmlFor="cph-message">¿Cómo podemos ayudarle?</label><textarea id="cph-message" name="mensaje" rows={4} required maxLength={800}/><p className="cph-privacy">Al continuar, su nombre, servicio y consulta se incorporarán a un enlace de WhatsApp, un servicio externo de Meta. Revise el mensaje antes de enviarlo. Evite incluir datos fiscales, bancarios o documentos confidenciales. CONTAPROH no recibe la consulta hasta que usted la envía en WhatsApp.</p><button className="cph-button cph-button-primary" type="submit"><span className="cph-button-label">Continuar en WhatsApp</span> <ArrowUpRight size={18}/></button><p className="cph-form-status" role="status">{notice}</p></fieldset><noscript><p>Para usar este formulario, habilite JavaScript. También puede contactar por teléfono o correo mediante los enlaces de esta sección.</p></noscript></form></div></div></section>;
}
