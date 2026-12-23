// uso: node shot.js prefijo cssfile|- 
const {chromium}=require('playwright');const fs=require('fs');
const [,,pref,css]=process.argv;const base='http://127.0.0.1:4599/index.html';
const casos=[['esc',1440,810,1],['mov',390,844,2]];
const only=(process.env.ONLY||'').split(',').filter(Boolean);
(async()=>{const b=await chromium.launch();
for(const [n,w,h,dpr] of casos)for(const pal of ['crema','oscuro'])for(const esc of ['noche','manana','trigal']){
 if(pal=='oscuro'&&esc!='noche')continue; if(n=='mov'&&esc=='trigal')continue;
 const hora=esc=='noche'?'21:20':esc=='manana'?'09:20':'13:20';
 const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,serviceWorkers:'block',locale:'es-ES'});
 const p=await c.newPage();await p.clock.install({time:new Date('2026-12-23T'+hora+':00')});
 await p.addInitScript(pal=>{localStorage.setItem('pace.state.v2',JSON.stringify({firstSeen:Date.now()-9e8,onboardingDone:true,onboarded:true,palette:pal,lang:'es'}))},pal);
 await p.goto(base);await p.clock.runFor(1500);
 if(css&&css!='-')await p.addStyleTag({content:fs.readFileSync(css,'utf8')});
 await p.evaluate(e=>document.documentElement.setAttribute('data-pace-escena',e),esc);
 const T=[['m1',1],['m12',11.5],['m23',11]];
 const s=async t=>{const id=[n,pal,esc,t].join('-');if(only.length&&!only.includes(id))return;await p.evaluate(e=>document.documentElement.setAttribute('data-pace-escena',e),esc);await p.waitForTimeout(1900);await p.screenshot({path:`/tmp/h/${pref}-${id}.png`})};
 await s('reposo');
 try{await p.locator('[data-pace-cta]').first().click({timeout:3000});}catch(e){console.log('cta',e.message.slice(0,200))}
 await p.clock.runFor(1500);
 for(const [t,m] of T){await p.clock.fastForward(m*60000);await p.clock.runFor(1500);await s(t)}
 await c.close()}
await b.close()})();
