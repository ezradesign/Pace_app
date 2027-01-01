/* PACE · PrimeraPausa.jsx — LA PRIMERA PAUSA, NADA MÁS ENTRAR (1 ene. 2027, prueba)
   ================================================================================
   Medido en la 0.235.0: seis toques y 45 minutos hasta hacer la primera pausa. Quien entraba veía una
   visita de tres carteles sobre la home y un reloj, y lo que hace distinta a PACE llegaba a la hora de
   comer, si seguía ahí. Ahora, al cerrar la bienvenida, una sola tarjeta ofrece una pausa de verdad,
   corta, con su figura: «Probarla ahora» la abre y «Empezar mi jornada» arranca el día.

   La visita guiada de Ez (1C del 27 oct., tres paradas desde el 26 nov.) no se ha ido: sigue entera en
   Ajustes › «Visita guiada». Lo que cambia es que ya no sale sola.

   El ejercicio es juntar los omóplatos, de Recolocar la postura: sentado, sin nada, gratis. Dura 40 s, por
   encima del medio minuto que PACE pide para contar (con uno de 20 s, la primera pantalla de cierre de
   alguien nuevo era «Sesión sin contar»). Corre como los ejercicios sueltos (state-ritmo.hacerla.jsx): suma sus segundos y nada más, así
   que ni gasta la primera pausa de la jornada ni adelanta la tarjeta de PACE completo ni los 14 días.

   Se abre con `pace:primera-pausa` (Onboarding.jsx). No guarda nada. */

const { useState: useStatePP, useEffect: useEffectPP } = React;
const PACE_PRIMERA = ['extra.posture.set', 1];

/* «Empezar mi jornada» si hoy hay día preparado; si no (un fin de semana), «Empezar foco», que es lo que hace. */
function primeraEmpezarTexto(t) {
  const dia = typeof ritmoHabitual === 'function' && ritmoHabitual(getState());
  return t(dia ? 'primera.empezar' : 'focus.start');
}

function PrimeraPausa() {
  const { t, lang } = useT();
  const [abierta, setAbierta] = useStatePP(false);
  useEffectPP(() => {
    const abrir = () => setAbierta(true);
    window.addEventListener('pace:primera-pausa', abrir);
    return () => window.removeEventListener('pace:primera-pausa', abrir);
  }, []);
  if (!abierta) return null;
  const e = typeof hacerlaDe === 'function' ? hacerlaDe(PACE_PRIMERA) : null;
  if (!e) return null;
  const cerrar = () => setAbierta(false);
  const clave = e.rutina + '.s' + e.paso + '.name';
  const nombre = lang === 'en' && t(clave) !== clave ? t(clave) : e.step.name;
  const probar = () => { cerrar(); window.dispatchEvent(new CustomEvent('pace:hacerla', { detail: { routine: Object.assign(hacerlaRutina(e), { primera: true }), kind: e.modulo } })); };
  const empezar = () => { cerrar(); window.dispatchEvent(new CustomEvent('pace:ritmo-seguir')); };
  const movil = window.matchMedia && window.matchMedia('(max-width: 640px)').matches;
  return (
    <Modal open onClose={cerrar} maxWidth={620} title={t('primera.titulo')} subtitle={t('primera.sub')}>
      <BreakPlato color={BREAK_COLOR[e.modulo]} glifo={{ nodo: <ExerciseGlyph id={e.step.name} size={movil ? 96 : 128} />, modulo: false }}
        motivo={t('primera.motivo')} nombre={nombre}
        ctx={<><b>{hacerlaSegundos(e)}</b><u>{t('bloques.hoja.s')}</u><em>{t(e.modulo === 'extra' ? 'break.stretch.label' : 'break.move.label')}</em></>}
        datos={{ 'data-pace-primera': '', 'data-grande': '' }} />
      <div className="pace-break-acciones" style={{ marginTop: 18 }}>
        <button type="button" data-pace-primera-probar className="pace-break-pildora pace-break-llena" style={{ '--cd': letraDe(BREAK_COLOR[e.modulo]) }} onClick={probar}>{t('primera.probar')}</button>
        <button type="button" data-pace-primera-empezar className="pace-break-pildora pace-break-tonal" onClick={empezar}>{primeraEmpezarTexto(t)}</button>
      </div>
    </Modal>
  );
}

Object.assign(window, { PrimeraPausa, primeraEmpezarTexto });
