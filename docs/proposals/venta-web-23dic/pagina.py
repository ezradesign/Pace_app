# Maqueta de la página de venta (23 dic. 2026). Uso: python3 pagina.py CARPETA_DEL_REPO SALIDA.html
# Parte de premium/index.html tal como está en el índice de git (main + PR 24), escribe la página nueva
# encima de ese archivo y, en SALIDA.html, la maqueta suelta, con las imágenes dentro y la venta encendida.
import subprocess,sys
W=sys.argv[1].rstrip('/')+'/';P=W+'premium/index.html'
s=subprocess.run(['git','-C',W,'show',':premium/index.html'],capture_output=True,text=True).stdout
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
def corte(a,b,nuevo):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);i=s.index(a);j=s.index(b,i);s=s[:i]+nuevo+s[j:]
# --- portada: el texto, el molino detrás y la app en grande
r('''      <a class="boton lleno" href="/" data-en="Open PACE, it is free">Abrir PACE, es gratis</a>
    </div>''','''      <div class="botones"><a class="boton lleno" href="#precio" data-en="PACE Complete, €9.99">PACE completo, 9,99 €</a><a class="boton hueco" href="/" data-en="Open PACE, it is free">Abrir PACE, es gratis</a></div>
      <p class="nota" data-en="One payment, yours for good. 14 days to return it.">Un solo pago, para siempre. 14 días para devolverlo.</p>
    </div>
    <div class="lam molino" aria-hidden="true"></div>''')
r('''      </picture>
    </div>
  </div>

  <section class="dos">''','''      </picture>
    </div>
  </div>
  <div class="paradas" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>

  <section>
    <h2 data-en="Focus, and four ways to take a break">El Foco y cuatro maneras de parar</h2>
    <div class="pausas">
      <div class="r"><span class="g"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 4.5v9"/><path d="M14 10.5c-1.2 0-2.2-.4-3-1.2 M14 10.5c1.2 0 2.2-.4 3-1.2"/><path d="M11 10.2c-2.2.3-4.2 1.4-5.3 3.3-1.3 2.2-1.4 5-.6 7.6.5 1.6 1.6 2.7 3.1 2.8 1.4.1 2.4-.8 2.8-2.2.6-2.1.8-4.6.8-7.1 0-1.7-.1-3.2-.8-4.4z"/><path d="M17 10.2c2.2.3 4.2 1.4 5.3 3.3 1.3 2.2 1.4 5 .6 7.6-.5 1.6-1.6 2.7-3.1 2.8-1.4.1-2.4-.8-2.8-2.2-.6-2.1-.8-4.6-.8-7.1 0-1.7.1-3.2.8-4.4z"/></svg></span><b data-en="Breathe">Respira</b><small data-en="voice-guided techniques">técnicas guiadas, con voz</small></div>
      <div class="e"><span class="g"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 21c3-8 7-12 10-12s7 4 10 12"/><circle cx="14" cy="7.5" r="1.6"/><path d="M4 22h20" opacity=".35" stroke-dasharray="1.5 2.5"/></svg></span><b data-en="Stretch">Estira</b><small data-en="mobility">movilidad</small></div>
      <div class="m"><span class="g">@@MUEVE@@</span><b data-en="Move">Mueve</b><small data-en="standing routines">rutinas de pie</small></div>
      <div class="h"><span class="g"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3.5c-3.6 5.2-7 8.6-7 12.6a7 7 0 0 0 14 0c0-4-3.4-7.4-7-12.6z"/><path d="M10.5 15.5c0 2 1.3 3.6 3 3.9" opacity=".55"/></svg></span><b data-en="Hydrate">Hidrátate</b><small data-en="your daily water log">tus vasos del día</small></div>
    </div>
  </section>

  <section class="dos">''')
