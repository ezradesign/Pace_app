/* PACE · Sidebar izquierdo — colapsable
   La barra es un CUADERNO con un paisaje arriba (la «D arriba» de Ez, 24 dic. 2026): el dibujo del día
   detrás del logo · la fecha y Hoy con palabras · la siguiente pausa (o, por libre, lo que puedes
   continuar, repetir o hacer ahora) · la semana en cápsulas · las tres bibliotecas · y el pie con «Tus
   rutinas», el último logro, el apoyo, la versión y el autor. Sin rótulos: cada cosa dice lo que es.

   Este archivo es el ORQUESTADOR: compone las secciones, no dibuja ninguna por
   dentro y no decide ninguna. Lo demás vive en sus hermanos, que cargan ANTES en
   PACE.html:

     · `Sidebar.hoja.jsx`          → la hoja de la caja: cajón, recorte del logo, escala
     · `Sidebar.cuaderno.css.jsx`  → la hoja de lo de dentro
     · `Sidebar.escala.jsx`        → el motor de la escala
     · `Sidebar.support.jsx`       → `sidebarStyles` (viaja por window: leer su cabecera)
     · `Sidebar.selectors.js`      → los selectores PUROS y las palabras del cuaderno
     · `Sidebar.lamina.jsx`        → qué dibujo toca cada día y dónde se coloca
     · `Sidebar.parts.jsx`         → las piezas de UI
     · `Sidebar.logo.jsx`          → el logo y la vuelta a la portada

   RESPONSIVE: en la piel de móvil la barra es un cajón a pantalla completa por
   encima de la home (`Sidebar.hoja.jsx`) y cabe entera con la misma composición.
*/

