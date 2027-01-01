/* PACE · A tu ritmo · LA PAUSA ENTERA (14 oct. 2026)
   ================================================
   Ez hizo la pausa larga de las 16:02 («Exhalación 4·6 + Cuello · 15 min») y solo le
   salió Respira: la ventana, la parada y la barra lateral abrían el PRIMER plato, nada
   llevaba al segundo, y volver a tocar la parada abría Respira otra vez. Y el aro no
   contaba la pausa. Eligió mirando la app real (A · 2A · 3A,
   docs/traspaso/archivos/pausa-cuello-14oct/):

   · A · LOS PLATOS VAN SEGUIDOS. Al cerrar uno, el cierre dice «Pausa larga · 1 de 2» y
     su botón entra en el siguiente (SessionDone y main.jsx); con la X vuelves a la home
     y las tres puertas ofrecen el que falta. Lo hecho de cada parada se apunta en
     `dia.platos` = { ordinal: [ids] } al terminar la sesión, junto a `dia.estados`.
   · 2A · 3A · EL ARO CUENTA LA PAUSA desde que acaba el bloque, la corta y la larga, con
     el modo «Pausa» o «Larga» de siempre hasta `dia.pausaHasta` (ms). La comida no. Al
     llegar a cero vuelve al foco con el bloque siguiente, que arranca solo a su hora
     (state-ritmo.sigue.jsx); «Empezar ya el bloque N» lo arranca antes.
   · EL CIERRE TAMBIÉN (Ez, 2.1 A del 16 nov. 2026): tras el último bloque el aro cuenta su
     pausa de cierre como «Para cerrar», y la home la propone como cualquier pausa. Antes
     iba directo a «Jornada cerrada» y, cerrada la ventana, el cierre ya no se podía hacer
     desde la home. «Cerrar la jornada» la corta; al llegar a cero, «Jornada cerrada».

   `var`/`function` a propósito: un `const` no cruza la IIFE del artefacto. */

/* La pausa ABIERTA con sus platos y lo hecho de ella, o null. */
function ritmoPausaAbierta(s) {
  var st = s || getState();
  var p = ritmoPlan(st);
  if (!p || !p.pausa || !p.pausa.platos || !p.pausa.platos.length) return null;
  var n = ritmoOrdinal(p.m, p.pausa);
  if (n == null) return null;
  var dia = ritmoDe(st).dia || {};
  var hechos = (dia.platos || {})[n];
  return { p: p, it: p.pausa, n: n, platos: p.pausa.platos, hechos: Array.isArray(hechos) ? hechos : [] };
}

/* El plato que toca en la pausa abierta: el primero sin hacer; hechos todos, el
   primero otra vez (repetir es tuyo). Sin pausa abierta, null. */
function ritmoPlatoQueToca(s) {
  var a = ritmoPausaAbierta(s);
  if (!a) return null;
  for (var i = 0; i < a.platos.length; i++) {
    if (a.hechos.indexOf(a.platos[i].id) === -1) return a.platos[i];
  }
  return a.platos[0];
}

/* Lo que sigue a una sesión: el primer plato sin hacer DETRÁS del suyo en la pausa
   abierta. null si la sesión no es de esta pausa o detrás no queda nada. `k` y `de`
   son el «1 de 2» del cierre. */
function ritmoPausaSigue(routineId, s) {
  var a = ritmoPausaAbierta(s);
  if (!a || !routineId) return null;
  var i = -1;
  for (var x = 0; x < a.platos.length; x++) if (a.platos[x].id === routineId) { i = x; break; }
  if (i < 0) return null;
  for (var j = i + 1; j < a.platos.length; j++) {
    if (a.hechos.indexOf(a.platos[j].id) === -1) return { plato: a.platos[j], k: i + 1, de: a.platos.length };
  }
  return null;
}

/* Lo que el cierre de una sesión dice cuando la pausa sigue: el rótulo de arriba y el
   botón. El rótulo solo sustituye al de una sesión completada: si el cierre dice otra
   cosa (una sesión que no cuenta), manda lo suyo. */
