/* PACE · E2E · LA LÍNEA DE «A TU RITMO» AL FINAL DEL DÍA (s195)
 * ================================================================
 * Hermano de `ritmo.spec.js` (que está en 465 líneas). Nace de una captura del
 * usuario a 1920×1080 con el escritorio al 125 % (o sea 1536×704 de viewport):
 * «una barra fea del medio con líneas» y «los elementos se solapan». Los dos
 * defectos estaban delante de 260 tests verdes porque ninguno miraba la CAJA
 * del hueco ni el final del día.
 *
 * QUE DEFIENDE:
 *  · EL HUECO DEL RETRASO es un punteado de 2 px sin borde ni relleno. En s194 la
 *    píldora «Hoy voy por libre» se llamó `.pace-rt-libre`, que era ya el nombre
 *    del tramo (`.pace-rt-seg.pace-rt-libre`, por su tipo): el hueco heredaba el
 *    borde verde y el padding de la píldora y salía como una barra rayada de
 *    10 px. La píldora sigue teniendo su caja (GUARD): lo que se prohíbe es que
 *    se la preste a nadie.
 *  · AL FINAL DEL DÍA nada se pisa: «AHORA» —anclado al bloque de ahora— y el
 *    resumen del día («50 min de foco · 1 pausa · 2 vasos» y «Cambiar») vivían
 *    en la misma banda sobre la línea, uno a la izquierda del bloque y el otro
 *    pegado a la derecha, y chocaban en cuanto el bloque actual caía en el
 *    último cuarto. El resumen vive ahora en la cabecera. Se comprueba por
 *    PARES sobre todo lo que tiene texto en el panel, y el escenario se
 *    garantiza con un GUARD: la etiqueta tiene que estar en el último tercio.
 *  · LA HOME NO ARRASTRA con el bloque corriendo. La caja del bloom de la luz
 *    acababa en cy + 0,831 D y con el panel del menú en su estado más bajo el
 *    hueco real era de 0,729 D (1600×780): 46-52 px de scroll que ningún test
 *    veía porque `home-geometria.spec.js` mide con la carta, no con el menú.
 *  · EL RESUMEN cambia de sitio con el ancho del PANEL (container query): en la
 *    fila del título si cabe (1536) y bajo los chips si no (1280).
 *  · LAS ETIQUETAS SE RECOLOCAN CUANDO LLEGAN LAS FUENTES. Se miden con la fuente
 *    que haya en ese momento; si Cormorant llega después, la colocación hecha con
 *    la de reserva se quedaba (el observador mira la línea, cuya caja no cambia):
 *    tres niveles donde caben dos, 15 px de panel y 17 de aro de menos, cada
 *    mañana. Se prueba RETRASANDO las fuentes con `page.route`, para que la
 *    primera colocación sea con la de reserva de verdad, y comparando la
 *    colocación del DOM con una fresca (`ritmoColocarEtiquetas` está en window).
 *
 * EL GUION nació del usuario: «Una hora» empezada a las 17:20, bloque 1 y su
 * pausa hechos, y «Empezar bloque 2» a las 19:30, o sea recolocar con un hueco
 * largo y el bloque de ahora pegado al final. Desde el 7 nov. 2026 (Ez, 1A del
 * recorrido del 6 nov.), pasada la hora de acabar el día se cierra, y a las 19:30
 * esa hora (18:20) y la salida (19:00) ya habían pasado: no hay bloque 2 que
 * empezar. El mismo dibujo con un día que sigue abierto: «Dos horas» desde las
 * 17:20 con la salida a las 21:00, y «Empezar bloque 2» a las 19:15, antes de las
 * 19:20 en que acaban (hueco de 18:00 a 19:15, el tramo más largo, y el bloque de
 * ahora pasado el 70 % de la línea). La hora va CON OFFSET (trampa de
 * ritmo.spec.js: el runner del CI está en UTC).
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto } = require('./helpers');

const TARDE = new Date('2026-09-18T19:15:00+02:00');   /* viernes, 19:15 en Madrid */
const TARDE_RITMO = {
  cycle: 1, lastActiveDay: 'Fri Sep 18 2026', _historyMigrated: true,
  ritmo: {
    horario: { inicio: 780, comida: 960, comidaDur: 30, salida: 1260 },
    dia: { fecha: '2026-09-18', opcion: '2h', desde: 1040, cicloBase: 0, cambios: {}, pausa: 1 },
  },
};

