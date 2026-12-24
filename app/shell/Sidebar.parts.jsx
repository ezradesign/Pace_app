/* PACE · Piezas de UI de la barra lateral
   ============================================================
   Las secciones que la barra compone, cada una autónoma y sin estado propio más allá del store.
   `Sidebar.jsx` queda como orquestador y `Sidebar.cuaderno.css.jsx` dice cómo se ven.

   LA BARRA ES UN CUADERNO (Ez, 8 oct. 2026), y desde el 24 dic. con un paisaje arriba y sin rótulos. La
   home dice lo que toca; la barra apunta lo que llevas, con palabras, y abre lo que la home no abre:
     · la fecha, apoyada en el dibujo;
     · Hoy con frases («Dos horas y media de foco», «Cuatro vasos de ocho»), y el agua se suma desde su línea;
     · la siguiente pausa con su hora, o por libre lo que puedes continuar, repetir o hacer ahora;
     · la semana en cápsulas: cada día su tubo, lleno con sus minutos;
     · las tres puertas a las bibliotecas, y el pie con tus rutinas, el último logro y la vaca.

   LOS GLIFOS NO SON NUEVOS. `ABBreathe`, `ABStretch`, `ABMove`, `ABDrop` y `ABFocus` son los de
   `app/main/ActivityBar.jsx`. Se leen PELADOS y al RENDERIZAR: ese archivo carga después que este,
   pero para cuando `main.jsx` monta nada ya están todos.

   ORDEN DE CARGA: después de `Sidebar.selectors.js`; antes de `Sidebar.jsx`.
   ============================================================ */

function ChevronLeftIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

/* El sello y los textos de un logro. El dibujo sale de `renderGlyph` --la misma
   función que la colección-- así que un glifo nuevo entra en las dos superficies a
   la vez; sin SVG propio cae al carácter del catálogo.
   EL TÍTULO Y LA DESCRIPCIÓN PASAN POR `tR`, que entra como parámetro: el catálogo
   está en castellano y el inglés es un PATCH (`app/i18n/content/achievements.js`).
   Un secreto se dice con su nombre: aquí solo llega el último logro GANADO. */
function achMini(id, tR) {
  const a = (window.ACHIEVEMENT_CATALOG || []).find(x => x.id === id);
  if (!a) return { title: id, desc: '', nodo: '✦' };
  const dibuja = window.renderGlyph;
  /* Al SVG se le da tamaño; al carácter, cuerpo de letra (un width/height lo dejaba
     pegado arriba a la izquierda). */
  const estilo = a.glyphSvg ? { width: '84%', height: '84%' } : { fontSize: '1.5em' };
  return {
    title: tR('ach.item.' + a.id + '.title', a.title),
    desc: tR('ach.item.' + a.id + '.desc', a.desc || ''),
    nodo: dibuja ? dibuja(a, estilo) : (a.glyph || '✦'),
  };
}

/* Una frase de i18n con su cantidad en tinta: «{x} de foco» con «Dos horas y media»
   en negrita. Si la frase empieza por la cantidad, la cantidad lleva la mayúscula. */
function SidebarFrase({ plantilla, x }) {
  const i = plantilla.indexOf('{x}');
  if (i < 0 || !x) return <span>{plantilla.replace('{x}', '')}</span>;
  return (
    <span>
      {plantilla.slice(0, i)}
      <b>{i === 0 ? sidebarMayuscula(x) : x}</b>
      {plantilla.slice(i + 3)}
    </span>
  );
}

/* ============================================================
   HOY — el cuaderno. Una línea por lo que hiciste (lo que vale cero no se
   escribe) y la del agua, que es un botón: sumar un vaso es el gesto más repetido
   del día y se hace sin abrir nada. Es la única fila que ACTÚA, y su «+» lo dice;
   no es un segundo botón, así que el objetivo es la fila entera.
   Sin nada hecho, la frase del día en blanco.

   UN VASO DE MÁS SE DESHACE AQUÍ (Ez, 2A del 23 nov. 2026). La fila entera suma, así
   que un toque sin querer es fácil, y quitarlo pedía encontrar Hidrátate. Durante
   `SIDEBAR_DESHACER_MS` tras sumar, la frase dice «Un vaso más. Deshacer» en su mismo
   sitio: junto al «+» no cabe nada sin partir la frase (medido). «Deshacer» es su
   propio botón, HERMANO del de sumar y no dentro (un botón no puede llevar otro): va
   encima del hueco que la frase le guarda, con la misma letra, y se coloca midiendo ese
   hueco. El resto de la fila sigue sumando, y cada vaso nuevo vuelve a contar el plazo.
   ============================================================ */
