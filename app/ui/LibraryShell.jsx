/* PACE · app/ui/LibraryShell.jsx (sesión 174)
   =============================================
   LA PANTALLA DE LAS TRES BIBLIOTECAS. Nació para Mueve y Estira, que son
   gemelas (mismo catálogo de metadatos, mismo eje y misma tarjeta).

   RESPIRA ENTRÓ EN s176, y la decisión de s174 —«comparte la tarjeta y no la
   pantalla»— queda SUPERSEDED por lo que el usuario vio al probarla: sin esta
   pantalla, sus 20 tarjetas caían en el flujo del modal a 810 px de ancho, con
   unos 380 px de contenido dentro, y el resultado gastaba MÁS scroll que la
   biblioteca anterior al rediseño (3,90 pantallas contra 3,82). Medido a 1536.
   Lo que Respira cambia respecto a cuerpo entra por PROPS, no por ramas:
     · `filtros` -- los suyos son otros porque no declara `position` ni
       `equipment` (`LIB_FILTROS_RESPIRA`, library-rules.js)
     · `variant` -- su tarjeta va sin capitular ni pills (`RoutineCard`)
     · `conTuyas` -- «Tus rutinas» es de cuerpo: no hay rutinas propias de
       respiración, así que ni el bloque del lateral ni el enlace de móvil
     · `pozoAhora` -- de dónde sale la sugerencia del día
   Ninguna de las cuatro cambia lo que ven Mueve y Estira: todas traen de
   defecto lo que ya hacían.

   EL DIAGNÓSTICO NO ERA «SOBRA CONTENIDO», ERA «FALTA FORMA DE DESCARTAR».
   Cada rutina declara `position`, `equipment`, `requiresFloor`, `intensity` y
   `level` desde s115, se pintaban en la tarjeta y no filtraban nada; no había
   filtro ni buscador en toda la app. Medido en s173: Estira ocupaba 4,50
   pantallas de scroll a 360x730. Con la tarjeta NUEVA -- que es más grande--
   baja a 3,50, y con un filtro a 1,59. La tesis es que si la tarjeta tiene que
   crecer para informar, lo paga el FILTRO y no la compresión.

   DÓNDE VIVE EL ESTADO DE FILTRO, que no existía en ninguna biblioteca: aquí,
   en el componente, y NO en `pace.state.v2`. Un filtro es una intención de
   este momento, no una preferencia: persistirlo haría que abrieras la
   biblioteca un martes y te faltaran nueve rutinas por algo que tocaste el
   viernes. Y como el modal NO se desmonta al cerrarse (`Modal` devuelve null
   pero el componente sigue montado), hace falta limpiarlo a mano al cerrar --
   si no, el estado sobrevive a la sesión igual que si estuviera persistido.

   Las reglas puras (umbral, orden, «Para ahora», motivo del grupo vacío) viven
   en `library-rules.js` para poder asertarse sin navegador. */

const { useState: useStateLib, useEffect: useEffectLib, useLayoutEffect: useLayoutEffectLib, useMemo: useMemoLib } = React;

