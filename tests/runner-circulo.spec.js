/* PACE · EL CÍRCULO DEL GLIFO · s171
 * ==================================
 * Tres defectos que el usuario vio en su teléfono y en su portátil, y que la
 * suite no podía cazar porque nadie miraba el círculo:
 *
 *   1. las miniaturas del preview se PISABAN entre filas (5 px, medido);
 *   2. el círculo medía 72 px en 6 rutinas y 179 en las otras 22, en el mismo
 *      viewport, porque unas corren en el runner legacy y otras en el v1;
 *   3. dentro de una misma sesión el círculo se MOVÍA entre pasos (43 px).
 *
 * TODO LO DE AQUÍ ES RELACIONAL Y NO LLEVA UN SOLO NÚMERO DE PÍXELES. Un
 * aserto tipo «el círculo mide 179» caducaría en cuanto se recalibre la curva
 * —que es una decisión de diseño viva— y además no dice nada: el defecto no era
 * un tamaño equivocado, era que DOS superficies no coincidían. Lo que se
 * defiende es la igualdad y el orden, no la cifra.
 *
 * GUARD DE CERO EN CADA BUCLE. Recorrer una sesión y no encontrar ni un paso de
 * trabajo, o abrir un preview sin miniaturas, deja los `expect` sin ejecutar y
 * el test pasa en verde diciendo nada — que es el modo de fallo que s155 y s161
 * ya pagaron. Por eso cada recorrido aserta primero CUÁNTAS cosas miró.
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { sembrar, capturarErrores, irAlArtefacto, overlaySuperior } = require('./helpers');

/* La rutina con la que se recorre la sesión. Hasta la opción A del runner guiado había una
   segunda, del runner legacy, para comparar los dos círculos; ya no queda runner legacy (ver
   «ninguna rutina del catálogo vuelve al runner antiguo», abajo). */
const RUTINA_V1 = 'Antídoto a la silla';

test.beforeEach(async ({ context }) => { await sembrar(context); });

/* El círculo es el ANCESTRO redondo del arte (máscara o SVG). Buscarlo por su
   caja y no por un selector de clase es lo que hace que valga para los dos
   runners, que no comparten marcado más allá de `StepGlyph`.
   Se busca DENTRO de la sesión: el «+» del agua de la barra lateral también es un
   dibujo en un redondo, va antes en la página y se medía él (26 px). */
async function medirCirculo(page) {
  return page.evaluate(() => {
    const artes = Array.from(document.querySelectorAll('[data-pace-session-root] :is(span[style*="mask"], svg)'));
    for (const a of artes) {
      const p = a.parentElement;
      if (!p) continue;
      if (getComputedStyle(p).borderRadius === '50%') {
        const rc = p.getBoundingClientRect();
        return { w: Math.round(rc.width), top: Math.round(rc.top) };
      }
    }
    return null;
  });
}

async function abrirBiblioteca(page, rutina) {
  await page.getByRole('button', { name: /^Estira/ }).click();
  /* El título se busca DENTRO de la biblioteca: «Para ahora», en la barra
     lateral, propone una rutina según el día y la hora, y el 9 oct. proponía
     «Escritorio express»; buscado en toda la página salía dos veces. */
  await overlaySuperior(page).getByRole('heading', { name: rutina, exact: true }).click();
  const preview = overlaySuperior(page);
  await expect(preview.getByText('LOS PASOS')).toBeVisible();
  return preview;
}

async function entrarEnSesion(page, rutina) {
  const preview = await abrirBiblioteca(page, rutina);
  await preview.getByRole('button', { name: 'Empezar', exact: true }).click();
  const sesion = page.locator('[data-pace-session-root]');
  const saltar = sesion.getByRole('button', { name: 'Empezar ahora' });
  if (await saltar.isVisible().catch(() => false)) await saltar.click();
  return sesion;
}