const SIDEBAR_DESHACER_MS = 5000;

/* La fecha de hoy: el día en grande y el resto a su lado. */
function SidebarFecha() {
  const { lang } = useT();
  const hoy = new Date();
  return (
    <p className="pace-sb-fecha" data-pace-sidebar-fecha>
      <b>{sidebarMayuscula(paceFechaCorta(hoy, lang, { weekday: 'long' }))}</b>
      <span>{paceFechaCorta(hoy, lang, { day: 'numeric', month: 'long' })}</span>
    </p>
  );
}

function SidebarToday({ hoy, enBlanco, onWater, onUndo }) {
  const { t, tn, lang } = useT();
  const [deshacer, setDeshacer] = React.useState(false);
  const plazo = React.useRef(null);
  const hueco = React.useRef(null);
  const [sitio, setSitio] = React.useState(null);
  React.useEffect(() => () => clearTimeout(plazo.current), []);
  /* Sin vasos no hay nada que deshacer (otra pestaña, el cambio de día). */
  const puedeDeshacer = deshacer && hoy.waterGlasses > 0;
  React.useLayoutEffect(() => {
    const h = hueco.current;
    const s = h ? { left: h.offsetLeft, top: h.offsetTop, height: h.offsetHeight } : null;
    setSitio((v) => {
      if (!s) return null;
      return v && v.left === s.left && v.top === s.top && v.height === s.height ? v : s;
    });
  });
  const sumar = () => {
    onWater();
    setDeshacer(true);
    clearTimeout(plazo.current);
    plazo.current = setTimeout(() => setDeshacer(false), SIDEBAR_DESHACER_MS);
  };
  const quitar = () => {
    clearTimeout(plazo.current);
    setDeshacer(false);
    if (onUndo) onUndo();
  };
  const linea = (modulo, glifo, color, minutos, clave) => (minutos ? (
    <p key={modulo} data-pace-hoy-celda data-modulo={modulo} data-cero="0" className="pace-sb-linea">
      <span className="pace-sb-ic" style={{ color }}>{glifo}</span>
      <SidebarFrase plantilla={t(clave)} x={sidebarMinutosEnPalabras(minutos, lang)} />
    </p>
  ) : null);
  const agua = sidebarAguaEnPalabras(hoy.waterGlasses, hoy.waterGoal, lang);
  const xAgua = agua.xClave ? tn(agua.xClave, { m: agua.m }) : agua.x;
  const fraseAgua = sidebarMayuscula(tn(agua.clave, { m: agua.m, x: xAgua }));
  return (
    <div data-pace-hoy>
      {enBlanco ? <p data-pace-hoy-vacio className="pace-sb-vacio">{t('sidebar.empty')}</p> : null}
      {linea('focus', <ABFocus />, 'var(--focus)', hoy.focusMinutes, 'sidebar.hoy.focus')}
      {linea('breathe', <ABBreathe />, 'var(--breathe)', hoy.breatheMinutes, 'sidebar.hoy.breathe')}
      {linea('body', <ABMove />, 'var(--move)', hoy.bodyMinutes, 'sidebar.hoy.body')}
      <div data-pace-agua className="pace-sb-agua">
        <button
          data-pace-hoy-celda data-modulo="water" data-cero={hoy.waterGlasses ? '0' : '1'} className="pace-sb-linea"
          onClick={sumar}
          aria-label={(puedeDeshacer ? t('sidebar.agua.otro') + ' ' : '') + fraseAgua + '. ' + t('sidebar.water.add')}
          title={t('sidebar.water.add')}
        >
          <span className="pace-sb-ic" style={{ color: 'var(--hydrate)' }}><ABDrop /></span>
          {puedeDeshacer ? (
            <span data-pace-agua-otro>
              <b>{t('sidebar.agua.otro')}</b>{' '}
              <span ref={hueco} aria-hidden="true" className="pace-sb-hueco">{t('sidebar.agua.deshacer')}</span>
            </span>
          ) : <SidebarFrase plantilla={tn(agua.clave, { m: agua.m })} x={xAgua} />}
          <span data-pace-hoy-vaso aria-hidden="true" className="pace-sb-mas">
            <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"><path d="M6 1.8v8.4M1.8 6h8.4" /></svg>
          </span>
        </button>
        {puedeDeshacer && sitio ? (
          <button data-pace-agua-deshacer className="pace-sb-deshacer" onClick={quitar} title={t('sidebar.agua.deshacer.title')}
            style={{ left: sitio.left, top: sitio.top, height: sitio.height }}>
            {t('sidebar.agua.deshacer')}
          </button>
        ) : null}
      </div>
    </div>
  );
}

