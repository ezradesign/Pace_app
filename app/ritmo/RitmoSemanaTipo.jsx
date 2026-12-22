/* PACE · A tu ritmo · «¿CÓMO ES TU SEMANA?»
   =======================================
   El editor de la semana tipo (state-ritmo.support.jsx): siete días que se tocan para
   pasar de jornada a media y a libre, y las horas una vez, dentro de la frase como en
   la pregunta del día. Lo usan dos sitios con la misma cara (maqueta R2-bienvenida,
   elegida por Ez el 7 de octubre de 2026):

     · la bienvenida, como su segundo paso (Onboarding.jsx);
     · la hoja «Tu semana» de Ajustes, para quien instaló antes y nunca vio la bienvenida
       nueva. La hoja la monta RitmoSemanaRaiz una vez en main.jsx y se abre con un
       evento de ventana, como la del calendario.

   El editor no guarda: trabaja sobre un borrador (`dias` y las horas tocadas) y quien lo
   usa decide cuándo (ritmoGuardarSemana). Así abrir la bienvenida no escribe nada. */

const { useState: useStateRST, useEffect: useEffectRST } = React;

/* El dibujo de un tipo de día: lleno, medio o vacío (punteado). */
function RitmoSemanaGlifo({ tipo, alto }) {
  const base = { ...ritmoSemanaStyles.glifo, height: alto || 30 };
  if (tipo === 'jornada') return <span aria-hidden="true" style={{ ...base, background: 'var(--focus-cta)' }} />;
  if (tipo === 'media') return (
    <span aria-hidden="true" style={{ ...base, background: 'var(--paper-3)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden' }}>
      <span style={{ height: '50%', background: 'var(--focus-cta)' }} />
    </span>
  );
  return <span aria-hidden="true" style={{ ...base, border: '1.5px dotted var(--line-2)', boxSizing: 'border-box' }} />;
}

/* dias: los siete tipos, lunes primero · onDias(nuevos) · horario: el normalizado con el
   borrador aplicado · onHora(campo, minutos). Devuelve UN solo elemento: dentro de la
   bienvenida cuenta como un hijo del reveal escalonado, que tiene retrasos para ocho. */
function RitmoSemanaEditor({ dias, onDias, horario, onHora }) {
  const { t } = useT();
  const letras = String(t('stats.month.days.short')).split(',');
  const huecos = ritmoHuecos(horario, onHora);
  const nombre = (tipo) => <b style={ritmoSemanaStyles.nombre}>{t('ritmo.st.tipo.' + tipo)}</b>;
  return (
    <div data-pace-semana-editor style={ritmoSemanaStyles.editor}>
      <div style={ritmoSemanaStyles.dias}>
        {dias.map((tipo, i) => (
          <button key={i} type="button" data-pace-semana-dia={i + 1} data-pace-semana-tipo={tipo || ''}
            aria-label={t('ritmo.st.aria').replace('{dia}', ritmoNombreDia(i + 1, t)).replace('{tipo}', t('ritmo.st.tipo.' + (tipo || 'libre')))}
            onClick={() => onDias(dias.map((d, j) => (j === i ? ritmoTipoSiguiente(d) : d)))}
            style={{ ...ritmoSemanaStyles.dia, ...(tipo === 'libre' ? ritmoSemanaStyles.diaLibre : null) }}>
            <span style={{ ...ritmoSemanaStyles.letra, color: tipo === 'libre' ? 'var(--ink-3)' : 'var(--ink)' }}>{letras[i]}</span>
            <RitmoSemanaGlifo tipo={tipo} />
          </button>
        ))}
      </div>
      <p style={ritmoSemanaStyles.toca}>{t('ritmo.st.toca')}</p>
      <div style={ritmoSemanaStyles.leyenda}>
        <div style={ritmoSemanaStyles.fila}>
          <RitmoSemanaGlifo tipo="jornada" alto={18} />
          <span style={ritmoSemanaStyles.frase}><RitmoFrase plantilla={t(horario.sinComida ? 'ritmo.st.jornada.sin' : 'ritmo.st.jornada')} huecos={{ ...huecos, nombre: nombre('jornada') }} /></span>
        </div>
        <div style={ritmoSemanaStyles.fila}>
          <RitmoSemanaGlifo tipo="media" alto={18} />
          <span style={ritmoSemanaStyles.frase}><RitmoFrase plantilla={t('ritmo.st.media')} huecos={{ ...huecos, nombre: nombre('media') }} /></span>
        </div>
        <div style={ritmoSemanaStyles.fila}>
          <RitmoSemanaGlifo tipo="libre" alto={18} />
          <span style={ritmoSemanaStyles.frase}><RitmoFrase plantilla={t('ritmo.st.libre')} huecos={{ nombre: nombre('libre') }} /></span>
        </div>
      </div>
    </div>
  );
}

