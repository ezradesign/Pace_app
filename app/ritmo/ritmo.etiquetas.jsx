/* PACE · A tu ritmo · LAS ETIQUETAS DE LA LÍNEA DEL DÍA, EN UN ALTO FIJO (Ez, 24 dic. 2026)
   =====================================================================================
   Ez: «el círculo tiene que ser siempre del mismo tamaño si es posible y me gusta que cada
   actividad tenga descripción». El aro se queda con el alto que deja la tarjeta del día, y las
   etiquetas crecían hasta tres filas: 451 px por libre, 436 con la jornada de 9:00 y 342 con
   18 paradas, a 1906×867. Ahora la zona mide siempre RITMO_ZONA, con las paradas que haya, y lo
   que cambia es cuánto se dice en ella. Se prueba de más a menos y se queda lo primero que cabe:

     1. una fila entera: hora, nombre y «2 min · Mueve»;
     2. dos filas compactas: «9:45 · 2 min» y el nombre debajo (el módulo ya lo dice el dibujo);
     3. lo mismo, con «Pausa larga» en vez de sus dos rutinas;
     4. y si aun así no caben todos, la hora sola donde se pisarían: antes lo pasado, y nunca la
        parada que toca. Su nombre sigue en el title, en el aria-label y en la ficha.

   CÓMO SE COLOCAN. Cada etiqueta va bajo su parada o corrida un poco a un lado, en la fila de
   arriba o en la de abajo, sin pisar a otra, sin salirse del marco y sin que el hilo de una de
   abajo cruce el texto de una de arriba. Se recorren de izquierda a derecha guardando las mejores
   maneras de llegar hasta aquí (ritmoRepartir, pura): colocar cada una en el primer sitio libre
   dejaba días con hueco de sobra en tres filas.

   Con el navegador ampliado ([data-pace-home-dia-fila]) solo van las horas y la zona encoge a
   ellas: ahí el aro ya está en su suelo (home-geometry.medidas.js). */

var RITMO_ZONA = 64;        /* px bajo la línea: con esto el aro llega al tamaño que tiene por libre */
var RITMO_ETIQ_AIRE = 8;    /* entre dos etiquetas de la misma fila */
var RITMO_ETIQ_HILO = 5;    /* entre un hilo y el texto que tiene al lado */
var RITMO_ETIQ_BORDE = 14;  /* lo que una etiqueta puede salir de la línea, dentro del padding del panel */

/* `l`: [{ x, w }], el centro de cada parada y el ancho de su etiqueta, de izquierda a derecha;
   `ancho`, el de la línea; `filas`, 1 o 2. Devuelve { sitios: [{ fila, dx }] }, o { falla: i }
   con la primera que no cabe. */
function ritmoRepartir(l, ancho, filas) {
  var estados = [{ a: -Infinity, b: -Infinity, coste: 0, prev: null }];
  for (var i = 0; i < l.length; i++) {
    var x = l[i].x, w = l[i].w, tope = Math.max(0, w / 2 - 8);
    var min = -RITMO_ETIQ_BORDE - (x - w / 2), max = ancho + RITMO_ETIQ_BORDE - (x + w / 2);
    var base = Math.max(min, Math.min(max, 0));
    var sig = [];
    for (var k = -6; k <= 6; k++) {
      var dx = base + k * 6;
      if (dx < min - 0.5 || dx > max + 0.5 || (k && Math.abs(dx) > tope)) continue;
      var izq = x + dx - w / 2, der = x + dx + w / 2, corre = (k * k) / 4;
      estados.forEach(function (e) {
        if (izq >= e.a) sig.push({ a: der + RITMO_ETIQ_AIRE, b: e.b, coste: e.coste + corre, prev: e, fila: 0, dx: dx });
        /* Abajo, el hilo baja por la fila de arriba: ni toca lo ya puesto ni lo que venga. */
        if (filas > 1 && izq >= e.b && x - RITMO_ETIQ_HILO >= e.a - RITMO_ETIQ_AIRE) {
          sig.push({ a: Math.max(e.a, x + RITMO_ETIQ_HILO), b: der + RITMO_ETIQ_AIRE, coste: e.coste + corre + 2, prev: e, fila: 1, dx: dx });
        }
      });
    }
    if (!sig.length) return { falla: i };
    /* Fuera las que ocupan más y cuestan más que otra: quedan pocas y el día entero es un momento. */
    sig.sort(function (p, q) { return p.coste - q.coste; });
    estados = [];
    for (var j = 0; j < sig.length && estados.length < 80; j++) {
      var s = sig[j];
      if (!estados.some(function (e) { return e.a <= s.a && e.b <= s.b; })) estados.push(s);
    }
  }
  var sitios = [];
  for (var e = estados[0]; e && e.prev; e = e.prev) sitios.unshift({ fila: e.fila, dx: e.dx });
  return { sitios: sitios };
}

