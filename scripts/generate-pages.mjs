import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {join} from 'node:path';
const entry=(await readdir('.ssg')).find(x=>/^entry-server\.(m?js)$/.test(x)); if(!entry)throw new Error('SSR entry missing'); const {renderHome,renderPages}=await import('../.ssg/'+entry);
const docs='docs',origin='https://contaproh.com/';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
let home=await readFile(join(docs,'index.html'),'utf8');
const css=home.match(/<link rel="stylesheet"[^>]+href="([^"]+)"/)?.[1];
if(!css)throw new Error('No CSS in build');
if(!home.includes('<div id="root"></div>'))throw new Error('Home root missing');
home=home.replace('<div id="root"></div>','<div id="root">'+renderHome()+'</div>');
await writeFile(join(docs,'index.html'),home,'utf8');
const pages=renderPages();
for(const p of pages){
 const dir=join(docs,p.path),base='../'.repeat(p.path.split('/').filter(Boolean).length);
 await mkdir(dir,{recursive:true});
 const url=origin+p.path;
 const html='<!doctype html>\n<html lang="es"><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(p.title)+'</title><meta name="description" content="'+escape(p.description)+'"><meta name="robots" content="index, follow"><link rel="canonical" href="'+url+'"><meta property="og:type" content="website"><meta property="og:locale" content="es_HN"><meta property="og:site_name" content="CONTAPROH"><meta property="og:title" content="'+escape(p.title)+'"><meta property="og:description" content="'+escape(p.description)+'"><meta property="og:url" content="'+url+'"><link rel="icon" type="image/svg+xml" href="'+base+'favicon.svg"><link rel="stylesheet" href="'+base+css.replace(/^\.\//,'')+'"></head><body>'+p.html+(p.path==='herramientas/'?'<script type="module" src="'+base+'tools/interface.mjs"></script>':p.path==='recursos/'?'<script type="module" src="'+base+'insights/interface.mjs"></script>':'')+'<script src="'+base+'contact/interface.js" defer></script><script type="module" src="'+base+'motion/interface.mjs?v=2"></script></body></html>';
 await writeFile(join(dir,'index.html'),html,'utf8');
}
await mkdir(join(docs,'plantillas'),{recursive:true});
await writeFile(join(docs,'plantillas','seguimiento-documental.csv'),'\ufeffTarea o documento;Periodo;Responsable;Fecha objetivo;Estado;Referencia de evidencia\r\n;;;;;\r\n','utf8');
await writeFile(join(docs,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['',...pages.map(p=>p.path)].map(p=>'  <url><loc>'+origin+p+'</loc></url>').join('\n')+'\n</urlset>\n');
await writeFile(join(docs,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+origin+'sitemap.xml\n');
await writeFile(join(docs,'.nojekyll'),'');
console.log('SSG: '+(pages.length+1)+' HTML pages generated, including prerendered homepage.');