/* Recorre la sesión y mide TODAS las pantallas que pintan glifo — trabajo y
   colocación—, no solo las de trabajo.
   La primera versión medía solo las de trabajo, y por eso daba verde mientras el
   usuario seguía viendo el salto: lo que se mueve al CAMBIAR de ejercicio es la
   pantalla de colocarse, que es justo la que aquella se saltaba. Medido antes
   del arreglo: 65 px el círculo y 94 px el nombre entre pantallas de la misma
   rutina, con tres causas distintas —cue de 3 líneas, nombre de 2 y el gate de
   tipo «ready», que no pinta contador y dejaba el bloque 130 px más corto.
   Se mide también el NOMBRE, que es la otra mitad de lo que el usuario reportó
   y lo que obligó a reservar el rótulo de fase. */
async function recorrerPantallas(page, maxPasos = 6) {
  const medidas = [];
  for (let i = 0; i < maxPasos * 3; i++) {
    const c = await medirCirculo(page);
    if (c) {
      const nombre = page.locator('[data-pace-v1-name]');
      const y = await nombre.evaluate(el => Math.round(el.getBoundingClientRect().top)).catch(() => null);
      const enTrabajo = await page.locator('[data-pace-v1-timer]').isVisible().catch(() => false);
      medidas.push({ ...c, nombreTop: y, fase: enTrabajo ? 'trabajo' : 'colocarse', paso: await nombre.innerText().catch(() => '?') });
    }
    const empezarYa = page.getByRole('button', { name: 'Empezar ya' });
    const siguiente = page.getByRole('button', { name: /^Siguiente/ });
    if (await empezarYa.isVisible().catch(() => false)) await empezarYa.click();
    else if (await siguiente.isVisible().catch(() => false)) await siguiente.click();
    else break;
    await page.waitForTimeout(140);
  }
  return medidas;
}

/* LAS DOS PIELES, y la de MÓVIL no es decorativa: es la única que estaba rota.
   Las reservas de altura que anclan el círculo existían desde s119 SOLO para
   ≥641 px, así que una versión de este test corriendo únicamente en el viewport
   del config (1280×720) habría pasado en verde ANTES del arreglo — defendiendo
   un terreno que nadie había perdido. El guard de piel (`--pace-skin`) impide
   que las dos filas midan la misma. */
for (const piel of [
  { nombre: 'móvil', w: 375, h: 812, skin: 'movil' },
  { nombre: 'escritorio', w: 1280, h: 900, skin: 'escritorio' },
]) {
  test(`el círculo no cambia de tamaño ni de sitio entre los pasos de una sesión · ${piel.nombre}`, async ({ page }) => {
    const errores = capturarErrores(page);
    await page.setViewportSize({ width: piel.w, height: piel.h });
    await irAlArtefacto(page);

    const skinReal = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--pace-skin').trim());
    expect(skinReal, `este viewport no está pintando la piel «${piel.skin}»`).toBe(piel.skin);

    await entrarEnSesion(page, RUTINA_V1);
    const medidas = await recorrerPantallas(page);
    /* GUARD DE CERO: sin esto, un recorrido que no encuentra ni un paso deja los
       `expect` de abajo sobre listas vacías y el test pasa sin mirar nada. */
    expect(medidas.length, 'no se midió ni una pantalla — el recorrido no llegó a la sesión').toBeGreaterThan(2);
    /* Y que el recorrido haya pasado por las DOS fases: si solo viera pantallas
       de trabajo volvería a ser el test que daba verde mientras el usuario veía
       el salto. Se reconoce por el contador, que solo existe en trabajo. */
    expect([...new Set(medidas.map(m => m.fase))].sort(),
      'el recorrido no vio las dos fases: vuelve a medir solo una parte de la sesión')
      .toEqual(['colocarse', 'trabajo']);

    const anchos = [...new Set(medidas.map(m => m.w))];
    expect(anchos, `el círculo cambia de tamaño entre pantallas: ${JSON.stringify(medidas)}`).toHaveLength(1);

    /* ENTRE PANTALLAS DE TRABAJO: CERO. Es el estado durante el ejercicio y es
       donde el usuario pasa el tiempo, así que aquí no hay tolerancia. */
    const trabajo = medidas.filter(m => m.fase === 'trabajo');
    expect(trabajo.length, 'no se midió ni una pantalla de trabajo').toBeGreaterThan(1);
    expect([...new Set(trabajo.map(m => m.top))],
      `el círculo se mueve entre pasos de trabajo: ${JSON.stringify(trabajo)}`).toHaveLength(1);
    expect([...new Set(trabajo.map(m => m.nombreTop))],
      `el nombre se mueve entre pasos de trabajo: ${JSON.stringify(trabajo)}`).toHaveLength(1);

    /* CRUZANDO FASES YA NO SE MUEVE NADA, y el trinquete baja a 0 (s172b). Al
       entrar aquí eran 65 px de círculo y 94 de nombre; s171 los dejó en ~25 y
       ~29 y los aserto como deuda con tope 30.
       LA CAUSA QUE SE ESCRIBIÓ ENTONCES ERA FALSA —«el gate ready no pinta
       contador»— y la corrigió s172 midiendo: lo que se movía era el bloque
       ENTERO, porque `centerBody` lo centra con `margin:auto` (s112) y su altura
       cambia con el contenido. El anclaje en vh de s171 sólo compensaba eso POR
       ENCIMA de sus suelos (780 móvil / 880 escritorio): con UN PIXEL menos se
       apagaba entero y el salto volvía —61 px a 1280×879 y 53 a 360×730, que son
       los dos viewports reales del usuario—. Era un ACANTILADO.
       Arreglado alineando el bloque ARRIBA (`margin-top: 0 !important`, acotado
       al runner v1 con `:has()`): la holgura cae debajo y el círculo queda
       clavado a CUALQUIER altura. Medido en 8 viewports, 0 px en los ocho.
       El tope es 0 y es un TRINQUETE: si vuelve a moverse un píxel, salta. */
    const TOPE_DEUDA = 0;
    const tops = medidas.map(m => m.top);
    const nombres = medidas.map(m => m.nombreTop).filter(v => v != null);
    expect(Math.max(...tops) - Math.min(...tops),
      `el círculo se mueve más que la deuda conocida: ${JSON.stringify(medidas)}`).toBeLessThanOrEqual(TOPE_DEUDA);
    expect(Math.max(...nombres) - Math.min(...nombres),
      `el nombre se mueve más que la deuda conocida: ${JSON.stringify(medidas)}`).toBeLessThanOrEqual(TOPE_DEUDA);

    expect(errores).toEqual([]);
  });
}

