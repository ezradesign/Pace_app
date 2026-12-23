/* PACE · state-entitlement.jsx
   Copyright © 2026 ezradesign
   Licensed under the Elastic License 2.0 — see LICENSE

   Guard central de acceso a contenido (sesion 95 / v0.40.0).

   ÚNICO punto de verdad del entitlement: canAccessRoutine / canAccessPath /
   hasPremiumEntitlement. Abren PACE completo dos cosas, y ninguna se fabrica
   tocando el estado a mano: un CÓDIGO cuya firma se ha comprobado
   (`paceLicenciaVigente`, state-licencia.js: el de los testers y el de quien
   compre en la web) y lo que la tienda del canal sabe que ya tienes
   (`tieneCompraVigente`: Play Billing, vacía hasta que llegue). Además, hasta
   v1, lo abierto para todos (`PREMIUM_ABIERTO_HASTA_V1`). Un booleano guardado
   en el estado no abre nada: cualquiera lo cambia desde las herramientas del
   navegador, y `verify` falla si vuelve a aparecer en `app/`. Los
   consumidores (RoutineCard, CustomRoutines, PathBreatheStep/PathBodyStep,
   getSuggestedPath) no se tocan. La compra también pasa por aquí (abajo).

   Degustacion EXPLICITA: un contexto de degustacion pasa { tasting: true } y
   el guard concede acceso a una rutina premium sin PACE completo. Hoy: los 2
   steps premium de path.weekend (nadi.shodhana + atg.knees, decision s89
   D-8a). Deja de ser una excepcion tacita del catalogo.

   Depende (todo en window, resuelto en tiempo de LLAMADA, no de carga):
     paceLicenciaVigente (state-licencia), getBreatheRoutine (BreatheLibrary),
     resolveBodyRoutine + getPath (paths/registry).
*/

/* Resuelve un routineId en cualquiera de las 3 bibliotecas: primero Respira,
   luego Cuerpo (Mueve/Estira via resolveBodyRoutine). Devuelve la rutina o
   null si no existe en ninguna. */
function resolveAnyRoutine(routineId) {
  const b = (window.getBreatheRoutine && window.getBreatheRoutine(routineId)) || null;
  if (b) return b;
  const body = (window.resolveBodyRoutine && window.resolveBodyRoutine(routineId)) || null;
  return body ? body.routine : null;
}

/* ¿Hay un código de PACE completo que vale? Se lee de `window` al llamarse: el
   guard carga después de state-licencia, pero el artefacto son scripts sueltos. */
function tieneLicenciaPremium() {
  return !!(window.paceLicenciaVigente && window.paceLicenciaVigente());
}

/* HASTA v1, LAS RUTINAS PREMIUM ESTAN ABIERTAS PARA TODOS. Decision de Ez (6 oct.
   2026): el cobro llega despues de cerrar Android, y asi los testers de la prueba
   cerrada las prueban todas. Siguen con su «Premium», que dice que seran de pago,
   pero sin «Pronto» y se pueden empezar. Las RUTINAS, el calendario que se
   mantiene solo (`puedeMantenerCalendario`, Ez, 14 oct.: en Android no hay
   códigos y nadie podría probarlo), lo que aprende de tu semana (`puedeAprender`),
   que las rutinas cambien de un día a otro (`puedeVariar`) y el constructor de
   «Tus rutinas» (`puedeCrearRutinas`; las dos, Ez, 20 oct.). Abrirlo
   no es tener PACE completo: `hasPremiumEntitlement` sigue en false sin código ni
   compra. Cuando llegue el cobro, a `false`. Se lee de `window` en cada llamada
   porque las pruebas lo apagan para medir el candado. El día que pase a `false`,
   quien ya usaba PACE recibe su semana y conserva las de pago que hizo
   (state-paso-v1.js). */
const PREMIUM_ABIERTO_HASTA_V1 = true;

/* ABIERTO POR CANAL (Ez, 9 dic. 2026: «la web la vamos a poner a vender cuanto antes»). El
   interruptor de arriba es el de las APPS: Android e iPhone siguen con PACE completo abierto hasta
   v1. La WEB se abre con él y se cierra sola en cuanto su tienda vende, es decir, cuando Ez pone el
   enlace de pago de Stripe (`PACE_TIENDA_WEB.enlaces`, state-compra.js): ese arranque es su «paso a
   v1» (la semana de prueba de quien ya la usaba y las de pago que hizo, state-paso-v1.js). Todo lo
   que decide si está abierto pregunta aquí, nunca al interruptor; solo lo que existe en las apps
   (la valoración de la tienda, valoracion.js) lo lee directo. Las pruebas apagan el interruptor para
   medir el candado en cualquier canal. */
