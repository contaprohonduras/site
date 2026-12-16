const root=document.querySelector('.cph-insights');
if(root){
 const buttons=[...root.querySelectorAll('.cph-insights-filters button')];
 const cards=[...root.querySelectorAll('.cph-insights-card')];
 const status=root.querySelector('.cph-insights-count');
 function filter(category){
  let count=0;
  for(const card of cards){card.hidden=category!=='Todos'&&card.dataset.category!==category;if(!card.hidden)count++}
  for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.category===category));
  status.textContent=count+' '+(count===1?'guía':'guías')+' · Contenido orientativo';
 }
 for(const button of buttons){button.addEventListener('click',()=>filter(button.dataset.category));button.disabled=false}
}
