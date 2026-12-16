import {isv,profit,money} from './calculations.mjs';
const get=(data,key)=>String(data.get(key)??'');
function render(output,result,error){
 output.replaceChildren();
 if(error){output.textContent=error;output.dataset.error='true';return;}
 delete output.dataset.error;
 const dl=document.createElement('dl');
 for(const [key,value] of result.rows){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=key;dd.textContent=value;dl.append(dt,dd);}
 output.append(dl);
 if(result.chart){
  const chart=document.createElement('div');chart.className='cph-result-visual';
  const title=document.createElement('strong');title.textContent=result.chart.title;chart.append(title);
  for(const [i,bar] of result.chart.bars.entries()){
   const track=document.createElement('div');track.className='cph-result-track';track.dataset.tone=bar.tone;
   const label=document.createElement('label'),name=document.createElement('span'),value=document.createElement('span'),meter=document.createElement('progress');
   meter.id=output.id+'-visual-'+i;label.htmlFor=meter.id;name.textContent=bar.name;value.textContent=money(bar.amount);label.append(name,value);
   meter.max=100;meter.value=result.chart.max===0n?0:Number(bar.amount*10000n/result.chart.max)/100;meter.setAttribute('aria-label',bar.name+' en relación con '+result.chart.reference);meter.setAttribute('aria-valuetext',money(bar.amount));
   track.append(label,meter);chart.append(track);
  }
  output.append(chart);
 }
}
function bind(id,outputId,fn){
 const form=document.getElementById(id),output=document.getElementById(outputId);
 if(!form||!output)return;
 const fields=form.querySelector('fieldset');
 if(fields)fields.disabled=false;
 form.addEventListener('input',()=>{output.textContent='Datos modificados. Pulse calcular para actualizar.';delete output.dataset.error;});
 form.addEventListener('submit',e=>{e.preventDefault();try{render(output,fn(new FormData(form)));}catch(err){render(output,[],err instanceof Error?err.message:'No fue posible calcular.');}});
}
bind('isv-form','isv-output',d=>{const r=isv(get(d,'amount'),get(d,'rate'),get(d,'mode'));return {rows:[['Base gravada',money(r.base)],['ISV',money(r.tax)],['Total',money(r.total)]],chart:{title:'Composición del total facturado',reference:'el total',max:r.total,bars:[{name:'Base gravada',amount:r.base,tone:'base'},{name:'ISV',amount:r.tax,tone:'cost'}]}}});
bind('profit-form','profit-output',d=>{const r=profit(get(d,'price'),get(d,'cost'),get(d,'fixed'),get(d,'qty'));return {rows:[['Ventas estimadas',money(r.revenue)],['Costo variable total',money(r.variable)],['Contribución por unidad',money(r.contribution)],['Margen de contribución',r.margin.toFixed(2)+'%'],['Resultado operativo estimado',money(r.operating)],['Punto de equilibrio',r.breakEven===null?'Sin umbral viable con contribución no positiva':r.breakEven.toLocaleString('en-US')+' unidades']],chart:{title:'Comparación de ventas y costos totales',reference:'el mayor importe',max:r.revenue>r.revenue-r.operating?r.revenue:r.revenue-r.operating,bars:[{name:'Ventas',amount:r.revenue,tone:'base'},{name:'Costos totales',amount:r.revenue-r.operating,tone:'cost'}]}}});

import {initBusinessCheck} from './business-check.mjs';
initBusinessCheck();

// R10.8: only the explicit display preference is stored, never financial inputs.
const labThemeRoot=document.querySelector('.cph-lab');
const labThemeButton=document.getElementById('lab-theme-toggle');
if(labThemeRoot&&labThemeButton){
 const preferenceKey='contaproh.lab.theme.v1';
 const setLabTheme=(dark,persist=false)=>{
  labThemeRoot.dataset.theme=dark?'dark':'light';
  labThemeButton.setAttribute('aria-pressed',String(dark));
  if(persist){try{localStorage.setItem(preferenceKey,dark?'dark':'light');}catch{/* usable without storage */}}
 };
 let savedTheme=null;
 try{savedTheme=localStorage.getItem(preferenceKey);}catch{/* default to light */}
 setLabTheme(savedTheme==='dark');
 labThemeButton.hidden=false;
 labThemeButton.addEventListener('click',()=>setLabTheme(labThemeRoot.dataset.theme!=='dark',true));
}

import {initFiscalCalendar} from './fiscal-calendar.mjs';
initFiscalCalendar();
