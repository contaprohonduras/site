(function(){
 const form=document.querySelector('#contacto .cph-form'); if(!form)return;
 const fields=form.querySelector('fieldset'),status=form.querySelector('[role=status]');
 form.addEventListener('submit',function(e){
 e.preventDefault();
 const d=new FormData(form),name=String(d.get('nombre')||'').trim(),message=String(d.get('mensaje')||'').trim();
 if(!name||!message){status.textContent='Escriba su nombre y una breve consulta.';return;}
 const text=['Hola, equipo de CONTAPROH.','Me gustar\u00eda recibir informaci\u00f3n sobre sus servicios.','','*Nombre:* '+name,'*Servicio de inter\u00e9s:* '+String(d.get('servicio')),'','*Consulta:*',message,'','Gracias por su atenci\u00f3n.'].join('\n');
 const a=document.createElement('a');a.href='https://wa.me/50498212291?text='+encodeURIComponent(text);a.target='_blank';a.rel='noopener noreferrer';a.click();
 status.textContent='Complete el env\u00edo en WhatsApp. Sus datos permanecen aqu\u00ed por si necesita volver a intentarlo.';
 });
 fields.disabled=false;
})();