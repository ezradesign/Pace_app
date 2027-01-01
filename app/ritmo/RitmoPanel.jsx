/* PACE · A tu ritmo · el PANEL (s192)
   ===================================
   Ocupa el sitio de Actividades y del Camino sugerido (variante A, «el menú
   manda», elegida por el usuario en la ronda 1). Tres estados:

     · LA PREGUNTA — «¿Cuánto trabajas hoy?», la frase del horario con sus cuatro
       horas editables y las cuatro opciones, cada una con su hora de fin.
     · EL MENÚ SERVIDO — escritorio: título y frase en una línea, «Cambiar», «Al calendario» y la píldora, y la línea del
       día. Móvil: «Ahora» y «Luego» con sus glifos, la línea con puntos y la
       jornada entera en una hoja. s193: con la PAUSA ABIERTA (plan.pausa),
       «Ahora» es la parada y «Luego» el bloque que viene. Sin frase de ayuda
       (Ez, 5 nov. 2026: «Empezar jornada» y «Después» ya lo dicen, y son 34 px de
       aro a 1917×857). En el móvil lo dice la fila «Ahora» hasta que empiezas
       (RitmoMovil).
     · LA JORNADA CERRADA — cuando ya no queda bloque.

   Cada estado existe dos veces (escritorio y móvil) y la hoja de estilos elige.
   «Hoy voy por libre» es la única salida: era lo mismo que «Ver la carta» y lo
   explica mejor (ronda 3). */

const { useState: useStateRP, useLayoutEffect: useLayoutEffectRP } = React;

var RITMO_OPCIONES_UI = ['1h', '2h', 'media', 'jornada'];

/* «Hoy voy por libre» es la ÚNICA salida del menú, y el usuario pidió que destacara más
   (s194). Variante E, elegida mirándola entre cinco: una píldora en verde —el lenguaje de
   los chips de contexto— que en escritorio vive en la CABECERA junto al contexto, no en la
   fila de la línea (allí una píldora pisaba la línea). En el móvil va como `enlace`: en la
   pregunta, en la fila del título (ver RitmoPregunta), y en el día servido, bajo «Cambiar»
   (RitmoMovil), porque el pie se quitó para que la home no pidiera scroll. */
function RitmoLibre({ enlace }) {
  const { t } = useT();
  return <button className={enlace ? 'pace-rt-enlace pace-rt-fuerte' : 'pace-rt-porlibre'} data-pace-ritmo-libre onClick={ritmoPorLibre}>{t('ritmo.libre')}</button>;
}

/* «Ahora no» (Ez, 2A del 23 nov. 2026), en la cabecera de la pregunta, junto a «Hoy voy por libre»:
   cierra la pregunta sin ir por libre (ritmoAhoraNo, state-ritmo.support.jsx). El botón se va con la
   pregunta, así que el foco pasa al que la vuelve a abrir: si no, el teclado se quedaba en el cuerpo. */
const RITMO_REABRIR = '[data-pace-ritmo-comienza], [data-pace-ritmo-ajustar], [data-pace-ritmo-volver]';
function RitmoAhoraNo() {
  const { t } = useT();
  const cerrar = () => {
    ritmoAhoraNo();
    requestAnimationFrame(() => {
      const b = [...document.querySelectorAll(RITMO_REABRIR)].find((x) => paceCaja(x).width > 0);
      if (b) b.focus({ preventScroll: true });
    });
  };
  return <button type="button" className="pace-rt-enlace" data-pace-ritmo-ahorano onClick={cerrar}>{t('ritmo.ahoraNo')}</button>;
}

/* De noche la media jornada ya no cabe ni moviéndola: desde ahora, su duración pasa de la
   medianoche, que es donde acaba el día (ritmo.regla.js). Entonces su chip del móvil se apaga
   como en el ordenador, en vez de abrir una hora que no lleva a nada (Ez, 4A del 23 nov. 2026). */
