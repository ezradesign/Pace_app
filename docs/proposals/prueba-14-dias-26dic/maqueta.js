/* Maqueta: abre la app de verdad y cambia el contenido de sus hojas. No toca app/. */
const {chromium}=require('playwright');const fs=require('fs');
const OUT='/tmp/m/';fs.mkdirSync(OUT,{recursive:true});
const D="font-family:var(--font-display);font-style:italic;";
const META="font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3)";
const barras=[['L',.6],['M',1],['X',.8],['J',1],['V',.6]].map(([l,v])=>`<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;width:16px"><b style="width:13px;height:${Math.round(6+v*32)}px;border-radius:4px 4px 2px 2px;background:var(--focus);opacity:${.35+v*.45}"></b><span style="font-size:9px;letter-spacing:.12em;color:var(--ink-3)">${l}</span></div>`).join('');
const punto=c=>`<i style="width:8px;height:8px;border-radius:50%;border:1.5px solid ${c};display:block;margin-top:5px;box-sizing:border-box"></i>`;
const cambio=(c,t)=>`<div style="display:grid;grid-template-columns:10px minmax(0,1fr);gap:9px;font-size:13px;line-height:1.4;color:var(--ink-2)">${punto(c)}<span>${t}</span></div>`;
const R=t=>`<em style="${D}font-size:15px;color:var(--ink)">${t}</em>`;
const carta=`<div style="background:var(--paper-2);border:1px solid var(--line);border-radius:var(--r-md);padding:14px 16px;margin:0 0 14px;display:flex;flex-direction:column;gap:10px">
<div style="display:flex;justify-content:space-between;align-items:baseline"><span style="${META}">Lunes · tu semana</span><span style="${D}font-size:14px;color:var(--ink-3)">Una carta de ejemplo</span></div>
<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px"><div><div style="${META};margin-bottom:3px">Te ayudó</div><div style="${D}font-size:21px;line-height:1.15;color:var(--ink)">Cuello suave</div><div style="font-size:12.5px;color:var(--ink-3);margin-top:3px">20 de 25 pausas hechas</div></div><div aria-hidden="true" style="display:flex;align-items:flex-end;gap:3px">${barras}</div></div>
<div style="border-top:1px solid var(--line);padding-top:10px;display:flex;flex-direction:column;gap:6px"><div style="${META}">Esta semana</div>${cambio('var(--extra)','La pausa de las 15:45, que saltaste tres días, pasa a ser de 2 minutos.')}${cambio('var(--move)',R('Gemelos bajo la mesa')+', que cambiaste cuatro veces, descansa un mes.')}</div></div>`;
const H=t=>`<h2 style="${D}font-size:28px;font-weight:500;line-height:1.15;margin:12px 36px 6px 0;color:var(--ink)">${t}</h2>`;
const P=(t,s='')=>`<p style="font-size:14px;line-height:1.5;color:var(--ink-2);margin:0 0 14px;${s}">${t}</p>`;
const V=(t)=>`<p style="${D}font-size:18px;color:var(--ink);margin:0 0 14px">${t}</p>`;
const btn=(t,sec)=>`<button style="flex:1 1 160px;min-height:46px;border-radius:var(--r-pill);font-family:var(--font-ui);font-size:14px;letter-spacing:.04em;cursor:pointer;${sec?'background:transparent;color:var(--ink-2);border:1px solid var(--line-2)':'background:var(--focus-cta,var(--focus));color:#fffdf5;border:0'}">${t}</button>`;
const par=(...b)=>`<div style="display:flex;flex-wrap:wrap;gap:10px">${b.join('')}</div>`;
const link=t=>`<div style="${D}font-size:16px;color:var(--premium-deep);text-align:center;margin-top:14px">${t}</div>`;
const fila=(a,b)=>`<li style="display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px dashed var(--line)"><span>${a}</span><span style="color:var(--ink-3);font-size:13px;text-align:right">${b}</span></li>`;
const lista=f=>`<ul style="list-style:none;padding:0;margin:0 0 16px;font-size:14px;color:var(--ink-2)">${f.join('')}</ul>`;
const dato=(n,t)=>`<div style="flex:1;text-align:center;padding:10px 4px"><div style="${D}font-size:30px;line-height:1;color:var(--ink)">${n}</div><div style="font-size:11.5px;color:var(--ink-3);margin-top:5px;line-height:1.3">${t}</div></div>`;
const PRECIO=V('Un solo pago de 9,99 €, para siempre.');
const HOJAS={
 'invita-A':H('PACE aprende tu semana')+P('Y la ajusta cada lunes, con una carta que te cuenta qué cambia y por qué.')+carta+P('También trae tu mes y tu año, tus propias rutinas y 18 rutinas más profundas.','font-size:13px')+PRECIO+par(btn('Comprar, 9,99 €'),btn('Ahora no',1))+link('Tengo un código'),
 'invita-B':H('PACE aprende tu semana')+P('Y la ajusta cada lunes.')+lista([fila('La carta del lunes','qué cambia y por qué'),fila('Pausas distintas cada día','sin elegirlas'),fila('Tu mes, tu año y qué te ayuda','estadísticas'),fila('Tus propias rutinas','con los ejercicios de PACE'),fila('18 rutinas más profundas','Respira, Mueve, Estira')])+link('Ver una carta de ejemplo ›').replace('margin-top:14px','margin:0 0 16px')+PRECIO+par(btn('Comprar, 9,99 €'),btn('Ahora no',1))+link('Tengo un código'),
 'fin':H('Tus 14 días con PACE completo')+P('Acaban hoy. Esto es lo que ha pasado:')+`<div style="display:flex;background:var(--paper-2);border:1px solid var(--line);border-radius:var(--r-md);margin-bottom:14px">${dato(38,'pausas hechas')}${dato(9,'días con PACE')}${dato(2,'cambios en tu semana')}</div>`+lista([fila('Lo que más te ayudó',R('Cuello suave')),fila('Tu hora de Foco','entre las 9 y las 11'),fila('Lo que PACE cambió','la pausa de las 15:45, más corta')])+P('Si sigues, PACE continúa aprendiendo de tus semanas. Si no, lo gratis sigue gratis y tus datos se quedan contigo.','font-size:13px')+PRECIO+par(btn('Comprar, 9,99 €'),btn('Seguir gratis',1)),
 'fin-poco':H('Tus 14 días con PACE completo')+P('Acaban hoy. Has hecho 3 pausas: aún es pronto para que PACE te conozca.')+P('Lo gratis sigue gratis: el Foco, tu jornada, el agua y 35 rutinas. Lo que lleva candado es de PACE completo.')+PRECIO+par(btn('Seguir gratis'),btn('Comprar, 9,99 €',1)),
};
const TARJ={A:['Tienes PACE completo 14 días','Empiezan hoy, sin tarjeta y sin hacer nada. PACE irá aprendiendo tu semana. Después, lo gratis sigue gratis.','Entendido','Ver qué incluye'],
 B:['¿Pruebas PACE completo 14 días?','Sin tarjeta. PACE irá aprendiendo tu semana. Después, lo gratis sigue gratis.','Ahora no','Empezar mis 14 días']};
