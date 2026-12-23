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
suelo='<path d="M5 23h18" opacity=".35" stroke-dasharray="1.5 2.5"/>'
petalo='M14 11.3c-3.1-1.7-3.2-5.4 0-7.9 3.2 2.5 3.1 6.2 0 7.900z'.replace('900','9')
for k,x in dict(
  pausas='<circle cx="14" cy="14" r="1.5" fill="currentColor" stroke="none"/>'+''.join(f'<path d="{petalo}" transform="rotate({q} 14 14)"/>' for q in(0,90,180,270))+'<path d="M19.6 8.4l1.2-1.2M19.6 19.6l1.2 1.2M8.4 19.6l-1.2 1.2M8.4 8.4L7.2 7.2" opacity=".35"/>',
  ver='<path d="M4 14.2c2.900-4.700 6.300-7.200 10-7.200s7.100 2.500 10 7.200c-2.900 4.500-6.300 6.800-10 6.800s-7.100-2.300-10-6.800z"/><circle cx="14" cy="14" r="3.900"/><circle cx="14" cy="14" r="1.300" fill="currentColor" stroke="none"/><path d="M7.600 14.100c1.100-1.700 2.200-2.900 3.500-3.700M20.400 14.100c-1.100-1.700-2.200-2.900-3.500-3.700" opacity=".35"/>'.replace('00',''),
  hojas='<path d="M14 23v-9.500"/><path d="M14 16.500c-1-4.400-4-6.700-8.800-6.700.3 4.600 3.500 7.200 8.800 6.700z"/><path d="M14 13.500c.4-4.700 3.200-7.700 8.200-8.300.4 5-2.600 8.300-8.200 8.300z" fill="currentColor" fill-opacity=".22"/><path d="M8.200 11.700c1.900.7 3.500 1.800 4.700 3.400M19.300 7.900c-1.900 1.100-3.400 2.600-4.300 4.300" opacity=".35"/>'.replace('00','')+suelo,
  llave='<circle cx="14" cy="9" r="4.700"/><path d="M14 13.700v9.800"/><path d="M14 23.500h3.200M14 20h2.300"/><path d="M14 6.700a2.300 2.300 0 0 1 2.300 2.300" opacity=".35"/><circle cx="14" cy="9" r=".9" fill="currentColor" stroke="none"/>'.replace('00',''),
  piedras='<path d="M5.600 20.300c.2-2 3.800-3 8.600-3s8.200 1.100 8.300 3-3.500 2.700-8.500 2.700-8.500-.8-8.400-2.700z"/><path d="M8.300 14.600c.2-1.900 2.700-2.900 6-2.800s5.500 1.100 5.500 2.900-2.400 2.600-5.800 2.600-5.800-.8-5.700-2.700z"/><path d="M10.700 9.500c.1-1.700 1.600-2.700 3.700-2.700s3.500 1 3.500 2.600-1.500 2.400-3.600 2.400-3.700-.7-3.600-2.300z"/><path d="M8.300 20.100c1.100-.7 2.600-1.100 4.300-1.200M10.700 14.300c.7-.6 1.600-.9 2.700-1" opacity=".35"/>'.replace('00',''),
  duda='<path d="M14 18.600v-1.500c0-3.200 5-3.700 5-8 0-2.900-2.200-4.900-5.100-4.900-2.800 0-4.900 1.900-4.900 4.500 0 1.900 1.300 3.200 3 3.200 1.400 0 2.400-.9 2.400-2.200"/><circle cx="14" cy="22.400" r="1.500"/>'.replace('00',''),
  libro='<path d="M14 9c-2-1.600-5-2.200-9-2v13c4-.2 7 .4 9 2 2-1.600 5-2.200 9-2V7c-4-.2-7 .4-9 2z"/><path d="M14 9v13"/><path d="M7.800 10.600c1.400 0 2.700.2 3.700.6M7.800 14c1.400 0 2.700.2 3.700.6M20.200 10.600c-1.400 0-2.700.2-3.700.6M20.200 14c-1.400 0-2.700.2-3.700.6" opacity=".35"/>'.replace('00',''),
  giro='<circle cx="14" cy="14" r="9" opacity=".3"/><path d="M5 14a9 9 0 0 1 13.500-7.790"/><circle cx="18.500" cy="6.210" r="1.500" fill="currentColor" stroke="none"/><path d="M23 14a9 9 0 0 1-13.500 7.790"/><circle cx="9.500" cy="21.790" r="1.500" fill="currentColor" stroke="none"/>'.replace('500','5').replace('10"','1"'),
  lapiz='<path d="M7 21l1.100-4.300L18.900 5.900a1.700 1.700 0 0 1 2.400 0l.8.8a1.700 1.700 0 0 1 0 2.400L11.300 19.900z"/><path d="M17 7.800l3.200 3.200"/>'.replace('00','')+suelo,
  loto='<path d="M14 20.500c-2.900-2.500-3.900-5.200-3.900-7.600s1.500-5 3.900-6.900c2.400 1.900 3.900 4.500 3.900 6.900s-1 5.100-3.900 7.600z"/><path d="M10.200 12.200c-1.900-.8-3.700-1-5.400-.6.3 4.700 3.600 8.500 9.200 8.900 5.600-.4 8.900-4.200 9.200-8.900-1.700-.4-3.500-.2-5.400.6"/><path d="M14 17.500v-5" opacity=".35"/>'.replace('00','')+suelo).items():G[k]=('0 0 28 28',1.25,x)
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
PI=iter([('pausas','focus'),('ver','premium'),('hojas','focus'),('llave','premium'),('piedras','extra'),('duda','focus')])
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
  .molino { --l: url('/app/paisaje/assets/trigal.webp'); width: 560px; left: auto; right: -62px; transform: none; bottom: auto; top: 148px; }
  .portada .nota { max-width: 12em; }
  .portada h1 { padding-top: 0; font-size: clamp(36px, 9.5vw, 62px); margin-bottom: 16px; } .portada .lede { font-size: 16px; margin-bottom: 20px; } .portada .idioma { float: right; margin: 7px 0 0 8px; } .portada .lam { background: linear-gradient(90deg, transparent 50%, var(--tinta) 74%); }
  .costa::before { content: ''; position: absolute; z-index: -2; left: calc(var(--x) - 8px); width: 20px; top: 0; bottom: 0; background: linear-gradient(transparent, var(--paper) 60px, var(--paper) calc(100% - 60px), transparent); }
  .hoja { background: var(--hoja); border: 1px solid var(--filo); border-radius: 18px; box-shadow: var(--sh); }
  /* Los nodos de la línea del día de la app (RitmoLinea.jsx). */
  .gl { display: block; width: 100%; height: 100%; }
  .nodo { flex: 0 0 auto; display: flex; align-items: center; justify-content: center; gap: 2px; width: 32px; height: 32px; padding: 5px; border-radius: 99px; color: var(--c); background: var(--hoja); border: 1px solid color-mix(in srgb, var(--c) 50%, transparent); }
  /* La misma línea baja por el margen y cada título es una parada; se llena al bajar. */
  section::before, section::after { display: none; }
  .jornada { position: relative; --x: 9px; } .jornada section { padding-top: 33px; padding-bottom: 30px; }
  .jornada::before, .jornada::after { content: ''; position: absolute; left: var(--x); top: 0; width: 4px; border-radius: 2px; background: var(--paper-3); bottom: 0; }
  .jornada::after { background: color-mix(in srgb, var(--focus) 45%, var(--paper-3)); bottom: auto; height: min(var(--hecho, 0px), 100%); }
  .jornada section { z-index: 1; } .jornada section:last-of-type::before { display: block; z-index: -1; left: calc(var(--x) - 2px); width: 8px; border: 0; top: 49px; background: var(--paper); }
  .parada { position: absolute; left: calc(var(--x) - 12px); top: 37px; width: 28px; height: 28px; padding: 4px; box-shadow: 0 0 0 4px var(--paper); transition: background-color .4s; }
  .parada.hecha { background: color-mix(in srgb, var(--c) 18%, var(--hoja)); border-color: var(--c); }
  /* Gratis y PACE completo, cada uno en su hoja. */
  .hojas .hoja { padding: 24px 18px 14px; } .hojas h2 { margin: 0; } .hojas .sub { font: italic 400 20px/1.2 var(--display); color: var(--ink-3); margin: 2px 0 14px; }
  .completo { border-color: color-mix(in srgb, var(--premium) 55%, var(--filo)); } .completo .sub { color: var(--premium); }
  .filas { list-style: none; margin: 0; padding: 0; } .filas li { display: flex; align-items: center; gap: 14px; padding: 12px 0; border-top: 1px dashed var(--line); }
  .filas .nodo { width: 38px; height: 38px; padding: 7px; background: color-mix(in srgb, var(--c) 9%, var(--hoja)); } .filas b { display: block; font: italic 500 21px/1.15 var(--display); color: var(--ink); } .filas small { display: block; font-size: 14px; line-height: 1.35; color: var(--ink-3); margin-top: 2px; }
  /* Las cuatro pausas: cada una con su glifo (ActivityBar.jsx) y el paisaje de su biblioteca. */
  .pausas { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 22px; }
  .pausas > div { position: relative; isolation: isolate; overflow: hidden; border-radius: 16px; min-height: 186px; padding: 14px; color: #FBF8EF; background: var(--c); box-shadow: var(--sh); }
  .pausas > div::after { content: ''; position: absolute; z-index: -1; inset: 0; background: var(--l) 100% 100% / var(--w, 96%) auto no-repeat; }
  .pausas .g { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: #FBF8EF; color: var(--c); box-shadow: 0 0 0 3px var(--c), 0 0 0 4px rgba(251,248,239,.55); margin: 3px 0 10px 3px; }
  .pausas svg { width: 23px; height: 23px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
  .pausas b { display: block; font: italic 500 25px/1 var(--display); } .pausas small { display: block; font-size: 13px; line-height: 1.3; margin-top: 3px; max-width: 8.6em; }
  .pausas .r { --w: 84%; --c: #A85E43; --l: url('/premium/pausa-respira.webp'); } .pausas .e { --c: #55647A; --l: url('/premium/pausa-estira.webp'); }
  .pausas .m { --c: #7C6038; --l: url('/premium/pausa-mueve.webp'); } .pausas .h { --c: #44707E; --l: url('/premium/pausa-agua.webp'); }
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
  .cierre { position: relative; isolation: isolate; text-align: center; padding: 33px 0 0; } .cierre .botones { justify-content: center; } .cierre h2 { margin-bottom: 20px; }
  .cierre .lam { position: relative; --l: url('/app/paisaje/assets/prado-vaca.webp'); -webkit-mask-size: cover; mask-size: cover; -webkit-mask-position: 100% 100%; mask-position: 100% 100%; height: 270px; aspect-ratio: auto; margin-top: -52px; z-index: -1; }
  footer { border-top: 0; }
  @media (min-width: 700px) {
    .portada .foto { max-width: none; margin-top: 44px; } .portada .lam { background: var(--tinta); }
    .molino { --a: min(100vw, 1680px); width: calc(var(--a) * 1.04); right: auto; left: 50%; transform: translateX(-50%); top: calc(376px - var(--a) * .29); }
    .portada > div:first-child { text-align: center; } .portada h1, .lede { margin-left: auto; margin-right: auto; } .portada .botones { justify-content: center; } .portada .boton { min-height: 44px; padding: 8px 23px; font-size: 17px; }
    .portada .idioma { float: none; position: absolute; right: 0; top: 12px; margin: 0; }
    .pausas { grid-template-columns: repeat(4, 1fr); gap: 16px; } .pausas > div { min-height: 196px; }
    .portada .nota { max-width: none; }
    .costa { padding: 90px 0 60px; } .costa .lam { width: min(100vw, 1500px); top: 50%; transform: translate(-50%, -53%); }
    .cierre .lam { height: 47.5vw; margin-top: -8vw; }
  }
  @media (min-width: 900px) {
    .portada { padding-top: 34px; } .portada h1 { max-width: 8.6em; } .lede { max-width: 27em; }
    .portada .foto { margin: 52px 0 0; }
    .jornada { --x: 29px; } .jornada section { padding-top: 48px; padding-bottom: 45px; } .parada { width: 42px; height: 42px; padding: 6px; left: calc(var(--x) - 19px); top: 52px; } .jornada section:last-of-type::before { top: 74px; }
    .hojas { gap: 28px; } .hojas .hoja { padding: 34px 34px 20px; } .filas li { padding: 14px 0; } .filas b { font-size: 23px; }
    .pausas { gap: 20px; margin-top: 30px; } .pausas > div { min-height: 218px; padding: 18px; }
    .pausas .g { width: 42px; height: 42px; margin: 4px 0 12px 4px; } .pausas svg { width: 28px; height: 28px; } .pausas b { font-size: 31px; }
    #precio { padding-bottom: 60px; } .costa { margin-left: -88px; padding: 90px 0 110px; } .cierre { padding-top: 52px; }
  }
  @media (min-width: 1140px) { .pausas > div { --w: 112%; } .pausas .r { --w: 108%; } .pausas .e { --w: 100%; } .pausas small { font-size: 14px; } }
</style>
<!-- WEB''')
from PIL import Image,ImageOps
for k,n in dict(breath='respira',sauce='estira',puente='mueve',fuente='agua').items():
    al=Image.open(W+'app/paisaje/assets/'+k+'.webp').convert('RGBA').split()[3]
    if k=='breath':al=ImageOps.mirror(al)
    if k=='breath': # la caña sola a la derecha y la hoja, abajo, sobre su onda: sin nada detrás del texto
        w,h=al.size;hoja=al.crop((round(w*.58),round(h*.37),round(w*.71),round(h*.51)));al.paste(0,(0,0,round(w*.8),h));al.paste(hoja,(round(w*.5),round(h*.75)))
    w,h=al.size;al=al.crop((round(w*.28),0,w,h));al=al.resize((560,round(560*al.height/al.width)),Image.LANCZOS)
    rampa=Image.new('L',(560,1));rampa.putdata([min(255,round(255*max(0,x-10)/130)) for x in range(560)])
    from PIL import ImageChops
    al=ImageChops.multiply(al,rampa.resize(al.size)).point(lambda v:round(v*.88))
    t=Image.new('RGBA',al.size,(251,248,239,0));t.putalpha(al);t.save(W+'premium/pausa-'+n+'.webp',quality=82,method=6)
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