/* El borrador que comparten la bienvenida y la hoja: los días y las horas tocadas. */
/* `inicial` ({ dias, horas }) es un borrador que ya se estaba escribiendo: la bienvenida lo
   guarda al ir «← Atrás», porque el paso se desmonta y, sin él, volver lo borraba. */
function useRitmoSemanaBorrador(state, inicial) {
  const R = ritmoDe(state);
  const [dias, setDias] = useStateRST(() => (inicial ? inicial.dias.slice()
    : R.semanaTipo ? R.semanaTipo.map((d) => d || 'libre') : RITMO_SEMANA_DEFECTO.slice()));
  const [horas, setHoras] = useStateRST(() => (inicial ? { ...inicial.horas } : {}));
  const crudo = state && state.ritmo ? state.ritmo.horario : null;
  return {
    dias, setDias, horas,
    horario: ritmoHorarioCon(R.horario, horas, crudo),
    /* Una hora que cruza la otra de su tramo la lleva detrás, como al guardar en el sitio
       (ritmoTramoCon): el borrador apunta las dos y «Guardar» escribe las dos. */
    onHora: (campo, v) => setHoras((h) => ({ ...h, ...ritmoTramoCon(ritmoHorarioCon(R.horario, h, crudo), campo, v) })),
  };
}

function ritmoSemanaAbrir() {
  window.dispatchEvent(new CustomEvent('pace:ritmo-semana'));
}

/* La hoja de Ajustes. Mira si está abierta ANTES de leer el estado. */
function RitmoSemanaRaiz() {
  const [abierta, setAbierta] = useStateRST(false);
  useEffectRST(() => {
    const abrir = () => setAbierta(true);
    window.addEventListener('pace:ritmo-semana', abrir);
    return () => window.removeEventListener('pace:ritmo-semana', abrir);
  }, []);
  if (!abierta) return null;
  return <RitmoSemanaHoja onClose={() => setAbierta(false)} />;
}

/* EL AVISO A TU HORA DE ENTRADA (Ez, 1A del 15 nov. 2026): una línea con su interruptor debajo de
   las horas que lo deciden, solo en la app del móvil (en la web no puede avisar con PACE cerrado).
   Apagado de fábrica; se guarda con «Guardar mi semana», y lo pone ui/nativo.entrada.js.
   SIN PERMISO DE AVISOS, LO DICE (novena pasada externa, nº 8): debajo, la nota de la fila de avisos
   de Ajustes, con sus palabras («Los avisos de PACE están desactivados en los ajustes de Android»),
   que es donde se activa: ni el complemento ni Ajustes tienen cómo abrir esa pantalla. */
/* EN LA WEB DEL ORDENADOR, EN ESE SITIO, EL AVISO QUE SALTA SOLO (`clave="recordar"`; Ez, 22 dic. 2026):
   va con las horas porque solo avisa dentro de ellas (ui/recordar.web.js). */
function RitmoSemanaAviso({ on, onChange, nota, clave }) {
  const { t } = useT();
  const k = 'ritmo.st.' + (clave || 'aviso');
  return (
    <div data-pace-semana-aviso style={ritmoSemanaStyles.aviso}>
      <span style={ritmoSemanaStyles.avisoFrase}><b style={ritmoSemanaStyles.nombre}>{t(k + '.verbo')}</b> {t(k + '.resto')}</span>
      <button type="button" role="switch" aria-checked={on ? 'true' : 'false'} className="pace-aj-sw"
        aria-label={t(k + '.verbo') + ' ' + t(k + '.resto')} onClick={() => onChange(!on)} />
      {nota && <div className="pace-aj-nota" data-pace-semana-aviso-nota style={ritmoSemanaStyles.avisoNota}>{nota}</div>}
    </div>
  );
}