(async()=>{const b=await chromium.launch();
await Promise.all([['pc',{width:1280,height:800}],['mv',{width:360,height:740}]].map(async([n,vp])=>{
 const c=await b.newContext({viewport:vp,serviceWorkers:'block',locale:'es-ES',timezoneId:'Europe/Madrid',deviceScaleFactor:2});const p=await c.newPage();
 await p.addInitScript(()=>{const t=setInterval(()=>{if(window.PACE_TIENDA_WEB){PACE_TIENDA_WEB.enlaces={vida:'/x',mes:null};clearInterval(t)}},1)});
 await p.clock.setFixedTime(new Date('2026-12-28T09:10:00+01:00'));
 await p.goto('http://localhost:8130/index.html?go=1');await p.waitForTimeout(3000);
 for(let i=0;i<2;i++){const x=p.locator('[role=dialog] [data-pace-cta]');if(await x.count())await x.first().click().catch(()=>{});await p.waitForTimeout(900)}
 await p.getByText('Saltar la visita').click().catch(()=>{});await p.waitForTimeout(500);
 for(const k of Object.keys(HOJAS)){
  await p.evaluate(()=>paceAbrirPremium({}));await p.locator('[data-pace-premium-hoja]').waitFor();
  await p.evaluate(h=>{const d=document.querySelector('[data-pace-premium-hoja]');const s=d.firstElementChild.cloneNode(true);s.textContent='PACE completo';d.innerHTML='';d.appendChild(s);d.insertAdjacentHTML('beforeend',h)},HOJAS[k]);
  await p.waitForTimeout(700);
  console.log(n,k,await p.evaluate(()=>{const e=document.querySelector('[data-pace-modal-card]');const r=e.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),innerHeight,e.scrollHeight>e.clientHeight+1?'SCROLL':'cabe',e.scrollWidth>e.clientWidth+1?'ANCHO':'']}));
  await p.screenshot({path:OUT+n+'-'+k+'.png'});
  await p.keyboard.press('Escape');await p.waitForTimeout(500)}
 if(n==='pc'){await p.getByText('Jornada entera').first().click();await p.waitForTimeout(2000);await p.screenshot({path:OUT+'lunes-hoy.png'});
  await p.evaluate(()=>{const l=document.querySelector('.pace-rt-lunes');const t=document.querySelector('.pace-rt-cab .pace-rt-titulo');l.style.cssText='display:block;contain:none;margin:4px 0 0;text-align:left;';t.appendChild(l)});await p.waitForTimeout(300);await p.screenshot({path:OUT+'lunes-despues.png'})}
 await c.close()}));