function Sidebar() {
  const [state, set] = usePace();
  const { t, tn, lang } = useT();

  const collapsed = !!state.sidebarCollapsed;

  /* EN EL MÓVIL Y EN LA TABLETA VERTICAL, EL CAJÓN ES UN DIÁLOGO (caza del 19 nov. 2026, Ez «sí» a
     la 2): tapa la home entera y con teclado o lector no se podía cerrar con Escape, y el tabulador
     se iba a «Ver estadísticas» o «Empezar foco», que quedan detrás sin verse. Ahora se porta como
     las demás ventanas (`usePaceDialogo`). Al cerrarlo a mano, el foco vuelve a «Abrir panel», que
     se monta de nuevo al plegarse (SidebarHandle.jsx lee la marca). En el ordenador la barra
     convive con la home y no es un diálogo. Los ganchos van antes del `return null` de plegada. */
  const asideRef = React.useRef(null);
  const enCajon = !collapsed && esCajon();
  const plegar = () => {
    if (enCajon) window.paceCajonDevolverFoco = true;
    set({ sidebarCollapsed: true });
  };
  usePaceDialogo(asideRef, enCajon, { onEscape: plegar });

  const toggle = () => (collapsed ? set({ sidebarCollapsed: false }) : plegar());

  /* CTRL + \ (⌘ + \ EN EL MAC) PLIEGA Y DESPLIEGA LA BARRA (Ez, 5A del 23 nov. 2026). El título lo
     prometía sin que nadie escuchara la tecla. Se oye aquí y no en `main.jsx` porque la barra está
     montada también plegada (devuelve null, pero sus ganchos corren). Con la misma guarda que las teclas T,
     S y L (main.jsx), no salta mientras escribes ni con una sesión o una pantalla completa delante (la
     bienvenida, los Caminos); con Estadísticas o Ajustes abiertos, sí. En el cajón del móvil, nunca.
     En un teclado español «\» sale con AltGr, que Windows manda como Ctrl + Alt: por eso no se
     descarta Alt, y la tecla se reconoce por lo que escribe (`key`) o por su sitio (`code`). */
  React.useEffect(function () {
    const alTeclear = function (e) {
      if (!(e.ctrlKey || e.metaKey) || e.isComposing || e.defaultPrevented) return;
      if (e.key !== '\\' && e.code !== 'Backslash') return;
      if (esCajon()) return;
      const tg = e.target || {};
      if (tg.isContentEditable || tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.tagName === 'SELECT') return;
      if (document.querySelector('[data-pace-session-root], [aria-modal="true"]:not([data-pace-modal-card])')) return;
      e.preventDefault();
      setState({ sidebarCollapsed: !getState().sidebarCollapsed });
    };
    window.addEventListener('keydown', alTeclear);
    return function () { window.removeEventListener('keydown', alTeclear); };
  }, []);

  /* LA ESCALA · la columna entera encoge para caber, en las DOS pieles.
     El motor vive en `Sidebar.escala.jsx` (s182): son ~200 lineas de
     geometria medida, y este archivo es el ORQUESTADOR. Devuelve la ref que
     hay que colgar de la envoltura que escala. */
  const escalaRef = useSidebarEscala();

  /* s200 · los eventos viven en IndexedDB, que solo es asincrono: la tarjeta
     los lee de un espejo en memoria, y este aviso la repinta cuando el espejo
     cambia (el arranque lo carga despues del primer render). */
  const [, repintarEventos] = React.useState(0);
  React.useEffect(function () {
    const alCambiar = function () { repintarEventos(function (n) { return n + 1; }); };
    window.addEventListener('pace:eventos', alCambiar);
    return function () { window.removeEventListener('pace:eventos', alCambiar); };
  }, []);

  /* La sesión a medias (Respira, Mueve o Estira) también cambia en OTRA pestaña:
     se empieza, se sigue o se deja allí (caza del 14 oct., sesiones-6). La tarjeta
     se vuelve a mirar cuando cambian su registro o su latido, y cuando el latido
     caduca; el valor solo cambia si cambia lo que se ofrece, así que latir no
     repinta nada. */
  const medias = function () { return (window.sesionAMedias && window.sesionAMedias()) || null; };
  const mediasClave = function () {
    const g = medias();
    return g ? g.routineId + '|' + g.savedAt : '';
  };
  const [, mirarMedias] = React.useState(mediasClave);
  React.useEffect(function () {
    let caduca = null;
    const mirar = function (e) {
      if (e && e.key && e.key.indexOf('pace.breathe.') !== 0 && e.key.indexOf('pace.cuerpo.') !== 0) return;
      mirarMedias(mediasClave());
      clearTimeout(caduca);
      const vivas = ['pace.breathe.viva', 'pace.cuerpo.viva']
        .map(function (k) { return window.sesionVivaFuera && window.sesionVivaFuera(k); }).filter(Boolean);
      if (vivas.length) caduca = setTimeout(mirar, Math.min.apply(null, vivas.map(function (v) { return v.hasta; })) - Date.now() + 50);
    };
    window.addEventListener('storage', mirar);
    return function () { window.removeEventListener('storage', mirar); clearTimeout(caduca); };
  }, []);

  /* Colapsado → ocultar TOTALMENTE.
     La re-expansión se hace con un botón flotante que renderiza <PaceApp/>.
     (Antes era un rail de 56px con iconos; se quitó por petición del usuario
     para tener pantalla limpia como la referencia del 2026-04-22 / sesión 9.
     s180 se planteó devolverlo con los glifos nuevos y NO se hizo: sigue
     siendo una decisión suya, no un olvido.) */
  if (collapsed) return null;

  const hoy = selectSidebarToday(state);
  const semana = selectSidebarWeek(state);
  const ultimo = selectSidebarLatestAchievement(state);

  /* Los eventos entran POR PARÁMETRO al selector, que es puro. Aquí es donde
     se toca el almacén, y con guardas: en `file://` el adaptador está
     inerte y el contenedor viene vacío, así que la tarjeta
     simplemente no se pinta. Eso es degradación, no error. */
  let eventos = null;
  try {
    const snap = window.paceEventsSnapshot && window.paceEventsSnapshot();
    eventos = (snap && Array.isArray(snap.events)) ? snap.events : null;
  } catch (e) { eventos = null; }

  /* El día local que la app escribe, para que la sugerencia rote con él. */
  const hoyISO = (function () {
    const d = new Date();
    const dd = n => (n < 10 ? '0' : '') + n;
    return d.getFullYear() + '-' + dd(d.getMonth() + 1) + '-' + dd(d.getDate());
  })();

  /* LA SUGERENCIA REUTILIZA LA REGLA DE LA BIBLIOTECA (`libraryParaAhora`), no
     una propia: ya rota por dia, ya ordena por duracion y su pozo es «lo que
     puedes hacer donde estas». Inventar otra habria sido un segundo criterio
     para la misma pregunta.
     EL POZO ES CUERPO (Mueve + Estira) Y FILTRADO POR ACCESO: ninguna de esas
     rutinas lleva `safety`, y el guard central quita las premium bloqueadas,
     asi que la tarjeta no puede ofrecer algo que no se puede abrir. */
  const sugerencia = (function () {
    try {
      if (typeof libraryParaAhora !== 'function') return null;
      const todas = [];
      [window.MOVE_ROUTINES, window.EXTRA_ROUTINES].forEach(function (cat) {
        libraryProponibles(cat).forEach(function (r) { todas.push(r); });
      });
      const abiertas = todas.filter(function (r) {
        if (r.safety) return false;
        return !window.canAccessRoutine || window.canAccessRoutine(r.id);
      });
      const elegidas = libraryParaAhora(abiertas, hoyISO, 1);
      return (elegidas && elegidas[0] && elegidas[0].id) || null;
    } catch (e) { return null; }
  })();

  /* s186 · el registro de una sesion interrumpida (Respira y, desde sesiones-9,
     Mueve y Estira). Se lee aqui, en el cuerpo, igual que `sugerencia`: no es
     estado de la app sino una nota en su propia clave, y la sidebar se
     re-renderiza al volver a la home, que es cuando puede haber cambiado. */
  const reanudable = medias();
  /* s192 · con «A tu ritmo», la siguiente pausa del día (state-ritmo.jsx). */
  const ritmo = (typeof ritmoSiguiente === 'function') ? ritmoSiguiente(state) : null;
  /* ¿La home enseña «A tu ritmo»? El día servido o la pregunta ya contestada por la
     semana; por libre, no. */
  const R = (typeof ritmoDe === 'function') ? ritmoDe(state) : null;
  const conRitmo = !!(R && !R.libre && (R.dia || R.propuesta));
  const accion = selectSidebarPrimaryAction(state,
    { events: eventos, sugerencia: sugerencia, reanudable: reanudable, ritmo: ritmo, conRitmo: conRitmo,
      puede: function (id) { return !window.canAccessRoutine || window.canAccessRoutine(id); } });
  const vistaAccion = sidebarActionView(accion, t, tn, lang);

  /* CERRAR EL CAJON AL ELEGIR (solo movil). En escritorio la sidebar convive
     con lo que abre; en movil es un drawer a pantalla completa y quedarse
     abierto te tapa justo lo que acabas de pedir. `sidebarCollapsed` es el
     mismo estado que usa su chevron, asi que reabrirlo funciona igual. */
  const emitir = (kind, extra) => {
    window.dispatchEvent(
      new CustomEvent('pace:sidebar-action', { detail: Object.assign({ kind: kind }, extra || {}) })
    );
    if (esCajon()) set({ sidebarCollapsed: true });
  };

  /* El día en blanco lo dice una frase, salvo si hay una sesión a medias: decir
     «tu día empieza en blanco» encima de «Continúa» sería mentir. */
  const sinMinutos = !hoy.focusMinutes && !hoy.breatheMinutes && !hoy.bodyMinutes;
  const enBlanco = sinMinutos && !(accion && accion.kind === 'resume');
  return (
    <aside ref={asideRef} style={enCajon ? { ...sidebarStyles.root, outline: 'none' } : sidebarStyles.root} data-pace-sidebar data-escalado="0"
      {...(enCajon ? { role: 'dialog', 'aria-modal': 'true', 'aria-label': t('sidebar.dialog.aria'), tabIndex: -1 } : {})}>
      <button onClick={toggle} style={sidebarStyles.toggleFloating} data-pace-sidebar-toggle title={t('sidebar.collapse.title').replace('{k}', paceAtajoBarra())} aria-label={t('sidebar.collapse.aria')}>
        <ChevronLeftIcon />
      </button>

      {/* LA COLUMNA ENTERA SE ESCALA PARA CABER (s181, decision del usuario:
          «si hay que hacer a la vez pequenos a TODOS los elementos, perfecto»).
          Lo que se conserva no es un tamano sino la COMPOSICION: la sidebar se
          ve igual en cualquier pantalla, solo que mas pequena donde no cabe.
          Sustituye a la compactacion que se probo antes -- apurar aire cambiaba
          las proporciones, y era justo lo que el usuario no queria.
          EL CHEVRON SE QUEDA FUERA a proposito: es un control, no contenido, y
          s180 lo fijo en 24 px por WCAG 2.2 AA (2.5.8). Escalarlo lo bajaria de
          ese minimo en cuanto la pantalla apretara. */}
      <div data-pace-sidebar-lente>
      <div data-pace-sidebar-escala ref={escalaRef}>
      {/* El dibujo va el primero y fuera del flujo: todo lo demás se pinta encima. */}
      <SidebarLamina />
      {/* LOGO · en la web lleva a la portada, y diez clics siguen siendo la «vaca feliz»
          (Sidebar.logo.jsx). El recorte del margen transparente lo hace la hoja. */}
      <div style={sidebarStyles.logoBar} data-pace-sidebar-logobar>
        <SidebarLogo />
      </div>

      {/* EL MISMO ORDEN EN LAS DOS PIELES, y lo trae el DOM y no `order` de CSS: el visual y el de foco
          tienen que ser el mismo. Cada sección lleva su filete dentro, así que la pausa, cuando no hay
          nada que ofrecer, se lo lleva con ella. */}
      <section className="pace-sb-hoy" aria-label={t('sidebar.today')}>
        <SidebarFecha />
        <SidebarToday
          hoy={hoy}
          enBlanco={enBlanco}
          onWater={() => { try { addWaterGlass(1); } catch (e) { /* el store manda */ } }}
          onUndo={() => { try { addWaterGlass(-1); } catch (e) { /* el store manda */ } }}
        />
      </section>

      {vistaAccion ? (
        <SidebarPrimaryAction
          accion={accion}
          vista={vistaAccion}
          onAct={(a) => emitir(a.kind, { targetId: a.targetId, ritmo: !!a.ritmo })}
        />
      ) : null}

      <section className="pace-sb-tramo">
        <SidebarWeek semana={semana} onOpen={() => emitir('stats')} />
      </section>

      {/* El aire es fijo y lo que sobra queda aquí, con las bibliotecas y el pie anclados abajo. */}
      <div data-pace-sidebar-spacer style={{ flex: 1, minHeight: 0 }} />

      {/* Con «A tu ritmo» en la home no hay botones de actividades, y esta es la única puerta que abre
          las tres desde cualquier sitio. */}
      <section className="pace-sb-tramo pace-sb-bib">
        <SidebarLibraries onOpen={(destino) => emitir('module', { target: destino })} />
      </section>

      <SidebarFooter
        ultimo={ultimo}
        onMisRutinas={() => emitir('custom')}
        onLogros={() => window.dispatchEvent(new CustomEvent('pace:open-achievements'))}
        onLunes={() => { if (esCajon()) set({ sidebarCollapsed: true }); paceLunesAbrir(t); }}
        onSupport={() => window.dispatchEvent(new CustomEvent('pace:open-support'))}
      />
      </div>
      </div>
    </aside>
  );
}

/* «Cajón» = el drawer a pantalla completa, que la hoja monta en la PIEL DE MÓVIL.
   De esto dependen que el cajón se cierre al elegir y de dónde saca la escala el alto disponible.
   El corte lo manda `_responsive.corte.js`, que mete también las pantallas verticales
   de hasta 1024: una tableta vertical SÍ lleva cajón. */
function esCajon() {
  return typeof paceEsMovil === 'function' ? paceEsMovil() : false;
}

/* La tecla del atajo de la barra con la de cada sistema: «⌘ + \» en el Mac (y en el iPad con teclado) y
   «Ctrl + \» en los demás. La leen los títulos de plegar y de abrir (SidebarHandle.jsx). */
function paceAtajoBarra() {
  let p = '';
  try { p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || ''; } catch (e) { p = ''; }
  return (/mac|iphone|ipad/i.test(p) ? '⌘' : 'Ctrl') + ' + \\';
}

Object.assign(window, { Sidebar, esCajon, paceAtajoBarra });
