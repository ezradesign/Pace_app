/* PACE · Foco · Cuerpo
   Copyright © 2026 ezradesign
   Licensed under the Elastic License 2.0 — see LICENSE

   state-paso-v1.js — EL DÍA DE v1, NADIE PIERDE LO QUE YA USABA
   ============================================================
   Ez, 15 oct. 2026 («Cómo se vende PACE completo», punto 1): quien usaba PACE antes de v1
   recibe sus 14 días de prueba con un aviso y, además, las rutinas de pago que ya hizo alguna
   vez se le quedan abiertas para siempre; las demás se cierran al acabar la prueba. La lista
   sale de lo guardado en su equipo y se fija una sola vez, al pasar a v1. Lo que más castigan
   las reseñas es que se quite lo que ya se tenía.

   «PASAR A v1» ES EL PRIMER ARRANQUE SIN TODO ABIERTO (`paceAbiertoHastaV1()` en false: en la web,
   el primero con su tienda vendiendo; en las apps, el de `PREMIUM_ABIERTO_HASTA_V1` en false). Ese arranque
   apunta `pasoV1` en el estado, una sola vez y para siempre (va en la copia de «Tus datos»):
     · quien ya usaba PACE: { at, previo: true, hasta: at + 14 días, rutinas: [...], avisado };
     · quien llega nuevo a la web: { at, previo: false, prueba: 'espera' };
     · quien instala ya en v1 una app: { at, previo: false }. Allí la prueba es la de su tienda.
   Con `pasoV1` puesto no se vuelve a calcular. Antes de v1 no se apunta nada.

   ¿USABA PACE? Si al arrancar el estado ya guarda la bienvenida acabada (`firstSeen`) o algo
   hecho. En el primer arranque de quien instala ya en v1 no hay nada de eso: la bienvenida
   todavía no ha salido.

   LA LISTA: las rutinas de pago de Respira, Mueve y Estira que la persona ACABÓ alguna vez
   (Ez, D-5 B del 10 nov.): en el registro de eventos, solo las sesiones con
   `completionReason: 'natural'` (terminar antes no cuenta); en los contadores del estado,
   `rutina.<id>`, que ya solo suben con una entera; y las que tienen una respuesta a «¿Te
   ayudó?», que solo sale al acabar una. Lo ya podado del registro (`baseline`) no guarda el
   motivo y se suma tal cual: ante la duda se conserva, nadie que la acabó la pierde. El
   iPhone escribe el registro como la web y Android (`selectEventsAdapter`). Las propias del constructor no
   entran: el constructor es una superficie de pago, y quedan guardadas y cerradas.

   LOS 14 DÍAS DE QUIEN LLEGA NUEVO (Ez, 26 dic. 2026, «A en las dos»): en la web, sin tarjeta y sin
   pedirlos. Mientras esperan (`prueba: 'espera'`) todo está abierto; empiezan solos al acabar la
   primera pausa entera, con la tarjeta que lo dice (`pacePruebaV1Empezar`, ui/PremiumTrasPausa.jsx):
   { at: ahora, previo: false, prueba: 'empezada', hasta: at + 14 días }. Lo que se hace en esos días
   no se queda después: las que se conservan son de quien ya usaba PACE.
   SIN NINGUNA PAUSA TAMBIÉN EMPIEZAN (Ez, 26 dic. 2026): quien solo usa el Foco lo tenía todo abierto
   para siempre. Pasados tres días desde que llegó, empiezan la siguiente vez que tiene PACE delante
   (`pacePruebaV1Mirar`), nunca mientras no está: quien vuelve al mes tiene sus 14 enteros. Como no hay
   tarjeta que lo diga, lleva `sola: true` y lo dice el sobre (shell/Sobre.prueba.js).

   LO QUE ABRE: durante la prueba, lo mismo que abría `PREMIUM_ABIERTO_HASTA_V1`
   (`paceAbiertoAhora`, state-entitlement.jsx); después, solo las rutinas de la lista
   (`pacePasoV1Conserva`). Quien tiene un código o una compra ya lo tiene todo y no recibe
   aviso. Mientras se lee el registro, que es asíncrono, todo sigue abierto: el primer
   arranque de v1 no enseña candados que un momento después no estarían.

   RIESGO ACEPTADO: lo guardado en el equipo se puede tocar, y sin servidor no se puede
   firmar. Es el mismo que Ez aceptó el 15 oct. con la prueba de la web («se acepta, como se
   acepta que quien toca el navegador abra cualquier web»).

   `var`/`function` a propósito (un `const` no cruza la IIFE del artefacto). Carga después
   del registro de eventos y del guard, y arranca al evaluarse.
   ============================================================ */

