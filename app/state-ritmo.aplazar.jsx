/* PACE · A tu ritmo · «5 MINUTOS MÁS» (1 ene. 2027, prueba en claude/experiencia-web)
   ==================================================================================
   Al sonar una pausa solo se podía hacerla, saltarla o dejarla corriendo. Quien estaba acabando una
   frase la saltaba. Ahora se aplaza: la ventana se cierra, el aro cuenta cinco minutos y la pausa
   vuelve entera, con su ventana y su campana.

   Se guarda en `dia.aplazada` = { n, hasta }, con el ordinal de la parada, así que sigue al recargar y
   en las otras pestañas. Vale mientras ESA parada siga abierta y sin hacer: empezar el bloque, hacerla
   o darla por hecha la deja sin efecto sin tener que borrarla. Los minutos aplazados no suman foco: el
   bloque ya acabó. El día no se toca aquí: al empezar el bloque siguiente ya se recoloca solo
   (ritmoBloqueEmpezado, state-ritmo.recolocar.jsx).

   `var`/`function` a propósito: un `const` no cruza la IIFE del artefacto. */

var RITMO_APLAZAR_MIN = 5;   /* lo dice también su texto, «5 minutos más» (i18n/strings/breakmenu.js) */

function ritmoPausaAplazar(min) {
  var a = ritmoPausaAbierta();
  if (!a || a.it.tipo !== 'pausa') return false;
  var hasta = Date.now() + (min || RITMO_APLAZAR_MIN) * 60000;
  ritmoGuardar(function (r) { return r.dia ? { dia: Object.assign({}, r.dia, { aplazada: { n: a.n, hasta: hasta } }) } : {}; });
  ritmoPausaAcabada();   // el aro deja de contar la pausa y vuelve al foco, parado
  return true;
}

/* La pausa aplazada que sigue valiendo: { n, hasta }, o null. */
function ritmoAplazada(s) {
  var dia = ((s && s.ritmo) || {}).dia;
  var ap = dia && dia.aplazada;
  if (!ap || typeof ap.hasta !== 'number' || s.focusMode !== 'foco') return null;
  var a = ritmoPausaAbierta(s);
  if (!a || a.n !== ap.n || (dia.estados || {})[a.n] === 'hecha' || (dia.estados || {})[a.n] === 'cuenta') return null;
  return { n: ap.n, hasta: ap.hasta };
}

/* Se acabaron los cinco minutos: la pausa empieza ahora, suena y abre su ventana en la pestaña que
   miras. Si PACE se entera mucho después (el equipo dormido), la pausa queda abierta y callada. */
function ritmoAplazadaVuelve(ap) {
  var tarde = Date.now() - ap.hasta > 90000;
  ritmoGuardar(function (r) { return r.dia ? { dia: Object.assign({}, r.dia, { aplazada: tarde ? null : { n: ap.n, desde: ritmoAhora() } }) } : {}; });
  if (tarde) return;
  ritmoPausaEmpieza(Date.now());
  var c = ritmoPausaCuenta(getState());
  paceFocoPausaPendiente('aplazada-' + ap.hasta, c ? c.hasta : null);
  paceEnUnaPestana('pace.foco.aplazada.' + ap.hasta, function () {
    try { playSound('pomodoro.end'); } catch (e) {}
  });
}

/* La hora de la pausa abierta: la suya o, si se aplazó, la de cuando volvió. */
function ritmoPausaDesde(pausa) {
  var ap = (ritmoDe(getState()).dia || {}).aplazada, a = ritmoPausaAbierta();
  return ap && ap.desde && a && a.n === ap.n ? ap.desde : pausa.desde;
}

Object.assign(window, { ritmoPausaDesde, RITMO_APLAZAR_MIN, ritmoPausaAplazar, ritmoAplazada, ritmoAplazadaVuelve });
