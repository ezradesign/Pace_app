/* PACE · Foco · Cuerpo
   Copyright © 2026 ezradesign
   Licensed under the Elastic License 2.0 — see LICENSE

   FocusTimer.pestanas — un bloque de Foco, aunque PACE esté abierto en dos pestañas.

   Una pestaña que se abre con un bloque en marcha lo recoge de `pace.timer.v1` y lo enseña (s102).
   Hasta aquí cada una seguía después por su cuenta: pausar en una no pausaba la otra, que terminaba
   el bloque y lo contaba mientras la primera decía «Continuar»; y si las dos llegaban al final, el
   bloque contaba dos veces (dos eventos de Foco; y con el estado compartido de
   state-core.pestanas.js, también dos bloques y 50 minutos en «Hoy»). Caza del 10 oct., foco-5 y -6.

   DOS PIEZAS, y cada una con la herramienta que le toca:

   · LO QUE SE VE va por `BroadcastChannel`: empezar o continuar, pausar y reiniciar en una pestaña
     se repite en las demás con el mismo bloque (`id`) y el mismo final. Si un aviso llega antes que
     los minutos nuevos del estado, espera a que casen. Un aviso perdido solo deja una pestaña con
     otra cara; contar lo decide lo de abajo.
   · CONTAR UNA VEZ es exclusión entre pestañas, y eso solo lo da Web Locks: la primera que llega al
     final coge el candado del bloque SIN esperar y cuenta (campana, minutos, evento); la que llega
     a la vez no lo consigue y se calla. Quien cuenta guarda el candado diez minutos, y además deja
     el `id` en el estado (`focoContado`), que ya viaja a las demás: una pestaña dormida que despierte
     más tarde ve que está contado. Sin Web Locks (Safari anterior a 15.4) se cuenta como siempre.

   · LA PAUSA SALE EN LA PESTAÑA QUE MIRAS (Ez, 13 oct.: «En la que estás mirando»). Quien cuenta
     puede ser una pestaña de fondo, y antes abría la pausa ella misma: la que tenías delante se
     quedaba en «Empezar otro ciclo». Ahora la deja PENDIENTE en el estado (`focoPausa`, que viaja
     a las demás) y la abre la pestaña visible, o la primera que vuelva al frente. Dos ventanas pueden
     verse a la vez, así que abrirla también va con candado, y quien lo coge la quita del estado.
     Solo vale el día del bloque, como el bloque que terminó con PACE cerrado; sin Web Locks la abre
     toda pestaña visible que la vea.

   Los modos Pausa y Larga no cuentan nada y siguen siendo de cada pestaña. */

const { useEffect: useEffectFTP, useRef: useRefFTP } = React;

var PACE_FOCO_CANAL = 'pace.foco.v1';
var PACE_FOCO_CANDADO_MS = 10 * 60 * 1000;

function paceFocoNuevoId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/* ¿Ya está contado el bloque `id`? Se mira la lista de los últimos (`focoContados`, state-timer.jsx)
   en la copia de esta pestaña y en lo guardado: una pestaña que despierta puede ver su reloj acabado
   antes de enterarse de lo que otra guardó mientras dormía, y el candado del bloque ya se soltó. */
function paceFocoYaContado(id) {
  var en = function (s) {
    return !!s && (s.focoContado === id || (Array.isArray(s.focoContados) && s.focoContados.indexOf(id) !== -1));
  };
  if (en(getState())) return true;
  try { return en(JSON.parse(localStorage.getItem('pace.state.v2') || 'null')); } catch (e) { return false; }
}

function paceFocoContar(id, contar) {
  var ya = function () { return paceFocoYaContado(id); };
  if (ya()) return;
  var locks = typeof navigator !== 'undefined' ? navigator.locks : null;
  if (!locks || typeof locks.request !== 'function') { contar(); return; }
  locks.request('pace.foco.bloque.' + id, { ifAvailable: true }, function (candado) {
    if (!candado || ya()) return;
    contar();
    return new Promise(function (r) { setTimeout(r, PACE_FOCO_CANDADO_MS); });
  }).catch(function () {});
}

/* `hasta` (ms) es cuándo acaba la parada con «A tu ritmo» (ritmoParadaHasta): pasada, ya no sale. */
function paceFocoPausaPendiente(id, hasta) {
  setState(prev => ({ ...prev, focoPausa: { id: id, dia: new Date().toDateString(), hasta: typeof hasta === 'number' ? hasta : null } }));
}

/* `pendiente` es el id de `state.focoPausa`: el efecto se rehace cuando otra pestaña la deja o la quita.
   Con una sesión de Respira, Mueve o Estira delante, la pausa ESPERA: mientras alguien hace una pausa,
   esa práctica manda. El menú es un Modal por encima de la sesión, que seguía corriendo debajo. Sigue
   pendiente en el estado (no se coge ni se borra) y se reintenta cada medio segundo, como los avisos
   de logro, hasta que la sesión se acaba o se sale de ella: entonces sale una sola vez. */
const PAUSA_REINTENTO_MS = 500;

