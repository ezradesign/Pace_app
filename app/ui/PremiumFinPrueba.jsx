/* PACE · Foco · Cuerpo
   Copyright © 2026 ezradesign
   Licensed under the Elastic License 2.0 — see LICENSE

   CUANDO ACABAN LOS 14 DÍAS DE PRUEBA (Ez, 2 A+B+C del 16 nov. y 26 dic. 2026)
   ===========================================================================
   Todos tienen 14 días de PACE completo (state-paso-v1.js). Al acabar,
   lo de pago lleva candado, y nadie debe encontrárselo sin aviso (auditoría fable-9nov, fila 18).
   La nota sale en tres sitios, y la marca común `pasoV1.finVisto` hace que no se repita:

     · B · la hoja, una vez, al abrir PACE (la abre PremiumInvitacion, como la del día de v1, y nunca
       con una sesión ni otro diálogo delante). Un resumen con lo suyo, comprar y «Seguir gratis»; con
       pocas pausas, la versión corta, que no presume de nada (Ez, 26 dic.).
     · C · la línea bajo el subtítulo de la biblioteca, si la hoja no llegó a salir: la primera vez
       que se abre Respira, Estira o Mueve. Se queda mientras esa biblioteca sigue abierta.
     · A · el sobre de arriba (app/shell/Sobre.finPrueba.js): cerrado si nadie la vio; leída, una
       semana más.

   Este archivo pinta la hoja y la línea. `var`/`function` y `window.*`: un `const` no cruza la IIFE
   del artefacto. */

const { useState: useStateFIN, useEffect: useEffectFIN } = React;

/* Las de pago que se le quedan, en el orden de la hoja del día de v1 (Respira, Mueve, Estira). */
function premiumFinRutinas(datos) {
  const orden = ['breathe', 'move', 'extra'];
  const de = window.premiumPasoV1Rutina;
  return (Array.isArray(datos && datos.rutinas) ? datos.rutinas : []).map((id) => (de ? de(id) : null)).filter(Boolean)
    .sort((a, b) => orden.indexOf(a.mod) - orden.indexOf(b.mod));
}

function premiumFinNombre(r, t, lang) {
  if (lang !== 'en') return r.routine.name;
  const v = t(r.id + '.name');
  return v === r.id + '.name' ? r.routine.name : v;
}

/* «Respiración en rondas» y «Colgarse»; con más de tres, las dos primeras y «y n más». */
function premiumFinLista(nombres, t, tn, lang) {
  const c = lang === 'en' ? ['“', '”'] : ['«', '»'];
  const q = nombres.map((n) => c[0] + n + c[1]);
  if (q.length > 3) return tn('premium.fin.sobre.mas', { lista: q.slice(0, 2).join(', '), n: q.length - 2 });
  if (q.length === 1) return q[0];
  return q.slice(0, -1).join(', ') + ' ' + t('premium.fin.y') + ' ' + q[q.length - 1];
}

/* ¿Toca abrir la hoja? Sin sesión ni otro diálogo delante (si lo hay, PremiumInvitacion mira otra
   vez al minuto, y si entretanto la vio la biblioteca, ya no toca). */
function premiumFinPorAvisar() {
  const r = window.pacePasoV1FinPorVer ? window.pacePasoV1FinPorVer() : null;
  if (!r || document.querySelector('[data-pace-session-root], [role="dialog"]')) return null;
  return r;
}

/* Con menos pausas que estas, la hoja corta: un resumen de tres pausas no dice nada de nadie. */
const PREMIUM_FIN_POCAS = 5;

/* Lo que pasó en los 14 días, del registro y de lo aprendido. Lo que no llega a su umbral va a null y
   no se pinta: los de «Qué te ayuda» son los de Estadísticas (stats-ayuda.js). Una cosa aprendida
   guarda hasta cuándo vale, cuatro semanas desde que se aplicó: así se sabe si fue en estos días. Las
   horas de un día no llevan fecha y solo se cuentan a quien llegó nuevo, que no tenía nada de antes. */
