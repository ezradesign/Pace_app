/* PACE · La miniventana: el Foco en una tira encima de todas las ventanas
   ======================================================================
   Ez, 19 nov. 2026: «tener una miniventana por encima de todas las aplicaciones con el pomodoro
   podría ser interesante». Desde el 24 dic. 2026 es un paisaje (Ez, A: «que vaya cambiando dependiendo
   del momento del día»): cómo se pinta está en FocusTimer.mini.paisaje.jsx; aquí, cuándo se abre y qué dice.
   Es Document Picture-in-Picture: Chrome y Edge de
   escritorio, y Firefox desde la 151. Safari y los móviles no la tienen: allí no hay nada que abrir.

   Una sola por pestaña, y la pinta un React propio dentro de la ventana con lo último que le pasó
   el aro (`_paceMini.props`). Se repinta con el reloj DE LA MINIVENTANA (`win.setInterval`): la
   pestaña de PACE está detrás y Chrome frena sus temporizadores a uno por minuto, pero la
   miniventana se ve y los suyos no se frenan. Lo que dice sale de `endsAt`, como el aro.
   «Pausar» y «Continuar» llaman a lo mismo que el botón del aro, así que mandan sobre el Foco de
   la pestaña (y sobre las demás pestañas, por el mismo camino). Al acabar un Foco se pone en
   terracota. El navegador solo deja abrirla con un toque: `paceMiniAbrir()` va siempre en un clic.

   Se cierra sola si se cierra o recarga la pestaña. Si el aro se desmonta, se cierra con él.

   SE ABRE SOLA AL PULSAR «EMPEZAR» (Ez, «A: recuerda el cierre», 20 nov. 2026): `paceMiniAlEmpezar` va
   dentro del toque que empieza un bloque de Foco (no al reanudar), y solo si el toque es de verdad
   (`navigator.userActivation`): el Foco que vuelve al recargar, el de otra pestaña o el que arranca
   solo no la abren. Si la persona la cierra con el Foco en marcha, PACE lo apunta (`miniSolaNo`) y deja
   de abrirla sola; abrirla a mano con «Miniventana» lo deshace. Que la cierre PACE (el aro se va) o
   que se vaya con la pestaña no cuenta (`cerrandoYo`).

   EN LA JORNADA DE «A TU RITMO» (Ez, 2A del 21 nov. 2026; auditoría de la 0.212.0, hallazgo 3): habla
   como el aro («Foco · Bloque 1 de 8», `ciclo` es la etiqueta del aro). Al acabar el bloque sin mirar
   PACE, el aro pasa solo a contar la pausa, pero la tira dice «Foco terminado» con «Volver» mientras la
   pestaña diga «terminado» (`paceTabFinEs`, FocusTimer.titulo.jsx), hasta que vuelves. Y en la pausa
   de la jornada (`ritmo`) enseña la cuenta sin botón: su «Pausar» no pausaba, porque el aro la vuelve
   a poner en marcha desde su hora guardada. */

const { useEffect: useEffectMini, useState: useStateMini } = React;

/* Sin el botón de Chrome de «volver a la pestaña»: además de volver, cierra la miniventana, y eso contaba como
   que la persona no la quiere (`miniSolaNo`). Se vuelve tocando la hora, y la miniventana sigue abierta. */
const PACE_MINI_TAM = { width: 300, height: 104, disallowReturnToOpener: true };
let _paceMini = { win: null, root: null, props: null, cerrandoYo: false };

