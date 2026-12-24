/* PACE · La miniventana, por fuera: el paisaje de la hora, la luz y el botón que solo sale al acercarse
   =====================================================================================================
   Ez, 24 dic. 2026, de tres propuestas: «Me gusta paisaje pero que vaya cambiando dependiendo del momento
   del día». El dibujo es el de la home (`paceEscenaDe` y la `--escena` de relieve.css.jsx), por su lado
   derecho, y la luz cruza el campo mientras avanza el bloque.

   Todo se mide con la ventana (vw y vh): Chrome recuerda el tamaño que le dio cada cual, así que tiene
   que servir igual a 84 px de alto, que era el de antes, que a 400.

   Esta hoja entra en la miniventana y no en la pestaña. NI UN BACKTICK DENTRO DEL TEMPLATE LITERAL. */

/* El color de la luz a cada hora: pasa de uno a otro poco a poco. De la miel a la terracota, sin azules ni
   rosas, que no son de la paleta: de noche, la luz de un farol; que es de noche lo dice el dibujo. */
const PACE_MINI_LUCES = [
  [0, '#BC8A5A'], [5.5, '#BC8A5A'], [7.5, '#EBC59C'], [10, '#EFC47C'], [13, '#EDBB52'], [15.5, '#EDB458'],
  [18.5, '#D9774A'], [20, '#CB7450'], [21.5, '#BC8A5A'], [24, '#BC8A5A'],
];
function paceMiniLuz(fecha) {
  const h = fecha.getHours() + fecha.getMinutes() / 60;
  let i = 1;
  while (i < PACE_MINI_LUCES.length - 1 && h >= PACE_MINI_LUCES[i][0]) i++;
  const [h0, c0] = PACE_MINI_LUCES[i - 1], [h1, c1] = PACE_MINI_LUCES[i];
  const k = Math.round(100 * (h - h0) / (h1 - h0));
  return 'color-mix(in oklab, ' + c0 + ', ' + c1 + ' ' + k + '%)';
}

const PACE_MINI_CSS = `
.mini {
  --alto-lam: min(136vh, 47vw);
  --baja: .11;
  --fuerza: 58%;
  position: relative; height: 100%; overflow: hidden; box-sizing: border-box;
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 0 14px 2px 18px; background: var(--paper); color: var(--ink); font-family: var(--font-ui);
}
[data-palette="oscuro"] .mini { --fuerza: 44%; }
.mini[data-parada] { --fuerza: 24%; }
.mini[data-fin] { --fuerza: 40%; }

/* La luz, detrás del dibujo */
.mini::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(circle max(112vh, 40vw) at calc(14% + var(--mini-hecho) * 74%) 78%,
    color-mix(in srgb, var(--mini-luz) var(--fuerza), transparent), transparent);
}
/* El dibujo, a la derecha y fundido antes de llegar a la hora. Sin --escena no hay nada que pintar:
   sin el respaldo, la tinta taparía la ventana entera. */
.mini::after {
  content: ''; position: absolute; inset: 0; pointer-events: none; opacity: .78;
  background: linear-gradient(90deg, transparent 44%, var(--tinta-paisaje) 74%);
  -webkit-mask: var(--escena, linear-gradient(transparent, transparent)) right 2px bottom calc(var(--alto-lam) * var(--baja) * -1) / auto var(--alto-lam) no-repeat;
  mask: var(--escena, linear-gradient(transparent, transparent)) right 2px bottom calc(var(--alto-lam) * var(--baja) * -1) / auto var(--alto-lam) no-repeat;
  transition: opacity 400ms var(--ease);
}
[data-palette="oscuro"] .mini::after { opacity: .5; }
.mini[data-parada]::after, .mini[data-frase]::after { opacity: .26; }

.mini-texto {
  position: relative; z-index: 1; min-width: 0; padding: 0; border: 0; background: none; color: inherit;
  display: flex; flex-direction: column; align-items: flex-start; gap: 4px; text-align: left; font-family: inherit;
}
button.mini-texto { cursor: pointer; }
.mini-hora {
  font-family: var(--font-display); font-style: italic; font-weight: 500; line-height: 1; white-space: nowrap;
  font-size: clamp(32px, min(43vh, 15vw), 120px); font-variant-numeric: lining-nums tabular-nums;
}
.mini[data-frase] .mini-hora { font-size: clamp(21px, min(25vh, 8.4vw), 60px); }
.mini[data-fin] .mini-hora { color: var(--breathe-deep); }
.mini-sub { font-size: 12px; line-height: 1.25; color: var(--ink-3); white-space: nowrap; }

.mini-boton {
  position: relative; z-index: 1; flex-shrink: 0; border: 0; border-radius: 999px; padding: 6px 15px 7px; cursor: pointer;
  font-family: var(--font-display); font-style: italic; font-weight: 500; font-size: 16px; line-height: 1.2;
}
.mini-seguir { background: var(--focus-cta); color: var(--paper); }
.mini-volver { background: var(--breathe-deep); color: var(--paper); }
/* «Pausar» aparece al acercar el ratón o al llegar con el teclado; donde no hay ratón, está siempre. */
.mini-pausar {
  position: relative; z-index: 1; flex-shrink: 0; width: 38px; height: 38px; padding: 0; border-radius: 50%; cursor: pointer;
  display: grid; place-items: center; border: 1px solid var(--line); background: var(--hoja, var(--paper)); color: var(--ink-2);
  opacity: 0; transition: opacity 180ms var(--ease);
}
.mini:hover .mini-pausar, .mini-pausar:focus-visible { opacity: 1; }
@media (hover: none) { .mini-pausar { opacity: 1; } }
.mini button:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }

/* Lo que lleva hecho el bloque */
.mini > i {
  position: absolute; left: 0; bottom: 0; z-index: 1; width: 100%; height: 2px; background: var(--mini-arco);
  transform: scaleX(var(--mini-hecho)); transform-origin: left;
}
@media (prefers-reduced-motion: reduce) { .mini::after, .mini-pausar { transition: none; } }
`;

Object.assign(window, { PACE_MINI_CSS, paceMiniLuz });