/* Mide las etiquetas de la línea, elige cuánto dicen y las coloca. No devuelve nada. */
function ritmoColocarEtiquetas(lin, zona) {
  if (!lin || !zona || !lin.offsetParent) return;   /* oculta (piel móvil) */
  var l = Array.prototype.slice.call(lin.querySelectorAll('[data-pace-ritmo-etiq]'));
  if (!l.length) return;
  var marco = paceCaja(lin);
  var nodos = l.map(function (e) { return e.offsetParent; });
  var cajas = nodos.map(function (n) { return paceCaja(n); });
  var xs = cajas.map(function (c) { return c.left + c.width / 2 - marco.left; });
  var pasada = nodos.map(function (n) { return n.classList.contains('pace-rt-pasado'); });
  var toca = nodos.findIndex(function (n) { return n.classList.contains('pace-rt-toca'); });
  var sola = l.map(function () { return false; });
  var poner = function (nivel) {
    lin.setAttribute('data-etiquetas', nivel);
    l.forEach(function (e, i) { e.classList.toggle('pace-rt-sola', sola[i]); });
  };
  var repartir = function (filas) {
    return ritmoRepartir(l.map(function (e, i) { return { x: xs[i], w: paceCaja(e).width }; }), marco.width, filas);
  };
  var alto = function () { return Math.max.apply(null, l.map(function (e) { return e.offsetHeight; })); };

  var soloHoras = !!lin.closest('[data-pace-home-dia-fila]');
  poner('entera');
  var r = repartir(1);
  if (soloHoras && !r.sitios) r = repartir(2);
  if (!soloHoras && (!r.sitios || alto() > RITMO_ZONA - 8)) {
    poner('junta');
    r = repartir(2);
    if (!r.sitios) { poner('corta'); r = repartir(2); }
    /* La hora sola, donde se pisan: una pasada cercana si la hay; si no, la que no cabía. */
    for (var n = 0; !r.sitios && n < l.length; n++) {
      var f = r.falla, cerca = [f - 1, f - 2, f - 3].filter(function (i) { return i >= 0 && !sola[i]; });
      var quien = cerca.filter(function (i) { return pasada[i]; })[0];
      if (quien == null) quien = !sola[f] && f !== toca ? f : cerca.filter(function (i) { return i !== toca; })[0];
      if (quien == null) break;
      sola[quien] = true;
      poner('corta');
      r = repartir(2);
    }
  }
  /* Ni con las horas solas: se queda cada una bajo su parada. Con el panel ancho no pasa. */
  var sitios = r.sitios || l.map(function () { return { fila: 0, dx: 0 }; });
  var fila = alto();
  l.forEach(function (e, i) {
    var s = sitios[i], y = 30 + (s.fila ? fila + 4 : 0);
    e.style.top = (y - (cajas[i].top - marco.top)) + 'px';
    e.style.marginLeft = Math.round(s.dx) + 'px';
    e.style.setProperty('--rt-hilo', Math.round(-s.dx) + 'px');
    e.style.setProperty('--rt-sube', (y - 26) + 'px');
    e.classList.toggle('pace-rt-alta', !!s.fila);
  });
  var fondo = Math.max.apply(null, l.map(function (e) { return paceCaja(e).bottom; }));
  zona.style.height = (soloHoras ? Math.ceil(fondo - paceCaja(zona).top + 2) : RITMO_ZONA) + 'px';
}