function paceAbiertoHastaV1() {
  if (window.PREMIUM_ABIERTO_HASTA_V1 !== true) return false;
  const canal = window.paceTiendaCanal ? window.paceTiendaCanal() : 'web';
  if (canal !== 'web') return true;
  const web = window.paceTiendaWeb;
  return !(web && web.listo && web.listo());
}

/* LOS TEXTOS QUE DICEN «HASTA v1» CAMBIAN CON EL INTERRUPTOR, TODOS A LA VEZ (Ez, 4A del 7 nov.
   2026). Cada texto de la app que habla de v1 como algo que llega va en esta lista con el que lo
   sustituye desde v1 (null: desde v1 no se dice nada), y se pinta con `paceTextoV1(clave)`, que
   lee el interruptor al llamarse. /premium y /beta llevan los suyos en `data-v1`, con su propio
   `DIA_V1`. scripts/verify.dia-v1.js falla si un texto que dice v1 se queda fuera de la lista, si
   alguien lo pinta sin `paceTextoV1` o si las páginas y el interruptor no van a la par.
   La hoja de PACE completo sin tienda dice «Pronto podrás tenerlo aquí» (Ez, 3B del 7 nov.). */
const PACE_TEXTOS_V1 = {
  'premium.v1': 'premium.v1.despues',
  'premium.onb.abierto.lede': 'premium.onb.lede',
  'premium.onb.abierto.precios': 'premium.onb.precios',
  'premium.onb.abierto.aviso': null,
  'premium.onb.abierto.vida': 'premium.onb.vida.sola',
  'premium.tras.abierto.titulo': 'premium.tras.titulo',
  'premium.tras.abierto.texto': 'premium.tras.texto',
};

function paceTextoV1(clave) {
  if (paceAbiertoHastaV1() || !Object.prototype.hasOwnProperty.call(PACE_TEXTOS_V1, clave)) return clave;
  return PACE_TEXTOS_V1[clave];
}

/* ¿Está PACE completo abierto ahora sin código ni compra? Hasta v1, para todos; desde v1,
   durante la semana de prueba de quien ya usaba PACE. Es lo que abría el interruptor. */
function paceAbiertoAhora() {
  return paceAbiertoHastaV1() || !!(window.pacePruebaV1Vigente && window.pacePruebaV1Vigente());
}

/* canAccessRoutine(routineId, { tasting }) -> boolean
     rutina desconocida  -> true  (fail-open: no es trabajo del guard bloquear
                                    ids que no existen; StepError/lookup ya lo
                                    manejan, y ocultarlos escondería bugs)
     access !== 'premium' -> true
     premium              -> código || compra || tasting || abierto ahora
                             || una de las que ya hizo antes de v1 */
function canAccessRoutine(routineId, opts) {
  const tasting = !!(opts && opts.tasting);
  const routine = resolveAnyRoutine(routineId);
  if (!routine) return true;
  if (routine.access !== 'premium') return true;
  return hasPremiumEntitlement() || tasting || paceAbiertoAhora()
    || !!(window.pacePasoV1Conserva && window.pacePasoV1Conserva(routineId));
}

/* canAccessPath(pathId) -> boolean
     path desconocido / access !== 'premium' -> true
     premium -> código || compra
   Hoy los 7 Caminos son access:'free' -> siempre true (sin cambio observable). */
function canAccessPath(pathId) {
  const path = (window.getPath && window.getPath(pathId)) || null;
  if (!path) return true;
  if (path.access !== 'premium') return true;
  return hasPremiumEntitlement();
}

/* hasPremiumEntitlement() -> boolean   (s149)
     No todo lo premium es CONTENIDO. El constructor de rutinas propias es una
     SUPERFICIE entera de pago (s93): no hay `routineId` ni `pathId` que pasarle
     a los dos guards de arriba. Con esta tercera funcion la promesa de la
     cabecera se cumple: al llegar la licencia real SOLO cambia este archivo. */
function hasPremiumEntitlement() {
  return tieneLicenciaPremium() || tieneCompraVigente();
}

/* puedeMantenerCalendario() -> boolean   (14 oct. 2026)
     «Mantenerlo al día solo» en «Al calendario» es de PACE completo; llevar el
     día y esquivar reuniones siguen gratis. Hasta v1, abierto como las rutinas. */
function puedeMantenerCalendario() {
  return hasPremiumEntitlement() || paceAbiertoAhora();
}