function ritmoMediaCabeHoy(horario) {
  const m = horario && horario.media;
  if (!m) return true;
  return ritmoAhora() + (m.salida - m.inicio) <= 24 * 60;
}

/* «Cambiar» y «Al calendario» en la CABECERA del ordenador: en la fila del título si el panel es
   ancho, bajo «Hoy voy por libre» si no (la hoja decide con una container query), y no sobre la
   línea, donde se pisaban con «AHORA» al final del día (s195). Sin el resumen del día («4 h 45 min
   de foco · 6 pausas · 5 de 8 vasos») ni la etiqueta «Sin material, a veces pared o mesa»: Ez los
   quitó para que la tarjeta sea mucho más limpia (encargo 3, 19 nov. 2026), y con ese sitio la
   frase del día cabe en una línea. Los dos siguen en «Ver todo» del móvil (RitmoHoja). */
function RitmoSobre() {
  const { t } = useT();
  return (
    <div className="pace-rt-sobre" data-pace-ritmo-resumen>
      <button className="pace-rt-enlace" onClick={ritmoPreguntar}>{t('ritmo.cambiar')}</button>
      <RitmoAlCalendario />
    </div>
  );
}

/* `editarMedia` (la pregunta del móvil): allí no está la frase de la media jornada, porque
   sus horas se ponen al elegirla; pero pasada su hora el chip se apaga y no se podría
   elegir para moverla a la tarde. Entonces el chip enseña sus dos horas para cambiarlas en
   el sitio, y tocar su nombre abre la hora de inicio (RitmoHoraPaso): es donde toca quien
   quiere la media jornada, y un nombre que no hacía nada no decía que lo que se toca son
   las horas. En cuanto el tramo vuelve a caber en el día, es un chip más. */
/* `tuyo` (el día ya contestado, RitmoManana.jsx): la opción de tu semana va marcada; se
   sigue eligiendo como las otras. Sin etiqueta «Tu martes»: a 1280 partía el nombre de la
   opción en dos líneas, y el título ya dice «Hoy, como cada martes». */
function RitmoChips({ state, editarMedia, tuyo }) {
  const { t, tn } = useT();
  const [inicioAbierto, setInicioAbierto] = useStateRP(false);
  const horario = editarMedia ? ritmoDe(state).horario : null;
  const horas = horario ? ritmoHuecos(horario) : null;
  return (
    <div className="pace-rt-chips">
      {RITMO_OPCIONES_UI.map((op) => {
        const m = ritmoMenu(state, op, null, null);
        const vacia = ritmoOpcionVacia(op, m);
        if (horas && op === 'media' && vacia && ritmoMediaCabeHoy(horario)) {
          return (
            <div key={op} className="pace-rt-chip pace-rt-chip-horas" data-pace-ritmo-opcion={op} data-pace-ritmo-media-horas>
              <button type="button" className="pace-rt-chip-nombre" aria-haspopup="dialog" data-pace-ritmo-media-abrir
                onClick={() => setInicioAbierto(true)}>
                <b>{t('ritmo.opcion.media')}</b>
              </button>
              <span><RitmoFrase plantilla={t('ritmo.tramo')} huecos={{ a: horas.mediaInicio, b: horas.mediaSalida }} /></span>
              {inicioAbierto ? <RitmoHoraPaso campo="media.inicio" horario={horario} onClose={() => setInicioAbierto(false)} /> : null}
            </div>
          );
        }
        return (
          <button key={op} type="button" className={'pace-rt-chip' + (op === tuyo ? ' pace-rt-chip-tuyo' : '')} data-pace-ritmo-opcion={op}
            disabled={vacia} onClick={() => ritmoElegir(op)}>
            <b>{t('ritmo.opcion.' + op)}</b>
            <span>{ritmoSub(op, m, vacia, t, tn)}</span>
          </button>
        );
      })}
    </div>
  );
}