/* El saneador (state-core.sanea.js) carga antes y lleva el mismo 14 escrito. */
var PACE_PASO_V1_DIAS = 14;
/* Lo que se espera a la primera pausa antes de empezarlos sin ella. */
var PACE_PRUEBA_V1_ESPERA_DIAS = 3;
/* `promesa`: la del cálculo en marcha, para quien llegue mientras se hace (la hoja del aviso). */
var _pacePasoV1 = { calculando: false, promesa: null };

/* El registro de `pasoV1`, o null si no hay (o no tiene forma). */
function pacePasoV1Leer() {
  var s = typeof getState === 'function' ? getState() : null;
  var r = s && s.pasoV1;
  return r && typeof r === 'object' && !Array.isArray(r) && typeof r.at === 'number' ? r : null;
}

function pacePasoV1UsabaPace(s) {
  if (!s) return false;
  var lleno = function (o) { return !!(o && typeof o === 'object' && Object.keys(o).length); };
  return s.firstSeen != null || (s.profile && s.profile.completedAt != null) || (Number(s.totalFocusMin) || 0) > 0
    || (Number(s.breatheSessionsTotal) || 0) > 0 || (Number(s.moveSessionsTotal) || 0) > 0
    || lleno(s.achievements) || lleno(s.routineCounts) || lleno(s.history && s.history.days);
}

function pacePasoV1EsDePago(id) {
  if (!id || String(id).indexOf('custom.') === 0) return false;
  var r = (window.getBreatheRoutine && window.getBreatheRoutine(id)) || null;
  if (!r) { var b = window.resolveBodyRoutine && window.resolveBodyRoutine(id); r = b ? b.routine : null; }
  return !!(r && r.access === 'premium');
}

/* Las de pago que esta persona hizo alguna vez: del registro (`sesiones`, rutina -> veces), de
   los contadores del estado y de sus respuestas a «¿Te ayudó?». */
function pacePasoV1Rutinas(s, sesiones) {
  var ids = {};
  Object.keys(sesiones || {}).forEach(function (id) { if (sesiones[id] > 0) ids[id] = true; });
  Object.keys((s && s.routineCounts) || {}).forEach(function (k) {
    if (k.indexOf('rutina.') === 0 && s.routineCounts[k] > 0) ids[k.slice(7)] = true;
  });
  Object.keys((s && s.routineFeedback) || {}).forEach(function (id) { ids[id] = true; });
  return Object.keys(ids).filter(pacePasoV1EsDePago).sort();
}

/* Las veces que se ACABÓ cada rutina según el registro, o {} si no se puede leer. No sirve
   `paceEventsAggregates().sessionsByRoutine`: cuenta también las terminadas antes. */
function pacePasoV1Acabadas(snap) {
  var out = {};
  var base = snap && snap.baseline && snap.baseline.sessionsByRoutine;
  Object.keys(base || {}).forEach(function (id) { if (base[id] > 0) out[id] = base[id]; });
  var despues = typeof window.isAfterPruneCursor === 'function' ? window.isAfterPruneCursor : function () { return true; };
  ((snap && snap.events) || []).forEach(function (e) {
    var p = e && e.payload;
    if (!e || e.type !== 'session.completed' || !p || !p.routineId || p.completionReason !== 'natural') return;
    if (!despues(e, snap.pruneCursor)) return;
    out[p.routineId] = (out[p.routineId] || 0) + 1;
  });
  return out;
}

function pacePasoV1Sesiones() {
  var leer = function () {
    try { return pacePasoV1Acabadas(window.paceEventsSnapshot ? window.paceEventsSnapshot() : null); } catch (e) { return {}; }
  };
  var abre = window.paceEventsInitialize ? window.paceEventsInitialize() : null;
  if (!abre || typeof abre.then !== 'function') return Promise.resolve(leer());
  /* La apertura nunca lanza, pero se le da un tope: el día de v1 no puede quedarse esperando. */
  var tope = new Promise(function (ok) { setTimeout(ok, 4000); });
  return Promise.race([abre, tope]).then(leer, function () { return {}; });
}

/* Los catálogos de Respira y del cuerpo cargan DESPUÉS que este archivo. Sin ellos ninguna rutina
   sería de pago y la lista se fijaría vacía para siempre: se esperan, y si no llegan no se apunta
   nada y el arranque siguiente lo vuelve a intentar. */
function pacePasoV1Catalogo() {
  var hay = function () { return typeof window.getBreatheRoutine === 'function' && typeof window.resolveBodyRoutine === 'function'; };
  return new Promise(function (ok) {
    var vueltas = 0;
    (function mirar() { if (hay() || ++vueltas > 100) ok(hay()); else setTimeout(mirar, 50); })();
  });
}