async function abrirTarde(page, context) {
  await sembrar(context, TARDE_RITMO);
  await page.clock.install({ time: TARDE });
  await irAlArtefacto(page);
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.waitForTimeout(400);
  await page.getByRole('button', { name: 'Empezar bloque 2', exact: true }).click();
  await page.waitForTimeout(1500);
}

/* Todo lo que lleva texto o dibujo en el panel de escritorio, y sus pares que se
   cruzan. Devuelve también dónde cae «AHORA» respecto de la línea (para el GUARD). */
const CHOQUES = () => {
  const vis = (s) => Array.from(document.querySelectorAll(s)).filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
  const piezas = [];
  const add = (sel, nombre) => vis(sel).forEach((e, i) => piezas.push({ n: nombre + (i ? i : ''), r: e.getBoundingClientRect(), txt: (e.textContent || '').trim().slice(0, 24) }));
  add('.pace-rt-esc .pace-rt-titulo', 'título');
  add('.pace-rt-esc [data-pace-ritmo-libre]', 'píldora');
  /* Por CLASE y no por el data- de s195: así la medida sigue encontrando «Cambiar» si alguien lo
     devuelve a la línea. El resumen del día y la etiqueta del material ya no están (Ez, encargo 3,
     19 nov. 2026). */
  add('.pace-rt-esc .pace-rt-sobre button', 'cambiar');
  add('.pace-rt-esc .pace-rt-ahora-tag', 'AHORA');
  add('.pace-rt-esc [data-pace-ritmo-etiq]', 'etiqueta');
  add('.pace-rt-esc .pace-rt-nodo', 'parada');
  const pares = [];
  for (let i = 0; i < piezas.length; i++) for (let j = i + 1; j < piezas.length; j++) {
    const a = piezas[i].r, b = piezas[j].r;
    if (a.right > b.left + 0.5 && b.right > a.left + 0.5 && a.bottom > b.top + 0.5 && b.bottom > a.top + 0.5) {
      pares.push(piezas[i].n + ' × ' + piezas[j].n + ' («' + piezas[i].txt + '» / «' + piezas[j].txt + '»)');
    }
  }
  const tag = piezas.find((p) => p.n === 'AHORA');
  const linea = vis('.pace-rt-esc [data-pace-ritmo-linea]')[0];
  const lr = linea && linea.getBoundingClientRect();
  return { pares, piezas: piezas.length, nombres: piezas.map((p) => p.n), tagEn: tag && lr ? (tag.r.left - lr.left) / lr.width : null };
};

/* Si se puede arrastrar, hay scroll; si no, no lo hay (home-geometria.spec.js). */
const ARRASTRABLE = () => {
  const b = Array.from(document.querySelectorAll('[data-pace-home-body]')).find((e) => e.getBoundingClientRect().width > 0);
  if (!b) return null;
  const antes = b.scrollTop;
  b.scrollTop = 9999;
  const real = b.scrollTop;
  b.scrollTop = antes;
  return real;
};

