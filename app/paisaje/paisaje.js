/* PACE · EL PAISAJE DE LA HOME
   ============================
   Las láminas de los Caminos, pasadas a tinta sola (scripts/ingest-paisaje.py), dibujan el horizonte
   por el que sale el aro. Aquí solo se decide CUÁL toca, según la hora y el día, y se escribe en
   <html data-pace-escena>; pintar es cosa de relieve.css.jsx. Sin el atributo no hay paisaje, así que
   un fallo aquí deja la home de siempre.

   Entre semana: mañana (los cipreses), mediodía (las chumberas) y tarde (el banco). El fin de semana,
   la cabaña. De noche, siempre el farol. */
(function () {
  function paceEscenaDe(fecha) {
    var h = fecha.getHours(), d = fecha.getDay();
    if (h < 6 || h >= 20) return 'noche';
    if (d === 0 || d === 6) return 'finde';
    if (h < 12) return 'manana';
    return h < 16 ? 'mediodia' : 'tarde';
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