var RITMO_METAS_DE_FIN = ['session.doneMeta', 'session.stretchDone', 'session.moveDone', 'session.antidoteDone'];
function ritmoSigueCierre(routine, doneMeta, t) {
  var sigue = routine ? ritmoPausaSigue(routine.id) : null;
  if (!sigue) return null;
  var fmt = function (k, v) {
    var str = t(k);
    Object.keys(v).forEach(function (c) { str = str.split('{' + c + '}').join(String(v[c])); });
    return str;
  };
  var esFin = RITMO_METAS_DE_FIN.some(function (k) { return t(k) === doneMeta; });
  return {
    sigue: sigue,
    meta: esFin ? fmt('ritmo.sigue.meta', { k: sigue.k, m: sigue.de }) : doneMeta,
    cta: fmt('ritmo.sigue.cta', { modulo: typeof ritmoModulo === 'function' ? ritmoModulo(sigue.plato.modulo, t) : sigue.plato.modulo }),
  };
}

/* Una sesión terminada con la pausa abierta la deja HECHA (de lo que sea: hiciste una
   pausa, s195) y, si es uno de sus platos, lo apunta como hecho. Y apunta QUÉ SESIÓN fue
   (`runId`) en `dia.sesiones` = { ordinal: [runId] }: de ahí salen los minutos que hiciste
   (7A) y qué sesiones de hoy fueron por tu cuenta (6A); la casa es por quién es, no por el
   nombre de la rutina. Sus minutos van al lado, en `dia.sesionesMin` = { runId: minutos }: el
   registro de eventos puede no tenerlos (la otra pestaña no lo relee hasta volver a ella, una copia
   importada sin registro, `file://`). `dia.sesiones` sigue con su forma de la 0.198, así que lo
   que ya apuntó se lee igual y una pestaña con esa versión no tropieza con la clave nueva. */
function ritmoPausaHecha(routineId, runId, minutos) {
  var a = ritmoPausaAbierta();
  if (!a) return;
  var esPlato = !!routineId && a.platos.some(function (pl) { return pl.id === routineId; });
  ritmoGuardar(function (r) {
    if (!r.dia) return {};
    var cambio = { estados: Object.assign({}, r.dia.estados || {}) };
    cambio.estados[a.n] = 'hecha';
    if (esPlato) {
      cambio.platos = Object.assign({}, r.dia.platos || {});
      var ya = Array.isArray(cambio.platos[a.n]) ? cambio.platos[a.n] : [];
      if (ya.indexOf(routineId) === -1) cambio.platos[a.n] = ya.concat([routineId]);
    }
    if (runId) {
      cambio.sesiones = Object.assign({}, r.dia.sesiones || {});
      var suyas = Array.isArray(cambio.sesiones[a.n]) ? cambio.sesiones[a.n] : [];
      if (suyas.indexOf(runId) === -1) cambio.sesiones[a.n] = suyas.concat([runId]);
      var min = Number(minutos);
      if (minutos != null && isFinite(min) && min >= 0) {
        cambio.sesionesMin = Object.assign({}, r.dia.sesionesMin || {});
        cambio.sesionesMin[runId] = min;
      }
    }
    return { dia: Object.assign({}, r.dia, cambio) };
  });
}

/* LO QUE SE HIZO EN UNA PARADA, PARA ENSEÑARLO (recorrido de tester, 18 nov. 2026). El día se recompone
   con la regla cada vez que se pinta, y con lo hecho ya contado la regla sirve otra cosa en ese hueco: la
   pausa hecha con «Otra» como Escritorio express salía en Estadísticas como «Manos y muñecas · hecha».
   Lo apuntado al hacerla (`dia.platos`) manda: cada plato hecho ocupa el sitio del servido de su mismo
   módulo, y lo que no se hizo de una pausa larga se queda como lo sirve la regla. Sin nada apuntado, los
   platos del plan tal cual. Solo para enseñar: la regla y la pausa abierta siguen con los suyos. */
function ritmoModuloDeRutina(id, base) {
  if (window.getBreatheRoutine && window.getBreatheRoutine(id)) return 'respira';
  if (/^extra\./.test(id)) return 'mueve';    /* los ids van cruzados: extra.* es Mueve */
  if (/^move\./.test(id)) return 'estira';    /* y move.* es Estira */
  return base;
}