/* DE NOCHE, «UNA HORA» Y «DOS HORAS» QUE LA MEDIANOCHE CORTARÍA SE APAGAN (caza del 19 nov. 2026,
   Ez 6B). El día acaba a las 0:00 (ritmo.regla.js), así que a las 23:30 las dos decían «Hasta las
   0:00» y «Dos horas» daba 30 min; a las 22:45, 1 h 15. Se apaga la que no cabe entera, como ya se
   apaga «Jornada entera» fuera de hora, y lo dice. Un chip y una loseta preguntan lo mismo aquí. */
function ritmoNoCabe(op, m) {
  const forma = m && window.RITMO_FORMAS && RITMO_FORMAS[op];
  return !!(forma && forma.reloj && m.desde + forma.reloj > 24 * 60);
}
function ritmoOpcionVacia(op, m) {
  return !m || !m.focos.length || ritmoNoCabe(op, m);
}

/* EL SUBTÍTULO de un chip o una loseta (s197). Las dos jornadas son HORARIOS —tuyos,
   editables— y lo dicen: «De 9:00 a 13:00». «Una hora» y «Dos horas» siguen con «Hasta
   las…» porque son un rato desde que pulsas, no un tramo. Decisión del usuario: «tienen
   que poder personalizarse, tanto la media jornada como la completa», así que el chip
   enseña TUS horas, no una duración. */
function ritmoSub(op, m, vacia, t, tn) {
  if (ritmoNoCabe(op, m)) return t('ritmo.nocabe');
  if (vacia) return t('ritmo.fuera');
  if (op === 'media' || op === 'jornada') return tn('ritmo.tramo', { a: ritmoHora(m.desde), b: ritmoHora(m.hasta) });
  return tn('ritmo.hasta', { h: ritmoHora(m.hasta) });
}

function RitmoPregunta({ state }) {
  const { t, tn } = useT();
  const R = ritmoDe(state);
  /* El día ya contestado (RitmoManana.jsx): con tu semana guardada, la pregunta llega con
     la respuesta de siempre para hoy. */
  const H = ritmoHabitual(state);
  const dia = H ? ritmoNombreDia(H.diaSemana, t) : '';
  const huecos = ritmoHuecos(R.horario);
  /* s197 (A1, elegida mirándola): DOS frases. La de arriba es la jornada entera; debajo,
     una segunda corta con las dos horas de la media jornada. Cuesta 22 px de panel en
     escritorio y 21 en móvil —medido— y a cambio se lee de un vistazo cuál es cuál;
     meterlas en una sola dejaba seis selectores y un interruptor en la misma línea. */
  const frase = (
    <React.Fragment>
      <RitmoFrase plantilla={t(R.horario.sinComida ? 'ritmo.frase.sin' : 'ritmo.frase')} huecos={huecos} />
    </React.Fragment>
  );
  const fraseMedia = <RitmoFrase plantilla={t('ritmo.frase.media')} huecos={huecos} />;
  return (
    <React.Fragment>
      <div className="pace-rt-panel pace-rt-esc" data-pace-ritmo-estado="pregunta">
        <div className="pace-rt-cab">
          <div>
            <div className="pace-rt-titulo">{H ? ritmoTituloHabitual(state, H.diaSemana, t, tn) : t('ritmo.pregunta')}</div>
            {H ? null : <div className="pace-rt-sub">{t('ritmo.sub')}</div>}
            <div className="pace-rt-sub pace-rt-frase">{frase}</div>
            <div className="pace-rt-sub pace-rt-frase" data-pace-ritmo-frase-media>{fraseMedia}</div>
          </div>
          <div className="pace-rt-der"><RitmoAhoraNo /><RitmoLibre /></div>
        </div>
        {H ? (
          <div className="pace-rt-habitual-fila" data-pace-ritmo-estado="habitual" data-pace-ritmo-habitual={H.opcion}>
            <RitmoChips state={state} tuyo={H.opcion} />
            <RitmoComienzaHabitual />
          </div>
        ) : <RitmoChips state={state} />}
      </div>
      {/* EN EL MÓVIL, SIN PIE Y CON EL HORARIO DIBUJADO (Ez eligió la opción 2 y, de sus tres
          maquetaciones, la B): con el pie y las dos frases la home pedía 28 px de scroll a
          375×667 y 46 a 360×640. «Hoy voy por libre» sube a la fila del título como enlace,
          el horario es una línea del día (RitmoDiaLinea) y las horas de la media jornada se
          ponen al elegirla (RitmoFraseMenu las edita). En escritorio no cambia nada. */}
      {H ? <RitmoMananaMovil h={H} /> : (
        <div className="pace-rt-panel pace-rt-mov pace-rt-preg" data-pace-ritmo-estado="pregunta">
          <div className="pace-rt-mov-cab">
            <div className="pace-rt-titulo">{t('ritmo.pregunta')}</div>
            <span className="pace-rt-cab-acc"><RitmoAhoraNo /><RitmoLibre enlace /></span>
          </div>
          <RitmoDiaLinea horario={R.horario} />
          <RitmoChips state={state} editarMedia />
        </div>
      )}
    </React.Fragment>
  );
}

