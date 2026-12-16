export const contact = { phone: '+504 9821-2291', email: 'info.contaproh@gmail.com', city: 'San Pedro Sula, Honduras', whatsapp: 'https://wa.me/50498212291' } as const;
export const whatsappLink = (message: string) => contact.whatsapp + '?text=' + encodeURIComponent(message);
export const services = [
  { number:'01', title:'Contabilidad financiera', text:'Información contable ordenada para comprender la situación de su negocio.', items:['Registros y conciliaciones','Estados financieros','Análisis de costos y rentabilidad'] },
  { number:'02', title:'Gestión fiscal', text:'Acompañamiento para gestionar sus obligaciones tributarias con criterio profesional.', items:['Declaraciones y obligaciones','Gestión ante el SAR','Planificación y revisión fiscal'] },
  { number:'03', title:'Consultoría empresarial', text:'Identificamos oportunidades de mejora en los procesos y controles de su empresa.', items:['Control interno','Presupuestos y gestión','Optimización de procesos'] },
  { number:'04', title:'Tecnología y automatización', text:'Conectamos la gestión contable con herramientas que reducen trabajo operativo.', items:['Implementación de sistemas','Excel empresarial','Análisis y visualización de datos'] }
] as const;
export const steps = [
  {n:'01', title:'Comprender', text:'Conocemos su operación, necesidades y riesgos prioritarios.'},
  {n:'02', title:'Estructurar', text:'Definimos un alcance de trabajo y un plan ajustado a su empresa.'},
  {n:'03', title:'Implementar', text:'Organizamos procesos, información y herramientas con seguimiento.'}
] as const;