/* EL DEFECTO 2 ERA DE DOS RUNNERS, y ya solo hay uno. Esta prueba comparaba el círculo de una
   rutina del runner v1 con el de una del legacy; con la opción A del runner guiado las seis que
   quedaban en el legacy pasaron al contrato (`{ name, mode, dur, cue }`), y las propias reciben
   su forma al abrirse. Lo que se defiende ahora es la causa: que ninguna rutina del catálogo
   vuelva a llegar sin `mode` al dispatcher, que es lo que la mandaría al runner antiguo. */
test('ninguna rutina del catálogo vuelve al runner antiguo', async ({ page }) => {
  const errores = capturarErrores(page);
  await irAlArtefacto(page);
  const censo = await page.evaluate(() => {
    const sinModo = [];
    let rutinas = 0;
    for (const cat of [window.MOVE_ROUTINES, window.EXTRA_ROUTINES]) {
      for (const grupo of Object.values(cat || {})) {
        for (const r of (grupo.items || [])) {
          rutinas++;
          if (!r.steps.every(st => st.mode)) sinModo.push(r.id);
        }
      }
    }
    return { rutinas, sinModo };
  });
  /* GUARD DE CERO: un catálogo que no se encuentra daría «ninguna sin mode» sin mirar nada. */
  expect(censo.rutinas, 'no encuentro el catálogo de Mueve y Estira').toBeGreaterThan(25);
  expect(censo.sinModo, 'rutinas con pasos sin `mode`: correrían en el runner antiguo').toEqual([]);

  /* Y la que venía del legacy pinta el círculo del runner guiado, del mismo ancho en todas
     sus pantallas (el recorrido de arriba lo mide en las que eran v1). */
  await entrarEnSesion(page, 'Escritorio express');
  await expect(page.locator('[data-pace-v1-mando]')).toBeVisible();
  expect(await medirCirculo(page), 'no se encontró el círculo en la rutina migrada').not.toBeNull();
  expect(errores).toEqual([]);
});