/* EL HORARIO COMO UNA LÍNEA DEL DÍA, en la pregunta del móvil: rima con el esquema de la
   tarjeta por libre. Arriba las horas (los mismos selectores de la frase), en medio la
   línea con sus dos extremos y la comida a trazos, y debajo los rótulos. Las pausas de la
   línea son de muestra: el día de verdad se dibuja al elegir. Nueve celdas en una rejilla
   de tres columnas, fila a fila. Sin comida, el tramo del centro es línea lisa. */
function RitmoDiaLinea({ horario }) {
  const { t } = useT();
  const h = ritmoHuecos(horario);
  const come = !horario.sinComida;
  const pausa = (m) => <i className="pace-rt-dia-pa" style={{ '--c': RITMO_COLOR[m] }} />;
  const tramo = (a, b) => (
    <i className="pace-rt-dia-tramo">
      <i className="pace-rt-dia-seg" />{pausa(a)}<i className="pace-rt-dia-seg" />{pausa(b)}<i className="pace-rt-dia-seg" />
    </i>
  );
  return (
    <div className="pace-rt-dia" data-pace-ritmo-dia>
      <div className="pace-rt-dia-h">{h.inicio}</div>
      <div className="pace-rt-dia-h">{come ? <React.Fragment>{h.comida}<span className="pace-rt-dia-sep" aria-hidden="true">·</span>{h.dur}</React.Fragment> : null}</div>
      <div className="pace-rt-dia-h">{h.salida}</div>
      <div className="pace-rt-dia-via" aria-hidden="true"><i className="pace-rt-dia-pt" />{tramo('estira', 'mueve')}</div>
      <div className="pace-rt-dia-via" aria-hidden="true"><i className={come ? 'pace-rt-dia-comida' : 'pace-rt-dia-seg'} /></div>
      <div className="pace-rt-dia-via" aria-hidden="true">{tramo('estira', 'respira')}<i className="pace-rt-dia-pt" /></div>
      <div className="pace-rt-dia-r" aria-hidden="true">{t('ritmo.dia.empiezas')}</div>
      <div className="pace-rt-dia-r"><RitmoInterruptorComida horario={horario} rotulo /></div>
      <div className="pace-rt-dia-r" aria-hidden="true">{t('ritmo.dia.terminas')}</div>
    </div>
  );
}

/* La frase del menú servido: de [inicio] a [salida] · comida a las [hora] durante
   [dur]. Solo la jornada entera edita la salida; las otras opciones dicen a qué
   hora acaban. Llegando tarde añade «hoy de 10:30 a 17:00» (nunca «tarde»).
   s195: LA COMIDA SOLO SI EL DÍA LA SIRVE. «Una hora» a las 14:30 decía «comida a
   las 16:00 durante 30 min» con sus dos selectores, y el usuario preguntó por qué
   («imagino que lo de comida debería ser en sesiones largas»). La regla ya lo sabe
   (`m.comida` es null cuando ninguna comida cae en el día): la frase lo escucha y
   usa la plantilla «.sin». La comida se sigue editando en «Cambiar». */