function ritmoPlatosVistos(it, n, dia) {
  var platos = (it && it.platos) || [];
  var hechos = dia && dia.platos && Array.isArray(dia.platos[n]) ? dia.platos[n] : [];
  if (!hechos.length) return platos;
  var resolver = window.resolveAnyRoutine;
  var vistos = hechos.map(function (id) {
    var servido = platos.filter(function (pl) { return pl.id === id; })[0];
    if (servido) return servido;
    var rutina = typeof resolver === 'function' ? resolver(id) : null;
    if (!rutina) return null;
    var base = platos[0] || {};
    return Object.assign({}, base, { id: id, rutina: rutina, modulo: ritmoModuloDeRutina(id, base.modulo) });
  }).filter(Boolean);
  if (!vistos.length) return platos;
  /* Primero cada hecho en el hueco de su módulo; los que quedan, en los huecos que quedan por orden
     («Otra» puede cambiar de módulo: Glúteos en la silla, de Mueve, por Escritorio express, de Estira). */
  var libres = vistos.slice();
  var out = platos.map(function (pl) {
    var k = -1;
    for (var i = 0; i < libres.length; i++) if (libres[i] && libres[i].modulo === pl.modulo) { k = i; break; }
    if (k === -1) return null;
    var v = libres[k]; libres[k] = null; return v;
  });
  out = out.map(function (v, i) {
    if (v) return v;
    for (var j = 0; j < libres.length; j++) if (libres[j]) { var w = libres[j]; libres[j] = null; return w; }
    return platos[i];
  });
  return out.concat(libres.filter(Boolean));
}

/* ¿Es un plato de la pausa abierta que dice «Dos horas: sal de la silla»? Respira no empieza ahí con
   «Siéntate cómodo» (recorrido de tester, 18 nov. 2026): BreatheSession dice «De pie o sentado». */
function ritmoPausaDeLevantarse(routineId) {
  var a = routineId ? ritmoPausaAbierta() : null;
  return !!(a && a.it.frase && a.it.frase.k === 'larga' && a.platos.some(function (pl) { return pl.id === routineId; }));
}

/* LOS MINUTOS DE UNA PAUSA HECHA SON LOS QUE HICISTE (Ez, 7A del 11 nov. 2026; revisión de ChatGPT,
   punto 7). Estadísticas › Hoy, la línea y la hoja decían «hecha · 5 min», los minutos del hueco del
   plan, aunque la rutina durara 2. Ahora suman los de las sesiones de esa pausa (`dia.sesiones`), con
   la cifra que se sumó al total de arriba (`sessionCreditedMinutes`), guardada con la sesión en
   `dia.sesionesMin`; lo apuntado por la 0.198 (sin ella) se busca en el registro. Sin minutos de
   ninguna de las dos (hecha antes de apuntarlas, o sin almacén), «hecha» a secas: nunca los del
   hueco, y nunca «hecha · 0 min» (Terminar antes al momento suma 0).
   `ritmoSesionesHoy`: las sesiones de Respira, Mueve y Estira que el registro guardó con el día de hoy. */
function ritmoSesionesHoy() {
  var ev = [];
  try {
    var snap = window.paceEventsSnapshot && window.paceEventsSnapshot();
    ev = (snap && Array.isArray(snap.events)) ? snap.events : [];
  } catch (e) { ev = []; }
  var hoy = typeof todayISO === 'function' ? todayISO() : '';
  return ev.filter(function (e) {
    return e && e.type === 'session.completed' && e.localDay === hoy && e.payload && RITMO_MODULO_SESION[e.payload.module];
  });
}
var RITMO_MODULO_SESION = { breathe: 'respira', move: 'mueve', stretch: 'estira' };
/* { ordinal: minutos } de las pausas con alguna sesión suya en el registro. */
function ritmoMinutosHechos(s) {
  var dia = ritmoDe(s || getState()).dia || {};
  var por = dia.sesiones || {}, guardados = dia.sesionesMin || {};
  var ns = Object.keys(por);
  if (!ns.length) return {};
  var min = {}, out = {}, falta = false;
  Object.keys(guardados).forEach(function (id) { var v = Number(guardados[id]); if (isFinite(v) && v >= 0) min[id] = v; });
  ns.forEach(function (n) { (Array.isArray(por[n]) ? por[n] : []).forEach(function (id) { if (min[id] == null) falta = true; }); });
  if (falta) ritmoSesionesHoy().forEach(function (e) { if (e.runId && min[e.runId] == null) min[e.runId] = sessionCreditedMinutes(e); });
  ns.forEach(function (n) {
    (Array.isArray(por[n]) ? por[n] : []).forEach(function (id) { if (min[id] != null) out[n] = (out[n] || 0) + min[id]; });
  });
  return out;
}
function ritmoMetaHecha(min, t) { return min > 0 ? t('ritmo.hecha') + ' · ' + min + ' min' : t('ritmo.hecha'); }

