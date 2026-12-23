import re
s=open('/tmp/t/wt/premium/index.html',encoding='utf8').read()
def r(t,a,b):
    assert t.count(a)==1,(t.count(a),a[:70]); return t.replace(a,b)
s=r(s,"var ENLACE_VIDA = null;","var ENLACE_VIDA = 'https://buy.stripe.com/x';")
# ---- B: portada que vende + una sola caja de precio
def comun(t):
    t=r(t,'<a class="boton lleno" href="/" data-en="Open PACE, it is free">Abrir PACE, es gratis</a>',
    '''<div class="dosb"><a class="boton lleno" href="#precio">PACE completo, 9,99 €</a><a class="boton hueco" href="/">Abrir PACE, es gratis</a></div>
      <p class="nota bajo">Precio de lanzamiento. Un solo pago, para siempre, y 14 días para devolverlo.</p>''')
    i=t.index('<h2 data-en="Two ways'); j=t.index('<p class="nota" data-venta="apagada"')
    t=t[:i]+'''<h2>Un pago, y es tuyo</h2>
    <div class="caja"><div class="plato" data-plan="vida">
        <p class="kicker">Precio de lanzamiento</p>
        <p class="importe" data-precio="vida">9,99 €</p>
        <p class="sub">un pago, para siempre</p>
        <a class="boton lleno" href="#avisame">Avísame</a>
        <p class="nota mini">14 días para devolverlo</p></div>
      <ul class="lleva"><li>Las 18 rutinas más profundas de Respira, Mueve y Estira</li><li>Pausas que cambian de un día a otro, sin elegirlas</li><li>Tus propias rutinas, con el catálogo entero</li><li>Una semana a tu medida, con la carta del lunes</li><li>Tu mes, tu año y qué te ayuda</li></ul></div>
    '''+t[j:]
    t=r(t,'<p class="kicker" data-en="Where your','<p class="kicker" data-en="Where your')
    i=t.index('<div class="avisame" id="avisame">'); j=t.index('</section>',i)
    t=t[:i]+'<form data-avisame hidden></form><i data-avisame-pronto hidden></i><i data-avisame-estado hidden></i>\n'+t[j:]
    i=t.index('<h2 data-en="The trial, without'); j=t.index('</div>',i)
    t=t[:i]+'''<h2>Si no te convence, te lo devolvemos</h2>
      <p>Tienes 14 días desde la compra. Nos escribes y te devolvemos el dinero, sin preguntas.</p>
      <p>Y mientras, todo lo gratis sigue siendo tuyo.</p>
    '''+t[j:]
    return r(t,'</style>','''
  .dosb { display:flex; flex-wrap:wrap; gap:10px 12px; } .nota.bajo { margin:14px 0 0; }
  .caja { display:grid; border:1px solid var(--hf); border-radius:18px; background:var(--hoja); box-shadow:var(--sh); max-width:860px; margin:20px 0 14px; overflow:hidden; }
  .caja .plato { border:0; background:none; border-radius:0; padding:28px 24px 22px; } .caja .importe { font-size:64px; } .mini { margin:12px 0 0; }
  .lleva { list-style:none; margin:0; padding:22px 24px 26px; border-top:1px dashed var(--line); display:grid; gap:11px; align-content:center; }
  .lleva li { position:relative; padding-left:22px; font:italic 500 20px/1.3 var(--display); color:var(--ink); }
  .lleva li::before { content:''; position:absolute; left:2px; top:.5em; width:8px; height:8px; border-radius:50%; background:var(--cta); }
  @media (min-width:700px) { .caja { grid-template-columns:1fr 1.15fr; } .caja .plato { padding:36px 30px 30px; } .lleva { border-top:0; border-left:1px dashed var(--line); padding:30px 34px; } }
  :root { --hoja:#FBF8EF; --hf:#D9D0B9; --sh:0 2px 3px rgba(74,58,32,.08),0 14px 26px -8px rgba(74,58,32,.24); --tp:rgba(38,49,33,.6); }
  @media (prefers-color-scheme:dark) { :root { --hoja:#2a251d; --hf:#453d30; --sh:0 16px 28px -8px rgba(0,0,0,.6); --tp:rgba(217,205,178,.32); } }
</style>''')
b=comun(s)
open('/tmp/t/wt/premium/b.html','w',encoding='utf8').write(b)
# ---- A: B + los paisajes
a=r(b,'</style>\n<!-- WEB','''
  body { overflow-x:clip; }
  .lam { background:var(--tp); -webkit-mask:var(--l) center bottom/100% auto no-repeat; mask:var(--l) center bottom/100% auto no-repeat; pointer-events:none; }
  .foto picture { box-shadow:var(--sh); border-color:var(--hf); }
  .foto::before, .foto::after { display:none; }
  .marco { overflow-x:visible; }
  .caja::before { content:''; display:block; grid-column:1/-1; height:clamp(150px,30vw,250px); background:linear-gradient(to top,transparent 0,var(--tp) 34%); -webkit-mask:url('/app/paisaje/assets/costa.webp') center 42%/108% auto no-repeat; mask:url('/app/paisaje/assets/costa.webp') center 42%/108% auto no-repeat; }
  .caja .plato { padding-top:8px !important; } .lleva { border-top:1px dashed var(--line); }
  .foto { margin:40px 18px 56px; }
  #precio { isolation:isolate; }
  .cierre { position:relative; text-align:center; padding:56px 0 0; margin:0; }
  .cierre h2 { font-size:clamp(36px,8vw,58px); margin-bottom:18px; } .cierre .dosb { justify-content:center; }
  .cierre .lam { position:relative; left:50%; width:100vw; transform:translateX(-50%); aspect-ratio:1672/700; margin-top:14px; background:linear-gradient(transparent,var(--tp) 32%); --l:url('/app/paisaje/assets/prado-vaca.webp'); }
  footer { border-top:0; }
  .hojas > div { background:var(--hoja); border:1px solid var(--hf); border-radius:18px; box-shadow:var(--sh); padding:22px 16px 12px; }
  .hojas .lista li { gap:10px; } .hojas .lista .serif { flex:0 0 auto; max-width:62%; }
  @media (min-width:900px) {
    .portada { grid-template-columns:.82fr 1.18fr; gap:48px; padding:28px 0 90px; }
    .portada .foto { margin:10px -60px 10px 0; }
    .hojas { gap:28px !important; } .hojas > div { padding:30px 30px 18px; }
    .cierre .lam { margin-top:-30px; } .cierre { padding-top:90px; } .lleva { border-top:0; }
  }
</style>
<!-- WEB''')
a=r(a,'<section class="dos">\n    <div>\n      <h2 data-en="Free,','<section class="dos hojas">\n    <div>\n      <h2 data-en="Free,')
a=r(a,'  <footer>','''  <div class="cierre"><h2>Tu próxima pausa, a tu ritmo</h2><div class="dosb"><a class="boton lleno" href="#precio">PACE completo, 9,99 €</a><a class="boton hueco" href="/">Abrir PACE, es gratis</a></div><div class="lam"></div></div>
  <footer>''')
open('/tmp/t/wt/premium/a.html','w',encoding='utf8').write(a)