function RitmoFraseMenu({ plan, horario, plantilla, capital }) {
  const { t, tn } = useT();
  const m = plan.m;
  const huecos = ritmoHuecos(horario);
  /* s195: UNA HORA, DOS HORAS Y MEDIA JORNADA EMPIEZAN CUANDO EMPIEZAS, así que su
     frase lleva las horas de HOY en texto (desde · hasta) y no el selector del
     horario habitual: con el inicio habitual a las 14:30 y el día empezado a las
     10:23 decía «de 14:30 a 12:50» (captura del usuario). El horario se sigue
     editando en «Cambiar»; la jornada entera conserva sus selectores y su «hoy de». */
  const jornada = m.opcion === 'jornada';
  /* s197: la MEDIA JORNADA también es un horario, así que también edita sus horas aquí
     (las suyas, `horario.media`); lo que no tiene nunca es comida. */
  const media = m.opcion === 'media';
  if (media) { huecos.inicio = huecos.mediaInicio; huecos.salida = huecos.mediaSalida; }
  else if (!jornada) { huecos.inicio = ritmoHora(m.desde); huecos.salida = ritmoHora(m.hasta); }
  if (m.comida == null) plantilla = plantilla + '.sin';
  /* `capital`: cuando la frase abre línea (la hoja) y no va tras «Jornada entera ·». */
  let texto = t(plantilla);
  if (capital) texto = texto.charAt(0).toUpperCase() + texto.slice(1);
  return (
    <React.Fragment>
      <RitmoFrase plantilla={texto} huecos={huecos} />
      {jornada && m.tarde ? ' · ' + tn('ritmo.hoy', { desde: ritmoHora(m.desde), hasta: ritmoHora(m.hasta) }) : null}
    </React.Fragment>
  );
}

function RitmoEscritorio({ state, plan }) {
  const { t } = useT();
  const R = ritmoDe(state);
  return (
    <div className="pace-rt-panel pace-rt-esc" data-pace-ritmo-estado="menu">
      <div className="pace-rt-cab" style={{ alignItems: 'center' }}>
        <div className="pace-rt-titulo">
          {t('ritmo.opcion.' + plan.m.opcion)}{' '}
          <span className="pace-rt-sub" style={{ display: 'inline' }}>
            {'· '}<RitmoFraseMenu plan={plan} horario={R.horario} plantilla="ritmo.frase.menu" />
          </span>
          {typeof RitmoLunes === 'function' ? <RitmoLunes /> : null}
        </div>
        <div className="pace-rt-der-col">
          <RitmoSobre />
          <div className="pace-rt-der"><RitmoLibre /></div>
        </div>
      </div>
      <RitmoLinea plan={plan} />
    </div>
  );
}

/* `hecha`: la pausa de ahora ya está hecha. Dice «hecha» en vez de ofrecer «Otra», que la hacía
   parecer pendiente (Ez, 10A del 18 nov. 2026). */
function RitmoFila({ rotulo, modulo, nombre, meta, claves, luego, hecha }) {
  const { t } = useT();
  return (
    <div className="pace-rt-fila" data-pace-ritmo-luego={luego ? '' : undefined}>
      <div className="pace-rt-meta">{rotulo}</div>
      <div className="pace-rt-que">
        <div className="pace-rt-n"><RitmoGlifo modulo={modulo} />{nombre}</div>
        <div className="pace-rt-m">{meta}</div>
      </div>
      {hecha ? <span className="pace-rt-sub" data-pace-ritmo-hecha>{t('ritmo.hecha')}</span>
        : claves
        ? <button type="button" className="pace-rt-otra" data-pace-ritmo-otra onClick={() => ritmoOtra(claves)}>{t('ritmo.otra')}</button>
        : <span />}
    </div>
  );
}

