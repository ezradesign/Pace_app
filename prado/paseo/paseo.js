/* PACE · «El paseo», prototipo de formato. Una pausa contada, no ordenada: la voz te lleva por el valle y cada dibujo pide
   su movimiento (coges higos, giras como el molino, te inclinas como el sauce). El audio manda; el dibujo lo sigue, para
   quien quiera mirar. El guion y sus tiempos los hace docs/prado/paseo.py. Usa el valle y el sol del prototipo anterior. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, ALTO = 760, ANCHO = 12600, LEJOS = 8200, VACAS = [1130, 3080, 5720];
  var COLOR = { Respira: '#C97A5D', Estira: '#6B7A8F', Mueve: '#9A7B4F', 'Hidrátate': '#5F8A9B' }, EJ = '/app/glyphs/assets/ejercicios/';
  var k = new Sol($('#valle'), { vaca: .1, suelo: .8 }), guion = null, a = new Audio(), t = 0, antes = 0, z = 0, andando = false, acabado = false;
  /* Qué pausa toca. La cita del calendario abre siempre el mismo enlace (/prado/ahora/) y detrás cambia con el día. */
  var SEMANA = ['agua', 'hombros', 'piernas', 'la-higuera', 'espalda', 'respira', 'agua'], TODAS = ['hombros', 'piernas', 'la-higuera', 'espalda', 'respira', 'agua'];
  var pedida = new URLSearchParams(location.search).get('p'), ventana = /^v[1-5]$/.test(pedida) ? +pedida.slice(1) : 0, cual = ventana ? pedida : TODAS.indexOf(pedida) >= 0 ? pedida : document.body.dataset.p === 'hoy' ? SEMANA[new Date().getDay()] : 'la-higuera';
  a.preload = 'auto'; a.src = '/prado/paseo/' + cual + '.mp3';
  function suave(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function mezcla(x, y, u) { return x + (y - x) * u; }
  function donde(s) { var A = guion.anda, i = 0; while (i < A.length - 1 && A[i + 1][0] <= s) i++; if (i === A.length - 1) return A[i][1]; var p = A[i], q = A[i + 1]; return mezcla(p[1], q[1], suave((s - p[0]) / (q[0] - p[0]))); }
  function ultimo(l, s) { var r = null; for (var i = 0; i < l.length; i++) if (l[i].t <= s) r = l[i]; return r; }
  /* Cuánto aire hay, de 0 a 1, en la respiración del banco. */
  function aire(s) { var c = ultimo(guion.aire, s); if (!c) return 0; var u = suave((s - c.t) / c.d); return c.q === 'inhala' ? u : 1 - u; }

  function pintar(s, dt) {
    var L = k.l; if (!L.medir()) return; var g = L.g, w = L.w, h = L.h, esc = h / ALTO, ve = w / esc, p = s / guion.dura;
    var cam = Math.max(0, donde(s) - ve * (w > 700 ? .5 : .5)), A = guion.aire, r0 = A.length ? A[0].t - 4 : 1e9, r1 = A.length ? A[A.length - 1].t + 6 : 0, quiere = andando && s > r0 && s < r1 ? 1 : 0;
    z = Math.max(0, Math.min(1, z + (quiere ? dt : -dt) / 2.4)); var zz = suave(z), ai = aire(s);
    var x = mezcla((.12 + .7 * p) * w, w * .5, zz), y = mezcla(h * (.5 - .3 * Math.sin(Math.PI * Math.min(1, p * 1.1))), h * .4, zz), D = mezcla(Math.min(h * .2, w * .3), Math.min(h * .62, w * .7), zz) * (1 + .12 * ai * zz), luz = Prado.luz(8.4 + 4 * p);
    g.setTransform(L.d, 0, 0, L.d, 0, 0); g.globalAlpha = 1; g.imageSmoothingQuality = 'high'; g.fillStyle = '#F2EDE0'; g.fillRect(0, 0, w, h);
    var q = g.createRadialGradient(x, y, 0, x, y, Math.max(w, h) * .55); q.addColorStop(0, 'rgba(' + luz + ',.62)'); q.addColorStop(1, 'rgba(' + luz + ',0)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
    var e = { p: p, pausa: false };
    if (zz < .5) k.detras(g, x, y, D, e, '#C0774A', 0, 0, null, cam, esc);
    g.globalAlpha = mezcla(.86, .5, zz); k.hoja(g, 'lejos', cam * .5, esc, LEJOS, w); k.hoja(g, 'valle', cam, esc, ANCHO, w);
    k.vaca.mover(dt, t, 'pasta', 0, .1, {}); VACAS.forEach(function (v) { var u = (v - cam) * esc / w; if (u > -.15 && u < 1.15) L.vaca({ x: u, k: k.vaca.k, mira: -1, paso: null, cola: k.vaca.rabo }); });
    g.globalAlpha = 1;
    if (zz >= .5) { k.aro(g, x, y, D, e, '#C97A5D', 0, 1, 0, null); if (k.loto) { var l = D * (.5 + .26 * ai); g.save(); g.globalAlpha = (zz - .5) * 1.7; g.translate(x, y); g.rotate(ai * .2); g.drawImage(k.loto, -l / 2, -l / 2, l, l); g.restore(); } }
    /* El papel se come los bordes: arriba un poco y abajo del todo, donde van las palabras. */
    var b = g.createLinearGradient(0, h * .84, 0, h); b.addColorStop(0, 'rgba(242,237,224,0)'); b.addColorStop(1, 'rgba(242,237,224,1)'); g.fillStyle = b; g.fillRect(0, h * .84, w, h * .16 + 1);
  }
  var puesto = {};
  function escribir(s) {
    var l = ultimo(guion.lineas, s), q = ultimo(guion.sitios, s), c = ultimo(guion.aire, s), A = guion.aire, fin = A[A.length - 1], txt = l ? l.texto : '';
    if (c && s < fin.t + fin.d && l && l.t < c.t) txt = c.q === 'inhala' ? 'Coge aire' : 'Suéltalo';
    if (txt !== puesto.txt) { puesto.txt = txt; var d = $('#dice'); d.classList.remove('sale'); void d.offsetWidth; d.textContent = txt; d.classList.add('sale'); }
    if (q && q.n !== puesto.n) { puesto.n = q.n; var n = $('#que'); n.textContent = q.pilar; n.style.color = 'color-mix(in oklab, ' + COLOR[q.pilar] + ' 70%, #1F1C17)'; var f = $('#figura'); f.classList.toggle('esta', !!q.figura); if (q.figura) f.src = EJ + q.figura + '.webp'; }
    $('#queda').textContent = Math.max(1, Math.round((guion.dura - s) / 60)) + ' min';
  }
  function estado(n) { document.body.dataset.estado = n; }
  function empezar() { acabado = false; andando = true; estado('andando'); var s = a.play(); if (s && s.catch) s.catch(function () { parar(); $('#aviso').textContent = 'El navegador no ha dejado sonar el audio. Vuelve a pulsar.'; }); }
  function parar() { a.pause(); andando = false; estado(a.currentTime > 1 && !acabado ? 'parado' : 'quieto'); }
  /* Si la ha abierto el calendario de ventanas (prado/calendario/), al llegar casi al final queda hecha. */
  function hecha() {
    if (!ventana) return; var K = 'pace.calendario.v1', n = new Date(), c; try { c = JSON.parse(localStorage.getItem(K)) || { hechas: 0, visto: 0 }; if (ventana !== c.hechas + 1) return; c.hechas = ventana; c.dia = n.getFullYear() + '-' + (n.getMonth() + 1) + '-' + n.getDate(); localStorage.setItem(K, JSON.stringify(c)); } catch (e) {}
  }
  a.addEventListener('timeupdate', function () { if (guion && a.currentTime > guion.dura - 12) hecha(); });
  a.addEventListener('ended', function () { acabado = true; andando = false; estado('fin'); });
  $('#empezar').addEventListener('click', empezar); $('#seguir').addEventListener('click', empezar); $('#otra').addEventListener('click', function () { a.currentTime = 0; empezar(); });
  $('#parar').addEventListener('click', parar);
  $('#callar').addEventListener('click', function () { a.muted = !a.muted; this.textContent = a.muted ? 'Con sonido' : 'Sin sonido'; });
  document.addEventListener('keydown', function (e) { if (e.code !== 'Space' || e.target.closest('button, a')) return; e.preventDefault(); if (andando) parar(); else empezar(); });

  fetch('/prado/paseo/' + cual + '.json').then(function (r) { return r.json(); }).then(function (j) {
    guion = j; $('#titulo').textContent = j.titulo; $('#frase').textContent = j.frase; document.title = j.titulo + ' · PACE (prueba)'; var en = +(new URLSearchParams(location.search).get('en')); if (en) a.currentTime = en;
    return k.listo;
  }).then(function () {
    estado('quieto');
    requestAnimationFrame(function tic(ms) { requestAnimationFrame(tic); if (ms - antes < (andando ? 30 : 120)) return; var dt = Math.min(.25, (ms - antes) / 1000); antes = ms; t += dt; pintar(a.currentTime, dt); if (andando) escribir(a.currentTime); });
  });
  var otra = $('#cambiar'); if (otra && ventana) { otra.textContent = 'Volver'; otra.href = '/prado/calendario/'; $('#volver').hidden = false; } else if (otra) otra.href = '?p=' + TODAS[(TODAS.indexOf(cual) + 1) % TODAS.length];
  window.PASEO = { audio: a, pintar: pintar, escribir: escribir };
})();
