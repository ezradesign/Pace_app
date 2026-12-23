const {chromium}=require('playwright');const O=process.argv[2];
const u=f=>'data:image/png;base64,'+require('fs').readFileSync('/tmp/h/'+f+'.png').toString('base64');
const fig=(f,t,s)=>`<figure class="${s||''}"><figcaption>${t}</figcaption><div><img src="${u(f)}"></div></figure>`;
const css=`<style>body{margin:0;background:#E4DDCB;font:22px Georgia,serif;color:#2b2a22}main{display:grid;gap:26px;padding:26px;grid-template-columns:1fr 1fr}figure{margin:0}figcaption{padding:0 0 10px;font-style:italic;font-size:27px}figure div{overflow:hidden;border-radius:10px}img{width:100%;display:block}.e div{aspect-ratio:1160/660}.e img{width:124.2%;margin-left:-24.2%}.m{grid-row:span 1}</style>`;
const L={
'1-hoy-y-opciones':[2,[['a-esc-crema-trigal-m12','Hoy','e'],['A-esc-crema-trigal-m12','A · Luz detrás del dibujo (recomendada)','e'],['B-esc-crema-trigal-m12','B · Rayos a tinta que se completan con el tiempo','e'],['C-esc-crema-trigal-m12','C · Sin halo, con el paisaje más presente','e']]],
'2-opcion-A-de-cerca':[2,[['a-esc-crema-noche-m1','Hoy · al empezar','e'],['A-esc-crema-noche-m1','A · al empezar','e'],['a-esc-crema-noche-m12','Hoy · a la mitad','e'],['A-esc-crema-noche-m12','A · a la mitad','e'],['a-esc-crema-noche-m23','Hoy · al acabar','e'],['A-esc-crema-noche-m23','A · al acabar','e'],['a-esc-oscuro-noche-m12','Hoy · en oscuro','e'],['A-esc-oscuro-noche-m12','A · en oscuro','e']]],
'3-movil':[4,[['a-mov-crema-manana-m12','Hoy'],['A-mov-crema-manana-m12','A'],['B-mov-crema-manana-m12','B'],['C-mov-crema-manana-m12','C']]]};
(async()=>{const b=await chromium.launch();await Promise.all(Object.entries(L).map(async([n,[c,f]])=>{const p=await b.newPage({viewport:{width:1800,height:900},deviceScaleFactor:1.25});
await p.setContent(css+`<main style="grid-template-columns:repeat(${c},1fr)">`+f.map(x=>fig(...x)).join('')+'</main>');await p.screenshot({path:`${O}/${n}.jpg`,type:'jpeg',quality:88,fullPage:true})}));await b.close()})()
