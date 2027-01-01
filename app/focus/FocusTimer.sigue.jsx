/* PACE · LA JORNADA SIGUE SOLA (1 ene. 2027, prueba en claude/experiencia-web)
   ===========================================================================
   Ez, 1 ene.: «mantener lo que tenemos pero mejorando mucho la experiencia de usuario». Medido en la
   0.235.0: si no contestabas a una pausa, la jornada se paraba el resto del día, y cada pausa pedía
   volver a tocar para seguir. Aquí viven las tres piezas del aro que lo cambian:

     · useJornadaSola      al acabar el tiempo de la pausa, el bloque siguiente arranca solo. Cambia su
                           2A·3A del 14 oct. («vuelve al foco con el bloque siguiente, sin arrancarlo»).
     · useAroAplazada      «5 minutos más»: la pausa vuelve sola al acabar (state-ritmo.aplazar.jsx).
     · useFocoQuieto       con el Foco en marcha y sin tocar nada, solo quedan el paisaje y el aro.

   CUÁNDO NO SIGUE SOLA, para no apuntar foco de quien no está:
     · tras PACE_SOLA_MAX bloques seguidos sin un solo toque en PACE;
     · si la pausa acabó hace más de minuto y medio y PACE se entera ahora (el equipo dormido, la
       pestaña cerrada): nadie trabajó ese rato;
     · tras la comida y tras el cierre del día.
   Con un ejercicio delante espera a que termine. Arranca en UNA sola pestaña (navigator.locks). */

const { useRef: useRefSola, useEffect: useEffectSola, useState: useStateSola } = React;

const PACE_SOLA_MAX = 3;
const PACE_SOLA_TARDE_MS = 90 * 1000;
const PACE_SOLA_CADUCA_MS = 20 * 60 * 1000;
const PACE_QUIETO_MS = 5000;

/* Los bloques seguidos que han arrancado solos. Cualquier toque o tecla en PACE lo pone a cero. */
var _paceSola = 0;
(function paceSolaEscucha() {
  const cero = () => { _paceSola = 0; };
  ['pointerdown', 'keydown'].forEach((e) => window.addEventListener(e, cero, { capture: true, passive: true }));
})();

/* `hacer` en una sola pestaña. Sin navigator.locks (file://, navegadores viejos), en esta. */
function paceEnUnaPestana(nombre, hacer) {
  const locks = typeof navigator !== 'undefined' ? navigator.locks : null;
  if (!locks || typeof locks.request !== 'function') { hacer(); return; }
  locks.request(nombre, { ifAvailable: true }, (candado) => {
    if (!candado) return undefined;
    hacer();
    return new Promise((r) => setTimeout(r, 3000));
  }).catch(() => {});
}

/* Devuelve { pausaAcabada(pausa), espera }. `pausaAcabada` la llama el aro cuando se acaba el tiempo de
   la pausa; `espera` es true si la jornada se ha parado porque nadie ha tocado PACE en un buen rato. */
function useJornadaSola({ status, empezar }) {
  const pedida = useRefSola(null);
  const [espera, setEspera] = useStateSola(false);
  const [, mirar] = useStateSola(0);
  const empezarRef = useRefSola(empezar);
  empezarRef.current = empezar;

  const pausaAcabada = (pausa) => {
    try { window.dispatchEvent(new CustomEvent('pace:cerrar-pausa')); } catch (e) {}
    if (!pausa || pausa.cierre || Date.now() - pausa.hasta > PACE_SOLA_TARDE_MS) return;
    if (_paceSola >= PACE_SOLA_MAX) { setEspera(true); return; }
    pedida.current = { hasta: pausa.hasta, a: Date.now() };
    mirar((x) => x + 1);
  };

  useEffectSola(() => {
    if (status === 'running' && espera) setEspera(false);
    if (!pedida.current) return undefined;
    const intentar = () => {
      const p = pedida.current;
      if (!p) return;
      if (Date.now() - p.hasta > PACE_SOLA_CADUCA_MS || getState().focusMode !== 'foco') { pedida.current = null; return; }
      if (document.querySelector('[data-pace-session-root]')) { p.suena = true; return; }   // un ejercicio delante: al acabar, y entonces suena
      /* El motor tarda un par de vueltas en quedar en reposo tras la pausa; si pasado eso ya corre algo, sobra. */
      if (status !== 'idle') { if (Date.now() - p.a > 2000) pedida.current = null; return; }
      pedida.current = null;
      paceEnUnaPestana('pace.foco.sola.' + p.hasta, () => {
        _paceSola += 1;
        empezarRef.current({ sola: true, suena: !!p.suena });
      });
    };
    const ya = setTimeout(intentar, 60);   // con el motor ya en reposo tras volver del modo pausa
    const id = setInterval(intentar, 1000);
    return () => { clearTimeout(ya); clearInterval(id); };
  });
  return { pausaAcabada, espera: espera && status !== 'running' };
}

/* «5 minutos más»: mientras dura, el aro lo cuenta. { queda, hasta } (segundos, ms), o null. */
function useAroAplazada(state, status) {
  const a = status === 'running' || status === 'paused' || typeof ritmoAplazada !== 'function' ? null : ritmoAplazada(state);
  const [, repinta] = useStateSola(0);
  const hasta = a ? a.hasta : 0;
  useEffectSola(() => {
    if (!hasta) return undefined;
    const mirar = () => {
      if (Date.now() < hasta) { repinta((x) => x + 1); return; }
      const v = ritmoAplazada(getState());
      if (!v || v.hasta !== hasta) return;
      ritmoAplazadaVuelve(v);
    };
    const id = setInterval(mirar, 1000);
    const fin = setTimeout(mirar, Math.max(0, hasta - Date.now()) + 20);
    return () => { clearInterval(id); clearTimeout(fin); };
  }, [hasta]);
  return a ? { hasta, queda: Math.max(0, Math.ceil((hasta - Date.now()) / 1000)) } : null;
}

/* CON EL FOCO EN MARCHA Y SIN TOCAR NADA, SOLO LO QUE IMPORTA. Pone `data-pace-quieto` en el body a los
   cinco segundos sin mover el ratón, tocar ni teclear, y lo quita al primer gesto. Lo que se esconde lo
   dice motion.css, junto a la regla del 26 nov. que ya bajaba lo demás; aquí solo se mira el tiempo. */
function useFocoQuieto(activo) {
  useEffectSola(() => {
    const b = document.body;
    if (!activo) { b.removeAttribute('data-pace-quieto'); return undefined; }
    let id = null;
    const callar = () => { if (!document.querySelector('[role="dialog"], [data-pace-session-root]')) b.setAttribute('data-pace-quieto', ''); };
    const gesto = () => { b.removeAttribute('data-pace-quieto'); clearTimeout(id); id = setTimeout(callar, PACE_QUIETO_MS); };
    const eventos = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'scroll', 'focusin'];
    eventos.forEach((e) => window.addEventListener(e, gesto, { capture: true, passive: true }));
    gesto();
    return () => {
      clearTimeout(id);
      eventos.forEach((e) => window.removeEventListener(e, gesto, { capture: true }));
      b.removeAttribute('data-pace-quieto');
    };
  }, [activo]);
}

Object.assign(window, { PACE_SOLA_MAX, paceEnUnaPestana, useJornadaSola, useAroAplazada, useFocoQuieto });
