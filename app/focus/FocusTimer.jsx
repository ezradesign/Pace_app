/* PACE · Módulo Foco (Pomodoro)
   Temporizador funcional real. 4 estilos visuales de tweaks.
*/

const { useEffect: useEffectFT, useRef: useRefFT, useState: useStateFT } = React;

/* LAS CURVAS DE LA LUZ -> FocusTimer.support.jsx (s163). `curvaSuave` y `curvaCaida` salieron al
   trocear este archivo; su porque medido (meseta 45-55 %, enfriamiento sin repunte, s159) va con ellas. */

function FocusTimer({ onFinish }) {
  const [state, set] = usePace();
  const { t, tn, lang } = useT();

  /* Motor de cuenta atras basado en timestamps (s96 · app/focus/useCountdown).
     `remaining` se deriva del reloj real, no de un contador que se decrementa:
     la pestana oculta ya no subcuenta. `durationSec` cambia con el modo/minutos
     y el hook resetea a idle (reemplaza el antiguo efecto de reset). Sin
     persistencia: recargar resetea el Pomodoro como antes. */
  const durationSec = (state.focusMode === 'foco' ? state.focusMinutes
                     : state.focusMode === 'pausa' ? 5
                     : 15) * 60;

  /* LA PAUSA DE «A TU RITMO» (Ez, 14 oct. 2026, 2A · 3A): al acabar un bloque el aro
     cuenta la pausa que va detrás, con el modo «Pausa» o «Larga», hasta `dia.pausaHasta`
     (state-ritmo.pausa.jsx). Lo guarda el estado, así que sigue en las otras pestañas y
     al recargar. Con otro modo elegido a mano, el aro es el de siempre. */
  const pausaRitmo = typeof ritmoPausaCuenta === 'function' ? ritmoPausaCuenta(state) : null;
  const enPausaRitmo = !!pausaRitmo && state.focusMode === pausaRitmo.modo;

  const { remaining, running, status, endsAt, restanteMs, start, toggle, reset, restore, seguir, congelar } = useCountdown(durationSec, () => {
    /* Sonido de cierre: la campana (do+sol+do6) en el foco y su propio sonido en la pausa y la
       larga, para saber sin mirar si toca parar o volver (4.F3). Respeta soundOn (noop si apagado).
       Pausa(5)/larga(15) tickan y suenan pero NO acreditan (decision historica). */
    if (state.focusMode !== 'foco') {
      /* La de «A tu ritmo» calla si acaba con una sesión delante: Mueve y Estira avisan
         con cuencos, y una campana a mitad de un ejercicio se confundiría con ellos. Al
         acabar, el aro vuelve al foco con el bloque que toca y arranca solo. En el móvil, si
         el aviso del sistema ya avisó de esta pausa, el sonido es suyo (FocusTimer.avisos.jsx). */
      const callar = enPausaRitmo && !!document.querySelector('[data-pace-session-root]');
      const sonar = () => { try { playSound('pausa.end'); } catch (e) {} };
      if (!callar) { if (typeof paceNativoCampana === 'function') paceNativoCampana(endsAt || (enPausaRitmo ? pausaRitmo.hasta : null), sonar); else sonar(); }
      if (enPausaRitmo) { const p = pausaRitmo; ritmoPausaAcabada(); reset(); sola.pausaAcabada(p); }   // y el bloque sigue solo (FocusTimer.sigue.jsx)
      return;
    }
    /* Solo el modo foco acredita: cycle + logros de pomodoro via
       completeFocusSession('home') -> completePomodoro. El hook fija la
       ultima onComplete en un ref, asi que este cierre lee el focusMode
       vigente; un cambio de modo resetea el timer antes de poder completar.
       Con el bloque abierto en otra pestaña, solo una lo cuenta, y solo esa
       suena y avisa; la pausa la abre la que miras (FocusTimer.pestanas.jsx). */
    const bloque = bloqueRef.current || ('e' + Date.now());
    const minutos = state.focusMinutes, inicio = inicioBloqueRef.current, avisoOn = state.notifyFocusEnd;
    /* La hora a la que acabó el bloque, para contar su pausa desde ahí: el final del motor
       o, si terminó con PACE cerrado, el que se guardó: el inicio trae sus pausas y no lo da. */
    const finBloque = endsAt || finGuardadoRef.current || (inicio ? inicio + durationSec * 1000 : Date.now());
    /* Un bloque que acabó otro día y del que PACE se entera hoy (el equipo dormido a
       medianoche con la página abierta) no cuenta, y menos en el día de hoy: no se dan por
       hechas sesiones viejas sin confirmar. Es la A de Ez del 12 oct. («si terminó ayer no
       cuenta»), la misma que aplica al volver con PACE cerrado (`loadPersistedFocusTimer`);
       se mantuvo el 27 oct. Sin campana, pausa ni aviso, y el aro vuelve a empezar. */
    if (new Date(finBloque).toDateString() !== new Date().toDateString()) {
      reset();
      return;
    }
    paceFocoContar(bloque, () => {
      /* En Android y en el iPhone, si el aviso del sistema ya avisó de este bloque, la campana es suya (A1). */
      const campana = () => { try { playSound('pomodoro.end', PACE_TOQUES_FIN_FOCO); } catch (e) {} };
      if (typeof paceNativoCampana === 'function') paceNativoCampana(finBloque, campana); else campana();
      try { paceTabTerminado(); } catch (e) {}   // «● Foco terminado» en la pestaña si no lo mirabas
      /* s172 · `activeSeconds` ES el preset: la cuenta solo corre en 'running',
         asi que llegar a 0 es haber contado eso; lo pausado va en elapsed. */
      /* `fin`: el evento va a la hora a la que acabó, no a la de enterarse (el portátil cerrado,
         PACE cerrado): el motor saca de ahí tu hora de salida. */
      completeFocusSession('home', { minutes: minutos, bloque, fin: finBloque, inicio,
        elapsedSeconds: focoElapsedSec(inicio, durationSec, finBloque),
        activeSeconds: durationSec });
      /* Aviso PWA (s102): solo si el usuario lo activó en Ajustes Y la
         pestaña está en segundo plano. Nunca rompe (patrón playSound).
         s198 · v0.133.0 (D2): con «A tu ritmo» nombra la pausa que toca y cuándo
         vuelves (ritmo/ritmo.aviso.js). Va DESPUÉS de cerrar el bloque —antes iba
         delante— porque el plan solo sabe qué pausa sigue cuando `cycle` ha subido
         y `onFinish` (ritmoBloqueTerminado) ha recolocado el día si llegaste
         tarde. El `finally` conserva lo de antes: aunque `onFinish` fallara, avisa. */
      try {
        onFinish && onFinish(inicio, finBloque, minutos);
      } finally {
        /* Con bloques cortos, antes de decidir la ventana: la invitación y la cuenta sin día (22 oct.). */
        try { bloques.marcar(typeof bloquesTerminado === 'function' && bloquesTerminado(minutos)); } catch (e) {}
        try { if (!(typeof ritmoSinPausa === 'function' && ritmoSinPausa(getState()))) paceFocoPausaPendiente(bloque, typeof ritmoParadaHasta === 'function' ? ritmoParadaHasta(finBloque) : null); } catch (e) {}
        try { if (typeof ritmoPausaEmpieza === 'function') ritmoPausaEmpieza(finBloque); } catch (e) {}
        try {
          const aviso = typeof ritmoAviso === 'function' ? ritmoAviso(getState(), t, tn, lang) : null;
          maybeNotifyFocusEnd({
            enabled: avisoOn, bloque,   // una etiqueta por bloque: el siguiente no pisa a este
            title: aviso ? aviso.title : t('notify.focus.title'),
            body: aviso ? aviso.body : t('notify.focus.body'),
          });
        } catch (e) {}
      }
    });
  }, state.focusMode);   /* el modo, con la duración, es el reloj: pasar de Pausa a Foco de 5 lo reinicia */

  /* Persistencia del Pomodoro en recarga (s102, resuelve el fork s96).
     Clave pace.timer.v1 FUERA de pace.state.v2 (el timer sigue siendo
     local, decisión s96). Al montar, si modo/minutos coinciden: el bloque en
     marcha sigue, el que está en pausa vuelve en pausa y el que terminó hoy
     con la página cerrada se cuenta (Ez, 12 oct. 2026; helpers y porqué en
     FocusTimer.support.jsx). */
  /* s172 · reloj de PARED del bloque, solo para el evento (§6.4 lo quiere CON
     las pausas dentro y `useCountdown` no guarda el inicio). Se fija al empezar
     un bloque, NUNCA al reanudar: eso borraria la pausa que esto va a contar. */
  const inicioBloqueRef = useRefFT(null);
  /* El bloque de foco que se ve, el mismo en todas las pestañas (FocusTimer.pestanas.jsx). */
  const bloqueRef = useRefFT(null), finGuardadoRef = useRefFT(null);
  const restoredRef = useRefFT(false);
  useEffectFT(() => {
    if (restoredRef.current) return;
    restoredRef.current = true;
    const g = loadPersistedFocusTimer(state.focusMode, state.focusMinutes);
    /* Reanudado tras recargar: el inicio guardado con él, con sus pausas dentro. Solo si lo
       guardó una versión de antes (sin `inicio`) se DERIVA del final, una estimación que ignora
       las pausas previas. Si ya venció, `restore` lo completa y lo cuenta en el acto. */
    if (g && g.endsAt) {
      inicioBloqueRef.current = g.inicio || g.endsAt - durationSec * 1000;
      bloqueRef.current = g.id || ('e' + g.endsAt);
      finGuardadoRef.current = g.endsAt; restore(g.endsAt);
    } else if (g && g.pausaMs) {
      inicioBloqueRef.current = g.inicio;
      bloqueRef.current = g.id || paceFocoNuevoId();
      congelar(g.pausaMs);
    }
  }, []);

  // Escribe mientras hay un foco en marcha o en pausa; reiniciar, el fin y los otros modos limpian.
  useEffectFT(() => {
    const foco = state.focusMode === 'foco';
    persistFocusTimer(running && foco, endsAt, state.focusMinutes, bloqueRef.current,
      foco && status === 'paused' ? restanteMs : null, inicioBloqueRef.current);
  }, [running, endsAt, status, restanteMs, state.focusMode, state.focusMinutes]);

  /* Lo que se hace aquí con el bloque se repite en las otras pestañas, y al revés. Empezar y
     continuar se avisan cuando el motor ya tiene su final (`avisarCorreRef`). */
  const avisarPestanas = useFocoPestanas({ activo: state.focusMode === 'foco', minutos: state.focusMinutes,
    bloqueRef, inicioRef: inicioBloqueRef, seguir, congelar, reset });
  const avisarCorreRef = useRefFT(false);
  useEffectFT(() => {
    if (!avisarCorreRef.current || !running || !endsAt) return;
    avisarCorreRef.current = false;
    if (state.focusMode === 'foco') avisarPestanas({ tipo: 'corre', id: bloqueRef.current, endsAt, inicio: inicioBloqueRef.current });
  }, [running, endsAt]);
  /* La home del día nuevo (Ez, 3A del 7 nov. 2026): el «Bloque terminado» de un Foco de ayer se recoge al cambiar de día. */
  const completadoRef = useRefFT(null);
  useEffectFT(() => { completadoRef.current = status === 'completed' ? state.lastActiveDay : null; }, [status]);
  useEffectFT(() => { if (status === 'completed' && completadoRef.current && completadoRef.current !== state.lastActiveDay) reset(); }, [state.lastActiveDay]);

  /* En las apps (Android y iPhone) el aviso del fin del bloque y el del fin de la pausa los
     programa el sistema, porque con la app en el fondo esta cuenta no corre (FocusTimer.avisos.jsx). */
  useAvisosNativos({ state, running, endsAt, pausaRitmo, enPausaRitmo, t, tn, lang });
  useTituloCuenta({ running, remaining, total: durationSec, modo: state.focusMode, lang, t });   // «24:13 · Foco · PACE» en la pestaña
  const ofertaExacta = useOfertaExacta({ state, set, status, t });   // en Android, «Avisos a su hora ›», una vez

  /* La barra de arriba pregunta antes de cambiar de modo con un Foco empezado, y con una pausa
     empezada (Ez, 2A del 8 nov. 2026): le dice cuánto lleva, la del día desde que acabó el bloque. */
  const pausaLlevaRef = useRefFT(0);
  pausaLlevaRef.current = (enPausaRitmo ? pausaRitmo.dur * 60 : durationSec) - remaining;
  useEffectFT(() => {
    const empezado = status === 'running' || status === 'paused';
    paceFocoEmpezadoPon(state.focusMode === 'foco' && empezado);
    pacePausaEmpezadaPon(state.focusMode !== 'foco' && empezado ? () => pausaLlevaRef.current : null);
    return () => { paceFocoEmpezadoPon(false); pacePausaEmpezadaPon(null); };
  }, [state.focusMode, status]);

  // Drone ambiente — efecto paralelo (no toca el ticker ni la lógica de logros)
  useEffectFT(() => {
    if (!window.ambientDrone) return;
    const drone = window.ambientDrone;

    if (state.focusMode !== 'foco') { drone.stop(800); return; }
    if (remaining === 0)            { drone.stop(800); return; }

    if (running) {
      if (drone.isActive()) {
        drone.resume();
      } else {
        // activar ambientOn mid-sesión no arranca el drone retroactivamente
        // — solo arranca al inicio de una sesión nueva
        drone.start();
      }
    } else {
      if (drone.isActive()) drone.pause();
    }
  }, [running, state.focusMode, remaining]);

  // Apagar soundOn durante sesión → fadeout inmediato
  useEffectFT(() => {
    if (!state.soundOn && window.ambientDrone && window.ambientDrone.isActive()) {
      window.ambientDrone.stop(400);
    }
  }, [state.soundOn]);

  /* EN UN PLAN, AL TERMINAR UN BLOQUE la etiqueta ya habla del SIGUIENTE («Bloque 2 de 3» y
     «Empezar bloque 2»): el reloj enseña lo que dura ese bloque, con el aro vacío, y no el 00:00
     del que acabó, que se leía como un bloque de cero minutos (Ez, 13 oct. 2026). Sin plan, el
     00:00 se queda: allí la etiqueta sigue siendo la del bloque terminado. */
  const aro = state.focusMode === 'foco' && typeof ritmoAro === 'function' ? ritmoAro(state, t, tn) : null;   // s192 «A tu ritmo»: «Bloque 2 de 8» (state-ritmo.jsx)
  const aplazada = useAroAplazada(state, status);   // «5 minutos más» (FocusTimer.sigue.jsx)
  const sola = useJornadaSola({ status, empezar: (o) => handleNormalStart(o) });   // el bloque que arranca solo tras la pausa
  const comidaAro = useAroComida(state, aro, status); const cerrada = !comidaAro && !aro && state.focusMode === 'foco' && status !== 'running' && status !== 'paused' && typeof aroCerrado === 'function' ? aroCerrado(state, t, tn) : null;   // pasada la salida (FocusTimer.jornada.jsx)
  /* El día de tu semana, aún sin elegir, ya en el aro (Ez, A del 26 nov.; FocusTimer.jornada.jsx). */
  const previa = !aro && !comidaAro && !cerrada && status === 'idle' && typeof aroPrevia === 'function' ? aroPrevia(state, t, tn) : null;
  const siguienteDelPlan = status === 'completed' && !!aro;
  const mostrado = comidaAro ? comidaAro.queda : aplazada ? aplazada.queda : previa ? previa.min * 60 : siguienteDelPlan ? durationSec : remaining;   // en plena comida, lo que queda de ella (1A del 22 nov.)
  const mins = Math.floor(mostrado / 60);
  const secs = mostrado % 60;
  const totalSec = comidaAro || aplazada ? Math.max(1, mostrado) : durationSec;   // la comida no dibuja arco
  const progress = previa ? 0 : 1 - (mostrado / totalSec);

  /* Rótulo DENTRO del círculo. En modo foco es "Foco manual" (s122): etiqueta
     el temporizador como el flujo MANUAL, distinto del Camino guiado, sin
     ocupar una línea extra fuera del aro (decisión del usuario: la etiqueta
     vive dentro del círculo, no como kicker suelto). Pausa/Larga sin cambio. */
  const modeLabel = comidaAro ? t('ritmo.comida') : aplazada ? t('ritmo.aplazada') : aro ? aro.label : previa ? previa.hasta : cerrada ? cerrada.label : state.focusMode === 'foco' ? t('focus.manual.label')
                  : enPausaRitmo && pausaRitmo.cierre ? t('ritmo.aro.cierre') : state.focusMode === 'pausa' ? t('focus.mode.pause')
                  : t('focus.mode.long');

  const isFocoMode = state.focusMode === 'foco';
  /* Otros minutos con un bloque empezado lo tirarían sin contar: se pregunta antes, como la barra
     de arriba al cambiar de modo (Ez, 12 oct. 2026, foco-1). Guarda los minutos que se pidieron. */
  const [minPendiente, setMinPendiente] = useStateFT(null);
  const elegirMinutos = (v) => {
    if (isFocoMode && (status === 'running' || status === 'paused') && v !== state.focusMinutes) { setMinPendiente(v); return; }
    if (previa && typeof ritmoComenzarHabitual === 'function') ritmoComenzarHabitual();   // minutos en la vista previa: el día, con ellos
    set({ focusMinutes: v });
    if (isFocoMode && typeof ritmoElegirMinutos === 'function') ritmoElegirMinutos(v);   // con el día servido, se queda (2A)
  };
  const isCompleted = status === 'completed';
  /* Las pausas con bloques cortos (FocusTimer.bloques.jsx): la invitación, su hoja y la elección del aro. */
  const bloques = useBloquesAro({ state, status, isAro: state.timerStyle === 'aro', t, seguir: () => handleStartAnotherCycle() });

  /* Subtítulo del aro/barra/analógico (s124):
     - modo foco: DESCRIPTOR editorial por DURACIÓN (getFocusDescriptorKey);
       en 'completed' el feedback «Bloque terminado» REEMPLAZA temporalmente al
       descriptor en el MISMO slot (no añade altura estructural → no toca el
       atardecer de s123).
     - pausa/larga: conservan su copy propio (invariante: copys de pausa). */
  const subtitle = comidaAro ? t('ritmo.comida.lejos') : bloques.subtitulo ? bloques.subtitulo
    : enPausaRitmo ? (pausaRitmo.cierre ? t('ritmo.cierre.luego') : tn('ritmo.pausa.luego', { n: pausaRitmo.n, m: pausaRitmo.de }))
    : aplazada ? t('ritmo.aplazada.sub') : sola.espera ? t('ritmo.sola.espera')
    : aro && aroPausaTerminada(state) ? t('ritmo.aro.pausaTerminada') : cerrada && cerrada.sub ? cerrada.sub
    : previa ? null
    : isFocoMode
    ? (isCompleted ? t('focus.cycleComplete') : t(getFocusDescriptorKey(state.focusMinutes)))
    : state.focusMode === 'pausa' ? t('focus.subtitle.pause')
    : t('focus.subtitle.long');

  const isAro = state.timerStyle === 'aro';

  /* Inicio VISUAL centralizado (s124): sonido de arranque + petición de
     permiso de notificación. Lo comparten un arranque/reanudación normal y
     «Empezar otro ciclo», para idéntica semántica sin tocar el motor. */
  const startFocusVisual = (o) => {
    const auto = !!(o && o.sola);   /* arranca sola tras la pausa: ya sonó su final, y sin toque no hay miniventana ni permiso */
    if (status !== 'paused') {
      inicioBloqueRef.current = Date.now(); finGuardadoRef.current = null;   // s172: bloque nuevo, no reanudacion
      bloqueRef.current = paceFocoNuevoId();
      /* s193 · empezar un bloque de foco CIERRA la pausa de «A tu ritmo» (state-ritmo.jsx):
         reanudar no es empezar, y Pausa/Larga no son bloques del menú. */
      if (state.focusMode === 'foco' && typeof ritmoBloqueEmpezado === 'function') ritmoBloqueEmpezado(state.focusMinutes);   // s194: y recoloca el dia si la hora no es la del plan
      /* s194 · y es una PUERTA para el evento de la sesión: 'aro', servido por el menú
         si hay plan (`aro` no es null). Se anota al empezar, no al reanudar. */
      if (state.focusMode === 'foco' && typeof paceOrigenSesion === 'function') paceOrigenSesion('aro', !!aro);
    }
    if (!auto || o.suena) { try { playSound('pomodoro.start'); } catch (e) {} }
    if (auto) return;
    if (state.focusMode === 'foco') { if (status !== 'paused') paceMiniAlEmpezar(state); maybeRequestNotifyPermission(state, set); }   // la miniventana, dentro del toque
  };
  // Arranque/reanudación normal (idle|paused -> running). Pausar no pasa por aquí.
  const handleNormalStart = (o) => { startFocusVisual(o); avisarCorreRef.current = true; toggle(); };
  /* Fix del 'completed' inerte (s124): handler DEDICADO — reset + start. El
     motor sigue con 'completed' TERMINAL (toggle() ahí es no-op). reset NO
     acredita, start NO acredita: el 2º bloque empieza en durationSec completo
     sin tocar state.cycle. */
  const handleStartAnotherCycle = () => { startFocusVisual(); avisarCorreRef.current = true; reset(); start(); };
  /* Pausar y reiniciar aquí pausan y reinician el mismo bloque en las otras pestañas. */
  const handlePause = () => {
    if (state.focusMode === 'foco' && endsAt) avisarPestanas({ tipo: 'pausa', id: bloqueRef.current, restanteMs: Math.max(0, endsAt - Date.now()) });
    toggle();
  };
  const handleReset = () => {
    if (state.focusMode === 'foco') avisarPestanas({ tipo: 'reinicia', id: bloqueRef.current });
    reset();
  };

  /* La pausa de «A tu ritmo» corre desde su hora guardada (arriba); ya pasada, el aro
     vuelve al foco. «Empezar ya el bloque N» (y «Seguir con el bloque» de la ventana) la
     corta: vuelve al foco y, en cuanto el motor está parado, arranca el bloque. */
  const pausaHuerfana = !pausaRitmo && typeof ritmoPausaHuerfana === 'function' && ritmoPausaHuerfana(state);
  useEffectFT(() => {
    if (pausaHuerfana) { ritmoPausaAcabada(); return; }
    if (!enPausaRitmo) return;
    if (status === 'running' && endsAt === pausaRitmo.hasta) return;
    if (pausaRitmo.hasta <= Date.now()) { const p = pausaRitmo; ritmoPausaAcabada(); sola.pausaAcabada(p); return; }
    if (status !== 'idle') reset();
    restore(pausaRitmo.hasta);
  }, [enPausaRitmo, pausaHuerfana, pausaRitmo && pausaRitmo.hasta, status]);
  const seguirTrasPausaRef = useRefFT(false);
  const conPrevia = useAroPrevia({ previa, aro, state, status, empezar: handleNormalStart, tn });   // FocusTimer.jornada.jsx
  const empezarYa = () => { seguirTrasPausaRef.current = !pausaRitmo.cierre; reset(); ritmoPausaAcabada(); };   // tras el cierre no hay bloque: cierra la jornada
  useEffectFT(() => {
    if (!seguirTrasPausaRef.current || state.focusMode !== 'foco' || status !== 'idle') return;
    seguirTrasPausaRef.current = false;
    handleNormalStart();
  });

  /* s195 · «Seguir con el bloque N+1» desde la pausa con menú (BreakMenu.ritmo.jsx):
     el mismo arranque que el botón del aro, según el estado del motor. Se escucha
     por evento para no enhebrar un handler por main.jsx hasta aquí. */
  useEffectFT(() => {
    const alSeguir = () => {
      if (previa) { conPrevia.empezar(); return; }   // «Empezar mi jornada», en la primera pausa
      if (enPausaRitmo) { empezarYa(); return; }
      if (state.focusMode !== 'foco') return;
      if (status === 'completed') handleStartAnotherCycle();
      else if (status === 'idle') handleNormalStart();
    };
    window.addEventListener('pace:ritmo-seguir', alSeguir);
    return () => window.removeEventListener('pace:ritmo-seguir', alSeguir);
  });

  /* Etiqueta + acción del botón principal por ESTADO del motor, no por remaining===totalSec: pausar
     en el primer segundo dice «Continuar». running «Pausar» · completed otro bloque · paused
     «Continuar» · idle «Empezar foco», o «Empezar jornada» con el día en vista previa. La de ARRANQUE
     depende además del MODO (en Pausa y Larga decía «Empezar foco»): una sola constante para idle y
     completed, porque separarlas fue como nació aquel desajuste. */
  const startLabel = aro ? aro.empezar : isFocoMode ? t('focus.start') : t('focus.startPause');

  let ctaLabel, ctaAction;
  if (enPausaRitmo) {
    ctaLabel = pausaRitmo.cierre ? t('ritmo.pausa.cerrar') : tn('ritmo.pausa.ya', { n: pausaRitmo.n });
    ctaAction = empezarYa;
  } else if (running) {
    ctaLabel = t('focus.pause');
    ctaAction = handlePause;
  } else if (isCompleted) {
    ctaLabel = bloques.cta ? bloques.cta.label : aro ? aro.empezar : isFocoMode ? t('focus.startAnother') : startLabel;
    ctaAction = bloques.cta ? bloques.cta.action : handleStartAnotherCycle;
  } else if (status === 'paused') {
    ctaLabel = t('focus.continue');
    ctaAction = handleNormalStart;
  } else if (previa) {
    ctaLabel = previa.empezar;
    ctaAction = conPrevia.empezar;
  } else {
    ctaLabel = startLabel;
    ctaAction = handleNormalStart;
  }
  /* Con «A tu ritmo», el aro es el paso actual: lo que eso cambia, en FocusTimer.jornada.jsx. */
  const porLibre = () => { reset(); ritmoPorLibre(); };
  const jornada = aroJornada({ state, t, tn, aro, enPausaRitmo, pausaRitmo, status, empezarYa, porLibre, comida: comidaAro, aplazada });
  if (jornada.cta) { ctaLabel = jornada.cta.label; ctaAction = jornada.cta.action || ctaAction; }

  /* Dots de ciclo (4 puntitos + etiqueta «CICLO N / 4»).
     En estilo 'aro' viven DENTRO del aro, debajo del botón de comenzar.
     En otros estilos se renderizan en su bloque propio fuera del timer.
     N = (state.cycle % 4) + 1 (SOLO presentación; no toca la lógica Pomodoro).
     completed en foco muestra «SIGUIENTE · CICLO N / 4». Los puntos marcan los
     ciclos completados del cuarteto actual (delta cero). */
  const cycleN = (state.cycle % 4) + 1;
  const mini = useMiniventana({ status, endsAt, restanteMs, total: durationSec, modo: state.focusMode, ciclo: aro ? aro.label : tn('focus.cycleOf', { n: cycleN }), ritmo: enPausaRitmo, espera: aro && aro.n > 1 && status !== 'running' && status !== 'paused' ? { titulo: aroPausaTerminada(state) ? t('ritmo.aro.pausaTerminada') : aro.label, n: aro.n } : null, t, onPausar: handlePause, onSeguir: handleNormalStart });   // la tira encima de todo
  const cycleLabel = (isFocoMode && isCompleted)
    ? tn('focus.cycleNext', { n: cycleN })
    : tn('focus.cycleOf', { n: cycleN });
  /* Con la jornada cerrada la fila tampoco va: «Siguiente · Ciclo 4 / 4» no decía nada (Ez, 1A del 8 nov. 2026). */
  const cycleDotsEl = <AroFila cycle={state.cycle} cycleLabel={cycleLabel} oculta={!!aro || enPausaRitmo || !!cerrada || !!previa} fila={ofertaExacta || jornada.fila} />;

  /* Bloque de controles + ciclo inyectado DENTRO del aro (layout ref. usuario).
     Para otros estilos se renderiza debajo en un bloque aparte. */
  const controls = (
    <div style={focusStyles.controlsTight}>
      <button
        data-pace-cta
        onClick={ctaAction}
        style={jornada.enlace ? aroEnlaceEstilo : running && !jornada.lleno ? focusStyles.startBtnSecondary : focusStyles.startBtnPrimary}
      >
        {ctaLabel}
      </button>
      {bloques.seguir}
      {running && state.focusMode === 'foco' && mini.puede && !mini.abierta && <button type="button" onClick={paceMiniAbrir} style={focusStyles.resetTextBtn} aria-label={t('mini.abrir.aria')}>{t('mini.abrir')}</button>}
      {/* Reset RE-JERARQUIZADO (s124): oculto en idle/running/completed; en
          paused es una acción TEXTUAL secundaria «Reiniciar bloque» (no botón
          circular). Va EN FILA junto al CTA para NO añadir altura al interior
          del aro (la fila mide lo que el CTA = 44px) → el atardecer/CICLO de
          s123 no se desplazan. focus.restart queda intacta (PathFocusStep). */}
      {status === 'paused' && (
        <button
          onClick={handleReset}
          style={focusStyles.resetTextBtn}
          title={t('focus.restartBlock')}
          aria-label={t('focus.restartBlock')}
        >
          {t('focus.restartBlock')}
        </button>
      )}
    </div>
  );

  /* LA LUZ DE LA HOME (s158 · s159) -> FocusTimer.luz.jsx (s193). Publica --pace-k,
     --pace-i, --pace-on, --pace-pausado y --pace-bloque (el avance del
     bloque, para la línea de A tu ritmo) en [data-pace-home-body] a partir de
     `progress` y `status`. Va AQUÍ, donde estaban sus dos efectos, para
     que el orden de hooks no cambie. Sus porqués medidos viajan con ella. */
  useLuzHome({ progress, status, running, focusMode: state.focusMode });
  useFocoQuieto(running && state.focusMode === 'foco');

  /* Para estilo aro: unimos controles + ciclo en un mismo bloque interior. */
  const innerForAro = (
    <>
      {controls}
      <div style={{ marginTop: 10 }}>{cycleDotsEl}</div>
    </>
  );

  return (
    <div style={focusStyles.root}>
      {/* NOTA: el ModeToggle Foco/Pausa/Larga vive ahora en TopBar
         (centrado arriba), por referencia del usuario (sesión 9). */}

      {/* Selector minutos. En Pausa/Larga no hay presets, pero se RESERVA su
         alto (s105): sin el spacer, el aro subia ~30px al desaparecer la fila
         (timerWrap es flex:1 y recentra el aro). El spacer = 26px (height de
         las pills de MinutesPicker); el gap:14 del root aplica igual a ambos,
         asi el aro queda en la MISMA posicion en los tres modos. */}
      {state.focusMode === 'foco' ? (
        <MinutesPicker value={previa ? previa.min : state.focusMinutes} onChange={elegirMinutos} />
      ) : (
        <div aria-hidden="true" style={{ height: 26 }} />
      )}

      <div style={focusStyles.timerWrap} data-pace-timer-wrap data-pace-modo={state.focusMode}>
        {/* EL ANCLA DE LA LUZ, decorativa: comparte centro con el aro y no lleva su recorte. Su ::after es
            la luz, que pinta detrás del paisaje (_responsive.sol.js). Solo en la home: Caminos no pasa
            por aquí. */}
        {isAro && <div data-pace-sun aria-hidden="true" />}
        <TimerVisualization
          style={state.timerStyle}
          mins={mins}
          secs={secs}
          progress={progress}
          mode={state.focusMode}
          modeLabel={modeLabel}
          hasta={comidaAro ? tn('ritmo.hasta', { h: ritmoHora(comidaAro.hasta) }) : aplazada ? null : aro ? aro.hasta : cerrada ? cerrada.hecho : null}
          subtitle={previa ? conPrevia.suelto : subtitle}
          inner={isAro ? innerForAro : null}
          running={running}
          fitHeight={isAro}
          paused={status === 'paused'}
        />
      </div>

      {bloques.hoja}
      {/* A document.body: dentro del aro, recortado al horizonte, el fondo se quedaba arriba. */}
      {minPendiente != null && ReactDOM.createPortal(
        <Modal open onClose={() => setMinPendiente(null)} maxWidth={440} title={tn('focus.cambioMin.title', { n: minPendiente })}>
          <p data-pace-cambio-minutos style={{ margin: '0 0 22px', color: 'var(--ink-2)', fontSize: 15, lineHeight: 1.55 }}>{t('topbar.cambio.body')}</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <Button variant="secondary" onClick={() => { set({ focusMinutes: minPendiente }); setMinPendiente(null); }}>{t('topbar.cambio.cambiar')}</Button>
            <Button variant="primary" onClick={() => setMinPendiente(null)}>{t('topbar.cambio.seguir')}</Button>
          </div>
        </Modal>, document.body)}

      {/* Controles + ciclo fuera del aro — solo para estilos no-aro */}
      {!isAro && (
        <>
          <div style={focusStyles.controls}>{controls}</div>
          {cycleDotsEl}
        </>
      )}
    </div>
  );
}

/* Foco, Pausa y Larga viven en TopBar; MinutesPicker, en FocusTimer.parts.jsx (global). */

/* ============================
   LO QUE SALIO DE AQUI
   ============================
   s163 (686 -> 485 ln):
   · barra, analogico y su dispatcher -> FocusTimer.parts.jsx
   · la tabla `focusStyles`           -> FocusTimer.support.jsx
   s193 (499 -> 320 ln, al tocar el limite de §1):
   · la luz de la home (`useLuzHome`)  -> FocusTimer.luz.jsx

   Los tres archivos cargan ANTES que este. `focusStyles` llega por `window`
   porque un `const` no cruza la IIFE del build; se referencia pelada. Lo
   siguiente que crezca va a uno de los hermanos, no aqui. */

Object.assign(window, { FocusTimer });