/* EL PASO, al arrancar. Devuelve una promesa (las pruebas la esperan) con el registro. */
function pacePasoV1() {
  try {
    if (_pacePasoV1.calculando && _pacePasoV1.promesa) return _pacePasoV1.promesa;
    if ((window.paceAbiertoHastaV1 ? window.paceAbiertoHastaV1() : window.PREMIUM_ABIERTO_HASTA_V1 === true) || pacePasoV1Leer()) return Promise.resolve(pacePasoV1Leer());
    var at = Date.now();
    if (!pacePasoV1UsabaPace(getState())) {
      var web = !window.paceTiendaCanal || window.paceTiendaCanal() === 'web';
      setState({ pasoV1: web ? { at: at, previo: false, prueba: 'espera' } : { at: at, previo: false } });
      return Promise.resolve(pacePasoV1Leer());
    }
    _pacePasoV1.calculando = true;
    _pacePasoV1.promesa = Promise.all([pacePasoV1Sesiones(), pacePasoV1Catalogo()]).then(function (x) {
      _pacePasoV1.calculando = false;
      if (x[1] && !pacePasoV1Leer()) {
        setState({ pasoV1: { at: at, previo: true, hasta: at + PACE_PASO_V1_DIAS * 86400000,
          rutinas: pacePasoV1Rutinas(getState(), x[0]), avisado: false } });
      }
      return pacePasoV1Leer();
    }, function () { _pacePasoV1.calculando = false; return null; });
    return _pacePasoV1.promesa;
  } catch (e) {
    _pacePasoV1.calculando = false;
    return Promise.resolve(null);
  }
}

/* ¿Esperan los 14 días a la primera pausa entera? Solo en la web: una copia suya traída a una app
   no abre nada allí. */
function pacePruebaV1Espera() {
  var r = pacePasoV1Leer();
  return !!(r && r.prueba === 'espera' && typeof r.hasta !== 'number'
    && (!window.paceTiendaCanal || window.paceTiendaCanal() === 'web'));
}

/* La primera pausa entera los empieza; `sola`, sin ella. Con un código o una compra no hay nada que probar. */
function pacePruebaV1Empezar(sola) {
  if (!pacePruebaV1Espera() || (window.hasPremiumEntitlement && window.hasPremiumEntitlement())) return false;
  var at = Date.now();
  setState({ pasoV1: Object.assign({}, pacePasoV1Leer(), { at: at, prueba: 'empezada', hasta: at + PACE_PASO_V1_DIAS * 86400000 },
    sola === true ? { sola: true } : null) });
  return true;
}

/* ¿Toca empezarlos sin pausa? Con PACE a la vista y sin una sesión delante: si la pausa se está
   haciendo, los empieza su tarjeta. Con la landing delante no se guarda nada (state-core.jsx). */
function pacePruebaV1Mirar() {
  try {
    if (!pacePruebaV1Espera() || document.hidden || window.PACE_CARA === 'landing') return false;
    if (Date.now() - pacePasoV1Leer().at < PACE_PRUEBA_V1_ESPERA_DIAS * 86400000) return false;
    if (document.querySelector('[data-pace-session-root]')) return false;
    return pacePruebaV1Empezar(true);
  } catch (e) { return false; }
}

/* ¿Dura la prueba? También mientras espera a empezar. */
function pacePruebaV1Vigente() {
  if (_pacePasoV1.calculando || pacePruebaV1Espera()) return true;
  return pacePruebaV1Hasta() !== null;
}

/* Cuándo acaba la prueba (ms), solo mientras dura y ya empezada; si no, null. Lo cuenta Ajustes. */
function pacePruebaV1Hasta() {
  var r = pacePasoV1Leer();
  return r && typeof r.hasta === 'number' && Date.now() < r.hasta ? r.hasta : null;
}

/* ¿Es esta una de las rutinas de pago que se le quedan? */
function pacePasoV1Conserva(routineId) {
  var r = pacePasoV1Leer();
  return !!(r && Array.isArray(r.rutinas) && r.rutinas.indexOf(routineId) !== -1);
}

/* El registro, si toca contarle su semana: quien ya usaba PACE, sin código ni compra, dentro de
   la semana, sin aviso dado y sin una sesión delante. Lo pinta la hoja del aviso. */
function pacePasoV1PorAvisar() {
  var r = pacePasoV1Leer();
  if (!r || !r.previo || r.avisado || !pacePruebaV1Vigente()) return null;
  if (window.hasPremiumEntitlement && window.hasPremiumEntitlement()) return null;
  if (document.querySelector('[data-pace-session-root]')) return null;
  return r;
}

function pacePasoV1Avisado() {
  var r = pacePasoV1Leer();
  if (r && !r.avisado) setState({ pasoV1: Object.assign({}, r, { avisado: true }) });
}