/* «YA LA HICE POR MI CUENTA» (Ez, 4A del 8 nov. 2026; Q5 de las revisiones de ChatGPT). Quien hacía
   la pausa a su manera (agua, una vuelta) sin abrir la rutina solo podía pulsar «Seguir» o «Ahora no»,
   y la pausa quedaba saltada: tres días a la misma hora y la carta proponía acortarla. Ahora la parada
   queda `cuenta`: hecha según tú, sin minutos ni ejercicios inventados. Estadísticas no le suma
   tiempo (no hay sesión), el motor no la cuenta como saltada, y la línea dice «por tu cuenta». Si ya
   se hizo un plato, se queda «hecha». */
function ritmoPausaPorTuCuenta() {
  var a = ritmoPausaAbierta();
  if (!a || a.it.tipo !== 'pausa') return;
  ritmoGuardar(function (r) {
    if (!r.dia || (r.dia.estados || {})[a.n] === 'hecha') return {};
    var estados = Object.assign({}, r.dia.estados || {});
    estados[a.n] = 'cuenta';
    return { dia: Object.assign({}, r.dia, { estados: estados }) };
  });
}

/* ¿El bloque que acaba de terminar va pegado al siguiente? Con el aro corto los bloques
   se juntan hasta 30 min (ritmo.regla.js) y entonces no hay pausa que abrir: suena el
   final, la ventana no sale y el aro deja listo el bloque siguiente (Ez, 15 oct.). Sin
   día, igual desde el 22 oct. (4c): lo apunta `bloquesTerminado` (state-ritmo.bloques.jsx). */
function ritmoSinPausa(s) {
  var p = typeof ritmoPlan === 'function' ? ritmoPlan(s || getState()) : null;
  if (!p) return typeof bloquesSinDiaJunta === 'function' && bloquesSinDiaJunta(s || getState());
  if (p.hechos < 1) return false;
  var it = ritmoDetras(p.m, p.m.focos[p.hechos - 1]);
  return !!it && it.tipo === 'foco';
}

/* --- el aro cuenta la pausa ------------------------------------------------ */

/* Al acabar un bloque (main.jsx, tras ritmoBloqueTerminado). `fin` es la hora a la que
   acabó, en ms: un bloque que terminó con PACE cerrado se cuenta al volver, y su pausa
   empezó entonces. Si ya pasó entera, el aro sigue esperando el bloque como antes. */
function ritmoPausaEmpieza(fin) {
  var a = ritmoPausaAbierta();
  if (!a || (a.it.tipo !== 'pausa' && a.it.tipo !== 'cierre')) return;
  var ahora = Date.now();
  var hasta = (typeof fin === 'number' && fin > 0 && fin <= ahora ? fin : ahora) + a.it.dur * 60000;
  if (hasta <= ahora) return;
  var modo = a.it.larga ? 'larga' : 'pausa';
  setState(function (prev) {
    var r = prev.ritmo || {};
    if (!r.dia) return prev;
    return Object.assign({}, prev, { focusMode: modo,
      ritmo: Object.assign({}, r, { dia: Object.assign({}, r.dia, { pausaHasta: hasta }) }) });
  });
}

/* HASTA CUÁNDO DURA LA PARADA DEL BLOQUE QUE ACABA DE TERMINAR, en ms (Ez, V1 A del 7 nov. 2026).
   Con la pestaña de fondo o el portátil cerrado, la ventana de la pausa salía al volver, horas
   después, con «8:45 · Lo que toca ahora», y el aro ya decía «Pausa terminada». La ventana pendiente
   lleva esta hora (`focoPausa.hasta`, FocusTimer.pestanas.jsx) y, si al volver ya pasó, no sale. La
   pausa y el cierre cuentan desde que acabó el bloque, como el aro (ritmoPausaEmpieza); la comida va
   a su hora. null sin «A tu ritmo» o tras un Foco por libre de más: la ventana sale como siempre. */