/* ============================================================
   LA SIGUIENTE PAUSA, CON SU RÓTULO (Ez, 9 oct. 2026). Con un día de «A tu ritmo»
   servido: «Siguiente pausa 12:25», la rutina en grande y debajo cuánto dura y de
   qué módulo. Con la pausa abierta, «Tu pausa ahora». Por libre, el rótulo es lo que
   la tarjeta podía decir siempre --Continúa, Repetir, Para ahora-- y debajo la
   rutina. El selector decide qué; esto solo lo pone en palabras.
   ============================================================ */
/* sidebarActionView: lo que dijo el selector, en palabras, o `null` si no hay nada
   que enseñar (una rutina que no se resuelve en ningún catálogo: un `routineId`
   crudo sería peor que nada). Vive AQUÍ y no en los selectores porque necesita los
   catálogos, y esos no son estado. */
function sidebarActionView(accion, t, tn, lang) {
  if (!accion) return null;
  const nombre = (id, dato) => {
    if (lang !== 'en') return dato;
    const v = t(id + '.name');
    return v !== id + '.name' ? v : dato;
  };
  if (accion.kind === 'resume') {
    /* Respira, o Mueve y Estira por su paso (sesiones-9); las propias van como Mueve. */
    const r = window.getBreatheRoutine && window.getBreatheRoutine(accion.targetId);
    const cu = r ? null : (window.cuerpoRutina && window.cuerpoRutina(accion.targetId));
    const c = r || (cu && cu.routine);
    if (!c) return null;
    return {
      rotulo: t('sidebar.action.continue'), titulo: nombre(accion.targetId, c.name),
      modulo: r ? 'respira' : (cu.source === 'move' ? 'mueve' : 'estira'),
      meta: accion.pasos ? tn('sidebar.action.resume.step', { n: accion.paso, m: accion.pasos })
        : accion.rondas ? tn('sidebar.action.resume.round', { n: accion.round, m: accion.rondas }) : t('sidebar.action.resume.meta'),
    };
  }
  if (accion.kind === 'path') {
    const camino = window.getPath && window.getPath(accion.targetId);
    if (!camino) return null;
    const pasos = (camino.steps && camino.steps.length) || 0;
    return {
      rotulo: t('sidebar.action.continue'), titulo: camino.title || camino.name || accion.targetId, modulo: 'foco',
      meta: pasos ? tn('sidebar.action.path.meta', { n: Math.min(accion.stepIndex + 1, pasos), m: pasos }) : null,
    };
  }
  /* El módulo se le pregunta al CATÁLOGO y nunca al prefijo del id: los ids de
     Mueve y Estira van cruzados y el prefijo miente. */
  const b = (window.getBreatheRoutine && window.getBreatheRoutine(accion.targetId)) || null;
  const cuerpo = b ? null : ((window.resolveBodyRoutine && window.resolveBodyRoutine(accion.targetId)) || null);
  const c = b || (cuerpo && cuerpo.routine) || null;
  if (!c) return null;
  const titulo = nombre(accion.targetId, c.name);
  const modulo = b ? 'respira' : (cuerpo.source === 'move' ? 'mueve' : 'estira');
  if (accion.kind === 'suggest' && accion.ritmo) {
    const rt = accion.ritmo;
    const cuanto = rt.larga
      ? tn('sidebar.pausa.larga', { x: sidebarMinutosEnPalabras(rt.dur, lang) })
      : sidebarMayuscula(tn('sidebar.pausa.meta', { x: sidebarMinutosEnPalabras(rt.min, lang), m: ritmoModulo(rt.modulo, t) }));
    return {
      rotulo: t(rt.ahora ? 'sidebar.pausa.ahora' : 'sidebar.pausa'),
      hora: rt.ahora ? t('sidebar.pausa.ya') : ritmoHora(rt.hora),
      titulo: titulo, meta: cuanto,
      modulo: rt.modulo === 'mueve' ? 'mueve' : (rt.modulo === 'estira' ? 'estira' : 'respira'),
    };
  }
  if (accion.kind === 'suggest') {
    return { rotulo: t('sidebar.action.now'), titulo: titulo, meta: t('sidebar.action.now.meta'), modulo: modulo };
  }
  return { rotulo: t('sidebar.action.repeat'), titulo: titulo, meta: t('sidebar.action.repeat.meta'), modulo: modulo };
}

