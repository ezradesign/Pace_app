/* PACE · EL RELIEVE Y EL PAISAJE
   ==============================
   Tres planos en vez de uno: la mesa (--paper, con su grano), el dibujo a tinta y las hojas de papel
   que se apoyan encima (--hoja, un punto más claras, con filo de luz y sombra corta y cálida). Hasta
   aquí todo era el mismo crema con una línea de 1 px, y por eso la app se leía plana.

   SOLO PINTA. Ni una regla cambia un tamaño, un margen o una letra: el motor de la home
   (home-geometry.js) mide las mismas cajas. Las medallas de los iconos crecen con box-shadow por eso.

   CARGA LA ÚLTIMA. Los `!important` son contra estilos EN LÍNEA (chips, modal, CTA), a los que una hoja
   no gana de otra forma; por lo mismo cada uno trae su :hover.

   NI UN BACKTICK DENTRO DEL TEMPLATE LITERAL: el build aborta. */
(function () {
  if (typeof document === 'undefined' || document.getElementById('pace-relieve-css')) return;
  /* Más presente que el de las tarjetas (0,011): aquí el grano es la mesa entera, no un tinte. */
  const grano = (typeof paceGrainUrl === 'function') ? paceGrainUrl(0.018, 0.9, 220) : 'none';
  /* Las rutas de las láminas van enteras: el build las busca tal cual para meterlas en el standalone. */
  const s = document.createElement('style');
  s.id = 'pace-relieve-css';
  s.textContent = `
/* Cada lámina se nombra UNA vez: en el standalone van dentro del HTML y repetirlas lo engordaba. */
:root {
  --lam-dawn: url("app/paisaje/assets/dawn.webp");
  --lam-midday: url("app/paisaje/assets/midday.webp");
  --lam-afternoon: url("app/paisaje/assets/afternoon.webp");
  --lam-dusk: url("app/paisaje/assets/dusk.webp");
  --lam-weekend: url("app/paisaje/assets/weekend.webp");
  --lam-breath: url("app/paisaje/assets/breath.webp");
  --lam-prado-vaca: url("app/paisaje/assets/prado-vaca.webp");
  --lam-invierno: url("app/paisaje/assets/invierno.webp");
  --lam-pueblo-noche: url("app/paisaje/assets/pueblo-noche.webp");
  --lam-trigal: url("app/paisaje/assets/trigal.webp");
  --lam-vinedo: url("app/paisaje/assets/vinedo.webp");
  --lam-lago: url("app/paisaje/assets/lago.webp");
  --lam-costa: url("app/paisaje/assets/costa.webp");
  --lam-primavera: url("app/paisaje/assets/primavera.webp");
  --lam-otono: url("app/paisaje/assets/otono.webp");
  --lam-puente: url("app/paisaje/assets/puente.webp");
  --lam-sauce: url("app/paisaje/assets/sauce.webp");
  --lam-fuente: url("app/paisaje/assets/fuente.webp");
  --lam-tea: url("app/paisaje/assets/tea.webp");
}
:root {
  --hoja: #FBF8EF;
  --hoja-filo: #D9D0B9;
  --tinta-paisaje: #263121; /* --focus-2 con --ink, y fijo: si se fundiera con la paleta, repintaría la lámina en cada fotograma */
  --tinta-fuerza: .74;
  --sh-hoja: inset 0 1px 0 rgba(255, 255, 255, .8), 0 1px 1px rgba(74, 58, 32, .07), 0 6px 14px -5px rgba(74, 58, 32, .16);
  --sh-hoja-alta: inset 0 1px 0 rgba(255, 255, 255, .9), 0 2px 3px rgba(74, 58, 32, .08), 0 14px 26px -8px rgba(74, 58, 32, .24);
}
[data-palette="oscuro"] {
  --hoja: #2a251d;
  --hoja-filo: #453d30;
  --tinta-paisaje: #D9CDB2;
  --tinta-fuerza: .34;
  --sh-hoja: inset 0 1px 0 rgba(255, 244, 218, .07), 0 1px 1px rgba(0, 0, 0, .3), 0 8px 18px -6px rgba(0, 0, 0, .5);
  --sh-hoja-alta: inset 0 1px 0 rgba(255, 244, 218, .1), 0 2px 3px rgba(0, 0, 0, .3), 0 16px 28px -8px rgba(0, 0, 0, .6);
}
[data-pace-escena="manana"]   { --escena: var(--lam-dawn); --alto: 5vw; }
[data-pace-escena="mediodia"] { --escena: var(--lam-midday); --alto: 4vw; }
[data-pace-escena="tarde"]    { --escena: var(--lam-afternoon); --alto: 4vw; }
[data-pace-escena="noche"]    { --escena: var(--lam-dusk); --alto: 6vw; }
[data-pace-escena="finde"]    { --escena: var(--lam-weekend); --alto: 6vw; }
[data-pace-escena="junco"]    { --escena: var(--lam-breath); --alto: 2vw; }
[data-pace-escena="prado-vaca"] { --escena: var(--lam-prado-vaca); --alto: -6vw; }
[data-pace-escena="invierno"] { --escena: var(--lam-invierno); }
[data-pace-escena="pueblo-noche"] { --escena: var(--lam-pueblo-noche); }
[data-pace-escena="trigal"] { --escena: var(--lam-trigal); --alto: -2vw; }
[data-pace-escena="vinedo"] { --escena: var(--lam-vinedo); }
[data-pace-escena="lago"] { --escena: var(--lam-lago); --alto: -7vw; }
[data-pace-escena="costa"] { --escena: var(--lam-costa); }
[data-pace-escena="primavera"] { --escena: var(--lam-primavera); --alto: 2vw; }
[data-pace-escena="otono"] { --escena: var(--lam-otono); --alto: 4vw; }
[data-pace-escena="te"]       { --escena: var(--lam-tea); --alto: 1vw; }

/* LA MESA */
[data-pace-app-root], [data-pace-sidebar] { background-image: ${grano} !important; }
[data-pace-sidebar] { box-shadow: inset -14px 0 18px -16px rgba(74, 58, 32, .28); }

/* EL PAISAJE. La lámina va al ancho de la home, con el pie en la fila de Actividades (--pace-horizon):
   la base se funde detrás de las tarjetas y las cumbres en la bruma de arriba. La caja no sale del
   bloque del aro más de lo que ocupan las tarjetas, así que no añade
   scroll. En el móvil el aro casi llena el ancho: se ve más grande, a los lados. Con un Foco en marcha
   se recoge, como el resto de la home.
   UNA sola máscara: los fundidos van en el degradado de la tinta. Con cuatro máscaras cruzadas, sin tarjeta
   gráfica el cambio de paleta perdía un tercio de los fotogramas. */
[data-pace-escena] [data-pace-home-body] [data-pace-main-content]::before {
  --lam: 100%;
  --lam-pos: left 50% bottom 8px;
  --tinta: color-mix(in srgb, var(--tinta-paisaje) calc(var(--tinta-fuerza) * 100%), transparent);
  content: ''; position: absolute; z-index: 0; pointer-events: none;
  left: 0; right: 0; top: 0; bottom: calc(var(--pace-horizon, 0px) - 84px);
  background: linear-gradient(to top, transparent 52px, var(--tinta) 150px, var(--tinta) calc(100% - 150px), transparent);
  transition: opacity 1600ms var(--ease);
  -webkit-mask: var(--escena) var(--lam-pos) / var(--lam) auto no-repeat; mask: var(--escena) var(--lam-pos) / var(--lam) auto no-repeat;
}
[data-pace-escena] [data-pace-home-body] [data-pace-main-content]:has([data-pace-dial-running])::before { opacity: .5; }
@media ${PACE_CORTE_MOVIL} {
  :is([data-pace-escena="manana"], [data-pace-escena="mediodia"], [data-pace-escena="tarde"], [data-pace-escena="noche"], [data-pace-escena="finde"],
      [data-pace-escena="junco"], [data-pace-escena="te"]) [data-pace-home-body] [data-pace-main-content]::before { --lam: 165%; --lam-pos: left 0 bottom 40px; }
  [data-pace-escena="te"] [data-pace-home-body] [data-pace-main-content]::before { --lam-pos: right 0 bottom 40px; }
  [data-pace-activitybar-chip] > span:has(> svg) { box-shadow: 0 0 0 5px color-mix(in srgb, currentColor 15%, var(--hoja)), 0 0 0 6px color-mix(in srgb, currentColor 34%, var(--hoja)) !important; }
}
/* En el teléfono los dibujos no caben a los lados del aro: asoman por sus dos hombros. La tinta
   empieza debajo de los minutos, que se tienen que leer, y se funde en el pie. --alto sube o baja cada uno para
   que su motivo quede entre los minutos y el aro. En vertical y más ancho (una tableta) van como en el escritorio. */
@media (max-width: 600px) and (orientation: portrait) {
  [data-pace-escena][data-pace-escena] [data-pace-home-body] [data-pace-main-content]::before {
    --lam: 100%; --lam-pos: center top var(--alto, 0px);
    background: linear-gradient(transparent 38px, var(--tinta) 66px, var(--tinta) calc(var(--alto, 0px) + 40vw), transparent calc(var(--alto, 0px) + 52vw));
  }
}
[data-pace-home-body] [data-pace-main-content] > div { position: relative; }

/* EL DISCO: el aro deja de ser un alambre y es un sol de papel que tapa el paisaje. Muere en el mismo
   horizonte que el trazo. */
[data-pace-dial-fit]::before {
  content: ''; position: absolute; inset: 2.5%; border-radius: 50%; pointer-events: none;
  background: radial-gradient(circle at 50% 34%, var(--hoja) 0, var(--hoja) 38%, var(--paper) 78%);
  box-shadow: 0 10px 34px -12px rgba(74, 58, 32, .30), 0 0 0 1px color-mix(in srgb, var(--line) 60%, transparent);
  -webkit-mask-image: linear-gradient(to top, transparent calc(var(--pace-corte, 0px) - 2.5%), #000 calc(var(--pace-corte, 0px) + 13%));
  mask-image: linear-gradient(to top, transparent calc(var(--pace-corte, 0px) - 2.5%), #000 calc(var(--pace-corte, 0px) + 13%));
  -webkit-mask-clip: no-clip; mask-clip: no-clip; -webkit-mask-repeat: repeat-x; mask-repeat: repeat-x;
}
/* Las marcas de los minutos, como en un reloj de campo: sesenta rayas finas por dentro del aro. */
[data-pace-dial-pista]::before {
  content: ''; position: absolute; inset: 5.4%; border-radius: 50%;
  background: repeating-conic-gradient(from -.25deg, var(--ink-3) 0 .5deg, transparent .5deg 6deg);
  opacity: .5;
  -webkit-mask-image: radial-gradient(closest-side, transparent calc(100% - 7px), #000 calc(100% - 6px));
  mask-image: radial-gradient(closest-side, transparent calc(100% - 7px), #000 calc(100% - 6px));
}

/* EL MISMO PAISAJE, EN LA PAUSA (Ez, 27 dic. 2026): la escena de la home sigue detrás de la sesión, de la cuenta
   atrás al cierre, más clara. El centro, donde se lee y se pulsa, casi no lleva tinta: el dibujo queda a los lados.
   Se apoya en el pie; si la pantalla es más baja que él, empieza debajo del título y lo que se corta es el suelo
   (el 100 % de un dibujo más alto que su caja es negativo: de ahí el max). El z-index -1 vale porque la sesión ya
   es su propio plano: encima del papel y debajo de todo lo demás. */
[data-pace-escena] [data-pace-session-root]::before {
  --lado: color-mix(in srgb, var(--tinta-paisaje) calc(var(--tinta-fuerza) * 48%), transparent);
  --medio: color-mix(in srgb, var(--tinta-paisaje) calc(var(--tinta-fuerza) * 9%), transparent);
  content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background: linear-gradient(90deg, var(--lado) calc(50% - 440px), var(--medio) calc(50% - 300px) calc(50% + 300px), var(--lado) calc(50% + 440px));
  -webkit-mask: var(--escena) center max(100%, 76px) / 100% auto no-repeat; mask: var(--escena) center max(100%, 76px) / 100% auto no-repeat;
}
@media ${PACE_CORTE_MOVIL} {
  [data-pace-escena] [data-pace-session-root]::before { background: color-mix(in srgb, var(--tinta-paisaje) calc(var(--tinta-fuerza) * 26%), transparent); }
  /* El mando de Mueve y Estira cae justo encima del dibujo. */
  [data-pace-escena] [data-pace-session-root]:has([data-pace-v1-raiz])::before { opacity: .5; }
}
@media (prefers-contrast: more) { [data-pace-escena] [data-pace-session-root]::before { content: none; } }

/* LAS HOJAS: las tarjetas de la home */
[data-pace-activitybar-chip] {
  background: var(--hoja) !important; border-color: var(--hoja-filo) !important; box-shadow: var(--sh-hoja) !important;
}
[data-pace-activitybar-chip]:hover { box-shadow: var(--sh-hoja-alta) !important; }
[data-pace-activitybar-chip] > span:has(> svg) {
  border-radius: 99px; /* y no 50 %: runner-circulo reconoce el círculo de la sesión por su 50 % */
  background: color-mix(in srgb, currentColor 15%, var(--hoja));
  box-shadow: 0 0 0 8px color-mix(in srgb, currentColor 15%, var(--hoja)), 0 0 0 9px color-mix(in srgb, currentColor 34%, var(--hoja));
}
.pace-rt-tarjeta, .pace-rt-panel { background: var(--hoja); border-color: var(--hoja-filo); box-shadow: var(--sh-hoja); }
.pace-rt-loseta, .pace-rt-chip { background: color-mix(in srgb, var(--paper-2) 62%, var(--hoja)) !important; border-color: transparent !important; }
.pace-rt-nodo, .pace-rt-comida-nodo { background: var(--hoja); }

/* EL BOTÓN que empieza: con cuerpo, como un sello de lacre verde */
[data-pace-cta][style*="focus-cta"] {
  background: linear-gradient(color-mix(in srgb, var(--focus) 88%, #fff), var(--focus)) var(--focus-cta) !important;
  border-color: var(--focus-2) !important; color: #FBF8EF !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 1px 2px rgba(42, 62, 39, .3), 0 8px 16px -6px rgba(42, 62, 39, .5) !important;
}
[data-pace-cta][style*="focus-cta"]:hover { filter: brightness(1.08); }
[data-palette="oscuro"] [data-pace-cta][style*="focus-cta"] {
  background: linear-gradient(#93B085, #7F9E72) var(--focus-cta) !important; color: #1d1a14 !important; border-color: #6d8a61 !important;
}

/* LOS DIÁLOGOS: velo cálido y sin desenfoque. Con blur, cada fotograma repinta toda la home de detrás:
   sin tarjeta gráfica, un filtro de la biblioteca tardaba más de 300 ms en cambiar de color. */
[data-pace-modal-backdrop] { background: rgba(56, 42, 24, .5) !important; backdrop-filter: none !important; }
[data-palette="oscuro"] [data-pace-modal-backdrop] { background: rgba(8, 6, 3, .58) !important; }
[data-pace-modal-card] { background-image: ${grano} !important; box-shadow: 0 2px 6px rgba(56, 42, 24, .12), 0 30px 70px -18px rgba(56, 42, 24, .5) !important; }

/* z-index: la lámina de la cabecera de una biblioteca se pintaba encima de la × y no se veía. */
[data-pace-modal-close] { z-index: 2; background: var(--hoja) !important; border-radius: 50% !important; box-shadow: 0 0 0 1px var(--hoja-filo); }

/* ESTADÍSTICAS: las cuatro cifras son hojas, y un día en blanco enseña el paisaje en vez de un hueco */
[data-pace-stats-tarjeta] { background-color: var(--hoja) !important; box-shadow: var(--sh-hoja); }
[data-pace-escena] [data-pace-hoy-view="libre"]:has([data-pace-hoy-vacio])::after {
  content: ""; display: block; height: 200px; margin-top: 6px; pointer-events: none;
  background: var(--tinta-paisaje); opacity: calc(var(--tinta-fuerza) * .8);
  -webkit-mask: var(--escena) no-repeat 50% 72% / 100% auto, linear-gradient(transparent, #000 34%, #000 74%, transparent), linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  mask: var(--escena) no-repeat 50% 72% / 100% auto, linear-gradient(transparent, #000 34%, #000 74%, transparent), linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  -webkit-mask-composite: source-in; mask-composite: intersect;
}

/* LOGROS: cada sello en su hoja; los que faltan, con el dibujo más visible */
[data-pace-ach] { background: color-mix(in srgb, var(--hoja) 55%, transparent) !important; }
[data-pace-ach][style*="solid"] { background: var(--hoja) !important; box-shadow: var(--sh-hoja); }
[data-pace-ach-sello][style*="0.55"] { color: var(--ink) !important; }

/* Hidrátate: la fuente y la higuera flanquean el contador de vasos. */
[data-pace-hidr-progreso] { position: relative; isolation: isolate; }
[data-pace-hidr-progreso]::before {
  content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background: var(--tinta-paisaje); opacity: calc(var(--tinta-fuerza) * .78);
  -webkit-mask: var(--lam-fuente) center 64% / 100% auto no-repeat, linear-gradient(90deg, black 18%, transparent 34% 66%, black 82%), linear-gradient(transparent, black 22%, black 70%, transparent);
  mask: var(--lam-fuente) center 64% / 100% auto no-repeat, linear-gradient(90deg, black 18%, transparent 34% 66%, black 82%), linear-gradient(transparent, black 22%, black 70%, transparent);
  -webkit-mask-composite: source-in; mask-composite: intersect;
}

/* LAS BIBLIOTECAS: cada una con su lámina en la cabecera y los dibujos del cuerpo por fin a tinta */
.pace-lib-main { position: relative; }
.pace-lib[data-tone*="breathe"] { --lamina: var(--lam-breath); --lam-y: 46%; }
.pace-lib[data-tone*="extra"]   { --lamina: var(--lam-sauce); --lam-y: 53%; }
.pace-lib[data-tone*="move"]    { --lamina: var(--lam-puente); --lam-y: 72%; }
@media ${PACE_CORTE_MOVIL} {
  /* En el teléfono, a la derecha del título y más clara: por encima pasan la × y «Tus rutinas», que baja lo justo para
     no tocarla. */
  .pace-lib-hd { position: relative; z-index: 0; }
  .pace-lib-hd::before {
    content: ''; position: absolute; z-index: -1; top: -14px; right: -8px; width: 66%; height: 82px; pointer-events: none;
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--tinta-paisaje) calc(var(--tinta-fuerza) * 34%), transparent) 45%);
    -webkit-mask: var(--lamina) center var(--lam-y) / 100% auto no-repeat, linear-gradient(transparent, #000 26%, #000 62%, transparent);
    mask: var(--lamina) center var(--lam-y) / 100% auto no-repeat, linear-gradient(transparent, #000 26%, #000 62%, transparent);
    -webkit-mask-composite: source-in; mask-composite: intersect;
  }
  .pace-lib-link { position: relative; top: 5px; }
}
/* El contorno va en la sombra: el borde izquierdo es del color de módulo (library.css.jsx). */
.pace-lib-card { background: var(--hoja); box-shadow: 0 0 0 1px var(--hoja-filo), var(--sh-hoja); }
/* Los dibujos del cuerpo son trazo muy fino: el drop-shadow de medio píxel les da el grosor de la pluma. */
.pace-lib-cap { color: color-mix(in oklab, var(--tone-deep) 55%, var(--ink)); filter: drop-shadow(0 0 .45px currentColor); }
.pace-lib-chip:not([aria-pressed="true"]) { background: var(--hoja); border-color: var(--hoja-filo); }
@media ${PACE_CORTE_ESC} {
  .pace-lib-card:not([data-locked="1"]):hover { box-shadow: 0 0 0 1px var(--hoja-filo), var(--sh-hoja-alta); }
  .pace-lib-main::before {
    content: ''; position: absolute; top: -22px; right: -24px; width: 62%; height: 132px; pointer-events: none;
    background: var(--tinta-paisaje); opacity: calc(var(--tinta-fuerza) * .82);
    -webkit-mask-image: var(--lamina), linear-gradient(to right, transparent, #000 34%), linear-gradient(to top, transparent, #000 40%);
    mask-image: var(--lamina), linear-gradient(to right, transparent, #000 34%), linear-gradient(to top, transparent, #000 40%);
    -webkit-mask-size: 100% auto, 100% 100%, 100% 100%; mask-size: 100% auto, 100% 100%, 100% 100%;
    -webkit-mask-position: 0 var(--lam-y), 0 0, 0 0; mask-position: 0 var(--lam-y), 0 0, 0 0;
    -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
    -webkit-mask-composite: source-in; mask-composite: intersect;
  }
}
`;
  document.head.appendChild(s);
})();
