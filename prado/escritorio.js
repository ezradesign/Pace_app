/* PACE · «El prado», prototipo · LA FRANJA DEL ESCRITORIO Y LA PÁGINA
   ===================================================================
   La franja es Document Picture-in-Picture, como la miniventana de la app: flota sobre las demás ventanas
   en Edge y Chrome de ordenador, y vive mientras siga abierta la pestaña. Si te levantas lo nota la Idle
   Detection API (Edge y Chrome, con permiso); sin ella, solo cuentan la pausa con voz y el ordenador dormido. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var ahora = Jornada.ahora, PAUSAS = ['hombros', 'piernas', 'espalda', 'paseo'], indice = {};
  var franja = null, jornada = null, nota = 'no';              // nota: si se puede saber que te levantas
  fetch('/prado/voz/indice.json').then(function (r) { return r.json(); }).then(function (j) { indice = j; }, function () {});

  /* Pinta un prado a 12 imágenes por segundo, que es como se mueve un dibujo, y no gasta cuando no se ve. */
  function bucle(win, prado, paso, cada) {
    var vivo = true, antes = 0, t = 0;
    function tic(ms) {
      if (!vivo) return;
      win.requestAnimationFrame(tic);
      if (ms - antes < (cada || 80)) return;
      var dt = Math.min(.25, (ms - antes) / 1000); antes = ms; t += dt;
      var e = paso(dt, t); if (e) prado.pintar(e, t);
    }
    prado.listo.then(function () { win.requestAnimationFrame(tic); });
    return function () { vivo = false; };
  }
  function largo(p) { return p.w ? p.h * p.op.vaca / 195 * 300 / p.w : .3; }
  function quieta(win) { try { return win.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function escena(vaca, mas) {
    return Object.assign({ x: vaca.x, k: vaca.k, mira: vaca.mira, paso: vaca.paso, cola: vaca.rabo, siega: vaca.siega }, mas);
  }

  /* LA DEMOSTRACIÓN: una hora en medio minuto, con las cuatro frases de debajo al compás. */
  (function () {
    var c = $('#muestra'), prado = new Prado(c, { vaca: .3, suelo: .88, tope: .9 }), vaca = new Vaca({ continua: true, paso: .2 });
    var n = 1, antes = null, cruce = 1, reloj = 0, flores = 1, ve = true, pasos = document.querySelectorAll('.pasos li'), T = [0, 20, 25, 33, 36];
    if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { ve = l[0].isIntersecting; }).observe(c);
    bucle(window, prado, function (dt, t) {
      if (!ve || document.hidden) return null;
      var q = quieta(window);
      reloj += dt; cruce = Math.min(1, cruce + dt / 1.6);
      if (reloj > T[3] && antes !== n - 1) { antes = n; n++; cruce = 0; flores = Math.min(8, flores + 1); vaca.entra(); }
      if (reloj > T[4] + 4) { reloj = 0; antes = null; }
      var vuelta = reloj > T[3], fase = vuelta || reloj < T[1] ? 'pasta' : reloj < T[2] ? 'mira' : 'ida', p = vuelta ? 0 : Math.min(1, reloj / T[1]);
      vaca.mover(dt, t, fase, p, largo(prado), { quieta: q });
      var cual = vuelta ? 3 : reloj < T[1] ? 0 : reloj < T[2] ? 1 : 2;
      for (var i = 0; i < pasos.length; i++) pasos[i].toggleAttribute('data-ahora', i === cual);
      return escena(vaca, { prado: n, antes: cruce < 1 ? n - 1 : null, cruce: cruce, hora: 8 + ((n * 1.5 + reloj / T[4] * 1.5) % 11), flores: flores, quieta: q });
    }, 60);
  })();

  /* SABER SI TE LEVANTAS. El navegador avisa al minuto de no tocar nada; la cuenta de los tres, en jornada.js. */
  function pedirPermiso() {
    if (!('IdleDetector' in window)) return Promise.resolve('no-hay');
    return Promise.resolve(window.IdleDetector.requestPermission()).then(function (p) { return p === 'granted' ? 'si' : 'no'; }, function () { return 'no'; });
  }
  var vigia = null;
  function vigilar() {
    if (vigia) return;
    vigia = new AbortController();
    var d = new window.IdleDetector();
    d.addEventListener('change', function () {
      if (!jornada) return;
      if (d.userState === 'idle') jornada.ausente(ahora() - 60000);
      else if (d.screenState === 'locked') jornada.ausente(ahora());
      else jornada.presente(ahora());
    });
    d.start({ threshold: 60000, signal: vigia.signal }).catch(function () { nota = 'no'; decir(); });
  }

  /* LA PAUSA CON VOZ: un solo audio que lo dice todo. */
  function empezarVoz() {
    if (!jornada || jornada.voz) return;
    var n = jornada.siguientePausa(PAUSAS), a = new Audio('/prado/voz/' + n + '.mp3');
    jornada.levantarse(ahora(), 'voz'); jornada.voz = { a: a, n: n };
    a.addEventListener('ended', acabarVoz); a.addEventListener('error', acabarVoz);
    var s = a.play(); if (s && s.catch) s.catch(acabarVoz);
    rotular();
  }
  function acabarVoz() {
    if (!jornada || !jornada.voz) return;
    try { jornada.voz.a.pause(); } catch (e) {}
    jornada.voz = null; jornada.inicio = ahora(); rotular();
  }

  /* LA FRANJA */
  var FRASES = { mira: 'Se ha acabado la hierba', ida: 'Te espera en el prado siguiente' };
  function rotular() {
    if (!franja) return;
    var e = jornada.estado(ahora()), v = jornada.voz, r = '';
    if (v) { (indice[v.n] ? indice[v.n].rotulos : []).forEach(function (x) { if (v.a.currentTime >= x[0]) r = x[1]; }); }
    var texto = v ? r || 'En pie' : FRASES[e.fase] || (e.min < 1 ? 'Acaba de llegar' : e.min + ' min pastando');
    if (franja.texto.textContent !== texto) franja.texto.textContent = texto;
    var b = v ? 'Ya estoy' : 'Pausa con voz'; if (franja.boton.textContent !== b) franja.boton.textContent = b;
    franja.caja.toggleAttribute('data-voz', !!v);
  }
  function abrir() {
    if (franja) return;
    if (!('documentPictureInPicture' in window)) { nota = 'sin-franja'; decir(); return; }
    /* El permiso y la ventana, en el mismo toque: el permiso va primero porque no gasta el toque. */
    var permiso = pedirPermiso();
    window.documentPictureInPicture.requestWindow({ width: 420, height: 172, disallowReturnToOpener: true }).then(function (w) {
      montar(w);
      permiso.then(function (p) { nota = p; if (p === 'si') vigilar(); decir(); });
    }, function () { nota = 'sin-franja'; decir(); });
  }
  function montar(w) {
    var d = w.document;
    d.documentElement.lang = 'es'; d.title = 'El prado';
    document.querySelectorAll('style').forEach(function (s) { d.head.appendChild(d.importNode(s, true)); });
    d.body.className = 'franja';
    d.body.innerHTML = '<canvas aria-hidden="true"></canvas><div class="mando"><span></span><button type="button"></button></div>';
    var prado = new Prado(d.querySelector('canvas')), vaca = new Vaca();
    jornada = jornada || new Jornada(ahora()); jornada.inicio = jornada.ultimo = ahora(); jornada.aus = null;
    franja = { w: w, prado: prado, vaca: vaca, caja: d.body, texto: d.querySelector('.mando span'), boton: d.querySelector('.mando button') };
    var antes = null, cruce = 1, n = jornada.d.prado, seg = 0;
    jornada.alLevantarse = function () { pintarDiario(); };
    franja.boton.addEventListener('click', function () { if (jornada.voz) acabarVoz(); else empezarVoz(); });
    d.querySelector('canvas').addEventListener('click', function () { vaca.alza = franja.t + 5; });
    vaca.x = .95;
    var parar = bucle(w, prado, function (dt, t) {
      var h = ahora(), e, q = quieta(w);
      franja.t = t; jornada.latido(h); e = jornada.estado(h);
      if (e.prado !== n) { antes = n; n = e.prado; cruce = 0; vaca.entra(); }
      cruce = Math.min(1, cruce + dt / 1.6);
      vaca.op.continua = Jornada.PRISA > 20; vaca.op.asoma = 720 / Math.min(Jornada.PRISA, 40);
      vaca.mover(dt, t, e.fase, e.p, largo(prado), { quieta: q });
      if (Math.floor(t) !== seg) { seg = Math.floor(t); rotular(); if (seg % 30 === 0) { jornada.guardar(); pintarDiario(); } }
      var f = new Date(h);
      return escena(vaca, { prado: n, antes: cruce < 1 ? antes : null, cruce: cruce, hora: f.getHours() + f.getMinutes() / 60, flores: e.flores, quieta: q, apagada: e.fase === 'ida' });
    });
    w.addEventListener('pagehide', function () {
      parar(); acabarVoz(); jornada.guardar(); if (vigia) { vigia.abort(); vigia = null; }
      franja = null; decir('cerrada'); pintarDiario();
    });
    rotular(); decir();
  }

  /* LO QUE DICE LA PÁGINA */
  function decir(que) {
    var b = $('#poner'), s = $('#estado'), t = '';
    b.hidden = !!franja;
    if (nota === 'sin-franja') t = 'Este navegador no puede poner ventanas flotantes. Abre esta página en Edge o en Chrome, en el ordenador.';
    else if (franja) {
      t = 'Ya está en tu escritorio. Minimiza esta ventana si quieres, pero no la cierres: la vaca vive aquí.';
      if (nota === 'no') t += ' Sin el permiso no notará cuándo te levantas; tendrás que usar «Pausa con voz».';
      if (nota === 'no-hay') t += ' Este navegador no deja notar cuándo te levantas. En Edge y en Chrome sí.';
    } else if (que === 'cerrada') t = 'La has quitado del escritorio. Puedes volver a ponerla cuando quieras.';
    s.textContent = t;
  }
  function pintarDiario() {
    var r = (jornada || new Jornada(ahora())).resumen();
    $('#diario').hidden = !r; $('#dias').textContent = r;
  }
  $('#poner').addEventListener('click', abrir);
  $('#copiar').addEventListener('click', function () { var b = this; navigator.clipboard.writeText($('#dias').textContent).then(function () { b.textContent = 'Copiado'; setTimeout(function () { b.textContent = 'Copiar'; }, 2000); }, function () {}); });
  var oida = null;
  $('#oir').addEventListener('click', function () {
    var b = this;
    if (oida) { oida.pause(); oida = null; b.textContent = 'Oír una'; return; }
    oida = new Audio('/prado/voz/hombros.mp3'); b.textContent = 'Parar'; oida.play();
    oida.addEventListener('ended', function () { oida = null; b.textContent = 'Oír una'; });
  });
  if (!('documentPictureInPicture' in window)) { nota = 'sin-franja'; decir(); }
  pintarDiario();
  window._prado = { jornada: function () { return jornada; }, franja: function () { return franja; } };
})();