import re
ab=open(W+'app/main/ActivityBar.jsx',encoding='utf8').read();i=ab.index('function ABMove()');m=re.search(r'<svg.*?</svg>',ab[i:],re.S)[0]
m=re.sub(r'\{/\*.*?\*/\}','',m,flags=re.S);m=re.sub(r'<svg[^>]*>','<svg viewBox="0 0 28 28" aria-hidden="true">',m);m=re.sub(r'\s*\n\s*','',m).replace(' />','/>');r('@@MUEVE@@',m)
# --- precio: una hoja en medio de la costa
r('data-en="Two ways to get PACE Complete">Dos maneras de tenerlo','data-en="One payment, and it is yours">Un pago, y es tuyo')
r('<div class="platos">','<div class="costa"><div class="lam" aria-hidden="true"></div><div class="platos">')
corte('      <div class="plato" data-plan="mes">','    <p class="nota" data-venta="apagada"','    </div></div>\n')
r('data-en="launch price · one payment, lifetime access">precio de lanzamiento · un pago, para siempre','data-en="launch price, VAT included">precio de lanzamiento, IVA incluido')
corte('    <p class="nota" data-venta="apagada"','    <div class="donde">','')
r('<div class="donde">','<div class="dos bajo"><div class="donde">')
corte('    <div class="avisame" id="avisame">','      <form data-avisame hidden>','''    <div class="avisame" id="avisame">
      <p class="kicker" data-en="Prefer it on your phone?">¿La prefieres en el móvil?</p>
      <p data-en="We write to you the day it reaches Google Play and the App Store. Then we delete your email.">Te escribimos el día que llegue a Google Play y a la App Store. Después borramos tu correo.</p>
      <p class="estado" data-avisame-pronto data-en="The list opens very soon.">La lista abre muy pronto.</p>
''')
corte('      <p class="nota" data-en-html="We write to you twice','  </section>','      <p class="nota"><a href="/privacy#avisame" data-en="Privacy">Privacidad</a></p>\n    </div></div>\n')
# --- devolución, cierre
corte('<h2 data-en="The trial, without','    </div>\n  </section>','''<h2 data-en="If it is not for you, we refund it">Si no te convence, te lo devolvemos</h2>
      <p data-en="You have 14 days from the purchase. Write to us and we return your money, no questions asked.">Tienes 14 días desde la compra. Nos escribes y te devolvemos el dinero, sin preguntas.</p>
''')
r('  <footer>','''  <div class="cierre">
    <h2 data-en="Your next break, at your pace">Tu próxima pausa, a tu ritmo</h2>
    <div class="botones"><a class="boton lleno" href="#precio" data-en="PACE Complete, €9.99">PACE completo, 9,99 €</a><a class="boton hueco" href="/" data-en="Open PACE, it is free">Abrir PACE, es gratis</a></div>
    <div class="lam" aria-hidden="true"></div>
  </div>
  <footer>''')

# --- segunda vuelta (Ez, 23 dic., 22:21): sin cabecera, la línea del día como en la app, hojas y otro orden
def ab_svg(n):
    k=ab.index('function '+n+'()');x=re.search(r'<svg[^>]*>(.*?)</svg>',ab[k:],re.S)[1]
    x=re.sub(r'\{/\*.*?\*/\}','',x,flags=re.S);x=x.replace('strokeDasharray','stroke-dasharray');return re.sub(r'\s*\n\s*','',x).replace(' />','/>')