function premiumFinResumen(r, eventos, s) {
  const mios = (eventos || []).filter((e) => {
    const x = e ? new Date(e.occurredAt).getTime() : NaN;
    return x >= r.at && x <= r.hasta;
  });
  const sesiones = mios.filter((e) => e.type === 'session.completed' && e.payload && e.payload.completionReason !== 'early');
  const pausas = sesiones.filter((e) => ['breathe', 'move', 'stretch'].indexOf(e.payload.module) !== -1).length;
  const dias = {};
  sesiones.forEach((e) => { dias[e.localDay] = true; });
  const ayuda = window.statsAyuda ? window.statsAyuda(mios, toISODate(new Date(r.hasta)), (id) => !!resolveAnyRoutine(id)) : {};
  const desde = toISODate(new Date(r.at));
  const cambios = (window.ritmoAprendidoLista ? window.ritmoAprendidoLista(s) : []).filter((x) => {
    if (x.tipo === 'ayuda') return false;
    if (x.tipo === 'hora') return !r.previo;
    return typeof x.hasta === 'string' && motorFecha(x.hasta, -MOTOR_DURA) >= desde;
  });
  return { pausas, dias: Object.keys(dias).length, cambios,
    ayudo: ayuda.bien ? ayuda.bien.rutinas[0].id : null, hora: ayuda.hora ? ayuda.hora.ventana : null };
}

function premiumFinCambio(x, t, tn, lang) {
  if (x.tipo === 'corta') return tn('premium.fin.cambio.corta', { hora: ritmoHora(x.hora) });
  if (x.tipo === 'descansa') return tn('premium.fin.cambio.descansa', { rutina: window.ritmoCartaRutina(x.id, t, lang) });
  if (x.tipo === 'menos') return t('premium.fin.cambio.menos');
  return tn('ritmo.aprendido.' + x.campo, { dias: window.ritmoCartaDiasPlural(x.dia, t), hora: ritmoHora(x.hora) });
}

/* B · la hoja. Espera a que el registro esté leído (con tope), para no decir cero por ir deprisa. */
function PremiumFinPrueba({ datos, cerrar, comprar, comprando, error }) {
  const { t, tn, lang } = useT();
  const [res, setRes] = useStateFIN(null);
  useEffectFIN(() => {
    let vivo = true;
    const listo = () => {
      if (!vivo) return;
      const snap = window.paceEventsSnapshot ? window.paceEventsSnapshot() : null;
      setRes((ya) => ya || premiumFinResumen(datos, snap && snap.events, getState()));
    };
    const abre = window.paceEventsInitialize ? window.paceEventsInitialize() : null;
    Promise.resolve(abre).then(listo, listo);
    const tope = setTimeout(listo, 4000);
    return () => { vivo = false; clearTimeout(tope); };
  }, []);
  if (!res) return null;

  const S = window.premiumInvitacionStyles;
  const F = premiumFinStyles;
  const poco = res.pausas < PREMIUM_FIN_POCAS;
  const vida = typeof window.premiumPlanVida === 'function' ? window.premiumPlanVida(lang) : null;
  const s = getState();
  const propias = !!(s && Array.isArray(s.customRoutines) && s.customRoutines.length);
  const suyas = premiumFinRutinas(datos).map((r) => premiumFinNombre(r, t, lang));
  const fin = new Date(datos.hasta);
  const cuando = toISODate(fin) === todayISO() ? t('premium.fin.hoy')
    : tn('premium.fin.dia', { fecha: fin.toLocaleDateString(lang === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'long' }) });
  const cifras = [
    [res.pausas, 'premium.fin.dato.pausas'],
    [res.dias, res.dias === 1 ? 'premium.fin.dato.dias.uno' : 'premium.fin.dato.dias'],
    [res.cambios.length, res.cambios.length === 1 ? 'premium.fin.dato.cambios.uno' : 'premium.fin.dato.cambios'],
  ].filter((x) => x[0] > 0);
  const h = res.hora;
  const filas = [
    res.ayudo && ['ayudo', t('premium.fin.ayudo'), <em style={window.ritmoCartaStyles.rutina}>{window.ritmoCartaRutina(res.ayudo, t, lang)}</em>],
    h && ['hora', t('premium.fin.hora'), tn((h.hasta - h.desde + 24) % 24 === 1 ? 'premium.fin.hora.hacia' : 'premium.fin.hora.entre', h)],
    res.cambios.length > 0 && ['cambio', t('premium.fin.cambio'), premiumFinCambio(res.cambios[0], t, tn, lang)],
  ].filter(Boolean);
  const pocas = res.pausas === 0 ? t('premium.fin.poco.cero') : res.pausas === 1 ? t('premium.fin.poco.una') : tn('premium.fin.poco', { n: res.pausas });
  const titulo = t('premium.fin.hoja');
  const seguir = <Button key="seguir" data-pace-fin-seguir variant={poco || !vida ? undefined : 'secondary'} onClick={cerrar} style={S.mitad}>{t('premium.fin.seguir')}</Button>;
  const compra = vida && (
    <Button key="compra" data-pace-fin-comprar variant={poco ? 'secondary' : undefined} disabled={comprando} onClick={comprar} style={S.mitad}>
      {tn('premium.onb.comprar', { vida: vida.precio })}
    </Button>
  );
  return (
    <Modal open onClose={cerrar} maxWidth={440} ariaLabel={titulo}>
      <div data-pace-premium-hoja="fin" data-pace-fin-version={poco ? 'corta' : 'resumen'}>
        <PremiumSeal />
        <h2 style={{ ...S.titulo, marginBottom: 6 }}>{titulo}</h2>
        <p style={S.texto}>{cuando} {poco ? pocas : t('premium.fin.pasado')}</p>
        {!poco && (
          <div data-pace-fin-datos style={F.datos}>
            {cifras.map(([n, clave]) => (
              <div key={clave} style={F.dato}><div style={F.cifra}>{n}</div><div style={F.pie}>{t(clave)}</div></div>
            ))}
          </div>
        )}
        {!poco && filas.length > 0 && (
          <ul style={S.lista}>
            {filas.map(([k, que, valor]) => (
              <li key={k} data-pace-fin-fila={k} style={S.item}><span>{que}</span><span style={S.detalle}>{valor}</span></li>
            ))}
          </ul>
        )}
        {/* Quien ya usaba PACE conserva las de pago que hizo, y las propias siguen guardadas: una frase cada una. */}
        {suyas.length > 0 && (
          <p data-pace-fin-tuyas style={S.tuyas}>{tn(suyas.length === 1 ? 'premium.fin.sobre.una' : 'premium.fin.sobre.varias', { lista: premiumFinLista(suyas, t, tn, lang) })}</p>
        )}
        {propias && <p data-pace-fin-propias style={S.tuyas}>{t('premium.fin.propias')}</p>}
        <p style={poco ? S.texto : { ...S.texto, fontSize: 13 }}>{t(poco ? 'premium.fin.poco.gratis' : 'premium.fin.sigue')}</p>
        {vida && <p style={S.v1}>{tn('premium.inv.precio', { vida: vida.precio })}</p>}
        {error && <p role="alert" data-pace-premium-error={error} style={S.error}>{t(error === 'fallo' ? 'premium.compra.fallo' : 'premium.compra.error')}</p>}
        <div style={S.par}>{poco ? [seguir, compra] : [compra, seguir]}</div>
      </div>
    </Modal>
  );
}