/* puedeCrearRutinas() -> boolean   (20 oct. 2026)
     El constructor de «Tus rutinas» es de PACE completo, pero hasta v1 se abre como
     lo demás: Google tiene que poder revisar toda la app en la prueba de Play, y en
     Android no hay código ni compra con que abrirlo. Quien cree rutinas sin código
     las verá cerradas al llegar v1; Ez lo eligió sabiéndolo. */
function puedeCrearRutinas() {
  return hasPremiumEntitlement() || paceAbiertoAhora();
}

/* puedeAprender() -> boolean   (16 oct. 2026)
     El motor de la semana de «A tu ritmo» y la carta del lunes son de PACE completo; las
     series y su capa 1 siguen gratis. Hasta v1, abierto como las rutinas. */
function puedeAprender() {
  return hasPremiumEntitlement() || paceAbiertoAhora();
}

/* puedeVariar() -> boolean   (20 oct. 2026)
     En «A tu ritmo», mover el cuerpo entero cada día es gratis; que las rutinas cambien de
     un día a otro es de PACE completo (Ez, 20 oct.). Hasta v1, abierto como las rutinas. */
function puedeVariar() {
  return hasPremiumEntitlement() || paceAbiertoAhora();
}

/* LA COMPRA PASA POR AQUÍ (Fase 6). La tienda del canal (state-compra.js: Stripe
   en la web, Play en Android, ninguna en el iPhone) se pregunta solo desde estas
   cuatro funciones, y lo que compra vuelve por las fuentes de arriba: el código
   PACE1 de la web por `paceLicenciaCanjear` y lo de Play por `vigente()`.
   La tienda está abierta si se puede comprar y esta persona aún no lo tiene. */
function tiendaDelCanal() {
  return (window.paceTiendaDelCanal && window.paceTiendaDelCanal()) || null;
}

function paceTiendaAbierta() {
  const tienda = tiendaDelCanal();
  return !!(tienda && tienda.listo()) && !hasPremiumEntitlement();
}

/* Los planes que se pueden comprar ahora (los que tienen enlace), con su precio escrito en el
   idioma de la app, en el orden de la tienda. Con solo el de por vida a la venta, solo trae ese. */
function paceTiendaPlanes(lang) {
  const tienda = tiendaDelCanal();
  if (!tienda || !tienda.listo()) return [];
  return tienda.planes().map((p) => Object.assign({}, p, { precio: window.paceTiendaPrecioTexto(p, lang) }));
}

/* Los planes con su precio aunque aún no se pueda comprar: mientras PACE completo está abierto
   hasta v1, la bienvenida dice lo que costará después. Solo los sabe la tienda que los tiene
   escritos (la web); Play los da cuando llegue Billing, así que en Android y en el iPhone sale
   vacío y la bienvenida no dice ningún importe. Son los de `precios()`, no los de `planes()`: con
   solo el de por vida a la venta, `planes()` no trae el mensual, que costará lo que dice al llegar v1. */
function paceTiendaPrecios(lang) {
  const tienda = tiendaDelCanal();
  if (!tienda) return [];
  const lista = tienda.precios ? tienda.precios() : tienda.planes();
  return lista.map((p) => Object.assign({}, p, { precio: window.paceTiendaPrecioTexto(p, lang) }));
}

/* La pantalla de PACE completo que cierra la bienvenida: 'compra' con la tienda abierta (la del
   16 oct.); 'abierto' mientras todo está abierto hasta v1 y esta persona no lo tiene (Ez, 2A del
   27 oct.); null si no toca ninguna. */
function paceBienvenidaCompleto() {
  if (paceTiendaAbierta()) return 'compra';
  if (paceAbiertoHastaV1() && !hasPremiumEntitlement()) return 'abierto';
  return null;
}

function paceComprar(plan) {
  const tienda = tiendaDelCanal();
  if (!tienda || !tienda.listo()) return Promise.resolve({ ok: false, motivo: 'cerrada' });
  return tienda.comprar(plan).then((r) => {
    if (r && r.ok && r.licencia && window.paceLicenciaCanjear) return window.paceLicenciaCanjear(r.licencia);
    return r || { ok: false, motivo: 'error' };
  }, () => ({ ok: false, motivo: 'error' }));
}

/* ¿Hay dónde gestionar la suscripción? (Ajustes y el aviso del fin de la prueba). */
function paceTiendaPuedeGestionar() {
  const tienda = tiendaDelCanal();
  return !!(tienda && tienda.puedeGestionar && tienda.puedeGestionar());
}

function paceGestionarCompra() {
  const tienda = tiendaDelCanal();
  return !!(tienda && tienda.gestionar());
}

