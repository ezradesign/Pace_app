/* PACE · LA HOJA DEL CUADERNO: cómo se ve lo de dentro de la barra lateral
   ========================================================================
   La «D arriba» de Ez (24 dic. 2026), elegida entre ocho dibujos: el paisaje se mete detrás del logo, la
   fecha se apoya en su suelo, y debajo va lo del día sin rótulos ni cajas, con filetes que se pierden en
   las puntas. La caja de la barra, el cajón y la escala siguen en `Sidebar.hoja.jsx`.

   EL AIRE ES FIJO (--aire): si la columna no cabe, encoge entera (Sidebar.escala.jsx); si sobra sitio, se
   va al hueco de encima de las bibliotecas. Nunca cambia el ritmo con la pantalla.

   LO QUE PASA POR ENCIMA DEL DIBUJO LLEVA UN HALO DEL COLOR DEL PAPEL: el logo, su lema y la fecha. Sin él
   las rayas de la lámina se comen la letra.

   NI UN BACKTICK DENTRO DEL TEMPLATE LITERAL: el build aborta.
   ORDEN DE CARGA: después de `Sidebar.hoja.jsx`. */
(function () {
  if (typeof document === 'undefined' || document.getElementById('pace-sidebar-cuaderno-css')) return;
  const s = document.createElement('style');
  s.id = 'pace-sidebar-cuaderno-css';
  s.textContent = `
[data-pace-sidebar] { --aire: 12px; --margen: 24px; }
[data-pace-sidebar-escala] > * { position: relative; z-index: 1; }

/* EL DIBUJO. Cada elemento lleva una sola máscara: la caja, el fundido de los lados, y el <i> de dentro, la
   lámina. Arriba y abajo se funde en el degradado de la tinta. Fundir los lados con el color del papel no
   vale: tapaba la sombra del borde de la barra. */
[data-pace-sidebar-escala] > .pace-sb-lamina {
  position: absolute; z-index: 0; left: 0; right: 0; top: 0; height: 200px; pointer-events: none;
}
.pace-sb-lamina > i {
  --tinta: color-mix(in srgb, var(--tinta-paisaje) calc(var(--tinta-fuerza) * 100%), transparent);
  display: block; height: 100%;
  background: linear-gradient(to bottom, transparent 26px, var(--tinta) 96px, var(--tinta) 162px, transparent 196px);
  -webkit-mask: var(--sb-lamina) var(--sb-sitio) / var(--sb-ancho) auto no-repeat;
  mask: var(--sb-lamina) var(--sb-sitio) / var(--sb-ancho) auto no-repeat;
}
.pace-sb-lamina[data-fundido="1"] {
  -webkit-mask-image: linear-gradient(var(--sb-hacia), transparent var(--sb-desde), #000 var(--sb-hasta));
  mask-image: linear-gradient(var(--sb-hacia), transparent var(--sb-desde), #000 var(--sb-hasta));
}
.pace-sb-lamina[data-lado="derecha"] { --sb-hacia: to right; }
.pace-sb-lamina[data-lado="izquierda"] { --sb-hacia: to left; }

/* EL LOGO, encima del dibujo: el halo sigue su silueta y el lema, que es letra de 5 px, lleva detrás una
   mancha de papel. */
[data-pace-sidebar] [data-pace-sidebar-logo] {
  filter: drop-shadow(0 0 .8px var(--paper-2)) drop-shadow(0 0 1px var(--paper-2)) drop-shadow(0 0 1.5px var(--paper-2)) drop-shadow(0 0 3px var(--paper-2));
}
[data-pace-sidebar-logobar]::before {
  content: ''; position: absolute; left: 50%; bottom: 0; width: 156px; height: 13px; margin-left: -74px;
  border-radius: 8px; background: var(--paper-2); filter: blur(4px); opacity: .82;
}

/* HOY */
.pace-sb-hoy { margin-top: 106px; padding: 0 var(--margen); }
.pace-sb-fecha {
  display: flex; align-items: baseline; justify-content: center; gap: 8px; margin: 0 0 calc(var(--aire) - 3px); white-space: nowrap;
  font: italic 400 15px/1 var(--font-display); color: var(--ink-2);
  text-shadow: 0 0 1px var(--paper-2), 0 0 2px var(--paper-2), 0 0 2px var(--paper-2), 0 0 3px var(--paper-2), 0 0 4px var(--paper-2), 0 0 6px var(--paper-2), 0 0 8px var(--paper-2), 0 0 10px var(--paper-2);
}
.pace-sb-fecha b { font-weight: 500; font-size: 28px; line-height: 1; letter-spacing: -.01em; color: var(--ink); }
.pace-sb-linea {
  display: flex; align-items: center; gap: 10px; width: 100%; margin: 0; padding: 3px 0; text-align: left; text-wrap: balance;
  font: italic 400 17px/1.25 var(--font-display); color: var(--ink-2); background: none; border: 0;
}
.pace-sb-linea b, .pace-sb-otro b { font-weight: 500; color: var(--ink); }
button.pace-sb-linea { cursor: pointer; }
.pace-sb-ic { width: 17px; height: 17px; flex: none; display: inline-grid; place-items: center; }
.pace-sb-ic svg { width: 100%; height: 100%; display: block; }
.pace-sb-vacio { margin: 0 0 6px; text-align: center; text-wrap: balance; font: italic 400 16px/1.4 var(--font-display); color: var(--ink-3); }
.pace-sb-agua { position: relative; }
/* El «+» dice que la fila suma; el botón es la fila entera. Los márgenes negativos: no engorda la línea. */
.pace-sb-mas {
  flex: none; display: grid; place-items: center; width: 26px; height: 26px; margin: -3px 0 -3px auto; border-radius: 50%;
  color: var(--hydrate-deep); border: 1px solid color-mix(in srgb, var(--hydrate-deep) 45%, transparent);
}
.pace-sb-linea:hover .pace-sb-mas { background: var(--hydrate-soft); }
/* «Un vaso más. Deshacer»: la palabra es un botón aparte, colocado sobre el hueco que la frase le guarda, con
   su misma letra (parts, SidebarToday). */
.pace-sb-hueco { visibility: hidden; white-space: nowrap; }
.pace-sb-deshacer {
  position: absolute; z-index: 1; margin: 0; padding: 0; border: 0; background: none; cursor: pointer; white-space: nowrap;
  font: italic 400 17px/1.25 var(--font-display); color: var(--ink-2);
  text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px;
}

/* LAS SECCIONES CON FILETE: es suyo y no un hermano, así que una sección que no sale se lo lleva. */
.pace-sb-tramo { margin-top: var(--aire); padding: var(--aire) var(--margen) 0; }
.pace-sb-tramo::before {
  content: ''; position: absolute; left: var(--margen); right: var(--margen); top: 0; height: 1px;
  background: linear-gradient(90deg, transparent, var(--line-2) 30%, var(--line-2) 70%, transparent);
}

/* LA PAUSA */
.pace-sb-pausa {
  display: flex; align-items: flex-start; gap: 10px; width: 100%; padding: 0; text-align: left; cursor: pointer;
  background: none; border: 0; color: inherit;
}
.pace-sb-pausa > .pace-sb-ic { margin-top: 19px; }
.pace-sb-pausa-txt { display: flex; flex: 1; flex-direction: column; min-width: 0; font: 400 12px/1.35 var(--font-ui); letter-spacing: .005em; color: var(--ink-3); }
.pace-sb-pausa-hora { margin-left: 3px; color: var(--ink-2); font-variant-numeric: tabular-nums; }
.pace-sb-pausa-tit { margin: 1px 0; font: italic 500 20px/1.25 var(--font-display); letter-spacing: 0; color: var(--ink); }
.pace-sb-flecha { align-self: center; flex: none; color: var(--ink-3); transition: transform 200ms var(--ease); }
.pace-sb-pausa:hover .pace-sb-flecha { transform: translateX(3px); }

/* LA SEMANA. El tubo es un TRAZO de 1 px y no una mancha: vacío pesaba casi tanto como lleno. Un día sin
   nada es un punto al pie, y los que vienen, a media tinta. EL COLOR DICE LO LLENA QUE ESTÁ (Ez, 4B del
   25 oct.): un solo tono por cápsula, del terracota de un día corto al oliva de uno lleno;
   --pace-capsula-p lo pone SidebarWeek. Los días pasados, más suaves y SÓLIDOS: en oliva transparente se
   volvían grises. Sin «color-mix» queda el oliva a media opacidad.
   La semana entera es UN objetivo (siete de 44 px no caben); el margen negativo da aire al fondo del ratón. */
.pace-sb-semana {
  display: block; width: calc(100% + 12px); margin: -6px; padding: 6px; text-align: left; cursor: pointer;
  background: none; border: 0; border-radius: var(--r-sm); color: inherit;
}
.pace-sb-semana:hover { background: var(--focus-soft); }
.pace-sb-dias { display: flex; justify-content: space-between; }
.pace-sb-dia { display: flex; flex-direction: column; align-items: center; gap: 6px; font: 400 10px/1 var(--font-ui); letter-spacing: .08em; color: var(--ink-3); }
.pace-sb-dia[data-hoy="1"] { font-weight: 600; color: var(--ink); }
.pace-sb-dia [data-pace-capsula] {
  display: flex; flex-direction: column-reverse; overflow: hidden; width: 5px; height: 30px; border-radius: 3px;
  box-shadow: inset 0 0 0 1px var(--line);
}
.pace-sb-dia[data-futuro="1"] [data-pace-capsula] { opacity: .55; }
.pace-sb-dia [data-pace-capsula]:empty { box-shadow: none; background: radial-gradient(circle at 50% calc(100% - 3px), var(--line-2) 2.5px, transparent 3px); }
.pace-sb-dia[data-hoy="1"] [data-pace-capsula]:empty { background: radial-gradient(circle at 50% calc(100% - 3px), var(--ink-3) 2.5px, transparent 3px); }
.pace-sb-dia [data-pace-capsula-relleno] { display: block; flex: none; border-radius: 3px; background: var(--focus); opacity: .55; }
.pace-sb-dia[data-hoy="1"] [data-pace-capsula-relleno] { opacity: 1; }
@supports (background: color-mix(in oklab, red, blue)) {
  .pace-sb-dia [data-pace-capsula-relleno] { opacity: 1; background: color-mix(in oklab, color-mix(in oklab, var(--focus) var(--pace-capsula-p, 100%), var(--breathe)) 62%, var(--paper-2)); }
  .pace-sb-dia[data-hoy="1"] [data-pace-capsula-relleno] { background: color-mix(in oklab, var(--focus) var(--pace-capsula-p, 100%), var(--breathe)); }
}
.pace-sb-racha { display: block; margin-top: 9px; text-align: center; font: italic 400 14px/1.35 var(--font-display); color: var(--ink-2); }

/* LAS BIBLIOTECAS Y EL PIE */
.pace-sb-bib { padding-top: calc(var(--aire) - 3px); }
.pace-sb-puertas { display: flex; justify-content: space-between; }
.pace-sb-puerta {
  display: flex; align-items: center; gap: 7px; min-height: 32px; padding: 0; cursor: pointer;
  background: none; border: 0; font: 400 16px/1 var(--font-display); color: var(--ink);
}
.pace-sb-pie { padding: 0 var(--margen); }
.pace-sb-fila {
  display: flex; align-items: center; gap: 10px; width: 100%; min-height: 33px; padding: 0; text-align: left; cursor: pointer;
  background: none; border: 0; font: 400 16px/1.2 var(--font-display); color: var(--ink);
}
.pace-sb-fila em { margin-left: auto; font: italic 400 14px/1 var(--font-display); color: var(--premium-deep); }
/* Los dibujos finos de los sellos se pintan a 1,2 px reales: con el trazo escalado, «Ciclo completo» era un
   círculo vacío. */
.pace-sb-sello {
  width: 26px; height: 26px; flex: none; display: grid; place-items: center; font-size: 12px; color: var(--ink-2);
  border: 1px solid var(--line); border-radius: 50%;
}
.pace-sb-sello svg * { vector-effect: non-scaling-stroke; stroke-width: 1.2px; }
/* «Último logro» se cae a la segunda línea, que no se ve, cuando el nombre no le deja sitio. */
.pace-sb-logro { flex: 1; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; column-gap: 10px; min-width: 0; height: 20px; overflow: hidden; }
.pace-sb-logro > span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: italic; line-height: 20px; }
.pace-sb-logro small { font: 400 12px/20px var(--font-ui); color: var(--ink-3); white-space: nowrap; }
.pace-sb-vaca {
  display: block; min-height: 26px; padding: 0; cursor: pointer; background: none; border: 0;
  font: italic 400 14px/1.4 var(--font-display); color: var(--ink-2);
}
.pace-sb-version { display: flex; justify-content: space-between; align-items: baseline; margin: 6px 0 0; font: 400 11px/1.3 var(--font-ui); color: var(--ink-3); }
.pace-sb-version i { font: italic 400 12px/1.3 var(--font-display); }

/* EL RATÓN Y EL TECLADO */
.pace-sb-pausa:hover .pace-sb-pausa-tit, .pace-sb-puerta:hover span:last-child, .pace-sb-fila:hover > span:not(.pace-sb-sello, .pace-sb-logro),
.pace-sb-fila:hover [data-pace-sidebar-ultimo-titulo], .pace-sb-vaca:hover {
  text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px;
}
[data-pace-sidebar-escala] button:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; border-radius: var(--r-sm); }

/* EN EL CAJÓN, CON EL DEDO: el mismo dibujo con filas más altas. En una tableta el dibujo sigue de borde a
   borde y lo escrito se queda en una columna de 420 px: a 820, el «+» del agua quedaba a un palmo de su frase. */
@media ${PACE_CORTE_MOVIL} {
  [data-pace-sidebar] { --margen: max(24px, 50% - 210px); }
  .pace-sb-mas { width: 34px; height: 34px; margin: -5px 0 -5px auto; }
  .pace-sb-puerta { min-height: 44px; }
  .pace-sb-fila { min-height: 40px; }
  .pace-sb-vaca { min-height: 34px; }
}
`;
  document.head.appendChild(s);
})();