G={k:('0 0 28 28',1.25,ab_svg(n)) for k,n in dict(foco='ABFocus',respira='ABBreathe',estira='ABStretch',mueve='ABMove',agua='ABDrop').items()}
G['sobre']=('0 0 24 24',1.3,'<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 6.5L12 13l8.5-6.5"/>')
G['datos']=('0 0 24 24',1.3,'<path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 6-6"/>')
G['logros']=('0 0 24 24',1.3,'<circle cx="12" cy="9" r="6"/><path d="M8 14l-1 7 5-3 5 3-1-7"/>')
G['dia']=('0 0 12 12',.62,'<rect x="1.2" y="2.2" width="9.6" height="8.6" rx="1.6"/><path d="M1.2 4.9h9.6"/><path d="M3.9 1v2.3M8.1 1v2.3"/>')
for k,x in dict(
  pausas='<circle cx="14" cy="14" r="8.5" opacity=".45"/>'+''.join(f'<circle cx="{x}" cy="{y}" r="2.6" style="fill:var(--{c});stroke:none"/>' for x,y,c in((14,5.5,'breathe'),(22.5,14,'extra'),(14,22.5,'move'),(5.5,14,'hydrate'))),
  ver='<rect x="4.5" y="6" width="19" height="16" rx="2.2"/><circle cx="18.4" cy="10.8" r="1.7"/><path d="M5 19.5l5.6-6 4 4.2 2.6-2.4 5.8 5"/>',
  hojas='<path d="M14 23.5V13.5"/><path d="M14 16c-5.2 0-8.2-2.8-8.6-7.8 5.1.2 8.4 3 8.6 7.8z"/><path d="M14 13.2c.2-5 3.3-7.9 8.6-8.2.2 5.2-3 8.2-8.6 8.2z" fill="currentColor" fill-opacity=".35"/><path d="M9.5 23.5h9" opacity=".45"/>',
  llave='<circle cx="9.5" cy="18.5" r="4.3"/><path d="M12.6 15.4l9.9-9.9M19.2 8.8l2.8 2.8M16.2 11.8l2.1 2.1"/>',
  piedras='<ellipse cx="14" cy="20.8" rx="9.4" ry="2.9"/><ellipse cx="13.2" cy="15.2" rx="6.8" ry="2.6"/><ellipse cx="14.6" cy="10.2" rx="4.4" ry="2.2"/>',
  duda='<path d="M10 10.6c0-2.6 1.8-4.1 4.1-4.1s4 1.5 4 3.7c0 3-4.1 3.3-4.1 6.8"/><circle cx="14" cy="21" r="1.1" fill="currentColor" stroke="none"/>',
  libro='<path d="M14 8.5c-2-1.6-5-2.2-9-2v13.6c4-.2 7 .4 9 2 2-1.6 5-2.2 9-2V6.5c-4-.2-7 .4-9 2z"/><path d="M14 8.5v13.6"/>',
  giro='<path d="M6 12.5a8.3 8.3 0 0 1 14.6-3.4M21 5.2v4.2h-4.2M22 15.5a8.3 8.3 0 0 1-14.6 3.4M7 22.8v-4.2h4.2"/>',
  lapiz='<path d="M6 22l1.2-4.8L18.8 5.6a1.8 1.8 0 0 1 2.6 0l1 1a1.8 1.8 0 0 1 0 2.6L10.8 20.8zM16.6 7.8l3.6 3.6"/>',
  loto='<path d="M14 21.5c-3-2.6-4-5.6-4-8 0-2.6 1.6-5.2 4-7 2.4 1.8 4 4.4 4 7 0 2.4-1 5.4-4 8z"/><path d="M10 13c-2-.8-3.8-.9-5.5-.5.3 4.5 3.8 8.3 9.5 9 5.7-.7 9.2-4.5 9.5-9-1.7-.4-3.5-.3-5.5.5"/>').items():G[k]=('0 0 28 28',1.35,x)