/* La fila de una parada (pausa o comida) con su rótulo («Ahora» o «Luego»). `corta`:
   en el móvil, la meta sin el nombre del módulo (ritmoMetaPlato). */
function RitmoFilaParada({ it, rotulo, corta, hecha }) {
  const { t, tn, lang } = useT();
  const cab = <React.Fragment>{t(rotulo)}<br />{ritmoHora(it.desde)}</React.Fragment>;
  const luego = rotulo === 'ritmo.luego';
  if (it.tipo === 'comida') {
    return <RitmoFila rotulo={cab} luego={luego} modulo="comida" nombre={t('ritmo.comida')} meta={tn('ritmo.comida.lista', { d: ritmoDuracion(it.dur) })} />;
  }
  if (it.tipo === 'ocupado') {
    return <RitmoFila rotulo={cab} luego={luego} modulo="ocupado" nombre={t('ritmo.ocupado')} meta={ritmoDuracion(it.dur)} />;
  }
  if (!it.platos || !it.platos.length) return null;
  return <RitmoFila rotulo={cab} luego={luego} modulo={it.platos[0].modulo} nombre={ritmoPlatos(it, t, lang)}
    meta={<RitmoMetaGota texto={ritmoMetaPlato(it, t, tn, corta)} agua={it.agua} />}
    claves={it.platos.map((p) => p.clave)} hecha={hecha} />;
}

function RitmoMovil({ state, plan, onVer }) {
  const { t, tn } = useT();
  const R = ritmoDe(state);
  const b = plan.actual;
  /* HASTA QUE EMPIEZAS EL PRIMER BLOQUE, la fila «Ahora» dice dónde se empieza (Ez, 30 oct.: 2A,
     U5 de las revisiones de ChatGPT del 28 oct.): «Ahora 9:05 · Foco · bloque 1 de 9» sin más
     parecía un bloque en marcha. Ocupa el sitio del
     descriptor, que ya está en el aro, así que no añade alto. */
  const empezado = typeof usePaceFocoEmpezado === 'function' ? usePaceFocoEmpezado() : true;
  const descriptor = plan.hechos === 0 && !empezado ? t('ritmo.frase.movil.empieza')
    : b && typeof getFocusDescriptorKey === 'function' ? t(getFocusDescriptorKey(b.dur)) : '';
  /* Con la pausa abierta (s193), «Ahora» es la parada y «Luego» el bloque; acabado su rato, ya no (S11 A). */
  const filaBloque = (rotulo) => (
    <RitmoFila rotulo={<React.Fragment>{t(rotulo)}<br />{ritmoHora(b.desde)}</React.Fragment>} luego={rotulo === 'ritmo.luego'}
      modulo="foco" nombre={tn('ritmo.fila.bloque', { n: plan.hechos + 1, m: plan.total })}
      meta={(ritmoMinutosElegidos(state, plan) || b.dur) + ' min · ' + descriptor} />
  );
  /* Tras el último bloque, con el cierre contando, no hay bloque: solo la fila «Ahora» del cierre. */
  const luego = b ? ritmoDetras(plan.m, b) : null;
  const conPausa = !!(plan.pausa && !plan.pausaPasada);
  /* EN PLENA COMIDA (Ez, 1A del 22 nov. 2026), como el aro y la línea: «Ahora» es la comida y «Luego» el
     bloque. Decía «Ahora · 15:00 · Foco · bloque 1 de 3» a las 14:20. */
  const enComida = !conPausa && typeof ritmoComidaEnCurso === 'function' ? ritmoComidaEnCurso(plan) : null;
  /* Las filas cambian: el motor de la home decide YA, antes de pintar, si «Luego» cabe (Ez, 1 A2;
     home-geometry.medidas.js). Así no se ve un fotograma con «Luego» que luego se esconde.
     Con el modo también: el aro lleva menos dentro en la pausa, la tarjeta sube, y sin medir a la
     vuelta se quedaba arriba, tapando 11 px de «Empezar bloque 2» en el ordenador. */
  useLayoutEffectRP(() => {
    if (typeof window.paceHomeGeometriaYa === 'function') window.paceHomeGeometriaYa();
  }, [conPausa, !!enComida, !!luego, plan.hechos, plan.m.opcion, state.focusMode]);
  const filas = conPausa
    ? <React.Fragment><RitmoFilaParada it={plan.pausa} rotulo="ritmo.ahora" corta
        hecha={(plan.estados || {})[ritmoOrdinal(plan.m, plan.pausa)] === 'hecha'} />{b ? filaBloque('ritmo.luego') : null}</React.Fragment>
    : enComida
    ? <React.Fragment><RitmoFilaParada it={enComida} rotulo="ritmo.ahora" corta />{b ? filaBloque('ritmo.luego') : null}</React.Fragment>
    : <React.Fragment>{filaBloque('ritmo.ahora')}{luego ? <RitmoFilaParada it={luego} rotulo="ritmo.luego" corta /> : null}</React.Fragment>;
  return (
    <div className="pace-rt-panel pace-rt-mov" data-pace-ritmo-estado="menu">
      <div className="pace-rt-cab">
        <div>
          <div className="pace-rt-titulo">{t('ritmo.opcion.' + plan.m.opcion)}</div>
          <div className="pace-rt-sub pace-rt-frase"><RitmoFraseMenu plan={plan} horario={R.horario} plantilla="ritmo.frase.movil" /></div>
        </div>
        {/* SIN PIE (Ez eligió la opción B de «la home sin scroll»): a 360×640 el día servido
            pedía hasta 24 px. «Hoy voy por libre» sube bajo «Cambiar» como enlace, «Ver todo»
            va al final de la línea y «Al calendario» vive en esa hoja (RitmoHoja). */}
        <div className="pace-rt-cab-der">
          <button className="pace-rt-enlace" onClick={ritmoPreguntar}>{t('ritmo.cambiar')}</button>
          <RitmoLibre enlace />
        </div>
      </div>
      {/* La línea es un dibujo (aria-hidden); el enlace va a su lado, fuera de ella. */}
      <div className="pace-rt-mini-fila">
        <RitmoMini plan={plan} />
        <button className="pace-rt-enlace pace-rt-fuerte" data-pace-ritmo-ver onClick={onVer}>{t('ritmo.ver')}</button>
      </div>
      {filas}
    </div>
  );
}