/* El de la web, para la hoja y para la bienvenida: encenderlo pide el permiso del navegador dentro del
   toque y, con él, enseña una muestra. `inicial` es lo que la bienvenida guarda al ir «← Atrás». */
function useRitmoRecordar(state, inicial) {
  const puede = typeof paceRecordarPuede === 'function' && paceRecordarPuede();
  const [quiere, setQuiere] = useStateRST(() => (typeof inicial === 'boolean' ? inicial : !!(state && state.ritmo && state.ritmo.recordar === true)));
  const [permiso, setPermiso] = useStateRST(() => (puede ? Notification.permission : 'denied'));
  const on = quiere && permiso !== 'denied';
  return {
    puede, quiere, on, bloqueado: quiere && permiso === 'denied',
    cambiar: () => {
      setQuiere(!on);
      if (on) return;
      if (permiso === 'granted') { recordarMuestra(); return; }
      if (permiso === 'denied') return;
      try {
        Promise.resolve(Notification.requestPermission()).then(() => {
          setPermiso(Notification.permission);
          if (Notification.permission === 'granted') recordarMuestra();
        }, () => {});
      } catch (e) {}
    },
    guardar: () => { if (puede) ritmoGuardar(() => ({ recordar: quiere })); },
  };
}
function RitmoSemanaRecordar({ rec }) {
  const { t } = useT();
  if (!rec.puede) return null;
  return <RitmoSemanaAviso clave="recordar" on={rec.on} onChange={rec.cambiar}
    nota={rec.bloqueado ? t('settings.notify.blocked.' + paceNavegador()) : null} />;
}

function RitmoSemanaHoja({ onClose }) {
  const { t } = useT();
  const [state] = usePace();
  const b = useRitmoSemanaBorrador(state);
  const movil = typeof paceEsNativo === 'function' && paceEsNativo();
  const [aviso, setAviso] = useStateRST(() => !!(state && state.ritmo && state.ritmo.avisoEntrada === true));
  /* EL PERMISO, COMO EN LA FILA DE AVISOS DE AJUSTES (TweaksPanel.jsx): encender el interruptor lo pide
     aquí, dentro del toque (la hoja se cierra al guardar, y la respuesta llegaría con nadie mirando); si
     queda negado, el interruptor se ve apagado y la nota lo dice. Se guarda lo que quieres, como
     `notifyFocusEnd`: en cuanto el permiso llegue, avisa. Al volver de los ajustes del móvil,
     `pace:avisos-nativo` trae el permiso nuevo. */
  const [permiso, setPermiso] = useStateRST(() => (movil ? paceNativoAvisoPermiso() : 'granted'));
  useEffectRST(() => {
    if (!movil) return undefined;
    const mirar = () => setPermiso(paceNativoAvisoPermiso());
    window.addEventListener('pace:avisos-nativo', mirar);
    return () => window.removeEventListener('pace:avisos-nativo', mirar);
  }, [movil]);
  const bloqueado = movil && permiso === 'denied';
  const ponerAviso = (v) => {
    setAviso(v);
    if (!v || permiso === 'granted' || permiso === 'denied') return;
    try { Promise.resolve(paceNativoAvisoPedir()).then(() => setPermiso(paceNativoAvisoPermiso()), () => {}); } catch (e) {}
  };
  const rec = useRitmoRecordar(state);
  const guardar = (tipo) => {
    ritmoGuardarSemana(tipo, b.horas);
    rec.guardar();
    if (movil) {
      ritmoGuardar(() => ({ avisoEntrada: aviso }));
      /* Si aún no se ha contestado, encenderlo pide el permiso dentro de este toque; negado, no se vuelve
         a pedir (Android enseñaría otra vez su ventana). Sin semana no hay aviso. */
      try { if (aviso && tipo && !bloqueado) paceEntradaEncender(); else paceEntradaPoner(); } catch (e) {}
    }
    onClose();
  };
  return (
    <Modal open onClose={onClose} maxWidth={460} tagLabel={t('ritmo.nombre')} title={t('ritmo.st.titulo')} subtitle={t('ritmo.st.sub')}>
      <div data-pace-semana-hoja style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <RitmoSemanaEditor dias={b.dias} onDias={b.setDias} horario={b.horario} onHora={b.onHora} />
        {movil && <RitmoSemanaAviso on={aviso && !bloqueado} onChange={() => ponerAviso(!aviso)}
          nota={aviso && bloqueado ? t('settings.notify.blocked.' + pacePlataformaNativa()) : null} />}
        <RitmoSemanaRecordar rec={rec} />
        {/* Lo que el motor de la semana ha aprendido, con su «Olvidar» (RitmoCarta.jsx). */}
        {typeof RitmoAprendido === 'function' && <RitmoAprendido state={state} />}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <button type="button" data-pace-semana-guardar onClick={() => guardar(b.dias)} style={ritmoSemanaStyles.guardar}>
            <span style={ritmoSemanaStyles.pildora}>{t('ritmo.st.guardar')}</span>
          </button>
          <button type="button" data-pace-semana-saltar onClick={() => guardar(null)} style={ritmoSemanaStyles.saltar}>{t('ritmo.st.saltar')}</button>
        </div>
      </div>
    </Modal>
  );
}