/* CUANDO ACABA LA PRUEBA (Ez, 2 A+B+C del 16 nov. 2026; auditoría fable-9nov, fila 18): nadie se
   encuentra lo de pago cerrado sin aviso. La nota sale en tres sitios y NO se repite: una hoja al
   abrir PACE, una sola vez (PremiumInvitacion); en el sobre de arriba (Sobre.finPrueba.js); y una
   línea en la biblioteca (LibraryShell). Los tres miran la misma marca, `pasoV1.finVisto` (cuándo
   se vio en cualquiera de ellos): sin ella, la hoja se abre y el sobre llega cerrado; con ella, la
   hoja y la línea no vuelven, y el sobre la guarda como leída una semana. Va dentro de `pasoV1`,
   así que viaja en la copia y `pacePasoV1Conservar` la mantiene. Quien tiene un código o una compra
   no recibe nota. */
var PACE_FIN_PRUEBA_EN_SOBRE = 7 * 86400000;

/* El registro si la prueba acabó y no tiene PACE completo; si no, null. */
function pacePasoV1Acabada() {
  var r = pacePasoV1Leer();
  if (!r || typeof r.hasta !== 'number' || Date.now() < r.hasta) return null;
  if (window.hasPremiumEntitlement && window.hasPremiumEntitlement()) return null;
  return r;
}

/* Lo mismo, solo si la nota aún no se ha visto en ningún sitio. */
function pacePasoV1FinPorVer() {
  var r = pacePasoV1Acabada();
  return r && typeof r.finVisto !== 'number' ? r : null;
}

function pacePasoV1FinVisto() {
  var r = pacePasoV1Leer();
  if (r && typeof r.finVisto !== 'number') setState({ pasoV1: Object.assign({}, r, { finVisto: Date.now() }) });
}

/* AL IMPORTAR UNA COPIA, EL PASO A v1 DE AHORA SE QUEDA. Quien ya usaba PACE tiene sus 14 días y
   su lista fijados; la copia que entra lo pisa todo, y una de antes de v1 no trae `pasoV1`: el
   arranque siguiente lo calculaba otra vez y daba otra prueba entera, una por cada vez que se
   importara (caza del 7 nov.). Con el paso de ahora de quien ya usaba PACE, o con los 14 días de
   quien llegó nuevo ya empezados:
     · se quedan sus fechas y su aviso, traiga lo que traiga la copia;
     · a su lista se suman las de pago que trae la copia: las de su `pasoV1` si es de quien ya
       usaba PACE, o, si es de antes de v1, las que hizo según sus contadores (lo de antes de v1
       es justo lo que se queda).
   Sin paso de ahora, o con uno sin fechas (instaló ya en v1, o acaba de «Borrar todo»), entra la
   copia como venga: así se recupera con ella. Puro: devuelve el estado que debe escribirse. */
function pacePasoV1Conservar(actual, entrante) {
  var forma = function (r) { return r && typeof r === 'object' && !Array.isArray(r) && typeof r.at === 'number' ? r : null; };
  var ahora = forma(actual && actual.pasoV1);
  if (!ahora || (!ahora.previo && typeof ahora.hasta !== 'number') || !entrante) return entrante;
  var trae = forma(entrante.pasoV1);
  var suyas = trae ? (Array.isArray(trae.rutinas) ? trae.rutinas : []) : pacePasoV1Rutinas(entrante, {});
  var juntas = (Array.isArray(ahora.rutinas) ? ahora.rutinas : [])
    .concat(suyas.filter(function (id) { return typeof id === 'string' && pacePasoV1EsDePago(id); }));
  var rutinas = juntas.filter(function (id, i) { return juntas.indexOf(id) === i; }).sort();
  /* A quien llegó nuevo, sin ninguna que sumar, no se le escribe una lista vacía. */
  return Object.assign({}, entrante, { pasoV1: Object.assign({}, ahora, ahora.previo || rutinas.length ? { rutinas: rutinas } : null) });
}

try { pacePasoV1(); } catch (e) {}
/* Al minuto de abrir y cada minuto, como los demás vigilantes: para entonces la firma de un código
   guardado ya está comprobada. */
setInterval(pacePruebaV1Mirar, 60 * 1000);

Object.assign(window, {
  PACE_PASO_V1_DIAS, pacePasoV1, pacePasoV1Leer, pacePasoV1Rutinas, pacePruebaV1Espera, pacePruebaV1Empezar, pacePruebaV1Mirar, pacePruebaV1Vigente, pacePruebaV1Hasta, pacePasoV1Conserva,
  pacePasoV1PorAvisar, pacePasoV1Avisado, pacePasoV1Conservar,
  PACE_FIN_PRUEBA_EN_SOBRE, pacePasoV1Acabada, pacePasoV1FinPorVer, pacePasoV1FinVisto,
});