function ritmoParadaHasta(fin) {
  var p = typeof ritmoPlanBase === 'function' ? ritmoPlanBase(getState()) : null;
  if (!p || p.hechos < 1 || p.deMas) return null;
  var it = ritmoDetras(p.m, p.m.focos[p.hechos - 1]);
  if (!it || it.tipo === 'foco') return null;
  var ahora = Date.now();
  if (it.tipo === 'comida') { var d = new Date(ahora); d.setHours(0, it.desde + it.dur, 0, 0); return d.getTime(); }
  return (typeof fin === 'number' && fin > 0 && fin <= ahora ? fin : ahora) + it.dur * 60000;
}

/* La pausa que el aro está contando: { modo, hasta, n, de, dur, cierre }, o null. `n de` es el
   bloque que viene («Luego, el bloque 3 de 9»); `dur`, sus minutos; `cierre`, si es la del final
   del día, que no tiene bloque detrás. Mira primero la hora guardada, que es barato: el aro lo
   pregunta en cada segundo. */
function ritmoPausaCuenta(s) {
  var r = (s && s.ritmo) || {};
  var hasta = r.dia && r.dia.pausaHasta;
  if (!(typeof hasta === 'number' && hasta > 0)) return null;
  var a = ritmoPausaAbierta(s);
  if (!a || (a.it.tipo !== 'pausa' && a.it.tipo !== 'cierre')) return null;
  return { modo: a.it.larga ? 'larga' : 'pausa', hasta: hasta, n: a.p.hechos + 1, de: a.p.total, dur: a.it.dur, cierre: a.it.tipo === 'cierre' };
}

/* ¿El aro está contando el cierre ahora? Mientras, la home lo propone como cualquier pausa
   y no dice «Jornada cerrada» (RitmoHome). Con otro modo elegido a mano, no. */
function ritmoCierreEnCurso(s) {
  var c = ritmoPausaCuenta(s);
  return !!c && c.cierre && s.focusMode === c.modo && c.hasta > Date.now();
}

/* Una pausa guardada que ya no está abierta (el día se recompuso, cambió de fecha, te
   fuiste por libre): el aro no puede quedarse en «Pausa larga» como si la hubieras
   elegido a mano. */
function ritmoPausaHuerfana(s) {
  var r = (s && s.ritmo) || {};
  return !!(r.dia && typeof r.dia.pausaHasta === 'number' && r.dia.pausaHasta > 0) && !ritmoPausaCuenta(s);
}

/* Se acabó la pausa (o la cortas): el aro vuelve al foco con el bloque que toca. La
   parada sigue abierta, como siempre, hasta que empiece el bloque. */
function ritmoPausaAcabada() {
  setState(function (prev) {
    var r = prev.ritmo || {};
    var cambio = {};
    if (prev.focusMode === 'pausa' || prev.focusMode === 'larga') cambio.focusMode = 'foco';
    if (r.dia && r.dia.pausaHasta != null) {
      cambio.ritmo = Object.assign({}, r, { dia: Object.assign({}, r.dia, { pausaHasta: null }) });
    }
    return Object.keys(cambio).length ? Object.assign({}, prev, cambio) : prev;
  });
  if (typeof ritmoSincronizar === 'function') ritmoSincronizar();
}

/* Antes de retirar el día («Hoy voy por libre», «Cambiar»): si el aro cuenta la pausa del
   día, se cierra con él y el aro vuelve al foco. Si no, la pausa se quedaba sin su
   `pausaHasta`, como elegida a mano (ritmoPausaHuerfana ya no la ve), y al acabar el aro
   no volvía al foco. Una pausa elegida a mano en la barra sigue igual. */
function ritmoPausaCerrarConElDia() {
  var s = getState();
  var p = ritmoPausaCuenta(s);
  if (p && s.focusMode === p.modo) ritmoPausaAcabada();
}

Object.assign(window, {
  ritmoSinPausa, ritmoPausaAbierta, ritmoPlatoQueToca, ritmoPausaSigue, ritmoSigueCierre, ritmoPausaHecha, ritmoPausaPorTuCuenta, ritmoPlatosVistos, ritmoPausaDeLevantarse,
  ritmoSesionesHoy, ritmoMinutosHechos, ritmoMetaHecha, RITMO_MODULO_SESION,
  ritmoPausaEmpieza, ritmoPausaCuenta, ritmoCierreEnCurso, ritmoPausaHuerfana, ritmoPausaAcabada, ritmoPausaCerrarConElDia, ritmoParadaHasta,
});