/* La tarjeta tras la primera pausa, en su sitio de verdad. */
if(process.argv[2]!=='sin')await Promise.all([['pc',{width:1280,height:800}],['mv',{width:360,height:740}]].map(async([n,vp])=>{
 const c=await b.newContext({viewport:vp,serviceWorkers:'block',locale:'es-ES',deviceScaleFactor:2});const p=await c.newPage();
 await p.addInitScript(()=>{const t=setInterval(()=>{if(window.PACE_TIENDA_WEB){PACE_TIENDA_WEB.enlaces={vida:'/x',mes:null};clearInterval(t)}},1)});
 await p.clock.install({time:new Date('2026-12-28T11:00:00')});
 await p.goto('http://localhost:8130/index.html?go=1');await p.clock.runFor(4000);
 for(let i=0;i<2;i++){const x=p.locator('[role=dialog] [data-pace-cta]');if(await x.count())await x.first().click().catch(()=>{});await p.clock.runFor(1500)}
 await p.getByText('Saltar la visita').click().catch(()=>{});await p.clock.runFor(800);
 await require('./pausa.js')(p);
 const t=p.locator('[data-pace-premium-tras-pausa]');
 if(!await t.count()){console.log(n,'sin tarjeta');await p.screenshot({path:OUT+n+'-fallo.png'});await c.close();return}
 for(const k of ['A','B']){await t.evaluate((e,x)=>{e.children[0].textContent=x[0];e.children[1].textContent=x[1];const b=e.querySelectorAll('button');b[0].textContent=x[2];b[1].textContent=x[3]},TARJ[k]);await t.scrollIntoViewIfNeeded();await p.clock.runFor(600);await p.screenshot({path:OUT+n+'-inicio-'+k+'.png'})}
 await c.close()}));
await b.close()})();