function paceMiniPuede() {
  try { return 'documentPictureInPicture' in window && window.top === window; } catch (e) { return false; }
}
function paceMiniAbierta() { return !!_paceMini.win; }
function paceMiniAvisar() { try { window.dispatchEvent(new CustomEvent('pace:mini')); } catch (e) {} }
function paceMiniPintar() {
  if (!_paceMini.root || !_paceMini.props) return;
  /* La paleta puede cambiar con la miniventana abierta (Auto, al anochecer). */
  try { _paceMini.win.document.documentElement.setAttribute('data-palette', document.documentElement.getAttribute('data-palette') || ''); } catch (e) {}
  try { _paceMini.root.render(<MiniTira {..._paceMini.props} />); } catch (e) {}
}
function paceMiniCerrar() {
  const w = _paceMini.win;
  if (w) { _paceMini.cerrandoYo = true; try { w.close(); } catch (e) {} }
}
/* Si se va la pestaña, la miniventana se va con ella: tampoco la cerró la persona. */
window.addEventListener('pagehide', () => { _paceMini.cerrandoYo = true; });
function paceMiniApuntar(patch) {
  try { if (typeof setState === 'function') setState(patch); } catch (e) {}
}
/* Al empezar un bloque de Foco, dentro del toque. */
function paceMiniAlEmpezar(estado) {
  try {
    if (!estado || estado.miniSolaNo || !paceMiniPuede() || _paceMini.win) return;
    const ua = navigator.userActivation;
    if (ua && !ua.isActive) return;
    paceMiniAbrir({ sola: true });
  } catch (e) {}
}

/* La ventana lleva las hojas de estilo y los atributos del documento (paleta, letra, idioma): así
   la tira usa los mismos tokens que la app, en crema o en oscuro. */
function paceMiniVestir(w) {
  const d = w.document;
  const base = d.createElement('base');
  base.href = document.baseURI;
  d.head.appendChild(base);
  document.querySelectorAll('link[rel="stylesheet"], style').forEach((nodo) => {
    try { d.head.appendChild(nodo.cloneNode(true)); } catch (e) {}
  });
  Array.prototype.forEach.call(document.documentElement.attributes, (atr) => {
    try { d.documentElement.setAttribute(atr.name, atr.value); } catch (e) {}
  });
  /* Menos el lienzo: en un monitor grande la pestaña lleva zoom en la raíz, y aquí sacaría el texto de la ventana. */
  ['zoom', '--pace-vh', '--pace-dvh'].forEach((p) => d.documentElement.style.removeProperty(p));
  d.documentElement.removeAttribute('data-pace-lienzo');
  const css = d.createElement('style');
  css.textContent = PACE_MINI_CSS;
  d.head.appendChild(css);
  d.title = 'PACE';
  d.documentElement.style.height = '100%';
  d.body.style.cssText = 'margin:0;height:100%;overflow:hidden;background:var(--paper);';
}

function paceMiniAbrir(op) {
  if (!paceMiniPuede()) return Promise.resolve(null);
  /* A mano («Miniventana», que pasa su evento): vuelve a abrirse sola en adelante. */
  const sola = !!(op && op.sola === true);
  if (!sola && getState().miniSolaNo) paceMiniApuntar({ miniSolaNo: false });
  if (_paceMini.win) { try { _paceMini.win.focus(); } catch (e) {} return Promise.resolve(_paceMini.win); }
  return Promise.resolve(window.documentPictureInPicture.requestWindow(PACE_MINI_TAM)).then((w) => {
    paceMiniVestir(w);
    const cont = w.document.createElement('div');
    cont.style.height = '100%';
    w.document.body.appendChild(cont);
    _paceMini.win = w;
    _paceMini.root = ReactDOM.createRoot(cont);
    const tic = w.setInterval(paceMiniPintar, 1000);
    w.addEventListener('pagehide', () => {
      const p = _paceMini.props;
      if (!_paceMini.cerrandoYo && p && p.modo === 'foco' && (p.status === 'running' || p.status === 'paused')) paceMiniApuntar({ miniSolaNo: true });
      try { w.clearInterval(tic); } catch (e) {}
      try { _paceMini.root && _paceMini.root.unmount(); } catch (e) {}
      _paceMini = { win: null, root: null, props: _paceMini.props, cerrandoYo: false };
      paceMiniAvisar();
    });
    paceMiniPintar();
    paceMiniAvisar();
    return w;
  }).catch(() => null);
}

/* Lo que queda, en segundos, como lo cuenta el aro. */
function paceMiniQueda(p) {
  if (p.status === 'running' && p.endsAt) return Math.max(0, Math.ceil((p.endsAt - Date.now()) / 1000));
  if (p.status === 'paused' && p.restanteMs != null) return Math.ceil(p.restanteMs / 1000);
  if (p.status === 'completed') return 0;
  return p.total;
}

function paceMiniVolver() { try { window.focus(); } catch (e) {} }

