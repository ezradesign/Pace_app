/* PACE · Foco · Cuerpo
   Copyright © 2026 ezradesign
   Licensed under the Elastic License 2.0 — see LICENSE

   _responsive.atmosfera.js — LOS DEGRADADOS Y LAS MÁSCARAS DE LA HOME.
   Compone, como cadenas, la luz que pasa detrás del paisaje y las dos nieblas en que se disuelve el
   anillo; las hojas de `_responsive.js` y `_responsive.sol.js` las interpolan. Aquí no hay ni una regla
   CSS. Publica un solo objeto, `window.paceAtmosfera`.

   ORDEN DE CARGA: después de `_responsive.luz.js` (el color) y antes de `_responsive.sol.js` y
   `_responsive.js`, que lo desestructuran al cargar: si se invierte, la hoja lleva `undefined`. */

(function paceAtmosferaCss() {
  if (typeof document === 'undefined') return;
  if (window.paceAtmosfera) return;

  const { puedeMezclar, grano, LUZ, NUCLEO } = window.paceAtmosferaLuz || {};
  /* Longitudes en unidades de D, el diámetro del aro. */
  const dd = (f) => 'calc(var(--pace-dial-d) * ' + f + ')';

  /* ------------------------------------------------------------------
     LA LUZ DETRÁS DEL DIBUJO (opción A de Ez, 23 dic. 2026). Una sola capa ancha que se pinta DEBAJO de
     la tinta del paisaje. La corona que abrazaba el aro se leía como un neón pegado encima del grabado,
     tapaba el dibujo y manchaba las tarjetas.

     La caja sube LUZ_ARRIBA por encima del aro y acaba EN EL HORIZONTE: por debajo no hay caja, así que
     ni mancha las tarjetas ni añade scroll. Quien decide dónde muere la luz es siempre un degradado
     dentro de la caja, nunca su borde. */
  const LUZ_ANCHO = 2.3;    /* ancho de la caja; en el móvil asoma por los lados y lo recorta home-stack */
  const LUZ_ARRIBA = 0.42;  /* de la caja, por encima del aro */
  const LUZ_RADIO = 1.12;   /* donde la radial llega a cero, desde el centro del aro */
  const LUZ_PIE = 0.34;     /* lo que tarda en apagarse antes del horizonte */
  /* [% del radio, fuerza]. Por dentro del 40 % la tapa el disco del aro. */
  const CAIDA = [[40, 1], [54, 0.72], [70, 0.36], [86, 0.11], [100, 0]];
  /* EL TECHO [distancia al borde superior de la caja en D, fuerza]: se apaga con curva hacia la fila de
     minutos y muere antes de la barra de arriba, donde home-body recorta. */
  const TECHO = [[0.24, 0], [0.32, 0.08], [0.40, 0.38], [0.50, 0.80], [0.62, 1]];

  const radial = (tono) => 'radial-gradient(circle ' + dd(LUZ_RADIO) + ' at 50% ' + dd((LUZ_ARRIBA + 0.5).toFixed(3)) + ', '
    + CAIDA.map(function (p) { return tono(p[1]) + ' ' + p[0] + '%'; }).join(', ') + ')';
  const luzFondo = radial(function (f) {
    if (f === 0) return 'transparent';
    if (f === 1) return 'var(--pace-luz)';
    return puedeMezclar ? 'color-mix(in srgb, var(--pace-luz) ' + Math.round(f * 100) + '%, transparent)'
      : (f > 0.5 ? 'var(--pace-luz)' : 'transparent');
  });
  /* Las tres máscaras se cruzan. La radial es para el GRANO, que evita las bandas del degradado: sin ella
     quedaría un rectángulo de ruido donde la luz ya se ha apagado. */
  const luzMascaras = radial(function (f) { return f === 0 ? 'transparent' : '#000'; }) + ', '
    + 'linear-gradient(180deg, ' + TECHO.map(function (p) {
        return 'rgb(0 0 0 / ' + p[1] + ') ' + dd(p[0]);
      }).join(', ') + '), '
    + 'linear-gradient(0deg, transparent 0px, #000 ' + dd(LUZ_PIE) + ')';

  /* DOS NIEBLAS, HOY DEL MISMO LARGO. De s184 a v0.154.0 el arco llevaba una
     corta (0,035): nace en el horizonte y con la larga tardaba ~2,2 min en
     verse. Pero se leía cortado al llegar a la tarjeta («hace como un corte
     brusco», Ez, 10 oct.), y desde v0.148.3 la señal es la BOLA, que va fuera
     de esta niebla. Ez eligió que el recorrido se funda como la escala (la B,
     con fotos al minuto 1 y al 5). Siguen siendo dos constantes porque son dos
     decisiones: la de la pista no tiene por qué seguir a la del arco. */
  const NIEBLA_PISTA = 0.14;   /* la escala se disuelve */
  const NIEBLA_ARCO  = 0.14;   /* y el recorrido entra en el horizonte con ella */
  /* CON CURVA, NO LINEAL: la recta cae uniforme y pierde el tramo útil antes.
     Así se mantiene el 94 % de presencia en tres cuartas partes del recorrido.
     Pares [fracción del recorrido desde el horizonte hacia arriba, alfa]. */
  const CURVA_NIEBLA = [[1, 1], [0.72, 0.94], [0.46, 0.74], [0.26, 0.44], [0.12, 0.18], [0, 0]];
  /* EL HORIZONTE DEL ANILLO ES NIEBLA, NO FILO: con un corte seco los cabos se leían amputados. El
     degradado llega a cero JUSTO en el corte, no depende de la sesión y no deja nada por debajo. */
  const nieblaCon = (largo) => 'linear-gradient(180deg, #000 0px, '
    + CURVA_NIEBLA.map(function (p) {
        return 'rgb(0 0 0 / ' + p[1] + ') calc(100% - var(--pace-corte) - '
          + dd((largo * p[0]).toFixed(4)) + ')';
      }).join(', ') + ')';
  /* La del ANILLO es la del arco: es la capa que envuelve arco y punto guia.
     La de la PISTA se aplica ADEMAS a su propia capa, anidada dentro, asi que
     las mascaras se multiplican -- y como la corta ya vale 1 muy pronto, lo que
     la pista experimenta es practicamente la larga. */
  const horizonte = nieblaCon(NIEBLA_ARCO);
  const horizontePista = nieblaCon(NIEBLA_PISTA);

  window.paceAtmosfera = {
    LUZ, NUCLEO, grano, horizonte, horizontePista,
    LUZ_ANCHO, LUZ_ARRIBA, luzFondo, luzMascaras,
  };
})();
