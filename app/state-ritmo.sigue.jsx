/* PACE · A tu ritmo · LA JORNADA SIGUE SOLA (Ez, 1 ene. 2027)
   ============================================================
   Hasta aquí, al acabar la pausa el aro esperaba un toque. Quien no miraba PACE se quedaba en
   «Empezar bloque 2» y ya no recibía ningún aviso en todo el día, aunque el primero le había dicho
   «El siguiente, a las 9:50». Ahora, con la jornada empezada, el bloque siguiente arranca a esa
   hora, se haya hecho la pausa o no. Lo mismo tras la comida y tras una reunión. Entre dos bloques
   cortos que van juntos pasa un minuto: el aro invita ahí a moverse («Ver ejercicio»,
   FocusTimer.bloques.jsx), y arrancar al instante se llevaba la invitación.

   DOS PAUSAS SEGUIDAS SIN CONTESTAR, Y PACE SE PARA Y ESPERA: nadie está delante, y contar más
   bloques sería inventar foco. Avisa una vez de que espera (`notify.ritmo.espera`).

   CONTESTAR es hacer la pausa, decir «Ya la hice» o tocar cualquier cosa de PACE mientras la pausa
   está abierta («Ahora no» también: estás ahí). Empezar un bloque a mano también pone la cuenta a cero.

   LO QUE GUARDA, en `ritmo.dia` (lo comparten las pestañas y sobrevive a recargar):
     sigue         la hora (ms) a la que arranca el bloque siguiente; `false`, PACE ya se paró
     atendida      el `dia.pausa` de la última pausa contestada
     sinContestar  cuántas van seguidas sin contestar

   SOLO CON PACE ABIERTO. Pasados dos minutos de la hora (el portátil dormido, el móvil con PACE
   detrás) no arranca nada: al volver, el aro ofrece el bloque, como siempre. Quien lo arranca es
   FocusTimer.sigue.jsx; aquí están las reglas.

   `var`/`function` a propósito: un `const` no cruza la IIFE del artefacto. */

var RITMO_SIGUE_GRACIA_MS = 2 * 60 * 1000;
var RITMO_SIGUE_TOPE = 2;
var RITMO_SIGUE_JUNTOS_MS = 60 * 1000;

/* Un minuto del día de hoy, en ms. */
function ritmoMsDeHoy(min) {
  var d = new Date();
  d.setHours(0, 0, Math.round(min * 60), 0);
  return d.getTime();
}

/* La parada abierta con un bloque detrás: { p, dia }, o null (sin jornada, sin empezar, cerrada o
   con el último bloque hecho). */
function ritmoSigueAbierta(s) {
  var R = ritmoDe(s), dia = R.dia;
  if (R.libre || !dia || dia.pausa == null) return null;
  var p = ritmoPlan(s);
  if (!p || p.cerrado || p.deMas || !p.actual || p.hechos < 1 || dia.pausa !== p.hechos) return null;
  return { p: p, dia: dia };
}

/* Al acabar un bloque, tras `ritmoPausaEmpieza`: apunta cuándo arranca el siguiente. `fin`, la hora
   a la que acabó (ms). */
function ritmoSigueMarca(fin) {
  var a = ritmoSigueAbierta(getState());
  if (!a) return;
  var ahora = Date.now();
  var desde = Math.max(typeof fin === 'number' && fin > 0 && fin <= ahora ? fin : ahora, a.dia.pausaHasta || 0);
  /* La pausa que ya pasó entera con PACE cerrado acabó a su hora, no ahora. */
  var it = ritmoDetras(a.p.m, a.p.m.focos[a.p.hechos - 1]);
  if (!a.dia.pausaHasta && it && it.tipo === 'pausa') desde += it.dur * 60000;
  if (it && it.tipo === 'foco') desde += RITMO_SIGUE_JUNTOS_MS;
  var sigue = Math.max(desde, ritmoMsDeHoy(a.p.actual.desde));
  ritmoGuardar(function (r) { return r.dia ? { dia: Object.assign({}, r.dia, { sigue: sigue }) } : {}; });
}

/* Cuándo arranca solo el bloque siguiente, en ms, o null. Mientras su hora del plan no ha llegado
   manda el plan de ahora (una reunión nueva, otra hora de comer); después, la apuntada. */
function ritmoSigueCuando(s) {
  var dia = ritmoDe(s).dia;
  if (!dia || typeof dia.sigue !== 'number') return null;
  var a = ritmoSigueAbierta(s);
  if (!a) return null;
  var plan = ritmoMsDeHoy(a.p.actual.desde);
  return plan > Date.now() ? Math.max(plan, dia.pausaHasta || 0) : dia.sigue;
}

/* Llegada la hora: ¿arranca? Apunta la cuenta y devuelve { arranca, n, total }, o null si ya no toca.
   Entre dos bloques juntos no hay pausa que contestar y la cuenta no se mueve. */
function ritmoSigueDecide() {
  var s = getState(), a = ritmoSigueAbierta(s);
  if (!a || typeof a.dia.sigue !== 'number') return null;
  var n = a.dia.sinContestar || 0;
  if (!ritmoSinPausa(s)) n = ritmoSigueAtendida(a) ? 0 : n + 1;
  var arranca = n < RITMO_SIGUE_TOPE;
  ritmoGuardar(function (r) {
    return r.dia ? { dia: Object.assign({}, r.dia, { sinContestar: n, sigue: arranca ? null : false }) } : {};
  });
  return { arranca: arranca, n: a.p.hechos + 1, total: a.p.total };
}
function ritmoSigueAtendida(a) {
  if (a.dia.atendida === a.dia.pausa) return true;
  var orden = a.p.pausa ? ritmoOrdinal(a.p.m, a.p.pausa) : null;
  var estado = orden != null ? a.p.estados[orden] : null;
  return estado === 'hecha' || estado === 'cuenta';
}

/* Un toque o una tecla en PACE: estás delante. Escribe una vez por pausa, no en cada toque. */
function ritmoSigueEstas() {
  try {
    var dia = ritmoDe(getState()).dia;
    if (!dia) return;
    var abierta = dia.pausa != null && dia.atendida !== dia.pausa;
    if (!abierta && !dia.sinContestar) return;
    ritmoGuardar(function (r) {
      if (!r.dia) return {};
      var cambio = { sinContestar: 0 };
      if (r.dia.pausa != null) cambio.atendida = r.dia.pausa;
      return { dia: Object.assign({}, r.dia, cambio) };
    });
  } catch (e) {}
}
document.addEventListener('click', ritmoSigueEstas, true);
document.addEventListener('keydown', ritmoSigueEstas, true);

Object.assign(window, { RITMO_SIGUE_GRACIA_MS, ritmoSigueMarca, ritmoSigueCuando, ritmoSigueDecide, ritmoSigueAtendida, ritmoSigueAbierta, ritmoSigueEstas });
