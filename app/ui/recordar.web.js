/* PACE · Foco · Cuerpo
   Copyright © 2026 ezradesign
   Licensed under the Elastic License 2.0 — see LICENSE

   recordar.web.js — LOS AVISOS QUE SALTAN SOLOS, EN LA WEB DEL ORDENADOR
   ============================================================
   Pone la regla de ritmo/ritmo.recordar.js a andar: cada 15 s mira qué pasa y enseña o quita el aviso
   del sistema. Se enciende en «Tu semana» (`ritmo.recordar`), apagado de fábrica. Solo con PACE
   abierto: una web cerrada no puede avisar, y el interruptor lo dice.

   UN AVISO, UNA PESTAÑA: con dos abiertas avisa la que tiene el candado `pace-recordar`; al cerrarla lo
   coge la otra. Lo que se contesta llega por el service worker a todas (`pace-recordar`), y abre la
   rutina solo la que se pone delante.

   La memoria vive en la página: al recargar, la cuenta empieza de cero en vez de suponer un rato.
   No se ve una sesión abierta en OTRA pestaña; un Foco sí, que está en `pace.timer.v1`.

   `var`/`function` a propósito (un `const` no cruza la IIFE del artefacto). */

var RECORDAR_TAG = 'pace-recordar';
var RECORDAR_TIC_MS = 15000;
var _recordar = { m: null, vez: 0, candado: 'no' };

/* En las apps no (la app dormida no corre) y en un móvil tampoco, por lo mismo. */
function paceRecordarPuede() {
  try {
    if (typeof paceEsNativo === 'function' && paceEsNativo()) return false;
    if (typeof Notification === 'undefined' || !Notification.requestPermission) return false;
    return /^https?:$/.test(window.location.protocol) && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  } catch (e) { return false; }
}

function recordarHaciendo() {
  if (typeof ritmoFocoCorriendo === 'function' && ritmoFocoCorriendo()) return true;
  if (typeof pacePausaLleva === 'function' && pacePausaLleva() != null) return true;
  return !!document.querySelector('[data-pace-session-root]');
}

function recordarContexto(s) {
  var activo = !!(s && s.ritmo && s.ritmo.recordar === true) && window.PACE_CARA !== 'landing'
    && paceRecordarPuede() && Notification.permission === 'granted';
  if (!activo) return { activo: false };
  var R = ritmoDe(s), min = ritmoAhoraExacto();
  return {
    activo: true,
    jornada: recordarJornada(R, min),
    haciendo: recordarHaciendo(),
    reunion: (R.ocupado || []).some(function (o) { return o && min >= o.desde && min < o.hasta; }),
  };
}

function recordarRegistro() {
  var sw = navigator.serviceWorker;
  return sw && sw.getRegistration ? sw.getRegistration().catch(function () { return null; }) : Promise.resolve(null);
}

/* También antes de poner otro: con la misma etiqueta y sin sonido, el nuevo sustituiría al viejo de la
   bandeja del sistema sin asomar. */
function recordarCerrar() {
  return recordarRegistro().then(function (reg) {
    if (!reg || !reg.getNotifications) return null;
    return reg.getNotifications({ tag: RECORDAR_TAG }).then(function (l) { (l || []).forEach(function (n) { n.close(); }); });
  }).catch(function () {});
}

/* Va siempre por el sistema, también con PACE a la vista en otra pantalla: así no hay dos avisos
   distintos que se pisen, ni nada encima de la app. Sin sonido. Sin service worker no hay botones ni
   forma de contestar, y no se enseña: la regla sigue y prueba al siguiente. */
function recordarAvisar(s) {
  var rutina = recordarRutina(s, _recordar.vez++);
  if (!rutina) return;
  var t = function (k, v) { return paceEntradaTexto(s, k, v); };
  recordarCerrar().then(recordarRegistro).then(function (reg) {
    if (!reg || !reg.showNotification) return null;
    return reg.showNotification(t('notify.recordar.titulo', { plato: ritmoNombre(rutina, t, s.lang), min: rutina.min }), {
      body: t('notify.recordar.cuerpo'), icon: '/icons/icon-192.png', badge: '/icons/icon-192.png',
      tag: RECORDAR_TAG, silent: true, requireInteraction: true, data: { pace: RECORDAR_TAG, rutina: rutina.id },
      actions: [{ action: 'ahora', title: t('notify.recordar.ahora') }, { action: 'luego', title: t('notify.recordar.luego') }],
    });
  }).catch(function () {});
}

/* LA MUESTRA, AL ENCENDERLO: sin ella, quien lo enciende no ve nada en 50 minutos y no sabe si va (Ez,
   22 dic. 2026: «No veo nada de eso»). Es el aviso de verdad sin botones, porque aún no toca parar;
   tocarla solo trae PACE. Recién instalada, el service worker aún no está: se le espera. */
function recordarMuestra() {
  var s = getState(), rutina = recordarRutina(s, _recordar.vez);
  if (!rutina || !navigator.serviceWorker) return;
  var t = function (k, v) { return paceEntradaTexto(s, k, v); };
  var poner = function (reg) {
    return reg.showNotification(t('notify.recordar.titulo', { plato: ritmoNombre(rutina, t, s.lang), min: rutina.min }), {
      body: t('notify.recordar.muestra'), icon: '/icons/icon-192.png', badge: '/icons/icon-192.png',
      tag: RECORDAR_TAG, silent: true, data: { pace: RECORDAR_TAG },
    });
  };
  recordarCerrar().then(recordarRegistro).then(poner)
    .catch(function () { return navigator.serviceWorker.ready.then(poner); }).catch(function () {});
}

/* El candado se pide la primera vez que hace falta y se queda mientras viva la página. */
function recordarMio() {
  if (_recordar.candado === 'no') {
    if (!(navigator.locks && navigator.locks.request)) { _recordar.candado = 'mio'; return true; }
    _recordar.candado = 'pedido';
    navigator.locks.request(RECORDAR_TAG, function () { _recordar.candado = 'mio'; return new Promise(function () {}); })
      .catch(function () { _recordar.candado = 'no'; });
  }
  return _recordar.candado === 'mio';
}

function recordarTic() {
  try {
    var s = getState(), c = recordarContexto(s);
    if (!c.activo && !_recordar.m) return;
    if (c.activo && !recordarMio()) return;
    var paso = recordarPaso(_recordar.m, c, Date.now());
    _recordar.m = c.activo ? paso.m : null;
    if (paso.que === 'avisar') recordarAvisar(s);
    if (paso.que === 'cerrar') recordarCerrar();
  } catch (e) {}
}

/* Lo contestado. Antes de abrir se mira otra vez: si entretanto empezó algo, no se le pone nada encima. */
function recordarContestado(d) {
  if (_recordar.m) _recordar.m = recordarResponder(_recordar.m, d.respuesta, Date.now());
  if (d.respuesta !== 'ahora' || !d.tuya || !d.rutina) return;
  if (recordarHaciendo() || (typeof paceHayDialogo === 'function' && paceHayDialogo())) return;
  window.dispatchEvent(new CustomEvent('pace:sidebar-action', { detail: { kind: 'suggest', targetId: d.rutina } }));
}

(function recordarArranca() {
  try {
    if (navigator.serviceWorker) {
      navigator.serviceWorker.addEventListener('message', function (e) {
        if (e.data && e.data.type === RECORDAR_TAG) recordarContestado(e.data);
      });
    }
    setInterval(recordarTic, RECORDAR_TIC_MS);
  } catch (e) {}
})();