test('en escritorio el círculo es mayor que en móvil a igual altura de viewport', async ({ page }) => {
  const errores = capturarErrores(page);
  const ALTO = 812;

  await page.setViewportSize({ width: 375, height: ALTO });
  await irAlArtefacto(page);
  await entrarEnSesion(page, RUTINA_V1);
  const movil = await medirCirculo(page);

  await page.setViewportSize({ width: 1280, height: ALTO });
  await irAlArtefacto(page);
  await entrarEnSesion(page, RUTINA_V1);
  const escritorio = await medirCirculo(page);

  expect(movil, 'no se encontró el círculo en móvil').not.toBeNull();
  expect(escritorio, 'no se encontró el círculo en escritorio').not.toBeNull();
  /* La MISMA altura de viewport en las dos: así lo único que puede explicar la
     diferencia es la piel, que es la decisión que se está defendiendo, y no la
     curva por altura, que es la que ya existía. */
  expect(escritorio.w, `escritorio (${escritorio.w}) debería ser mayor que móvil (${movil.w}) a igual altura`).toBeGreaterThan(movil.w);

  expect(errores).toEqual([]);
});

/* EL PRECIO DE LA RESERVA MÓVIL, VIGILADO. s119 no aplicó las reservas en móvil
   por una razón medida: el bloque crecía y rebasaba el retrato. s171 las aplica
   igualmente —sin ellas el círculo se mueve, que es lo que el usuario reportó—
   así que el desborde que aquella sesión temía pasa a ser un aserto en vez de
   una nota. Los tres viewports son los que s119 cita por su nombre. */