function MiniTira(p) {
  const { t } = p;
  const fin = (p.status === 'completed' && p.modo === 'foco') || (typeof paceTabFinEs === 'function' && paceTabFinEs());
  const queda = paceMiniQueda(p);
  const hecho = fin ? 1 : p.total > 0 ? Math.min(1, Math.max(0, 1 - queda / p.total)) : 0;
  const dos = (n) => (n < 10 ? '0' : '') + n;
  const etiqueta = p.modo === 'foco' ? t('focus.mode.focus') : p.modo === 'pausa' ? t('focus.mode.pause') : t('focus.mode.long');
  /* ENTRE DOS BLOQUES DE LA JORNADA (Ez, 3A del 22 nov. 2026): acabada la pausa, la tira se quedaba en «45:00 ·
     Foco · Bloque 2 de 9», quieta y sin botón, como un Foco en pausa. Ahora dice «Pausa terminada · Vuelve a PACE
     para el bloque 2» con «Volver», como «Foco terminado» por libre. Pasado el rato de «Pausa terminada»
     (`aroPausaTerminada`), el rótulo es el del aro: «Bloque 2 de 9». */
  const espera = !fin && p.espera ? p.espera : null;
  const parada = p.status === 'paused';
  let boton = null;
  if (fin || espera) boton = <button type="button" className="mini-boton mini-volver" onClick={paceMiniVolver}>{t('mini.volver')}</button>;
  else if (p.ritmo) boton = null;
  else if (p.status === 'running') boton = <button type="button" className="mini-pausar" aria-label={t('focus.pause')} title={t('focus.pause')} onClick={p.onPausar}>
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2v8M8 2v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
  </button>;
  else if (parada) boton = <button type="button" className="mini-boton mini-seguir" onClick={p.onSeguir}>{t('focus.continue')}</button>;
  const texto = <>
    <span className="mini-hora">{fin ? t('mini.fin') : espera ? espera.titulo : dos(Math.floor(queda / 60)) + ':' + dos(queda % 60)}</span>
    <span className="mini-sub">{fin ? t('mini.fin.sub') : espera ? t('mini.espera.sub').replace('{n}', espera.n) : etiqueta + (p.modo === 'foco' && p.ciclo ? ' · ' + p.ciclo : '')}</span>
  </>;
  /* El dibujo y la luz se miran aquí, con el reloj de la miniventana: el de la pestaña no los cambia
     mientras está escondida, que es justo cuando se ve esto. */
  const ahora = new Date();
  return (
    <div className="mini" data-pace-mini data-fin={fin ? '' : undefined} data-frase={fin || espera ? '' : undefined} data-parada={parada ? '' : undefined}
      data-pace-escena={typeof paceEscenaDe === 'function' ? paceEscenaDe(ahora) : undefined}
      style={{ '--mini-luz': fin ? 'var(--breathe)' : paceMiniLuz(ahora), '--mini-hecho': hecho.toFixed(4), '--mini-arco': fin ? 'var(--breathe)' : interpolateRingColor(hecho, p.modo) }}>
      {fin || espera
        ? <div className="mini-texto">{texto}</div>
        : <button type="button" className="mini-texto" title={t('mini.ir')} onClick={paceMiniVolver}>{texto}</button>}
      {boton}
      <i aria-hidden="true" />
    </div>
  );
}

/* El aro le pasa a la miniventana lo que ve, en cada pintado, y la cierra al desmontarse. */
function useMiniventana(props) {
  const [abierta, setAbierta] = useStateMini(paceMiniAbierta);
  _paceMini.props = props;
  useEffectMini(() => { paceMiniPintar(); });
  useEffectMini(() => {
    const oye = () => setAbierta(paceMiniAbierta());
    window.addEventListener('pace:mini', oye);
    window.addEventListener('pace:pestana-fin', paceMiniPintar);   // «terminado» se enciende o se apaga
    return () => { window.removeEventListener('pace:mini', oye); window.removeEventListener('pace:pestana-fin', paceMiniPintar); paceMiniCerrar(); };
  }, []);
  return { puede: paceMiniPuede(), abierta };
}

Object.assign(window, { useMiniventana, paceMiniAbrir, paceMiniAlEmpezar, paceMiniPuede, MiniTira });