simbolos='<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+''.join(f'<symbol id="g-{k}" viewBox="{v}"><g fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round">{x}</g></symbol>' for k,(v,w,x) in G.items())+'</svg>\n'
def g(k):return f'<svg class="gl" aria-hidden="true"><use href="#g-{k}"/></svg>'
i=s.index('  <header>');j=s.index('</header>',i);cab=s[i:j];boton=re.search(r'<button class="idioma".*?</button>',cab,re.S)[0]
s=s[:i]+s[j+len('</header>\n\n'):]
r('<div class="portada">\n    <div>\n','<div class="portada">\n    <div>\n      '+boton+'\n')
r('<main class="marco">',simbolos+'<main class="marco">')
corte('<div class="paradas"','\n\n  <section>','')
# las capturas, antes de Gratis y PACE completo; y esos dos, cada uno en su hoja
i=s.index('  <section class="dos">\n    <div>\n      <h2 data-en="Free, and');j=s.index('  <section id="capturas">');k=s.index('  <section id="precio">')
def fila(ic,c,es,en,d,de):return f'\n        <li style="--c:var(--{c})"><span class="nodo">{g(ic)}</span><span><b data-en="{en}">{es}</b><small data-en="{de}">{d}</small></span></li>'
hojas='''  <section class="dos hojas">
    <div class="hoja">
      <h2 data-en="Free">Gratis</h2>
      <p class="sub" data-en="and it will stay free">y lo seguirá siendo</p>
      <ul class="filas">'''+fila('foco','focus','El Foco entero','All Focus features','Pomodoro, pausas y aviso','Pomodoro, breaks and reminders')+fila('dia','focus','«A tu ritmo», cada día','«At your pace», every day','tu día con sus pausas','your day with its breaks')+fila('libro','move','35 rutinas','35 routines','de Respira, Mueve y Estira','from Breathe, Move and Stretch')+fila('agua','hydrate','Hidrátate','Hydrate','tus vasos del día','your daily water log')+fila('logros','breathe','Logros, hoy y la semana','Achievements, your day and your week','tus sellos y tus estadísticas','your stamps and your stats')+'''
      </ul>
    </div>
    <div class="hoja completo">
      <h2 data-en="PACE Complete">PACE completo</h2>
      <p class="sub" data-en="for when you want more">para cuando quieras más</p>
      <ul class="filas">'''+fila('loto','breathe','Las rutinas más profundas','More in-depth routines','de Respira, Mueve y Estira','from Breathe, Move and Stretch')+fila('giro','extra','Pausas que cambian de un día a otro','Breaks that change from day to day','sin tener que elegirlas','without having to pick them')+fila('lapiz','move','Tus propias rutinas','Your own routines','con el catálogo','from the catalog')+fila('sobre','breathe','Una semana a tu medida','A week tailored to you','la carta del lunes','the Monday letter')+fila('datos','focus','Tu mes, tu año y qué te ayuda','Your month, your year and what helps','en tus estadísticas','in your stats')+'''
      </ul>
    </div>
  </section>

'''
s=s[:i]+s[j:k]+hojas+s[k:]
r('>Pausas activas para quien trabaja sentado.</h1>','>Pausas&nbsp;activas para quien trabaja sentado.</h1>')
# una sola línea para toda la página, con una parada por sección
PI=iter([(k,'focus') for k in('pausas','ver','hojas','llave','piedras','duda')])
def par(m):
    k,c=next(PI);return m[0]+f'\n    <span class="nodo parada" style="--c:var(--{c})" aria-hidden="true">{g(k)}</span>'
s=re.sub(r'  <section[^>]*>',par,s);assert next(PI,None) is None
i=s.index('  <section');s=s[:i]+'<div class="jornada">\n'+s[i:]
r('  <div class="cierre">','</div>\n  <div class="cierre">')
r('  poner(idiomaInicial());','''  poner(idiomaInicial());
  /* La línea se llena según se baja, como el bloque en marcha de la app, y la parada pasada se queda hecha. */
  var jornada = document.querySelector('.jornada'), paradas = [].slice.call(document.querySelectorAll('.parada')), pedido = 0;
  function avanzar() {
    pedido = 0;
    var corte = innerHeight * .6;
    jornada.style.setProperty('--hecho', Math.max(0, corte - jornada.getBoundingClientRect().top) + 'px');
    paradas.forEach(function (p) { p.classList.toggle('hecha', p.getBoundingClientRect().top < corte); });
  }
  function pedir() { if (!pedido) pedido = requestAnimationFrame(avanzar); }
  addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir); avanzar();''')
