/* PACE · EL CIERRE DEL EJERCICIO DICE LO QUE SIGUE (Ez, 2A del 10 nov. 2026)
   ==========================================================================
   Auditoría fable-9nov, propuesta 2. Al acabar un ejercicio elegido en la pausa, el cierre solo
   decía «Volver al inicio», y en la home esperaba el aro en 00:00 con «Empezar otro ciclo»: un
   toque más y sin decir qué tocaba. Ahora, SOLO cuando el ejercicio venía de una pausa:
     · por libre: «Empezar el ciclo 2» arranca el Foco siguiente, y «Volver al inicio» debajo;
     · con jornada, mientras el aro cuenta la pausa: «Volver · te quedan 3 min de pausa» vuelve
       a la home con la pausa corriendo, y «Empezar ya el bloque 2» la corta y arranca el bloque;
     · con jornada y el tiempo de la pausa ya pasado (auditoría del 26 dic. 2026: abrirla tarde
       dejaba solo «Volver al inicio»): hecha entera, «Empezar el bloque 2», como por libre.
   Los números son los del aro: el ciclo es el que pinta «CICLO N / 4» y los minutos, los que
   quedan hasta `pausaHasta`. Arrancar pasa por la puerta de siempre: `pace:ritmo-seguir`, que
   FocusTimer escucha (con la pausa del día, `empezarYa`; por libre, el ciclo siguiente).

   ¿VENÍA DE UNA PAUSA? Con jornada, si la pausa del día sigue contando: cualquier sesión hecha
   en ese rato la deja hecha (ritmoPausaHecha), así que es de la pausa entre por donde entre. Por
   libre, si la última sesión salió por la puerta de la pausa (`paceUltimaPuertaLeer`, la ventana
   de la pausa), sin día de «A tu ritmo», en Foco y sin un bloque en marcha o en pausa. Cualquier
   otro caso, como antes. Si la pausa acaba con el cierre delante, pasa a «Empezar el bloque 2».
   `var`/`function` para lo que cruza la IIFE del artefacto. */

const { useState: useStateSDS, useEffect: useEffectSDS } = React;

/* Lo que sigue a esta sesión, o null: { tipo: 'libre', n }, { tipo: 'jornada', min, n } o { tipo: 'tarde', n }. */
function paceCierreSigue() {
  try {
    const s = getState();
    const p = typeof ritmoPausaCuenta === 'function' ? ritmoPausaCuenta(s) : null;
    if (p) {
      if (p.cierre) return null;   // el cierre del día no tiene bloque detrás: «Volver al inicio»
      const ms = p.hasta - Date.now();
      if (ms > 0) return { tipo: 'jornada', min: Math.max(1, Math.ceil(ms / 60000)), n: p.n };
    }
    const tarde = paceCierrePausaTarde(s);
    if (tarde) return tarde;
    const puerta = typeof paceUltimaPuertaLeer === 'function' ? paceUltimaPuertaLeer() : null;
    if (!puerta || puerta.origin !== 'pausa') return null;
    if (typeof ritmoPlan === 'function' && ritmoPlan(s)) return null;
    if (s.focusMode !== 'foco' || localStorage.getItem('pace.timer.v1')) return null;
    return { tipo: 'libre', n: ((Number(s.cycle) || 0) % 4) + 1 };
  } catch (e) {
    return null;
  }
}

/* La pausa del día sigue abierta, ya sin tiempo, y está hecha entera: toca el bloque siguiente.
   Con otro plato por hacer, null; con un bloque en marcha o en pausa, también. */
function paceCierrePausaTarde(s) {
  const a = typeof ritmoPausaAbierta === 'function' ? ritmoPausaAbierta(s) : null;
  if (!a || a.it.tipo !== 'pausa' || !a.platos.every((x) => a.hechos.indexOf(x.id) !== -1)) return null;
  const contando = typeof ritmoPausaCuenta === 'function' && ritmoPausaCuenta(s);
  if (!contando && (s.focusMode !== 'foco' || localStorage.getItem('pace.timer.v1'))) return null;
  return { tipo: 'tarde', n: a.p.hechos + 1 };
}