for (const vp of [
  { nombre: '360x640 (el más corto que s119 midió)', w: 360, h: 640 },
  { nombre: '375x812', w: 375, h: 812 },
  { nombre: '390x844', w: 390, h: 844 },
]) {
  test(`el centro de la sesión no desborda en ${vp.nombre}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.w, height: vp.h });
    await irAlArtefacto(page);
    await entrarEnSesion(page, RUTINA_V1);
    await expect(page.locator('[data-pace-v1-timer]').first()).toBeVisible();

    const medida = await page.evaluate(() => {
      const c = document.querySelector('[data-pace-session-center]');
      if (!c) return null;
      const alto = Math.round(c.getBoundingClientRect().height);
      return { alto, scrollH: c.scrollHeight, desborde: c.scrollHeight - alto };
    });
    expect(medida, 'no se encontró el centro de la sesión').not.toBeNull();
    expect(medida.desborde, `el bloque rebasa el centro por ${medida.desborde} px`).toBeLessThanOrEqual(0);
  });
}

test('las miniaturas del preview no se pisan entre filas', async ({ page }) => {
  const errores = capturarErrores(page);
  await irAlArtefacto(page);
  await abrirBiblioteca(page, RUTINA_V1);

  const filas = await page.evaluate(() => {
    const bds = document.querySelectorAll('[data-pace-modal-backdrop]');
    const m = bds[bds.length - 1];
    const cajas = Array.from(m.querySelectorAll('span'))
      .filter(s => s.style.width === '30px' && s.style.height === '30px' && s.firstElementChild);
    return cajas.map(c => {
      const arte = c.firstElementChild.getBoundingClientRect();
      const fila = c.parentElement;
      return {
        paso: (fila.children[1] ? fila.children[1].textContent.trim() : '?'),
        arriba: +arte.top.toFixed(1), abajo: +arte.bottom.toFixed(1),
        tipo: c.firstElementChild.tagName.toLowerCase() === 'svg' ? 'SVG' : 'MASCARA',
      };
    });
  });

  /* GUARD DE CERO: una lista vacía no tiene solapes y pasaría en verde. */
  expect(filas.length, 'el preview no enseñó ni una miniatura').toBeGreaterThan(1);
  /* Y que al menos una sea MÁSCARA, o el test podría estar mirando solo glifos
     SVG —que nunca tuvieron el defecto— y dar verde mientras las máscaras se
     pisan.
     La primera versión exigía que la rutina mezclara los DOS sistemas, y esa
     premisa caducó el mismo día: al ingestar la segunda tanda, «Zancada con
     apertura» —el único paso SVG que le quedaba a esta rutina— recibió arte y
     el guard saltó. Hizo su trabajo, pero pedía algo que el proyecto está
     eliminando a propósito: cuando las 61 identidades tengan máscara no habrá
     ni una rutina mezclada. Lo que hay que exigir es lo que el defecto necesita
     para reproducirse, que es una máscara; no un SVG al lado. */
  expect(filas.filter(f => f.tipo === 'MASCARA').length,
    'ninguna miniatura es máscara: el test dejó de cubrir el caso que falló').toBeGreaterThan(0);

  for (let i = 1; i < filas.length; i++) {
    const solape = +(filas[i - 1].abajo - filas[i].arriba).toFixed(1);
    expect(solape, `«${filas[i - 1].paso}» pisa a «${filas[i].paso}» por ${solape} px`).toBeLessThanOrEqual(0);
  }

  expect(errores).toEqual([]);
});

/* s172 · LA PANTALLA DE DESCANSO, que hasta hoy no pintaba glifo NINGUNO.
   El usuario lo reporto como «los ejercicios que dicen respira no tienen
   circulo», y era literal: el glifo iba dentro de un `{!isRest && ...}`, asi que
   en el descanso —el paso MAS REPETIDO de la app, 18 apariciones— el circulo no
   es que se moviera, desaparecia.
   ESTE TEST NO LO CUBRIA EL RECORRIDO DE ARRIBA y por eso hace falta aparte: ese
   avanza a clicks («Empezar ya» / «Siguiente») y un descanso termina SOLO, asi
   que nunca aterrizaba en uno. Aqui se llega a proposito con «Terminar serie» y
   el reloj virtual.
   El tope es el MISMO trinquete de la deuda de arriba: el descanso hereda los
   25 px del footer, no los suyos propios. */
test('el descanso pinta su circulo, del mismo tamaño que el del trabajo', async ({ page }) => {
  const errores = capturarErrores(page);
  await page.clock.install();
  await page.setViewportSize({ width: 390, height: 844 });
  await irAlArtefacto(page);
  await page.getByRole('button', { name: /^Mueve/ }).click();
  await page.getByRole('heading', { name: 'Fondos en silla' }).click();
  await overlaySuperior(page).getByRole('button', { name: 'Empezar', exact: true }).click();
  const sesion = page.locator('[data-pace-session-root]');
  await expect(sesion).toHaveCount(1);
  const tic = async (n) => { for (let i = 0; i < n; i++) { await page.clock.fastForward(1000); await page.waitForTimeout(8); } };

  let enTrabajo = false;
  for (let i = 0; i < 40 && !enTrabajo; i++) {
    enTrabajo = await sesion.getByRole('button', { name: /Terminar serie/ }).count() > 0;
    if (!enTrabajo) await tic(1);
  }
  expect(enTrabajo, 'GUARD: la sesion nunca entro en el trabajo').toBe(true);
  const trabajo = await medirCirculo(page);
  expect(trabajo, 'GUARD: el paso de trabajo no pinta circulo, no hay contra que comparar').toBeTruthy();

  /* «Terminar serie» lleva al descanso entre series sin esperar los 48 s. */
  await sesion.getByRole('button', { name: /Terminar serie/ }).click();
  await page.waitForTimeout(200);
  let enDescanso = false;
  for (let i = 0; i < 20 && !enDescanso; i++) {
    const n = await sesion.locator('[data-pace-v1-name]').innerText().catch(() => '');
    enDescanso = /descanso/i.test(n);
    if (!enDescanso) await tic(1);
  }
  expect(enDescanso, 'GUARD: no se llego a la pantalla de descanso').toBe(true);

  const descanso = await medirCirculo(page);
  expect(descanso, 'EL DEFECTO: la pantalla de descanso no pinta circulo').toBeTruthy();
  expect(descanso.w, 'el circulo del descanso no mide lo mismo que el del trabajo').toBe(trabajo.w);
  expect(Math.abs(descanso.top - trabajo.top),
    `el circulo del descanso se mueve mas que la deuda conocida (footer): ${JSON.stringify({ trabajo, descanso })}`)
    .toBeLessThanOrEqual(30);
  expect(errores).toEqual([]);
});