function LibraryShell({ open, onClose, onStart, groups, tone, title, subtitle, catPrefix,
                       variant = 'body', filtros, conTuyas = true, pozoAhora, ancho = 1240,
                       viajes, enPausa = false, primeraVez = null, pideTuyas = null }) {
  const { t, tn, lang } = useT();
  const tR = (key, fb) => { if (lang !== 'en') return fb; const v = t(key); return v === key ? fb : v; };
  const [activos, setActivos] = useStateLib([]);
  const [vista, setVista] = useStateLib('catalogo');
  const [lateral, setLateral] = useStateLib(null);
  usePaceLateralPegado(lateral);
  usePace(); // al canjear un código, «Para ahora» vuelve a contar con lo que se abrió

  /* El modal se OCULTA, no se desmonta: sin esto el filtro y la vista
     sobreviven al cierre y la próxima apertura arranca a medio filtrar.
     `enPausa` la esconde SIN cerrarla (el constructor de «Tus rutinas» abierto
     encima): al guardar, Ez volvía al catálogo en el móvil y no veía su rutina
     nueva. Solo un cierre de verdad (`open` falso) la devuelve al catálogo. */
  useEffectLib(() => {
    if (!open) { setActivos([]); setVista('catalogo'); }
  }, [open]);

  /* «TUS RUTINAS» ABRE TUS RUTINAS (Ez, N2 A, 8 nov.): la barra lateral y el constructor al
     guardar piden esta vista (`pideTuyas`, un objeto nuevo en cada petición). Solo la oye la
     biblioteca abierta: la otra, montada y cerrada, se quedaría en «tuyas» para la próxima vez.
     Antes de pintar (layout), para no enseñar el catálogo un fotograma; y la rutina guardada
     se trae a la vista en la copia que se ve (lateral o móvil), aunque haya diez encima. */
  useLayoutEffectLib(() => {
    if (!open || !pideTuyas || !conTuyas) return;
    setVista('tuyas');
    if (!pideTuyas.id) return;
    const r = requestAnimationFrame(() => {
      const el = [...document.querySelectorAll('[data-pace-custom-empezar]')]
        .find(b => b.getAttribute('data-pace-custom-empezar') === pideTuyas.id && b.getClientRects().length);
      if (el) el.scrollIntoView({ block: 'nearest' });
    });
    return () => cancelAnimationFrame(r);
  }, [pideTuyas]);

  const todas = useMemoLib(() => {
    const out = [];
    Object.keys(groups || {}).forEach(k => (groups[k].items || []).forEach(r => out.push(r)));
    return out;
  }, [groups]);

  const umbral = useMemoLib(() => libraryUmbralCorto(todas), [todas]);
  const pasa = useMemoLib(() => {
    const preds = activos.map(k => libraryPredicado(k, umbral));
    return (r) => preds.every(p => p(r));
  }, [activos, umbral]);

  const visibles = todas.filter(pasa);
  /* «Para ahora» se calcula sobre lo VISIBLE y no sobre el catálogo entero: el
     filtro gobierna la pantalla completa, o el bloque de arriba contradiría al
     chip que acabas de tocar. */
  /* s175 · UNA SUGERENCIA, NO DOS, y la razón es que con dos el lateral NO CABE.
     Medido a 1536x714 (1920x1080 al 125 % de escala, la pantalla del usuario):
     con dos sugerencias el rail mide 578 px en un hueco de 556 y la segunda se
     corta; dándole además el aire que le faltaba sube a 604 y se corta el doble.
     Con una mide 490 y entra entero. Elegido MIRÁNDOLO (variante A2).
     Y ES UNA EN LAS DOS PIELES, aunque el problema sea sólo de escritorio: lo
     que sube aquí se RETIRA del catálogo (`enAhora`, más abajo), así que pintar
     dos en móvil y una en el lateral dejaría la segunda sin aparecer en ninguna
     parte de la pantalla de escritorio. Que difieran exigiría leer la piel en
     JS, que es justo lo que s166 quitó a propósito. */
  /* «Para ahora» NO PROPONE LO CERRADO: proponer algo que no se puede empezar es
     un muro sin avisar. Lo cerrado sigue en su grupo, con su candado. */
  /* Ni lo que va aparte («Con material», «Para ir a más»): solo sale si se elige. */
  const proponibles = useMemoLib(() => new Set(libraryProponibles(groups)), [groups]);
  const abiertas = visibles.filter(r => proponibles.has(r) && (!window.canAccessRoutine || window.canAccessRoutine(r.id)));
  /* «EMPIEZA AQUÍ» OCUPA EL SITIO DE «PARA AHORA» la primera vez (Respira, Ez, 5 nov.
     2026: 3A): una sola tarjeta y fija, en vez de la que rota cada día. Mismo sitio y
     mismo marcador, así que el lateral no crece (s175) y sale de su grupo como las demás.
     Si el filtro la esconde o está cerrada, vuelve «Para ahora». */
  const primera = primeraVez && pasa(primeraVez) && (!window.canAccessRoutine || window.canAccessRoutine(primeraVez.id)) ? primeraVez : null;
  const ahora = primera ? [primera] : libraryParaAhora(abiertas, typeof todayISO === 'function' ? todayISO() : '', 1, pozoAhora);
  const tituloAhora = primera ? t('lib.primera') : t('lib.now');
  const enAhora = (r) => ahora.indexOf(r) !== -1;

  /* El contador del chip dice cuántas sobrevivirían SI LO AÑADES a lo que ya
     tienes puesto, no cuántas cumplen ese filtro por su cuenta: es la única
     cuenta que responde a la pregunta que te haces antes de tocarlo. */
  const cuenta = (k) => {
    const set = activos.indexOf(k) === -1 ? activos.concat([k]) : activos;
    return libraryFiltrar(todas, set, umbral).length;
  };
  const alterna = (k) => setActivos(a => a.indexOf(k) === -1 ? a.concat([k]) : a.filter(x => x !== k));
  const nombreChip = (k) => k === 'corto' ? tn('lib.filter.short', { n: umbral }) : t('lib.filter.' + k);

  /* La lista de filtros llega por prop; sin ella, los de cuerpo. Se lee de
     `window` por si el orden de carga fallara -- el artefacto son scripts
     sueltos y un `const` de otro archivo no siempre está ligado (s148). */
  const listaFiltros = filtros || window.LIB_FILTROS || [];

  const chips = (
    <div className="pace-lib-chips" role="group" aria-label={t('lib.filter.title')}>
      {/* La cifra va pegada al nombre y el lector leía «Sin retención8»: el nombre la separa. */}
      {listaFiltros.map(k => (
        <button key={k} type="button" className="pace-lib-chip"
          aria-pressed={activos.indexOf(k) !== -1}
          aria-label={nombreChip(k) + ' (' + cuenta(k) + ')'}
          onClick={() => alterna(k)}>
          {nombreChip(k)}<b>{cuenta(k)}</b>
        </button>
      ))}
    </div>
  );

  /* EL ESTANTE DE VIAJES (s186). Entra por prop y NO por `groups`, y ese es el
     mecanismo: al no estar en `todas`, ni el filtro ni el contador de los chips
     ni «Para ahora» los ven. Las tres reglas que un viaje necesita salen de la
     ESTRUCTURA en vez de ser tres excepciones repartidas por el archivo.
     Se pinta ARRIBA y con otra tarjeta -- se lee «esto es otra cosa» antes de
     leer una palabra, que es lo que evita abrir 25 minutos creyendo que abres
     cuatro. Y si no hay ninguno no se pinta NADA, ni la cabecera: la misma
     regla que ya gobierna los grupos vacios. */
  const listaViajes = Array.isArray(viajes) ? viajes : [];

  const tarjetas = (rs) => rs.map(r => (
    <RoutineCard key={r.id} routine={r} color={tone} variant={variant} onClick={() => onStart(r)} />
  ));

  const bloqueViajes = listaViajes.length > 0 && (
    <section data-pace-lib-viajes>
      <h3 className="pace-lib-viajes">{t('lib.journeys')}</h3>
      {listaViajes.map(v => (
        <RoutineCard key={v.id} routine={v} color={tone} variant="viaje" onClick={() => onStart(v)} />
      ))}
    </section>
  );

  const bloqueAhora = ahora.length > 0 && (
    <section data-pace-lib-now data-pace-lib-primera={primera ? '' : undefined}>
      {/* la cabecera SÓLO existe si hay algo debajo: una cabecera que se pinta
          con nada es el fallo que el verify vigila en las familias de logro */}
      <h3 className="pace-lib-now">{tituloAhora}</h3>
      {tarjetas(ahora)}
    </section>
  );

  const listaGrupos = Object.keys(groups || {}).map(k => {
    const items = libraryOrdenar(groups[k].items || []);
    const vis = items.filter(r => pasa(r) && !enAhora(r));
    const ocultas = items.filter(r => !pasa(r));
    const promovidas = items.filter(r => pasa(r) && enAhora(r));
    /* UN GRUPO VACÍO PORQUE SUS RUTINAS SUBIERON A «PARA AHORA» NO ES UN GRUPO
       VACÍO, y la diferencia importa porque la línea de abajo AFIRMA algo. Si
       de un grupo de tres se esconde una por el filtro y las otras dos suben
       arriba, `ocultas` vale 1 y la línea diría «La de hombros pide suelo» --
       cierto de esa una, y mentira sobre el grupo, que está entero a dos dedos.
       Cuando hay promovidas, el grupo NO se pinta: su contenido se ve arriba.
       Lo destapó calibrar en rojo, no leerlo. */
    if (!vis.length && promovidas.length) return null;
    if (!vis.length && !ocultas.length) return null;
    const label = tR(catPrefix + '.cat.' + k + '.label', groups[k].label);
    return (
      <React.Fragment key={k}>
        <h3 className="pace-lib-grp">{label}</h3>
        {vis.length
          ? tarjetas(vis)
          : (
            <p className="pace-lib-vacio" data-pace-lib-empty={k}>
              {tn('lib.empty.' + libraryMotivoVacio(ocultas) + (ocultas.length === 1 ? '.1' : '.n'),
                 { n: ocultas.length, g: label.toLowerCase() })}{' '}
              <button type="button" className="pace-lib-quitar" onClick={() => setActivos([])}>
                {t('lib.empty.clear')}
              </button>
            </p>
          )}
      </React.Fragment>
    );
  });

  /* «Tus rutinas» es de CUERPO: las rutinas propias se componen con ejercicios
     del catálogo de Mueve y Estira. En Respira no existe el bloque, así que
     tampoco su enlace de móvil -- un acceso a una pantalla vacía. */
  const enlaceTuyas = conTuyas ? (
    <button type="button" className="pace-lib-link"
      onClick={() => setVista(v => v === 'tuyas' ? 'catalogo' : 'tuyas')}>
      {vista === 'tuyas' ? t('lib.back') : t('custom.section.title')}
    </button>
  ) : null;

  const cabecera = (
    <div className="pace-lib-hd">
      <div className="pace-lib-k">{t('lib.tag')}</div>
      <div className="pace-lib-hd-fila">
        <h2>{title}</h2>
        {enlaceTuyas}
      </div>
      <p className="pace-lib-sub">{subtitle}</p>
      {/* Al acabar la semana de prueba, si la nota no se vio aún (ui/PremiumFinPrueba.jsx). */}
      {typeof PaceFinPruebaLinea !== 'undefined' && <PaceFinPruebaLinea abierta={open && !enPausa} />}
    </div>
  );

  const tuyas = (conTuyas && typeof CustomRoutinesSection !== 'undefined')
    ? <CustomRoutinesSection onStart={onStart} accent={tone} />
    : null;

  return (
    /* Sin nombre, el lector decía «diálogo» a secas: se llama como su título. */
    <Modal open={open && !enPausa} onClose={onClose} maxWidth={ancho} ariaLabel={title}>
      {/* `--tone` pinta los filos y los dibujos; `--tone-deep`, la letra de color (Ez, 2B). */}
      <div className="pace-lib" data-tone={tone} style={{ '--tone': tone, '--tone-deep': letraDe(tone) }}>
        <div className="pace-lib-cuerpo">
          {/* LATERAL: sólo escritorio (la hoja lo oculta por debajo de 769 px).
              Lleva los filtros en vertical, «Tus rutinas» y «Para ahora», y así
              la rejilla queda de catálogo puro. */}
          <aside className="pace-lib-lateral" ref={setLateral}>
            <p className="pace-lib-lateral-tit">{t('lib.filter.title')}</p>
            {chips}
            {/* «Tus rutinas» NO lleva versalita encima: `CustomRoutinesSection`
                ya trae su propio título en cursiva con el sello Premium, y
                ponerle otro dejaría el nombre dos veces seguidas. */}
            {tuyas}
            {ahora.length > 0 && (
              <React.Fragment>
                <p className="pace-lib-lateral-tit">{tituloAhora}</p>
                {/* MISMO MARCADOR que la copia de móvil. Las dos existen en el
                    DOM y la hoja apaga la que sobra (s166 quitó el lector de
                    piel en JS a propósito: costaba un re-render de la home en
                    cada cruce del breakpoint). Si sólo una llevara el atributo,
                    cualquier sonda daría CERO en la otra piel sin decir por
                    qué -- pasó cuatro veces midiendo esta sesión. */}
                <div data-pace-lib-now data-pace-lib-primera={primera ? '' : undefined}>{tarjetas(ahora)}</div>
              </React.Fragment>
            )}
          </aside>
          <div className="pace-lib-main" data-vista={vista}>
            {cabecera}
            {/* en móvil los chips van bajo la cabecera; en escritorio ya están
                en el lateral y la hoja esconde ESTA copia */}
            <div className="pace-lib-solo-movil">{chips}</div>
            {/* «Tus rutinas» a pantalla completa es cosa del móvil. En escritorio
                ya vive en el lateral, así que este bloque lleva `solo-movil`. */}
            {vista === 'tuyas' && <div className="pace-lib-solo-movil">{tuyas}</div>}
            {/* EL CATÁLOGO SE PINTA SIEMPRE y es la hoja la que lo aparta, solo en
                móvil y solo mientras `vista` es «tuyas». Antes la vista cambiaba
                el catálogo por el bloque de móvil EN EL JSX: al ensanchar la
                ventana con «Tus rutinas» abierta, ese bloque y el enlace de volver
                se ocultaban por CSS y la columna quedaba sin nada (revisión de
                ChatGPT, 5 nov. 2026). Así el filtro tampoco se toca: el estado
                sigue en este componente. */}
            <div className="pace-lib-catalogo">
              {/* «Para ahora» de móvil va FUERA de la rejilla. Estuvo dentro
                  (como hijo a todo el ancho) y era una verruga: un subárbol
                  OCULTO metido en la rejilla hace que toda consulta a
                  `.pace-lib-rejilla ...` lo encuentre PRIMERO y mida cero.
                  Costó cinco medidas equivocadas en s174 antes de mover el
                  nodo en vez de seguir esquivándolo. Fuera de la rejilla no
                  necesita `grid-column` y no estorba a nadie. */}
              {/* Los viajes van ANTES que «Para ahora» y en las DOS
                  pieles (no son «lo que cabe donde estas», asi que no
                  pertenecen al lateral): son el estante de arriba. */}
              {bloqueViajes}
              <div className="pace-lib-solo-movil">{bloqueAhora}</div>
              <div className="pace-lib-rejilla">{listaGrupos}</div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

/* EL LATERAL MÁS ALTO QUE LA VENTANA SE PEGA POR ABAJO. Va pegado arriba (`top: 0`) para que no se
   vaya al bajar por el catálogo; pero con «Tus rutinas» y «Para ahora» puede medir más que la
   ventana (865 px de lateral en 612 de hueco a 1280×720 con dos rutinas), y entonces lo de abajo
   —«+ Crear rutina», las últimas rutinas— no se veía hasta el final del catálogo, ni con el
   teclado. Con `top` negativo, lo que sobra se recorre al bajar y luego se queda pegado con su
   final a la vista. Si cabe, `top` vuelve a 0 y nada cambia; en el móvil el lateral no se pinta
   (alto 0). Caza de los seis anchos, 9 nov. 2026. */
function usePaceLateralPegado(lat) {
  useLayoutEffectLib(() => {
    if (!lat || typeof ResizeObserver === 'undefined') return undefined;
    let sc = lat.parentElement;
    while (sc && !/(auto|scroll)/.test(getComputedStyle(sc).overflowY)) sc = sc.parentElement;
    if (!sc) return undefined;
    const poner = () => {
      const cs = getComputedStyle(sc);
      const hueco = sc.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
      const sobra = lat.offsetHeight - hueco;
      lat.style.top = sobra > 0 ? (-sobra) + 'px' : '';
    };
    poner();
    const ro = new ResizeObserver(poner);
    ro.observe(lat);
    ro.observe(sc);
    return () => { ro.disconnect(); lat.style.top = ''; };
  }, [lat]);
}

Object.assign(window, { LibraryShell });