/* LAS TIENDAS DE LAS APPS (state-compra.apps.js) dicen además en qué punto están ('cerrada',
   'cargando', 'error' o 'lista'), restauran, canjean los códigos de la tienda (Ez, 3A del 18 nov.)
   y cuentan qué compra abre PACE completo. La de la web no: su compra vuelve con el código. */
function paceTiendaEstado() {
  const tienda = tiendaDelCanal();
  if (!tienda) return 'cerrada';
  if (typeof tienda.estado === 'function') return tienda.estado();
  return tienda.listo() ? 'lista' : 'cerrada';
}

function paceTiendaReintentar() {
  const tienda = tiendaDelCanal();
  return tienda && tienda.reintentar ? Promise.resolve(tienda.reintentar()) : Promise.resolve('cerrada');
}

function paceTiendaPuedeRestaurar() {
  const tienda = tiendaDelCanal();
  return !!(tienda && tienda.puedeRestaurar && tienda.puedeRestaurar());
}

/* -> Promise<{ ok, plan: 'vida'|'mes'|null, motivo? }> */
function paceRestaurarCompras() {
  const tienda = tiendaDelCanal();
  if (!tienda || !tienda.restaurar) return Promise.resolve({ ok: false, motivo: 'cerrada' });
  return tienda.restaurar().then((r) => r || { ok: false, motivo: 'error' }, () => ({ ok: false, motivo: 'error' }));
}

function paceTiendaPuedeCanjear() {
  const tienda = tiendaDelCanal();
  return !!(tienda && tienda.puedeCanjear && tienda.puedeCanjear());
}

function paceTiendaCanjear() {
  const tienda = tiendaDelCanal();
  return !!(tienda && tienda.canjear && tienda.canjear());
}

/* La compra de la tienda que abre PACE completo ({ plan, hasta, renueva, prueba }), o null. */
function paceCompraEstado() {
  const tienda = tiendaDelCanal();
  return (tienda && tienda.compra && tienda.compra()) || null;
}

/* AL IMPORTAR UNA COPIA, LO QUE ABRE PACE COMPLETO NO SE CAMBIA A CIEGAS: el código
   (`paceLicenciaConservar`, state-licencia.js) y la semana del día de v1 con las rutinas que se
   quedan (`pacePasoV1Conservar`, state-paso-v1.js). Las dos van dentro del estado y la copia lo
   pisa entero: una copia de antes de v1 no trae `pasoV1`, y el arranque siguiente volvía a dar
   siete días de todo, tantas veces como se importara. -> Promise<estado que debe escribirse>. */
function paceConservarAlImportar(actual, entrante) {
  const licencia = window.paceLicenciaConservar ? window.paceLicenciaConservar(actual, entrante) : Promise.resolve(entrante);
  return Promise.resolve(licencia).then((e) => {
    let x = e;
    try { x = window.pacePasoV1Conservar ? window.pacePasoV1Conservar(actual, e) : e; } catch (err) { x = e; }
    /* Lo último que dijo la tienda de ESTE móvil se queda: la copia de otro no trae su compra. Si este
       móvil no tenía nada, la clave no se escribe (ni la de la copia ni un `null`): una copia que va y
       vuelve deja el estado igual (tests/copia-ida-vuelta.spec.js). */
    if (!x || typeof x !== 'object') return x;
    const y = Object.assign({}, x);
    if (actual && actual.tiendaUltima) y.tiendaUltima = actual.tiendaUltima; else delete y.tiendaUltima;
    return y;
  });
}

/* La tercera fuente de PACE completo: lo que la tienda sabe que ya tienes (Play o Apple). */
function tieneCompraVigente() {
  const tienda = tiendaDelCanal();
  return !!(tienda && tienda.vigente && tienda.vigente());
}

Object.assign(window, {
  canAccessRoutine, canAccessPath, hasPremiumEntitlement, tieneLicenciaPremium, puedeMantenerCalendario, puedeAprender, puedeVariar, puedeCrearRutinas, PREMIUM_ABIERTO_HASTA_V1, paceAbiertoHastaV1, paceAbiertoAhora,
  paceTiendaAbierta, paceTiendaPlanes, paceTiendaPrecios, paceBienvenidaCompleto, paceComprar, paceGestionarCompra, paceTiendaPuedeGestionar, tieneCompraVigente,
  paceTiendaEstado, paceTiendaReintentar, paceTiendaPuedeRestaurar, paceRestaurarCompras, paceTiendaPuedeCanjear, paceTiendaCanjear, paceCompraEstado,
  paceConservarAlImportar, PACE_TEXTOS_V1, paceTextoV1,
});
