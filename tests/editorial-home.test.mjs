import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {renderPage} from '../apps/lmr/pages.mjs';

const load=async name=>JSON.parse(await readFile(new URL('../content/lmr/'+name+'.json',import.meta.url),'utf8'));
const [site,copy,services,projects,projectUi]=await Promise.all(['site','textos','servicios','proyectos','proyectos-ui'].map(load));
const images=new Proxy({},{get:()=>[{file:'example.webp',width:300,height:200}]});
const home=active=>renderPage({site,copy,services:active,projects,projectUi,images,href:path=>'/'+path},{slug:''});

test('Inicio mantiene solo destinos activos al retirar destacados y enlaces de especialidad',()=>{
  for(const service of services){
    const active=services.filter(s=>s.id!==service.id);
    const html=home(active);
    assert.equal((html.match(/class="service-row"/g)||[]).length,Math.min(4,active.length));
    for(const [,id] of html.matchAll(/href="\/servicios\/#([^"]+)"/g))assert.ok(active.some(item=>item.id===id),id);
  }
  const chosen=services.slice(-2).map(s=>({...s,featured:true}));
  const html=home(chosen);
  assert.equal((html.match(/class="service-row"/g)||[]).length,chosen.length);
  for(const project of projects.filter(p=>!p.previewOnly))assert.ok(html.includes('/referencias/#'+project.id));
  const featured=services.map((s,i)=>({...s,featured:i===services.length-1}));
  assert.ok(home(featured).match(/class="service-row"[^>]*href="([^"]+)"/)[1].endsWith('#'+featured.at(-1).id));
});