test('el hueco del retraso es un punteado de 2 px sin borde ni relleno: la píldora no le presta su caja', async ({ page, context }) => {
  await abrirTarde(page, context);
  const m = await page.evaluate(() => {
    const vis = (s) => Array.from(document.querySelectorAll(s)).find((e) => e.getBoundingClientRect().width > 0);
    const hueco = vis('[data-pace-ritmo-tramo="libre"]');
    const pildora = vis('[data-pace-ritmo-libre]');
    if (!hueco || !pildora) return null;
    const h = getComputedStyle(hueco), p = getComputedStyle(pildora);
    return { alto: hueco.getBoundingClientRect().height, borde: h.borderTopWidth, relleno: h.paddingTop + ' ' + h.paddingLeft,
             punteado: h.backgroundImage.indexOf('repeating-linear-gradient') === 0, ancho: hueco.getBoundingClientRect().width,
             pildoraBorde: p.borderTopWidth, pildoraRelleno: p.paddingLeft };
  });
  expect(m, 'GUARD: falta el hueco del retraso o la píldora').not.toBeNull();
  expect(m.ancho, 'GUARD: el hueco de 18:00 a 19:15 tiene que ser el tramo más largo').toBeGreaterThan(300);
  expect(m.pildoraBorde, 'GUARD: la píldora ha perdido su borde; el aserto de abajo sería vacío').toBe('1px');
  expect(m.pildoraRelleno, 'GUARD: la píldora ha perdido su padding').toBe('10px');
  expect(m.punteado, 'el hueco no es el punteado del margen libre').toBe(true);
  expect(m.alto, 'el hueco tiene la caja de la píldora (era 10 px: 2 + 4 + 4 + el borde)').toBe(2);
  expect(m.borde, 'el hueco lleva el borde de la píldora').toBe('0px');
  expect(m.relleno, 'el hueco lleva el padding de la píldora').toBe('0px 0px');
});

for (const vp of [{ w: 1536, h: 704 }, { w: 1600, h: 780 }, { w: 1440, h: 789 }, { w: 1280, h: 879 }]) {
  test.describe(vp.w + 'x' + vp.h, () => {
    test.use({ viewport: { width: vp.w, height: vp.h } });
    test('al final del día nada se pisa y la home no arrastra con el bloque corriendo', async ({ page, context }) => {
      await abrirTarde(page, context);
      const c = await page.evaluate(CHOQUES);
      expect(c.piezas, 'GUARD: el panel del menú no está montado').toBeGreaterThan(8);
      expect(c.nombres, 'GUARD: «Cambiar» no se ha medido; el aserto de los pares sería ciego a él').toEqual(expect.arrayContaining(['cambiar', 'AHORA']));
      expect(c.tagEn, 'GUARD: «AHORA» no está anclado al bloque del final (el escenario no es el del choque)').toBeGreaterThan(0.6);
      expect(c.pares, 'piezas del panel que se pisan').toEqual([]);
      expect(await page.evaluate(ARRASTRABLE), 'la home hace scroll vertical con el bloque corriendo').toBe(0);
    });
  });
}

test.describe('el resumen del día cambia de fila con el ancho del panel', () => {
  test.describe('1536x704', () => {
    test.use({ viewport: { width: 1536, height: 704 } });
    test('con sitio va en la fila del título, a la izquierda de los chips', async ({ page, context }) => {
      await abrirTarde(page, context);
      const m = await page.evaluate(() => {
        const vis = (s) => Array.from(document.querySelectorAll(s)).find((e) => e.getBoundingClientRect().width > 0);
        const r = vis('[data-pace-ritmo-resumen]').getBoundingClientRect(), ch = vis('.pace-rt-esc [data-pace-ritmo-libre]').getBoundingClientRect(), t = vis('.pace-rt-esc .pace-rt-titulo').getBoundingClientRect();
        return { dy: Math.abs((r.top + r.bottom) / 2 - (ch.top + ch.bottom) / 2), aLaIzquierda: r.right <= ch.left, tituloLineas: Math.round(t.height / 22) };
      });
      expect(m.dy, 'el resumen no está en la fila de los chips').toBeLessThan(6);
      expect(m.aLaIzquierda, 'el resumen no va a la izquierda de los chips').toBe(true);
      expect(m.tituloLineas, 'el título se parte por meter el resumen en su fila').toBe(1);
    });
  });
  test.describe('1280x879', () => {
    test.use({ viewport: { width: 1280, height: 879 } });
    test('sin sitio va bajo los chips, alineado a la derecha', async ({ page, context }) => {
      await abrirTarde(page, context);
      const m = await page.evaluate(() => {
        const vis = (s) => Array.from(document.querySelectorAll(s)).find((e) => e.getBoundingClientRect().width > 0);
        const r = vis('[data-pace-ritmo-resumen]').getBoundingClientRect(), p = vis('[data-pace-ritmo-libre]').getBoundingClientRect();
        return { debajo: r.top >= p.bottom - 1, derecha: Math.abs(r.right - p.right) };
      });
      expect(m.debajo, 'el resumen no va bajo los chips').toBe(true);
      expect(m.derecha, 'el resumen no queda alineado a la derecha con la píldora').toBeLessThan(2);
    });
  });
});