/* Se mira al pintar y cada 15 s con la pausa del día: los minutos bajan y, si acaba, se va. */
function usePaceCierreSigue(activo) {
  const [, setVuelta] = useStateSDS(0);
  const sigue = activo ? paceCierreSigue() : null;
  const jornada = !!(sigue && sigue.tipo === 'jornada');
  useEffectSDS(() => {
    if (!jornada) return undefined;
    const id = setInterval(() => setVuelta((x) => x + 1), 15000);
    return () => clearInterval(id);
  }, [jornada]);
  return sigue;
}

/* EL CIERRE DE UNA PAUSA SE VA SOLO (1 ene. 2027, prueba). Con la jornada en marcha, acabar el ejercicio
   dejaba la pantalla esperando un toque de quien seguía de pie. Ahora, a los quince segundos sin tocar
   nada, vuelve a la home y el día sigue. Un toque o una tecla lo paran del todo (quien contesta «¿Te
   ayudó?» o lee no tiene prisa). */
const PACE_CIERRE_SOLO_S = 15, PACE_CIERRE_LEER_S = 45;
function usePaceCierreSolo(activo, irse) {
  const [queda, setQueda] = useStateSDS(activo ? PACE_CIERRE_SOLO_S : null);
  const irseRef = React.useRef(irse);
  irseRef.current = irse;
  useEffectSDS(() => {
    if (!activo) return undefined;
    let id = null;
    const parar = () => { clearInterval(id); setQueda(null); quitar(); };
    const quitar = () => ['pointerdown', 'keydown'].forEach((e) => window.removeEventListener(e, parar, true));
    ['pointerdown', 'keydown'].forEach((e) => window.addEventListener(e, parar, true));
    let n = PACE_CIERRE_SOLO_S, leer = false;
    id = setInterval(() => {
      /* Con la tarjeta de PACE completo (sale una vez, tras la primera pausa), tiempo para leerla. */
      if (!leer && document.querySelector('[data-pace-premium-tras-pausa]')) { leer = true; n = Math.max(n, PACE_CIERRE_LEER_S); }
      n -= 1;
      if (n <= 0) { clearInterval(id); quitar(); irseRef.current(); return; }
      setQueda(n);
    }, 1000);
    return () => { clearInterval(id); quitar(); };
  }, []);
  return queda;
}

/* La salida del cierre con lo que sigue: el botón de siempre con su nombre nuevo y, debajo, un
   enlace como «Ahora no». `estilo` es el del botón del cierre (SessionDone). */
function SessionDoneSigue({ sigue, onExit, estilo }) {
  const { t, tn } = useT();
  const arrancar = () => { onExit('done'); try { window.dispatchEvent(new CustomEvent('pace:ritmo-seguir')); } catch (e) {} };
  const volver = () => onExit('done');
  const libre = sigue.tipo !== 'jornada';   // por libre o tarde: el botón arranca y el enlace vuelve
  const cta = libre ? tn('session.sigue.ciclo', { n: sigue.n })
    : tn(sigue.min === 1 ? 'session.sigue.pausa.uno' : 'session.sigue.pausa', { min: sigue.min });
  const queda = usePaceCierreSolo(sigue.tipo !== 'libre', libre ? arrancar : volver);
  const otra = libre ? t('session.backToHome') : tn('ritmo.pausa.ya', { n: sigue.n });
  return (
    <div data-pace-cierre-sigue={sigue.tipo} style={sessionDoneSigueStyles.caja}>
      <Button variant="secondary" onClick={libre ? arrancar : volver} style={estilo}>{cta}</Button>
      <button type="button" data-pace-cierre-otra onClick={libre ? volver : arrancar} style={sessionDoneSigueStyles.otra}>{otra}</button>
      <span data-pace-cierre-solo style={{ ...sessionDoneSigueStyles.solo, visibility: queda == null ? 'hidden' : 'visible' }}>{tn('session.sigue.solo', { n: queda == null ? 0 : queda })}</span>
    </div>
  );
}

const sessionDoneSigueStyles = {
  caja: { display: 'flex', flexDirection: 'column', alignItems: 'center' },
  /* El enlace de debajo va como «Ahora no» (SessionFeedback.jsx). */
  otra: {
    ...displayItalic,
    fontSize: 15, color: 'var(--ink-3)',
    background: 'none', border: 'none', padding: '4px 10px', marginTop: 8,
    textDecoration: 'underline', textUnderlineOffset: 3, cursor: 'pointer',
  },
  solo: { fontSize: 12, color: 'var(--ink-3)', marginTop: 6 },
};

Object.assign(window, { paceCierreSigue, usePaceCierreSigue, SessionDoneSigue });
