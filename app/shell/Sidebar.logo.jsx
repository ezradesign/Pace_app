/* PACE · EL LOGO DE LA BARRA LATERAL Y LA VUELTA A LA PORTADA (Ez, 23 dic. 2026)
   ============================================================================
   En la web, pulsar el logo lleva a la portada, y antes pregunta. En Android, en el iPhone, en PACE
   instalada y en PACE.html no hay portada: `window.pacePortada` solo lo pone landing/cara.js en una
   pestaña del navegador, y sin él el logo es el de siempre.

   LAS COSQUILLAS SIGUEN: el logro secreto de la vaca pide diez clics, y la pregunta taparía el logo
   al primero. Por eso espera a que los clics paren: uno o dos son «llévame», tres o más seguidos son
   cosquillas y no preguntan nada. Con el teclado no hay espera.

   LA PREGUNTA DICE LA VERDAD DE CADA CASO: un Foco (`pace.timer.v1`) y la pausa de «A tu ritmo»
   (`dia.pausaHasta`) están guardados y siguen a la vuelta; una pausa suelta no se guarda y se pierde. */

const { useState: useStateSL, useRef: useRefSL, useEffect: useEffectSL } = React;

const PACE_LOGO_ESPERA_MS = 300;
const PACE_LOGO_COSQUILLAS = 3;

/* Qué hay en marcha al salir: la clave de su frase. */
function portadaQuePasa(state) {
  if (typeof paceFocoEmpezado === 'function' && paceFocoEmpezado()) return paceEnSesion() ? 'foco' : 'parado';
  if (typeof pacePausaLleva === 'function' && pacePausaLleva() != null) {
    return typeof ritmoPausaCuenta === 'function' && ritmoPausaCuenta(state) ? 'ritmo' : 'pausa';
  }
  return 'nada';
}

function SidebarLogo() {
  const [state] = usePace();
  const { t } = useT();
  const [pregunta, setPregunta] = useStateSL(null);
  const clics = useRefSL(0);
  const espera = useRefSL(null);
  useEffectSL(() => () => clearTimeout(espera.current), []);

  const cosquilla = () => window.dispatchEvent(new CustomEvent('pace:cow-click'));
  const dibujo = <PaceWordmark variant={state.logoVariant} color="var(--ink)" />;

  if (typeof window.pacePortada !== 'function') {
    return (
      <div style={{ ...sidebarStyles.logo, cursor: 'pointer' }} data-pace-sidebar-logo
        onClick={cosquilla} title={t('sidebar.logo.title')}>
        {dibujo}
      </div>
    );
  }

  const preguntar = () => { clics.current = 0; setPregunta(portadaQuePasa(getState())); };
  const alPulsar = (e) => {
    clearTimeout(espera.current);
    if (e.detail === 0) { preguntar(); return; }
    cosquilla();
    clics.current += 1;
    espera.current = setTimeout(() => {
      if (clics.current < PACE_LOGO_COSQUILLAS) preguntar(); else clics.current = 0;
    }, PACE_LOGO_ESPERA_MS);
  };
  const cerrar = () => setPregunta(null);

  /* La ventana va por portal al <body>: la barra se escala con transform y un `fixed` de dentro
     quedaría atrapado en ella. */
  return (
    <React.Fragment>
      <button type="button" style={{ ...sidebarStyles.logo, padding: 0, border: 0, background: 'none', cursor: 'pointer' }}
        data-pace-sidebar-logo onClick={alPulsar} title={t('portada.ir')} aria-label={t('portada.ir')}>
        {dibujo}
      </button>
      {pregunta && ReactDOM.createPortal(
        <Modal open onClose={cerrar} maxWidth={440} title={t('portada.titulo')}>
          <p data-pace-portada-aviso={pregunta} style={{ margin: '0 0 22px', color: 'var(--ink-2)', fontSize: 15, lineHeight: 1.55 }}>
            {pregunta === 'foco' ? t('portada.foco')
              : pregunta === 'parado' ? t('portada.parado')
              : pregunta === 'ritmo' ? t('portada.ritmo')
              : pregunta === 'pausa' ? t('portada.pausa')
              : t('portada.nada')}
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <Button variant="secondary" onClick={() => window.pacePortada()}>{t('portada.ir')}</Button>
            <Button variant="primary" onClick={cerrar}>{t('portada.quedarme')}</Button>
          </div>
        </Modal>, document.body)}
    </React.Fragment>
  );
}

Object.assign(window, { SidebarLogo, portadaQuePasa });