test.describe('las fuentes llegan tarde', () => {
  /* A 1366 (un portátil de siempre) y no a 1536: con los nombres de las capas (2A) la etiqueta más
     larga de una pausa larga tiene 33 letras y a 1536 ya cabe sin subir de nivel con las dos fuentes,
     así que el aserto no mediría nada (lo dice su GUARD). */
  test.use({ viewport: { width: 1366, height: 704 } });
  test('las etiquetas se recolocan cuando llega la fuente de verdad', async ({ page, context }) => {
    /* Las fuentes esperan a que la prueba las suelte: la primera colocación es con la de reserva. Con
       una espera fija de 2,5 s, un CI lento abría la app cuando ya habían llegado. Y tan tarde a
       propósito: medido, en un contexto frío la home vuelve a renderizar hacia los 1,4 s y
       eso recolocaba por casualidad (la pasada de control contra HEAD salió VERDE con 900 ms).
       Con las fuentes detrás de ese re-render, solo la recolocación por fonts.ready cuenta. */
    let soltarFuentes;
    const sueltas = new Promise((r) => { soltarFuentes = r; });
    await context.route('**/*.woff2', async (route) => { await sueltas; await route.continue(); });
    /* Un día cuya carta trae una etiqueta larga en la larga, la que decide el tercer nivel. Era
       «Diafragmática + Cadena posterior de pie» el lunes 14 de septiembre y, con las series
       (15 oct. 2026), el miércoles 23; con el cuerpo entero y equilibrado (20 oct.) es
       «Exhalación 4·6 + Cadena posterior de pie», el domingo 4 de octubre; con las capas (2A), «Exhalación
       4·6 + Cadena posterior», el miércoles 21 de octubre. */
    await sembrar(context, { ritmo: { dia: { fecha: '2026-10-21', opcion: 'jornada', desde: 540, cicloBase: 0, cambios: {} } } });
    await page.clock.install({ time: new Date('2026-10-21T09:00:00+02:00') });
    await irAlArtefacto(page);
    await page.waitForTimeout(1800);   /* pasa el re-render de los 1,4 s con la fuente de reserva aún puesta */
    const conReserva = await page.evaluate(() => ({ fuentes: document.fonts.status, zona: document.querySelector('[data-pace-ritmo-estado="menu"].pace-rt-esc .pace-rt-zona').style.height }));
    expect(conReserva.fuentes, 'GUARD: las fuentes ya habían llegado; la prueba no ejercita el cambio').toBe('loading');
    soltarFuentes();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const m = await page.evaluate(() => {
      const panel = document.querySelector('[data-pace-ritmo-estado="menu"].pace-rt-esc');
      const zona = panel.querySelector('.pace-rt-zona');
      const enDom = zona.style.height;
      ritmoColocarEtiquetas(panel.querySelector('[data-pace-ritmo-linea]'), zona);
      return { fuentes: document.fonts.status, enDom, fresca: zona.style.height };
    });
    expect(m.fuentes, 'GUARD: las fuentes no han llegado').toBe('loaded');
    expect(m.fresca, 'GUARD: con Cormorant la colocación tiene que ser distinta de la de reserva, o el aserto sería vacío').not.toBe(conReserva.zona);
    expect(m.enDom, 'las etiquetas siguen colocadas con la fuente de reserva (zona ' + conReserva.zona + ')').toBe(m.fresca);
  });
});
