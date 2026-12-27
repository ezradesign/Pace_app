/* PACE · Foco · Cuerpo
   Copyright © 2026 ezradesign
   Licensed under the Elastic License 2.0 — see LICENSE

   EL SOBRE: LOS 14 DÍAS QUE HAN EMPEZADO SIN PAUSA (Ez, 26 dic. 2026)
   ==================================================================
   A quien hace una pausa se lo dice la tarjeta del final (ui/PremiumTrasPausa.jsx). A quien a los
   tres días no ha hecho ninguna le empiezan solos (`pacePruebaV1Mirar`, state-paso-v1.js, con
   `sola: true`) y se lo dice el sobre: cerrado hasta que lo lee, y ahí se queda mientras duran. No
   salta nada encima de su Foco. Leído usa `avisado`, la misma marca que la hoja del día de v1. */

if (typeof paceSobreApuntar === 'function') {
  paceSobreApuntar({ clave: 'prueba', de: (s, t, tn, lang) => {
    const r = window.pacePasoV1Leer ? window.pacePasoV1Leer() : null;
    if (!r || r.sola !== true || !window.pacePruebaV1Hasta()) return null;
    if (window.hasPremiumEntitlement && window.hasPremiumEntitlement()) return null;
    const fecha = toISODate(new Date(r.at));
    return {
      sinLeer: !r.avisado, titulo: t('premium.prueba.titulo'), fecha: fecha, tipo: t('premium.name'),
      cuando: paceFechaCorta(fecha, lang, { weekday: 'long', day: 'numeric', month: 'short' }),
      tituloHoja: t('premium.prueba.titulo'),
      lineas: [tn('premium.prueba.sola', { fecha: paceFechaCorta(toISODate(new Date(r.hasta)), lang, { day: 'numeric', month: 'long' }) })],
      leer: () => { if (window.pacePasoV1Avisado) window.pacePasoV1Avisado(); },
      abrir: () => paceAbrirPremium({}), enlace: t('premium.tras.ver'),
    };
  } });
}