/* C · la línea de la biblioteca. Se decide al abrirla y se queda mientras sigue abierta: marcarla
   como vista al momento la borraría del render siguiente. */
function PaceFinPruebaLinea({ abierta }) {
  const { t, tn, lang } = useT();
  const [r, setR] = useStateFIN(null);
  useEffectFIN(() => {
    if (!abierta) { setR(null); return; }
    const x = window.pacePasoV1FinPorVer ? window.pacePasoV1FinPorVer() : null;
    if (x) { setR(x); window.pacePasoV1FinVisto(); }
  }, [abierta]);
  if (!r) return null;
  const fecha = new Date(r.hasta).toLocaleDateString(lang === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'long' });
  return (
    <p data-pace-fin-linea style={premiumFinStyles.linea}>
      {tn('premium.fin.linea', { fecha })}{' '}
      <button type="button" data-pace-fin-ver onClick={() => paceAbrirPremium({})} style={premiumFinStyles.ver}>
        {t('premium.fin.ver')} <span aria-hidden="true">›</span>
      </button>
    </p>
  );
}

const premiumFinStyles = {
  datos: { display: 'flex', background: 'var(--paper-2)', border: '1px solid var(--line)', borderRadius: 'var(--r-md)', margin: '0 0 14px' },
  dato: { flex: 1, textAlign: 'center', padding: '10px 4px' },
  cifra: { ...displayItalic, fontSize: 30, lineHeight: 1, color: 'var(--ink)' },
  pie: { fontSize: 11.5, color: 'var(--ink-3)', marginTop: 5, lineHeight: 1.3 },
  linea: { margin: '10px 0 0', fontFamily: 'var(--font-ui)', fontStyle: 'normal', fontSize: 13, lineHeight: 1.45, color: 'var(--ink-2)' },
  ver: { font: 'inherit', color: 'var(--ink)', background: 'none', border: 0, padding: '2px 0', cursor: 'pointer',
    textDecoration: 'underline', textUnderlineOffset: 3 },
};

Object.assign(window, { PremiumFinPrueba, PaceFinPruebaLinea, premiumFinPorAvisar, premiumFinRutinas, premiumFinNombre, premiumFinLista, premiumFinResumen });