function RitmoHecho({ plan }) {
  const { t, tn } = useT();
  return (
    <div className="pace-rt-panel" data-pace-ritmo-estado="hecho">
      <div className="pace-rt-cab">
        <div>
          <div className="pace-rt-titulo">{t('ritmo.hecho')}</div>
          {/* Cerrado por la hora, lo hecho son los bloques terminados, no los del plan (Ez, 1A del 7 nov.). */}
          {(!plan.cerrado || ritmoFocoHecho(plan) > 0) && (
            <div className="pace-rt-sub">{tn('ritmo.hecho.sub', { f: ritmoDuracion(plan.cerrado ? ritmoFocoHecho(plan) : plan.m.focoMin) })}</div>
          )}
        </div>
        <div className="pace-rt-der">
          {/* Sin «Hoy voy por libre»: con la jornada cerrada ya está «Seguir por libre» en el aro, y eran dos
              botones casi iguales (Ez, 5A del 18 nov. 2026). */}
          <button className="pace-rt-enlace" onClick={ritmoPreguntar}>{t('ritmo.cambiar')}</button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  RitmoLibre, RitmoAhoraNo, ritmoMediaCabeHoy, RitmoSobre, RitmoChips, RitmoPregunta, RitmoDiaLinea, RitmoFraseMenu, RitmoEscritorio, ritmoSub, ritmoNoCabe, ritmoOpcionVacia,
  RitmoFila, RitmoFilaParada, RitmoMovil, RitmoHecho,
});
