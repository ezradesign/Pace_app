/* PACE · Foco · EL BLOQUE QUE ARRANCA SOLO (Ez, 1 ene. 2027)
   ==========================================================
   Las reglas (cuándo, y cuándo no) están en state-ritmo.sigue.jsx. Aquí, el reloj que espera esa
   hora y arranca el aro:

     · UN SOLO `setTimeout` a la hora, que Chrome no retrasa con la pestaña oculta (useCountdown).
     · UNA SOLA PESTAÑA: la que coge el candado arranca, y las demás la siguen por el canal de
       siempre (FocusTimer.pestanas.jsx).
     · CON UNA SESIÓN DELANTE SE ESPERA: quien sigue estirando no está trabajando. En cuanto acaba
       (el cierre ya no cuenta como sesión) o se sale, arranca. Y quien ya contestó a la pausa y
       tiene una ventana abierta está eligiendo: se le espera hasta cinco minutos.
     · AL ARRANCAR SE CIERRA LA VENTANA DE LA PAUSA (`pace:ritmo-sola`, usePausaALaVista), que
       seguiría proponiendo una pausa ya pasada. */

const { useEffect: useEffectFTG, useRef: useRefFTG } = React;

const SIGUE_REINTENTO_MS = 500;
const SIGUE_VENTANA_MS = 5 * 60 * 1000;

function sigueHaySesion() {
  const raiz = document.querySelector('[data-pace-session-root]');
  return !!raiz && !raiz.querySelector('[data-pace-session-done]');
}

function useJornadaSigue({ state, status, arrancar, t, tn }) {
  const vivo = useRefFTG(null);
  vivo.current = { state, status, arrancar, t, tn };
  const esperandoRef = useRefFTG(null);   // la hora a la que ya se estaba esperando a una sesión o a una ventana
  useEffectFTG(() => {
    const cita = ritmoSigueCuando(getState());
    if (cita == null) { esperandoRef.current = null; return undefined; }
    let id = null, fuera = false;
    const otra = (ms) => { id = setTimeout(mirar, ms); };
    const mirar = () => {
      if (fuera) return;
      const s = getState(), v = vivo.current, ahora = Date.now();
      if (ritmoSigueCuando(s) == null) return;
      if (ahora < cita) { otra(cita - ahora + 40); return; }
      if (v.status === 'running' && v.state.focusMode === 'foco' || v.status === 'paused') return;
      const tarde = ahora - cita;
      if (esperandoRef.current !== cita && tarde > RITMO_SIGUE_GRACIA_MS) return;
      const a = ritmoSigueAbierta(s);
      const eligiendo = tarde < SIGUE_VENTANA_MS && !!a && a.dia.atendida === a.dia.pausa && !!document.querySelector('[data-pace-modal-backdrop]');
      if (sigueHaySesion() || eligiendo) { esperandoRef.current = cita; otra(SIGUE_REINTENTO_MS); return; }
      /* El aro aún cierra la pausa, o los minutos del bloque no han llegado a la pantalla. */
      ritmoSincronizar();
      if (v.state.focusMode !== 'foco' || v.state.focusMinutes !== getState().focusMinutes) { otra(SIGUE_REINTENTO_MS); return; }
      const ir = () => {
        const r = ritmoSigueDecide();
        if (!r) return;
        if (r.arranca) { vivo.current.arrancar(); window.dispatchEvent(new CustomEvent('pace:ritmo-sola')); return; }
        maybeNotifyFocusEnd({ enabled: getState().notifyFocusEnd, bloque: 'espera-' + cita,
          title: v.t('notify.ritmo.espera'), body: v.tn('notify.ritmo.espera.cuerpo', { n: r.n, total: r.total }) });
      };
      const locks = typeof navigator !== 'undefined' ? navigator.locks : null;
      if (!locks || typeof locks.request !== 'function') { ir(); return; }
      locks.request('pace.foco.sigue.' + cita, { ifAvailable: true }, (candado) => {
        /* Sin candado se reintenta: lo tiene otra pestaña (y al arrancar ella ya no habrá hora) o la
           petición anterior de esta, si el estado cambió a la vez. No se mira `fuera` por lo mismo. */
        if (!candado) { if (!fuera) otra(SIGUE_REINTENTO_MS); return undefined; }
        const ahoraV = vivo.current;
        if (ritmoSigueCuando(getState()) == null || ahoraV.state.focusMode !== 'foco' || ahoraV.status === 'running' || ahoraV.status === 'paused') return undefined;
        ir();
        return new Promise((r) => { setTimeout(r, PACE_FOCO_CANDADO_MS); });
      }).catch(() => {});
    };
    mirar();
    return () => { fuera = true; if (id) clearTimeout(id); };
    // Lo que cambia la hora o el motor; el resto se lee en `vivo`.
  }, [state.ritmo, state.cycle, state.focusMode, state.focusMinutes, status]);
}

Object.assign(window, { useJornadaSigue });
