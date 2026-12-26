/* PACE · PremiumCarta.jsx — LA CARTA DEL LUNES, DE EJEMPLO, EN LA INVITACIÓN
   ============================================================
   Ez, 26 dic. 2026 («A en las dos»): PACE completo se enseña con lo que hace cada lunes, no con una
   lista. Es la carta de verdad (ritmo/RitmoCarta.jsx) con las mismas letras, barras y frases, y unos
   datos inventados: por eso lleva escrito «Una carta de ejemplo». No se puede tocar ni contesta nada.
   Los estilos y las frases se leen al pintar, porque RitmoCarta carga después. */

/* Una semana cualquiera: 20 de 25 pausas, y dos cambios con su porqué. */
const PREMIUM_CARTA = {
  ayudo: 'move.neck.3', hechas: 20, total: 25, barras: [0.6, 1, 0.8, 1, 0.6],
  cambios: [
    { tipo: 'corta', modulo: 'estira', hora: 945, veces: 3 },
    { tipo: 'descansa', modulo: 'mueve', id: 'extra.calves', veces: 4 },
  ],
};

function PremiumCartaEjemplo() {
  const { t, tn, lang } = useT();
  const S = window.ritmoCartaStyles;
  const Cambio = window.RitmoCartaCambio;
  const c = PREMIUM_CARTA;
  const letras = t('ritmo.carta.letras').split(',');
  const lunes = t('ritmo.dias').split(',')[0];
  return (
    <div data-pace-premium-carta style={premiumCartaStyles.caja}>
      <div style={{ ...S.cab, paddingRight: 0 }}>
        <span style={S.meta}>{tn('ritmo.carta.titulo', { dia: lunes.charAt(0).toUpperCase() + lunes.slice(1) })}</span>
        <span style={premiumCartaStyles.ejemplo}>{t('premium.carta.ejemplo')}</span>
      </div>
      <div style={S.resumen}>
        <div>
          <div style={{ ...S.meta, marginBottom: 3 }}>{t('ritmo.carta.ayudo')}</div>
          <div style={S.ayudo}>{window.ritmoCartaRutina(c.ayudo, t, lang)}</div>
          <div style={S.hechas}>{tn(c.total === 1 ? 'ritmo.carta.hechas.una' : 'ritmo.carta.hechas', { h: c.hechas, t: c.total })}</div>
        </div>
        <div style={premiumCartaStyles.barras} aria-hidden="true">
          {c.barras.map((v, i) => (
            <div key={i} style={{ ...S.barra, width: 16 }}>
              <b style={{ display: 'block', width: 13, height: Math.round(6 + v * 32), borderRadius: '4px 4px 2px 2px', background: 'var(--focus)', opacity: (0.35 + v * 0.45).toFixed(2) }} />
              <span style={S.letra}>{letras[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={S.parte}>
        <div style={S.meta}>{t('ritmo.carta.semana')}</div>
        {c.cambios.map((x) => <Cambio key={x.tipo} c={x} />)}
      </div>
    </div>
  );
}

const premiumCartaStyles = {
  caja: { background: 'var(--paper-2)', border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: '14px 16px',
    margin: '0 0 14px', display: 'flex', flexDirection: 'column', gap: 10 },
  ejemplo: { ...displayItalic, fontSize: 14, color: 'var(--ink-3)' },
  barras: { display: 'flex', alignItems: 'flex-end', gap: 3 },
};

Object.assign(window, { PremiumCartaEjemplo });