const SIDEBAR_MODULO = {
  respira: ['ABBreathe', 'var(--breathe)'],
  estira:  ['ABStretch', 'var(--extra)'],
  mueve:   ['ABMove', 'var(--move)'],
  foco:    ['ABFocus', 'var(--focus)'],
};

function SidebarPrimaryAction({ accion, vista, onAct }) {
  if (!vista) return null;
  const [g, color] = SIDEBAR_MODULO[vista.modulo] || SIDEBAR_MODULO.respira;
  const Glifo = window[g];
  return (
    <section data-pace-sidebar-accion data-kind={accion.kind} className="pace-sb-tramo">
      <button data-pace-sidebar-accion-boton onClick={() => onAct(accion)} className="pace-sb-pausa">
        <span className="pace-sb-ic" style={{ color }}>{Glifo ? <Glifo /> : null}</span>
        <span className="pace-sb-pausa-txt">
          <span>{vista.rotulo}{vista.hora ? <span className="pace-sb-pausa-hora"> {vista.hora}</span> : null}</span>
          <span className="pace-sb-pausa-tit" data-pace-sidebar-accion-titulo>{vista.titulo}</span>
          {vista.meta ? <span>{vista.meta}</span> : null}
        </span>
        <span aria-hidden="true" className="pace-sb-flecha">
          <svg viewBox="0 0 18 10" width="18" height="10" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"><path d="M1 5h15.5M12.5 1.2 16.7 5l-4.2 3.8" /></svg>
        </span>
      </button>
    </section>
  );
}

/* ============================================================
   LA SEMANA EN CÁPSULAS, AFINADAS (Ez, 9 oct. 2026). Cada día un tubo dibujado con
   un trazo fino, lleno con sus minutos: el tubo entero es el mejor día de la semana
   (`selectSidebarWeek().escala`). Los días pasados en un oliva claro y sólido --uno
   transparente se volvía gris sobre el beige-- y hoy en tinta entera. Debajo, la
   racha con palabras. El bloque entero es UN botón que abre Estadísticas: siete
   objetivos de 44 px no caben en 243. Los colores viven en `Sidebar.cuaderno.css.jsx`.
   ============================================================ */
const SIDEBAR_CAPSULA = 30; /* el alto del tubo; el mismo en la hoja */

function SidebarWeek({ semana, onOpen }) {
  const { t, tn } = useT();
  const letras = t('sidebar.days').split(',');
  const n = semana.currentStreak, mejor = semana.longestStreak;
  const racha = !n ? null
    : mejor > n ? tn(n === 1 ? 'sidebar.week.rhythm.one' : 'sidebar.week.rhythm', { n, m: mejor })
    : tn(n === 1 ? 'sidebar.week.rhythm.one.sin' : 'sidebar.week.rhythm.sin', { n });
  /* EL NOMBRE ACCESIBLE LLEVA LA RACHA QUE SE VE. Solo con «Ver la semana en Estadísticas», el
     lector de pantalla y el control por voz no oían «2 días seguidos · tu mejor, 9», que es lo único
     escrito del bloque (WCAG 2.5.3, la etiqueta contiene lo visible). */
  const nombre = racha ? racha + '. ' + t('sidebar.week.open') : t('sidebar.week.open');
  return (
    <button data-pace-semana onClick={onOpen} aria-label={nombre} title={t('sidebar.week.open')} className="pace-sb-semana">
      <span className="pace-sb-dias">
        {semana.days.map((d, i) => {
          const alto = d.active ? Math.max(6, Math.round(d.minutes / semana.escala * SIDEBAR_CAPSULA)) : 0;
          return (
            <span key={i} className="pace-sb-dia" data-pace-semana-dia={i} data-hoy={d.isToday ? '1' : '0'} data-futuro={i > semana.todayIndex ? '1' : '0'}>
              <span data-pace-capsula>
                {alto ? <span data-pace-capsula-relleno style={{ height: alto, '--pace-capsula-p': Math.round(alto / SIDEBAR_CAPSULA * 100) + '%' }} /> : null}
              </span>
              <span>{letras[i]}</span>
            </span>
          );
        })}
      </span>
      {racha ? <span className="pace-sb-racha">{racha}</span> : null}
    </button>
  );
}

/* ============================================================
   LAS BIBLIOTECAS — tres puertas. Con el día de «A tu ritmo» en pantalla la home
   no trae los botones de actividades, y a Estira solo se llegaba por una parada de
   la línea o por el menú de la pausa. La etiqueta dice lo que hace («Abrir Estira»)
   y conserva el nombre visible: así no se llama igual que el chip de la home.
   ============================================================ */