/* NI UN BACKTICK DENTRO DEL TEMPLATE LITERAL. Va tras ritmo.css.jsx y RitmoPiezas.jsx. */
(function () {
  if (document.getElementById('pace-ritmo-etiquetas-css')) return;
  const s = document.createElement('style');
  s.id = 'pace-ritmo-etiquetas-css';
  s.textContent = `
.pace-rt-etiq { position: absolute; top: 30px; left: 50%; transform: translateX(-50%); width: max-content;
  text-align: center; line-height: 1.22; white-space: nowrap; pointer-events: none; }
.pace-rt-etiq.pace-rt-alta::before { content: ''; position: absolute; left: calc(50% + var(--rt-hilo, 0px)); bottom: 100%; height: var(--rt-sube, 40px); border-left: 1px solid var(--line); }
.pace-rt-etiq.pace-rt-final { text-align: right; }
.pace-rt-etiq > span { display: block; }
.pace-rt-etiq .pace-rt-h { font-size: 10px; letter-spacing: 0.06em; color: var(--ink-3); font-variant-numeric: tabular-nums; }
.pace-rt-etiq .pace-rt-n { font-family: var(--font-display); font-style: italic; font-size: 13px; line-height: 1.12; color: var(--ink); }
.pace-rt-etiq .pace-rt-m { font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-3); margin-top: 1px; }
.pace-rt-etiq .pace-rt-gota { width: 10px; height: 10px; margin-left: 3px; }
.pace-rt-zona { height: 64px; }
/* Compactas: la hora y los minutos en una línea, y el nombre debajo. */
[data-etiquetas="junta"] .pace-rt-etiq, [data-etiquetas="corta"] .pace-rt-etiq { display: grid; grid-template-columns: 1fr auto auto 1fr; align-items: baseline; }
[data-etiquetas="junta"] .pace-rt-etiq .pace-rt-h, [data-etiquetas="corta"] .pace-rt-etiq .pace-rt-h { grid-area: 1 / 2; }
[data-etiquetas="junta"] .pace-rt-etiq .pace-rt-m, [data-etiquetas="corta"] .pace-rt-etiq .pace-rt-m { grid-area: 1 / 3; margin: 0 0 0 5px; }
[data-etiquetas="junta"] .pace-rt-n, [data-etiquetas="corta"] .pace-rt-n { grid-area: 2 / 1 / auto / span 4; }
[data-etiquetas="junta"] .pace-rt-final, [data-etiquetas="corta"] .pace-rt-final { grid-template-columns: 1fr auto auto 0; }
[data-etiquetas="junta"] :is(.pace-rt-m-que, br), [data-etiquetas="corta"] :is(.pace-rt-m-que, br) { display: none; }
[data-etiquetas="corta"] .pace-rt-n[data-larga] > span { display: none; }
[data-etiquetas="corta"] .pace-rt-n[data-larga]::before { content: attr(data-larga); }
.pace-rt-etiq.pace-rt-sola :is(.pace-rt-n, .pace-rt-m) { display: none; }
/* Con el navegador ampliado, si el día no cabe, solo la hora de cada parada (Ez, A del 22 nov. 2026): lo
   marca el motor de la home midiendo (home-geometry.medidas.js). */
[data-pace-home-dia-fila] .pace-rt-etiq .pace-rt-n, [data-pace-home-dia-fila] .pace-rt-etiq .pace-rt-m { display: none; }
`;
  document.head.appendChild(s);
})();

Object.assign(window, { RITMO_ZONA, ritmoRepartir, ritmoColocarEtiquetas });
