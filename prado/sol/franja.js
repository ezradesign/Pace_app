/* PACE · «El sol», prototipo · LA FRANJA, LA VOZ Y LA PÁGINA. La franja es Document Picture-in-Picture (Edge y Chrome
   de ordenador), como la miniventana de la app. Sin permisos: el día va por el reloj (sol.js). */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, franja = null, ritmo = null, voz = null, indice = {};
  fetch('/prado/voz/indice.json').then(function (r) { return r.json(); }).then(function (j) { indice = j; }, function () {});
  function bucle(win, sol, paso) {
    var vivo = true, antes = 0, t = 0, cada = 66;
    function tic(ms) { if (!vivo) return; win.requestAnimationFrame(tic); if (ms - antes < cada) return; var dt = Math.min(.25, (ms - antes) / 1000); antes = ms; t += dt; cada = paso(dt, t) || 66; }
    sol.listo.then(function () { win.requestAnimationFrame(tic); }); return function () { vivo = false; };
  }
  function escribir(caja, x) {
    caja.toggleAttribute('data-pausa', !!x); if (!x) return;
    var b = caja.querySelector('.dice b'), s = caja.querySelector('.dice span');
    if (b.textContent !== x.n) b.textContent = x.n; if (s.textContent !== x.s) s.textContent = x.s; caja.style.setProperty('--c', x.c);
  }

  /* LA DEMOSTRACIÓN: dos bloques y dos pausas, en bucle y deprisa. */
  (function () {
    var caja = $('#demo'), sol = new Sol(caja.querySelector('canvas'), { solx: .3, vaca: .1, suelo: .78 }), ve = true, reloj = 0, B = 11, D = 16, pasos = document.querySelectorAll('.pasos li');
    if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { ve = l[0].isIntersecting; }).observe(caja);
    bucle(window, sol, function (dt, t) {
      if (!ve || document.hidden) return; reloj += dt;
      var n = Math.floor(reloj / (B + D)), r = reloj - n * (B + D), pausa = r >= B;
      escribir(caja, sol.pintar({ n: n, pausa: pausa, p: pausa ? (r - B) / D : r / B, hora: 8.5 + (n % 7 + r / (B + D)) * 1.8 }, dt, t));
      var c = !pausa ? 0 : r < B + D * .45 ? 1 : 2; if (!pausa && n > 0 && r < 5) c = 3;
      for (var i = 0; i < pasos.length; i++) pasos[i].toggleAttribute('data-ahora', i === c);
    });
  })();

  /* LA VOZ. En Respira, la de la app, al compás del sol; en las demás, la pausa hablada entera. */
  function callar() { if (!voz) return; if (voz.a) try { voz.a.pause(); } catch (e) {} voz = null; }
  function hablar(P, n) {
    callar(); ritmo.hoy(solAhora()).voz++;
    if (P.loto) { voz = { n: n, loto: true, toca: null }; return; }
    var a = new Audio('/prado/voz/' + P.voz + '.mp3'); voz = { n: n, a: a, v: P.voz };
    a.addEventListener('ended', callar); a.addEventListener('error', callar); var s = a.play(); if (s && s.catch) s.catch(callar);
  }
  function rotulo() { var r = ''; if (voz && voz.a && indice[voz.v]) indice[voz.v].rotulos.forEach(function (x) { if (voz.a.currentTime >= x[0]) r = x[1]; }); return voz && voz.a ? r || 'En pie' : null; }
  function compas(x) {
    if (!voz || !voz.loto || !x || x.s === voz.toca) return; voz.toca = x.s;
    var a = new Audio('/app/breathe/voz/sulafat-' + (x.s === 'Inhala' ? 'inhala' : 'exhala') + '.mp3'); voz.a2 = a; a.play().catch(function () {});
  }

  function tocar() {
    var a = solAhora(), e = ritmo.estado(a);
    if (!e.pausa) { ritmo.saltar(a); return; }
    if (voz) { callar(); return; }
    hablar(SolPausas[e.n % SolPausas.length], e.n);
  }
  function abrir() {
    if (franja) return;
    if (!('documentPictureInPicture' in window)) { decir('no'); return; }
    window.documentPictureInPicture.requestWindow({ width: 420, height: 172, disallowReturnToOpener: true }).then(montar, function () { decir('no'); });
  }
  function montar(w) {
    var d = w.document; d.documentElement.lang = 'es'; d.title = 'PACE';
    document.querySelectorAll('style').forEach(function (s) { d.head.appendChild(d.importNode(s, true)); });
    d.body.className = 'franja escena';
    d.body.innerHTML = '<canvas aria-hidden="true"></canvas><div class="dice"><b></b><span></span></div><div class="mando"><span></span><button type="button" class="saltar"></button><button type="button" class="voz"></button></div>';
    var sol = new Sol(d.querySelector('canvas'), { solx: .3, suelo: .78 }), m = d.querySelector('.mando span'), bs = d.querySelector('.saltar'), bv = d.querySelector('.voz');
    ritmo = new Ritmo(solAhora()); var seg = -1;
    function rotular() {
      var e = ritmo.estado(solAhora());
      m.textContent = e.pausa ? '' : (e.queda === 1 ? 'Queda ' : 'Quedan ') + e.queda + ' min'; m.hidden = e.pausa;
      bs.textContent = e.pausa ? 'Ya estoy' : 'Parar ya'; bv.hidden = !e.pausa; bv.textContent = voz ? 'Callar' : 'Con voz';
    }
    bs.addEventListener('click', function () { callar(); ritmo.saltar(solAhora()); rotular(); }); bv.addEventListener('click', function () { tocar(); rotular(); });
    d.querySelector('canvas').addEventListener('click', function () { tocar(); rotular(); });
    var parar = bucle(w, sol, function (dt, t) {
      var a = solAhora(), e, f = new Date(a); ritmo.latido(a); e = ritmo.estado(a);
      if (voz && (!e.pausa || voz.n !== e.n)) callar();
      e.hora = f.getHours() + f.getMinutes() / 60; e.voz = rotulo();
      var x = sol.pintar(e, dt, t); escribir(d.body, x); compas(x);
      if (Math.floor(t) !== seg) { seg = Math.floor(t); rotular(); if (seg % 30 === 0) ritmo.guardar(a); }
      return e.pausa || sol.z > 0 || sol.velo > 0 ? 66 : 200;      // mientras trabajas casi nada se mueve: cinco dibujos por segundo bastan
    });
    w.addEventListener('pagehide', function () { parar(); callar(); ritmo.guardar(solAhora()); franja = null; decir(); });
    franja = { w: w, sol: sol, tocar: tocar }; decir();
  }
  function decir(q) {
    $('#poner').hidden = !!franja;
    $('#estado').textContent = franja ? 'Ya está en tu escritorio. Minimiza esta ventana si quieres, pero no la cierres.' : q === 'no' ? 'Este navegador no puede poner ventanas flotantes. Ábrelo en Edge o en Chrome, en el ordenador.' : '';
  }
  $('#poner').addEventListener('click', abrir);
  if (!('documentPictureInPicture' in window)) decir('no');
  window._sol = { ritmo: function () { return ritmo; }, franja: function () { return franja; }, voz: function () { return voz; }, rotulo: rotulo };
})();