function usePausaALaVista(pendiente, abrir, cerrar, hoy) {
  const abrirRef = useRefFTP(abrir);
  abrirRef.current = abrir;
  const cerrarRef = useRefFTP(cerrar);
  cerrarRef.current = cerrar;
  const diaRef = useRefFTP(null);   /* el día de la pausa que se abrió */
  useEffectFTP(() => {
    let reintento = null;
    const intentar = () => {
      if (reintento) { clearTimeout(reintento); reintento = null; }
      const p = getState().focoPausa;
      if (!p || !p.id || p.dia !== new Date().toDateString() || document.visibilityState !== 'visible') return;
      /* SI AL VOLVER LA PAUSA ENTERA YA PASÓ, LA VENTANA NO SALE (Ez, V1 A del 7 nov. 2026): el aro ya
         dice «Pausa terminada» y ofrece el bloque siguiente. Se quita, para que no salga después. */
      if (typeof p.hasta === 'number' && Date.now() >= p.hasta) {
        setState(prev => (prev.focoPausa && prev.focoPausa.id === p.id ? { ...prev, focoPausa: null } : prev));
        return;
      }
      if (document.querySelector('[data-pace-session-root]')) { reintento = setTimeout(intentar, PAUSA_REINTENTO_MS); return; }
      const coger = () => {
        const s = getState();
        if (!s.focoPausa || s.focoPausa.id !== p.id) return false;
        setState(prev => ({ ...prev, focoPausa: null }));
        diaRef.current = p.dia;
        abrirRef.current();
        return true;
      };
      const locks = typeof navigator !== 'undefined' ? navigator.locks : null;
      if (!locks || typeof locks.request !== 'function') { coger(); return; }
      locks.request('pace.foco.pausa.' + p.id, { ifAvailable: true }, function (candado) {
        if (!candado || !coger()) return;
        return new Promise(function (r) { setTimeout(r, PACE_FOCO_CANDADO_MS); });
      }).catch(function () {});
    };
    intentar();
    document.addEventListener('visibilitychange', intentar);
    return () => { document.removeEventListener('visibilitychange', intentar); if (reintento) clearTimeout(reintento); };
  }, [pendiente]);
  /* AL CAMBIAR DE DÍA, LA PAUSA DE AYER SE CIERRA SOLA (Ez, 3A del 7 nov. 2026). Quien acababa un
     Foco por la tarde y no tocaba nada encontraba a la mañana «Has cerrado un bloque. Elige tu
     pausa.». `hoy` es `lastActiveDay`, que mueve el relevo del día (state-core.dia.js); la pausa
     guarda su día al abrirse, así que la del Foco que acaba pasada la medianoche no se cierra. */
  useEffectFTP(() => {
    if (!diaRef.current || !hoy || diaRef.current === hoy) return;
    diaRef.current = null;
    if (cerrarRef.current) cerrarRef.current();
  }, [hoy]);
  /* Y cuando la jornada sigue sola: la pausa que propone ya pasó (FocusTimer.sigue.jsx). */
  useEffectFTP(() => {
    const alSeguir = () => { if (cerrarRef.current) cerrarRef.current(); };
    window.addEventListener('pace:ritmo-sola', alSeguir);
    return () => window.removeEventListener('pace:ritmo-sola', alSeguir);
  }, []);
}

/* El canal. Devuelve `avisar(mensaje)`, que las acciones de ESTA pestaña llaman; lo que llega de
   otra se aplica con `seguir`, `congelar` y `reset` del motor sin volver a avisar (no hay eco). */
function useFocoPestanas(o) {
  const vivo = useRefFTP(o);
  vivo.current = o;
  const canalRef = useRefFTP(null);
  const pendienteRef = useRefFTP(null);

  const aplicar = (m) => {
    const u = vivo.current;
    if (!u.activo) return;
    if (m.tipo === 'corre') {
      if (m.minutos !== u.minutos) { pendienteRef.current = m; return; }
      pendienteRef.current = null;
      u.bloqueRef.current = m.id;
      /* La hora de empezar viaja con el aviso; de una pestaña con la versión de antes, el final menos la duración. */
      u.inicioRef.current = focoInicioGuardado(m.inicio, m.endsAt, u.minutos * 60 * 1000) || m.endsAt - u.minutos * 60 * 1000;
      u.seguir(m.endsAt);
      if (m.sola) window.dispatchEvent(new CustomEvent('pace:ritmo-sola'));
    } else if (m.id && m.id === u.bloqueRef.current) {
      if (m.tipo === 'pausa') u.congelar(m.restanteMs);
      else if (m.tipo === 'reinicia') u.reset();
    }
  };

  useEffectFTP(() => {
    if (typeof BroadcastChannel !== 'function') return undefined;
    let canal;
    try { canal = new BroadcastChannel(PACE_FOCO_CANAL); } catch (e) { return undefined; }
    canalRef.current = canal;
    canal.onmessage = (ev) => { try { aplicar(ev.data || {}); } catch (e) {} };
    return () => { canalRef.current = null; try { canal.close(); } catch (e) {} };
  }, []);

  /* El aviso que llegó antes que los minutos: se aplica cuando casan, si su bloque sigue vivo. */
  useEffectFTP(() => {
    const m = pendienteRef.current;
    if (m && o.activo && m.minutos === o.minutos && m.endsAt > Date.now()) aplicar(m);
  }, [o.minutos, o.activo]);

  return (m) => {
    try { if (canalRef.current) canalRef.current.postMessage(Object.assign({ minutos: vivo.current.minutos }, m)); } catch (e) {}
  };
}

Object.assign(window, { PACE_FOCO_CANAL, PACE_FOCO_CANDADO_MS, paceFocoNuevoId, paceFocoYaContado, paceFocoContar, useFocoPestanas,
  paceFocoPausaPendiente, usePausaALaVista });