r('</style>\n<!-- WEB','''
  /* LOS PAISAJES DE LA APP (app/paisaje): la tinta es una máscara, así que vale para claro y oscuro. */
  :root { --hoja: #FBF8EF; --filo: #D9D0B9; --paper-3: #DFD8C4; --tinta: #263121; --sh: 0 1px 2px rgba(74,58,32,.08), 0 18px 34px -14px rgba(74,58,32,.32); }
  @media (prefers-color-scheme: dark) { :root { --hoja: #2a251d; --filo: #453d30; --paper-3: #3a3328; --tinta: #D9CDB2; --sh: 0 20px 36px -12px rgba(0,0,0,.65); } }
  html, body { overflow-x: clip; } .marco { overflow-x: visible; }
  .lam { position: absolute; left: 50%; width: 100vw; aspect-ratio: 1672 / 941; transform: translateX(-50%); z-index: -1; pointer-events: none; background: var(--tinta); opacity: .62;
    -webkit-mask: var(--l) center / 100% auto no-repeat; mask: var(--l) center / 100% auto no-repeat; }
  .botones { display: flex; flex-wrap: wrap; gap: 10px 12px; margin-bottom: 14px; }
  /* La portada: el texto y, debajo, la app en grande; el molino asoma por detrás de su esquina. */
  .portada { position: relative; isolation: isolate; display: block; padding: 24px 0 0; }
  .portada > div:first-child { padding-bottom: 0; } .portada > div:first-child::before, .portada > div:first-child::after { display: none; }
  .foto::before, .foto::after { display: none; }
  .portada .foto { margin: 34px auto 0; max-width: 300px; } .foto picture { border-color: var(--filo); box-shadow: var(--sh); }
  .molino { --l: url('/app/paisaje/assets/trigal.webp'); width: 560px; left: auto; right: -62px; transform: none; bottom: auto; top: 218px; }
  .portada .nota { max-width: 12em; }
  .portada h1 { padding-top: 0; } .portada .idioma { float: right; margin: 8px 0 0 8px; } .portada .lam { background: linear-gradient(90deg, transparent 50%, var(--tinta) 74%); }
  .costa::before { content: ''; position: absolute; z-index: -2; left: calc(var(--x) - 8px); width: 20px; top: 0; bottom: 0; background: linear-gradient(transparent, var(--paper) 60px, var(--paper) calc(100% - 60px), transparent); }
  .hoja { background: var(--hoja); border: 1px solid var(--filo); border-radius: 18px; box-shadow: var(--sh); }
  /* Los nodos de la línea del día de la app (RitmoLinea.jsx). */
  .gl { display: block; width: 100%; height: 100%; }
  .nodo { flex: 0 0 auto; display: flex; align-items: center; justify-content: center; gap: 2px; width: 32px; height: 32px; padding: 5px; border-radius: 99px; color: var(--c); background: var(--hoja); border: 1px solid color-mix(in srgb, var(--c) 50%, transparent); }
  /* La misma línea baja por el margen y cada título es una parada; se llena al bajar. */
  section::before, section::after { display: none; }
  .jornada { position: relative; --x: 9px; }
  .jornada::before, .jornada::after { content: ''; position: absolute; left: var(--x); top: 0; width: 4px; border-radius: 2px; background: var(--paper-3); bottom: 0; }
  .jornada::after { background: color-mix(in srgb, var(--focus) 45%, var(--paper-3)); bottom: auto; height: min(var(--hecho, 0px), 100%); }
  .jornada section { z-index: 1; } .jornada section:last-of-type::before { display: block; z-index: -1; left: calc(var(--x) - 2px); width: 8px; border: 0; top: 60px; background: var(--paper); }
  .parada { position: absolute; left: calc(var(--x) - 12px); top: 48px; width: 28px; height: 28px; padding: 4px; box-shadow: 0 0 0 4px var(--paper); transition: background-color .4s; }
  .parada.hecha { background: color-mix(in srgb, var(--c) 18%, var(--hoja)); border-color: var(--c); }
  /* Gratis y PACE completo, cada uno en su hoja. */
  .hojas .hoja { padding: 24px 18px 14px; } .hojas h2 { margin: 0; } .hojas .sub { font: italic 400 20px/1.2 var(--display); color: var(--ink-3); margin: 2px 0 14px; }
  .completo { border-color: color-mix(in srgb, var(--premium) 55%, var(--filo)); } .completo .sub { color: var(--premium); }
  .filas { list-style: none; margin: 0; padding: 0; } .filas li { display: flex; align-items: center; gap: 14px; padding: 12px 0; border-top: 1px dashed var(--line); }
  .filas .nodo { width: 38px; height: 38px; padding: 7px; background: color-mix(in srgb, var(--c) 9%, var(--hoja)); } .filas b { display: block; font: italic 500 21px/1.15 var(--display); color: var(--ink); } .filas small { display: block; font-size: 14px; line-height: 1.35; color: var(--ink-3); margin-top: 2px; }
  /* Las cuatro pausas: cada una con su glifo (ActivityBar.jsx) y el paisaje de su biblioteca. */
  .pausas { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 22px; }
  .pausas > div { position: relative; isolation: isolate; overflow: hidden; border-radius: 16px; min-height: 166px; padding: 14px; color: #FBF8EF; background: var(--c); box-shadow: var(--sh); }
  .pausas > div::after { content: ''; position: absolute; z-index: -1; inset: 0; background: linear-gradient(var(--h, 90deg), transparent 22%, #FBF8EF 62%); opacity: .85; -webkit-mask: var(--l) 100% 100% / var(--w, 112%) auto no-repeat; mask: var(--l) 100% 100% / var(--w, 112%) auto no-repeat; }
  .pausas .g { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: #FBF8EF; color: var(--c); box-shadow: 0 0 0 3px var(--c), 0 0 0 4px rgba(251,248,239,.55); margin: 3px 0 10px 3px; }
  .pausas svg { width: 23px; height: 23px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
  .pausas b { display: block; font: italic 500 25px/1 var(--display); } .pausas small { display: block; font-size: 13px; line-height: 1.3; margin-top: 3px; max-width: 8.6em; }
  .pausas .r { --c: #A85E43; --l: url('/app/paisaje/assets/breath.webp'); } .pausas .e { --c: #55647A; --l: url('/app/paisaje/assets/sauce.webp'); }
  .pausas .m { --c: #7C6038; --l: url('/app/paisaje/assets/puente.webp'); } .pausas .h { --c: #44707E; --l: url('/app/paisaje/assets/fuente.webp'); }
  .pausas > .r::after { --h: 270deg; --w: 100%; transform: scaleX(-1); -webkit-mask-position: 0 100%; mask-position: 0 100%; }
  /* El botón lleno, como el «Empezar» de la app: un sello de lacre verde (relieve.css.jsx). */
  .boton.lleno, .pie-marca span { background: linear-gradient(color-mix(in srgb, #3E5A3A 88%, #fff), #3E5A3A); border-color: #2A3E27; color: #FBF8EF; box-shadow: inset 0 1px 0 rgba(255,255,255,.22), 0 1px 2px rgba(42,62,39,.3), 0 8px 16px -6px rgba(42,62,39,.5); }
  @media (prefers-color-scheme: dark) { .boton.lleno, .pie-marca span { background: linear-gradient(#93B085, #7F9E72); border-color: #6d8a61; color: #1d1a14; } }
  .mosaico img { border-color: var(--filo); box-shadow: var(--sh); }
  /* El precio: una hoja en medio del paisaje, como el aro en la home. */
  .costa { position: relative; isolation: isolate; margin-left: -38px; padding: 190px 0 20px; }
  .costa .lam { --l: url('/app/paisaje/assets/pueblo-noche.webp'); width: 560px; top: -30px; }
  .platos { display: block; max-width: 400px; margin: 0 auto; }
  .plato, .plato.delante { background: var(--hoja); border-color: var(--filo); border-radius: 20px; box-shadow: var(--sh); padding: 28px 26px 26px; }
  .plato .importe { font-size: 84px; line-height: 1; margin: 0; padding-bottom: 14px; } .plato .sub { margin-bottom: 18px; }
  .plato .boton { min-height: 54px; font-size: 21px; }
  .bajo { margin-top: 26px; } .bajo .donde { margin: 0; border: 0; padding: 0; } .avisame { background: none; border: 0; padding: 0; margin: 0; } .avisame p { font-size: 15px; margin-bottom: 8px; } .avisame p.kicker { font-size: 11px; }
  .cierre { position: relative; isolation: isolate; text-align: center; padding: 44px 0 0; } .cierre .botones { justify-content: center; } .cierre h2 { margin-bottom: 20px; }
  .cierre .lam { position: relative; --l: url('/app/paisaje/assets/prado-vaca.webp'); -webkit-mask-size: cover; mask-size: cover; -webkit-mask-position: 100% 100%; mask-position: 100% 100%; height: 270px; aspect-ratio: auto; margin-top: -52px; z-index: -1; }
  footer { border-top: 0; }
  @media (min-width: 700px) {
    .portada .foto { max-width: none; margin-top: 44px; } .portada .lam { background: var(--tinta); }
    .molino { --a: min(100vw, 1680px); width: var(--a); right: auto; left: 50%; transform: translateX(-50%); top: calc(410px - var(--a) * .29); }
    .portada > div:first-child { text-align: center; } .portada h1, .lede { margin-left: auto; margin-right: auto; } .portada .botones { justify-content: center; }
    .portada .idioma { float: none; position: absolute; right: 0; top: 30px; margin: 0; }
    .pausas { grid-template-columns: repeat(4, 1fr); gap: 16px; } .pausas > div { min-height: 180px; }
    .portada .nota { max-width: none; }
    .costa { padding: 90px 0 60px; } .costa .lam { width: min(100vw, 1500px); top: 50%; transform: translate(-50%, -53%); }
    .cierre .lam { height: 47.5vw; margin-top: -8vw; }
  }
  @media (min-width: 900px) {
    .portada { padding-top: 34px; } .portada h1 { max-width: 8.6em; } .lede { max-width: 27em; }
    .portada .foto { margin: 52px 0 0; }
    .jornada { --x: 29px; } .parada { width: 36px; height: 36px; padding: 5px; left: calc(var(--x) - 16px); top: 71px; } .jornada section:last-of-type::before { top: 90px; }
    .hojas { gap: 28px; } .hojas .hoja { padding: 34px 34px 20px; } .filas li { padding: 14px 0; } .filas b { font-size: 23px; }
    .pausas { gap: 20px; margin-top: 30px; } .pausas > div { --w: 124%; min-height: 200px; padding: 18px; display: grid; grid-template: auto 1fr / auto 1fr; column-gap: 14px; }
    .pausas .g { grid-row: 1 / span 2; align-self: start; width: 42px; height: 42px; margin: 4px 0 0 4px; } .pausas svg { width: 28px; height: 28px; } .pausas b { font-size: 31px; } .pausas small { font-size: 14px; }
    #precio { padding-bottom: 90px; } .costa { margin-left: -88px; padding: 110px 0 120px; } .cierre { padding-top: 70px; }
  }
</style>
<!-- WEB''')
open(P,'w',encoding='utf8').write(s)
# --- la maqueta: la misma página con la venta encendida y todo dentro
import base64,os
m=s.replace("var ENLACE_VIDA = null;","var ENLACE_VIDA = '#precio';").replace("return /^es\\b/i.test(navigator.language || '') ? 'es' : 'en';","return 'es';")
m=m.replace('<form data-avisame hidden>','<form data-avisame>').replace('data-avisame-pronto','hidden data-avisame-pronto',1).replace('data-premium-desistir hidden','data-premium-desistir')
T={'webp':'image/webp','woff2':'font/woff2','png':'image/png','jpg':'image/jpeg'}
def d(x):
    p=x[0];e=p.rsplit('.',1)[1];return f'data:{T[e]};base64,'+base64.b64encode(open(W+p.lstrip('/'),'rb').read()).decode()
m=re.sub(r'<link[^>]*>|<meta property[^>]*>','',m)
m=re.sub(r'/(?:fonts|premium|app/paisaje/assets)/[\w-]+\.(?:webp|woff2)',d,m)
m=re.sub(r'href="/(?!/)([^"]*)"',r'href="https://pacegrass.app/\1"',m)
m=re.sub(r'<title>.*?</title>','<title>PACE, página de venta</title>\n<meta name="claude:search" content="Maqueta de la página de venta de PACE, app de pausas activas para quien trabaja sentado. La app en grande con un paisaje a tinta detrás, las cuatro pausas con sus glifos, lo gratis y lo completo, y una sola compra de 9,99 €. Landing page mockup.">',m,1)
open(sys.argv[2],'w',encoding='utf8').write(m);print(len(s),len(m))