function SidebarLibraries({ onOpen }) {
  const { t, tn } = useT();
  const puertas = [
    ['breathe', 'ABBreathe', 'var(--breathe)', 'activity.breathe.label'],
    ['stretch', 'ABStretch', 'var(--extra)', 'activity.stretch.label'],
    ['move', 'ABMove', 'var(--move)', 'activity.move.label'],
  ];
  return (
    <nav data-pace-bibliotecas aria-label={t('sidebar.libraries')} className="pace-sb-puertas">
      {puertas.map(([destino, g, tono, clave]) => {
        const Glifo = window[g];
        const etiqueta = tn('sidebar.open.module', { m: t(clave) });
        return (
          <button key={destino} data-pace-biblioteca={destino} onClick={() => onOpen(destino)} aria-label={etiqueta} title={etiqueta} className="pace-sb-puerta">
            <span className="pace-sb-ic" style={{ color: tono }}>{Glifo ? <Glifo /> : null}</span>
            <span>{t(clave)}</span>
          </button>
        );
      })}
    </nav>
  );
}

/* ============================================================
   EL PIE — una lista corta (Ez, 24 dic. 2026): «Tus rutinas» con «Premium» al lado, porque la
   superficie entera lo es; el último logro en una línea; la vaca, en itálica; y la versión. En la app
   de Android no hay apoyo (`paceApoyoVisible`).

   EL ÚLTIMO LOGRO va con su rótulo al otro lado, «Último logro», que sin él un título suelto «se
   entiende raro». Sin ninguno ganado la fila no sale (Ez, 3B del 23 nov.), y la fila entera abre la
   colección: su nombre accesible lo dice. El gancho del título es del TÍTULO y no de la fila, que
   arrastra el glifo cuando es un carácter.
   ============================================================ */
function SidebarLatestAchievement({ ultimo, onOpen }) {
  const { t, lang } = useT();
  /* El mismo `tR` que `Achievements.jsx`: en castellano manda el catálogo y en
     inglés el patch, cayendo al catálogo si la clave aún no está traducida. */
  const tR = (key, fb) => { if (lang !== 'en') return fb; const v = t(key); return v === key ? fb : v; };
  if (!ultimo) return null;
  const mini = achMini(ultimo.id, tR);
  return (
    <button className="pace-sb-fila" onClick={onOpen} title={mini.title}
      aria-label={mini.title + '. ' + t('sidebar.latest') + '. ' + t('sidebar.collection')} data-pace-sidebar-ultimo={ultimo.id}>
      <span className="pace-sb-sello" aria-hidden="true">{mini.nodo}</span>
      <span className="pace-sb-logro">
        <span data-pace-sidebar-ultimo-titulo>{mini.title}</span>
        <small>{t('sidebar.latest')}</small>
      </span>
    </button>
  );
}

function SidebarFooter({ ultimo, onSupport, onMisRutinas, onLunes, onLogros }) {
  const { t } = useT();
  const [stPie] = usePace();
  /* La línea de los lunes, en el cajón del móvil (ritmo/ritmo.lunes.jsx). */
  const lunes = typeof paceLunesToca === 'function' && paceLunesToca(stPie) && esCajon();
  const apoyo = typeof paceApoyoVisible !== 'function' || paceApoyoVisible();
  return (
    <div className="pace-sb-pie" data-pace-sidebar-pie>
      <button className="pace-sb-fila" onClick={onMisRutinas}>
        <span>{t('sidebar.mine')}</span>
        <em>{t('premium.seal')}</em>
      </button>
      {lunes ? (
        <button className="pace-sb-fila" onClick={onLunes} data-pace-lunes-fila>
          <span>{t('lunes.titulo')}</span>
          <em>{t('premium.seal')}</em>
        </button>
      ) : null}
      <SidebarLatestAchievement ultimo={ultimo} onOpen={onLogros} />
      {apoyo ? (
        <button className="pace-sb-vaca" onClick={onSupport} title={t('support.sidebar.title')}>{t('support.sidebar.label')}</button>
      ) : null}
      <p className="pace-sb-version">
        <span>Pace {PACE_VERSION}</span>
        <i>by @ezradesign</i>
      </p>
    </div>
  );
}

Object.assign(window, {
  ChevronLeftIcon,
  achMini,
  SidebarFrase,
  SidebarFecha,
  SidebarToday,
  sidebarActionView,
  SidebarPrimaryAction,
  SidebarWeek,
  SidebarLibraries,
  SidebarLatestAchievement,
  SidebarFooter,
});
