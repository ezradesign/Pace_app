/* PACE · EL PAISAJE DE LA HOME
   ============================
   Las láminas de los Caminos, pasadas a tinta sola (scripts/ingest-paisaje.py), dibujan el horizonte
   por el que sale el aro. Aquí solo se decide CUÁL toca, según la hora y el día, y se escribe en
   <html data-pace-escena>; pintar es cosa de relieve.css.jsx. Sin el atributo no hay paisaje, así que
   un fallo aquí deja la home de siempre.

   Cada momento tiene una o varias escenas y se turnan por días: la de hoy es la misma todo el día y
   mañana toca la siguiente. Para añadir un dibujo basta con su --escena en relieve.css.jsx y su nombre
   en la lista. */
(function () {
  var PACE_ESCENAS = {
    manana: ['manana', 'junco'],     /* los cipreses · el junco y el agua */
    mediodia: ['mediodia'],          /* las chumberas */
    tarde: ['tarde', 'te'],          /* el banco · el bambú y la tetera */
    noche: ['noche'],                /* el farol */
    finde: ['finde']                 /* la cabaña */
  };
  function paceMomentoDe(fecha) {
    var h = fecha.getHours(), d = fecha.getDay();
    if (h < 6 || h >= 20) return 'noche';
    if (d === 0 || d === 6) return 'finde';
    if (h < 12) return 'manana';
    return h < 16 ? 'mediodia' : 'tarde';
  }
  function paceEscenaDe(fecha) {
    var lista = PACE_ESCENAS[paceMomentoDe(fecha)];
    /* Número de día por fecha local: Date.UTC evita que el cambio de hora repita o salte una escena. */
    var dia = Math.round(Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()) / 86400000);
    return lista[dia % lista.length];
  }
  function poner() {
    try {
      var e = paceEscenaDe(new Date()), raiz = document.documentElement;
      if (raiz.getAttribute('data-pace-escena') !== e) raiz.setAttribute('data-pace-escena', e);
    } catch (err) {}
  }
  Object.assign(window, { paceEscenaDe: paceEscenaDe });
  if (typeof document === 'undefined') return;
  poner();
  /* La hora cambia con la app abierta: se mira al volver a la pestaña y cada diez minutos. */
  document.addEventListener('visibilitychange', function () { if (!document.hidden) poner(); });
  setInterval(function () { if (!document.hidden) poner(); }, 600000);
})();
