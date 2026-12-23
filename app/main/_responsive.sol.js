/* PACE · _responsive.sol.js — LA LUZ DE LA HOME, EN CSS
   =====================================================
   La luz que pasa detrás del paisaje mientras corre un bloque. `_responsive.js` la pega al final de su
   hoja. Los degradados llegan compuestos de `_responsive.atmosfera.js`, que carga antes; este archivo,
   antes que `_responsive.js`. */

(function paceResponsiveSolCss() {
  if (typeof document === 'undefined') return;
  const { LUZ, NUCLEO, grano, LUZ_ANCHO, LUZ_ARRIBA, luzFondo, luzMascaras } = window.paceAtmosfera || {};
  window.paceResponsiveSolCss = `
    /* POMODORO PARADO = NADA DE LUZ. Con un bloque vivo, una sola capa ancha DEBAJO de la tinta del
       paisaje: la ilumina en vez de taparla. El estado nunca se comunica solo con esto. */
    [data-pace-home-body] {
      --pace-luz: ${LUZ};
      --pace-nucleo: ${NUCLEO};
      /* La recogida de la pausa, resuelta en UN solo sitio: el interruptor lo
         publica FocusTimer y lo interpola la transicion de abajo; la
         profundidad la pone el papel. Con pausado=0 vale 1 (luz entera) y con
         pausado=1 vale --sun-pausa. */
      --pace-pausa: calc(1 - var(--pace-pausado, 0) * (1 - var(--sun-pausa, 0.45)));
      /* La transicion va donde CAMBIA el valor, y FocusTimer lo escribe justo
         aqui: es este nodo el que interpola y los descendientes heredan el valor
         ya animado. Solo se nombra --pace-on — transicionar tambien --pace-k
         obligaria a re-resolver la cadena de color en cada frame de cada uno de
         los 24 escalones de la hora, que es exactamente el coste que hundio a
         s157. El escalon de color salta, y no se ve. */
      transition: --pace-on 1600ms var(--ease), --pace-pausado 500ms var(--ease);
    }
    /* EL ANCLA mide lo que el aro y no se recorta. El z-index negativo la deja detrás del paisaje, que
       es el ::before de main-content con z-index 0. */
    [data-pace-sun] {
      position: absolute;
      left: 50%;
      top: 50%;
      width: var(--pace-dial-d);
      height: var(--pace-dial-d);
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: -1;
    }
    /* main-content es el contexto de apilado: sin isolation, al acabar su entrada la luz podría irse
       detrás del papel y desaparecer. */
    [data-pace-home-body] [data-pace-main-content] {
      position: relative;
      isolation: isolate;
    }
    /* Tres mandos multiplicados: --pace-on lleva el fundido de entrada y salida, --pace-i la forma de la
       intensidad dentro del bloque (sin transición) y --pace-pausa la recogida al pausar. El alto resta
       --pace-corte: la caja acaba en el horizonte, porque una caja transparente también hace scroll. */
    [data-pace-sun]::after {
      content: '';
      position: absolute;
      left: 50%;
      top: calc(var(--pace-dial-d) * -${LUZ_ARRIBA});
      width: calc(var(--pace-dial-d) * ${LUZ_ANCHO});
      height: calc(var(--pace-dial-d) * ${(LUZ_ARRIBA + 1).toFixed(2)} - var(--pace-corte, 0px));
      transform: translateX(-50%);
      pointer-events: none;
      opacity: calc(var(--pace-on, 0) * var(--pace-i, 0) * var(--pace-pausa, 1));
      background-image: ${grano}, ${luzFondo};
      -webkit-mask-image: ${luzMascaras};
      mask-image: ${luzMascaras};
      -webkit-mask-composite: source-in;
      mask-composite: intersect;
    }
  `;
})();
