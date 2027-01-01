/* PACE · «Cuatro semanas en el valle», prototipo. El calendario no va por fechas, va a tu paso: siempre toca la siguiente, se
   abre una al día y nada se pierde ni se cuenta. Al acabar cada pausa, el sol avanza y ese trozo del valle se queda encendido.
   ?libre=1 deja abrir las cinco grabadas seguidas; ?en=12 enseña cómo queda con doce hechas, sin guardar nada. */
(function () {
  'use strict';
  var CLAVE = 'pace.calendario.v1', EJ = '/app/glyphs/assets/ejercicios/', q = new URLSearchParams(location.search), $ = function (s) { return document.querySelector(s); };
  var C = { Respira: '#C97A5D', Estira: '#6B7A8F', Mueve: '#9A7B4F', 'Hidrátate': '#5F8A9B' };
  /* Cada sitio del valle y el gesto que pide. x, y: el centro de su ventana en la tira (3150 x 760). Grabadas, las cinco primeras. */
  var V = [
    ['Las flores', 340, 540, 'Mueve', 'Dos minutos para las manos.', 'abrir-y-cerrar-el-puno'], ['El árbol', 810, 400, 'Estira', 'Dos minutos para crecer un poco.', 'inclinacion-de-tronco'], ['El poste', 1560, 540, 'Estira', 'Dos minutos para el cuello, la espalda y los ojos.', 'rotacion-toracica-de-pie'], ['La higuera', 2300, 270, 'Mueve', 'Dos minutos para los hombros y las piernas.', 'bisagra-de-cadera'], ['La fuente', 2810, 490, 'Hidrátate', 'Dos minutos para ir a por agua.', ''],
    ['El molino', 430, 470, 'Estira'], ['Los juncos', 850, 540, 'Mueve'], ['El sauce', 1600, 300, 'Estira'], ['Los cipreses', 2080, 450, 'Mueve'], ['La espiga', 2830, 330, 'Mueve'],
    ['El loto', 290, 540, 'Respira'], ['La escalera', 930, 450, 'Mueve'], ['El puente', 1600, 540, 'Estira'], ['El castaño', 2300, 330, 'Mueve'], ['Las setas', 2920, 560, 'Mueve'],
    ['El lago', 430, 400, 'Respira'], ['La barca', 900, 540, 'Estira'], ['El pueblo', 1720, 330, 'Hidrátate'], ['El farol', 2310, 540, 'Respira'], ['El olivo', 2800, 380, 'Respira']];
  var GOTA = '<svg viewBox="0 0 100 130" aria-hidden="true"><path d="M50 10C56 42 82 58 82 86a32 32 0 0 1-64 0C18 58 44 42 50 10Z" fill="none" stroke="#1F1C17" stroke-width="2"/><path d="M20 78q7.500-4 15 0t15 0 15 0 15 0q2 4 2 8a32 32 0 0 1-64 0q0-4 2-8Z" fill="#5F8A9B" opacity=".55"/></svg>';
  var GRABADAS = 5, CIELO = [['#F3D3BC', '0%'], ['#F4E2B0', '45%'], ['#EDC48C', '70%'], ['#CDB4C4', '100%']];
  var d; try { d = JSON.parse(localStorage.getItem(CLAVE)); } catch (e) {} d = d || { hechas: 0, visto: 0, dia: '' };
  function guardar() { if (!q.has('en')) try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch (e) {} }
  function hoy() { var n = new Date(); return n.getFullYear() + '-' + (n.getMonth() + 1) + '-' + n.getDate(); }
  if (q.get('libre') === '1') { d.libre = true; guardar(); } if (q.has('en')) d = { hechas: Math.max(0, Math.min(20, +q.get('en') || 0)), visto: +q.get('en') || 0, libre: true };
  var hechas = d.hechas, toca = hechas + 1, puede = (d.libre || d.dia !== hoy()) && toca <= 20;

  /* LA HOJA */
  var hoja = $('#hoja'), filas = [], v = [];
  for (var r = 0; r < 4; r++) {
    var f = document.createElement('div'); f.className = 'fila'; f.style.setProperty('--img', 'url(/prado/calendario/s' + (r + 1) + '.webp)'); f.style.setProperty('--cielo', CIELO[r][0]); f.style.setProperty('--de', CIELO[r][1]);
    f.innerHTML = '<div class="tinta"></div><div class="vivo"><div class="tinta"></div></div>'; hoja.appendChild(f); filas.push(f);
    for (var c = 0; c < 5; c++) (function (n) {
      var s = V[n - 1], b = document.createElement('button'), x = s[1] - 170, y = s[2] - 190, t = b.style; b.type = 'button'; b.className = 'v'; t.left = c * 20 + '%';
      t.setProperty('--x', (x - c * 630) / 6.3 + '%'); t.setProperty('--y', y / 7.6 + '%'); t.setProperty('--bx', x / 28.1 + '%'); t.setProperty('--by', y / 3.8 + '%'); t.setProperty('--c', C[s[3]]);
      b.innerHTML = '<i class="dentro">' + (n === 5 ? GOTA : s[5] ? '<img alt="" src="' + EJ + s[5] + '.webp">' : '') + '</i><i class="hojita"><span class="num">' + n + '</span></i>';
      if (n < toca) b.classList.add('hecha'); if (n === toca && puede) b.classList.add('es-hoy');
      b.setAttribute('aria-label', n < toca ? s[0] + ', hecha. Repetirla' : 'Ventana ' + n + (n === toca && puede ? ', abrir' : ', cerrada')); if (n < toca) b.title = s[0];
      b.addEventListener('click', function () { if (n < toca && n <= GRABADAS) location.href = pausa(n); else if (n === toca && puede) abrir(); else if (n > toca || !puede) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); $('#d').textContent = puede ? 'Esa es la ' + n + '. Aún no has llegado: hoy toca la ' + toca + '.' : 'Esa es la ' + n + '. Mañana se abre la ' + toca + '.'; } });
      f.appendChild(b); v.push(b);
    })(r * 5 + c + 1);
  }
  function pausa(n) { return '/prado/ahora/?p=v' + n; }
  function encender(h) { filas.forEach(function (f, i) { var k = Math.max(0, Math.min(5, h - i * 5)); f.style.setProperty('--p', k === 5 ? '108%' : k ? k * 20 + 2 + '%' : '0%'); }); }
  function sol(n) { if (n > 20) return; var s = V[n - 1], e = document.createElement('div'); e.className = puede ? 'sol' : 'sol espera'; e.style.left = s[1] / 31.5 + '%'; e.style.top = s[2] / 7.6 + '%'; filas[Math.floor((n - 1) / 5)].prepend(e); }
  encender(d.visto); if (d.visto !== hechas) { setTimeout(function () { encender(hechas); }, 500); d.visto = hechas; guardar(); } sol(toca);

  /* LO DE HOY */
  function decir(t, x) { $('#t').textContent = t; $('#d').textContent = x; }
  function cerrada() {
    v.forEach(function (b) { b.classList.remove('abierta'); }); $('#ir').hidden = $('#luego').hidden = true; $('#abrir').hidden = !puede || toca > GRABADAS;
    if (toca > 20) decir('El valle entero', 'Veinte pausas. Puedes volver a cualquier sitio cuando quieras.');
    else if (toca > GRABADAS) decir('La ventana ' + toca, 'En esta prueba solo están grabadas las cinco primeras. Toca un sitio encendido para volver a él.');
    else if (!puede) decir('Hasta mañana', 'La ' + toca + ' se abre mañana, o el día que vuelvas.');
    else decir('La ventana ' + toca, hechas ? 'Te está esperando.' : 'Empieza por aquí, cuando te venga bien.');
  }
  function abrir() {
    if (toca > GRABADAS) return cerrada(); var s = V[toca - 1]; v[toca - 1].classList.add('abierta');
    decir(s[0], s[4]); $('#abrir').hidden = true; $('#ir').hidden = $('#luego').hidden = false; $('#ir').href = pausa(toca); $('#ir').focus({ preventScroll: true });
  }
  $('#abrir').addEventListener('click', abrir); $('#luego').addEventListener('click', function () { cerrada(); $('#abrir').focus({ preventScroll: true }); }); cerrada();
})();