const ritmoSemanaStyles = {
  editor: { width: '100%', display: 'flex', flexDirection: 'column', gap: 10 },
  dias: { display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 6 },
  dia: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between',
    height: 84, padding: '10px 0 9px', boxSizing: 'border-box', minWidth: 0,
    border: '1px solid var(--line)', borderRadius: 12, background: 'var(--paper)',
    color: 'var(--ink)', cursor: 'pointer', font: 'inherit',
  },
  diaLibre: { borderStyle: 'dashed', background: 'transparent' },
  letra: { fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: 'var(--font-ui)' },
  glifo: { width: 12, borderRadius: 6, display: 'block', flexShrink: 0, justifySelf: 'center' },
  toca: { margin: 0, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 14, color: 'var(--ink-3)', textAlign: 'center' },
  leyenda: {
    marginTop: 8, paddingTop: 14, borderTop: '1px solid var(--paper-3)',
    display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left',
  },
  fila: { display: 'grid', gridTemplateColumns: '26px minmax(0, 1fr)', gap: 10, alignItems: 'center', justifyItems: 'center' },
  frase: { justifySelf: 'start', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 16, lineHeight: 1.5, color: 'var(--ink-2)' },
  nombre: { fontWeight: 500, color: 'var(--ink)' },
  guardar: { minHeight: 44, display: 'flex', alignItems: 'center', border: 0, background: 'none', padding: 0, cursor: 'pointer' },
  pildora: {
    display: 'flex', alignItems: 'center', height: 34, padding: '0 18px', borderRadius: 17,
    background: 'var(--paper-2)', border: '1px solid rgba(62,90,58,.35)', color: 'var(--focus)',
    fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 18,
  },
  aviso: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0 12px', marginTop: -6, paddingTop: 12, borderTop: '1px solid var(--paper-3)' },
  avisoNota: { flexBasis: '100%', margin: '-2px 0 0', textAlign: 'left' },
  avisoFrase: { fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 16, lineHeight: 1.35, color: 'var(--ink-2)', textAlign: 'left' },
  saltar: { fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 14, color: 'var(--ink-3)', background: 'transparent', border: 'none', padding: '8px 10px', cursor: 'pointer' },
};

Object.assign(window, { RitmoSemanaGlifo, RitmoSemanaEditor, RitmoSemanaAviso, useRitmoSemanaBorrador, useRitmoRecordar, RitmoSemanaRecordar, ritmoSemanaAbrir, RitmoSemanaRaiz, RitmoSemanaHoja });
