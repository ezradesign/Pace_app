/* PACE · EL PAISAJE DE LA HOME
   ============================
   Las láminas de los Caminos, pasadas a tinta sola (scripts/ingest-paisaje.py), dibujan el horizonte
   por el que sale el aro. Aquí solo se decide CUÁL toca, según la hora y el día, y se escribe en
   <html data-pace-escena>; pintar es cosa de relieve.css.jsx. Sin el atributo no hay paisaje, así que
   un fallo aquí deja la home de siempre.

   Cada momento tiene una o varias escenas y se turnan por días: la de hoy es la misma todo el día y
   mañana toca la siguiente. Para añadir un dibujo basta con su --escena en relieve.css.jsx y su nombre
   en la lista.

   Los dibujos de estación entran en el turno de las escenas de día en sus tres meses, y nunca de noche. */
(function () {
  var PACE_ESCENAS = {
    manana: ['manana', 'junco', 'prado-vaca'], /* los cipreses · el junco · la vaca */
    mediodia: ['mediodia', 'trigal'], /* las chumberas · el trigal */
    tarde: ['tarde', 'te', 'vinedo'], /* el banco · la tetera · el viñedo */
    noche: ['noche', 'pueblo-noche'], /* el farol · el pueblo dormido */
    finde: ['finde', 'lago'] /* la cabaña · el lago */
  };
  /* Cada nombre necesita su --escena en relieve.css.jsx: sin ella, la home se quedaría vacía ese día. */
  var PACE_ESTACIONES = {
    invierno: ['invierno'],          /* dic., ene. y feb.: la nevada */
    primavera: ['primavera'],        /* mar., abr. y may.: los almendros */
    verano: ['costa'],               /* jun., jul. y ago.: la costa */
    otono: ['otono']                 /* sep., oct. y nov.: el castañar */
  };
  function paceEstacionDe(fecha) {
    return ['invierno', 'primavera', 'verano', 'otono'][Math.floor(((fecha.getMonth() + 1) % 12) / 3)];
  }
  function paceMomentoDe(fecha) {
    var h = fecha.getHours(), d = fecha.getDay();
    if (h < 6 || h >= 20) return 'noche';
    if (d === 0 || d === 6) return 'finde';
    if (h < 12) return 'manana';
    return h < 16 ? 'mediodia' : 'tarde';
  }
  function paceEscenaDe(fecha) {
    var momento = paceMomentoDe(fecha), lista = PACE_ESCENAS[momento];
    if (momento !== 'noche') lista = lista.concat(PACE_ESTACIONES[paceEstacionDe(fecha)]);
    /* Número de día por fecha local: Date.UTC evita que el cambio de hora repita o salte una escena. */
    var dia = Math.round(Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()) / 86400000);
    return lista[dia % lista.length];
  }
  /* La lámina de cada escena, cuando no se llaman igual: el mismo reparto que --escena en relieve.css.jsx. */
  var LAMINAS = { manana: 'dawn', mediodia: 'midday', tarde: 'afternoon', noche: 'dusk', finde: 'weekend', junco: 'breath', te: 'tea' };
  /* Las láminas que la home enseña ese día, de la madrugada a la noche: la barra lateral las evita
     (Sidebar.lamina.jsx) para que el mismo dibujo no salga dos veces a la vez. */
  function paceLaminasDelDia(fecha) {
    return [0, 6, 12, 16, 20].map(function (h) {
      var e = paceEscenaDe(new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate(), h));
      return LAMINAS[e] || e;
    });
  }
  function poner() {
    try {
      var e = paceEscenaDe(new Date()), raiz = document.documentElement;
      if (raiz.getAttribute('data-pace-escena') !== e) raiz.setAttribute('data-pace-escena', e);
    } catch (err) {}
  }
  Object.assign(window, { paceEscenaDe: paceEscenaDe, paceEstacionDe: paceEstacionDe, paceLaminasDelDia: paceLaminasDelDia, PACE_ESCENAS: PACE_ESCENAS, PACE_ESTACIONES: PACE_ESTACIONES });
  if (typeof document === 'undefined') return;
  poner();
  /* La hora cambia con la app abierta: se mira al volver a la pestaña y cada diez minutos. */
  document.addEventListener('visibilitychange', function () { if (!document.hidden) poner(); });
  setInterval(function () { if (!document.hidden) poner(); }, 600000);
})();
