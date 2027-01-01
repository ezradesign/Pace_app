/* PACE · E2E · LA PAUSA CON MEMORIA (s195 · v0.126.0)
 * ====================================================
 * Cuatro decisiones del usuario, tomadas con `docs/proposals/ideas-s195.html` delante:
 *
 *  · LA PAUSA CON MENÚ: al acabar un bloque de «A tu ritmo» el modal pregunta una sola
 *    cosa —¿haces la pausa, o sigues?— con el plato, su GLIFO de ejercicio (el de las
 *    tarjetas de rutina), «Hacer la pausa», «Seguir con el bloque N+1» y «Otra cosa…»
 *    plegado. Sin menú, el modal de siempre (pausa-propone.spec.js lo vigila).
 *  · EL AGUA VA POR TIEMPO: un vaso en cada parada a la que se llega con >= 50 min desde
 *    el último; la comida siempre lleva vaso y reinicia; tope, la meta del día. Antes
 *    la meta se repartía entre las pausas y «Dos horas» daba 4 vasos.
 *  · RECOLOCAR TAMBIÉN AL TERMINAR: si el bloque acaba a una hora que no es la del plan
 *    (acortaste el pomodoro), la pausa se abre a la hora que ES y el resto se recompone.
 *  · LA LÍNEA TIENE MEMORIA: la parada pasada dice si se HIZO (una sesión terminada con
 *    la pausa abierta) o se SALTÓ (empezaste el bloque sin hacerla).
 *
 * TRAMPAS: `Button` no reenvía data-*: los botones del modal se buscan por su nombre. El
 * bloque se acaba justo a su hora y se espera a la ventana (`terminarBloque`, helpers.js). La
 * sesión de cuerpo se acaba segundo a segundo (eventos-origen.spec.js).
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto, capturarErrores, overlaySuperior, terminarBloque, pararJornada } = require('./helpers');

const NUEVE = new Date('2026-09-18T09:00:00+02:00');
const JORNADA = { fecha: '2026-09-18', opcion: 'jornada', desde: 540, cicloBase: 0, cambios: {} };
const PERFIL = { profile: { need: 'body', time: 'block', environment: 'home', completedAt: 1 } };

async function abrir(page, context, extra, hora) {
  await sembrar(context, Object.assign({}, PERFIL, extra || {}));
  await page.clock.install({ time: hora || NUEVE });
  await irAlArtefacto(page);
  await page.waitForTimeout(400);
}
const vis = (page, sel) => page.locator(sel).filter({ visible: true });
async function segundos(page, n) {
  for (let i = 0; i < n; i++) { await page.clock.fastForward(1000); await page.waitForTimeout(10); }
}

/* ------------------------------------------------------------------ el agua, en puro */
test('el agua va por tiempo: nunca dos vasos a menos de 50 min, la comida siempre, y una hora son 1-2', async ({ page, context }) => {
  await abrir(page, context, { ritmo: { libre: true } });
  const r = await page.evaluate(() => {
    const pozos = ritmoPozos(getState(), '2026-09-18');
    const h = { inicio: 540, comida: 840, comidaDur: 60, salida: 1020 };
    const agua = (m) => m.items.filter((it) => it.agua);
    const jornada = ritmoComponer('jornada', h, pozos, {}, 8);
    const una = ritmoComponer('1h', Object.assign({}, h, { ahora: 870 }), pozos, {}, 8);
    const dos = ritmoComponer('2h', Object.assign({}, h, { ahora: 623 }), pozos, {}, 8);
    const vasos = agua(jornada);
    let minSep = 9999;
    for (let i = 1; i < vasos.length; i++) {
      const prev = vasos[i - 1];
      if (vasos[i].tipo === 'comida') continue;   /* la comida siempre lleva vaso, esté donde esté */
      const fin = prev.tipo === 'comida' ? prev.desde + prev.dur : prev.desde;
      minSep = Math.min(minSep, vasos[i].desde - fin);
    }
    return { jornada: jornada.vasos, minSep, comida: !!jornada.items.find((it) => it.tipo === 'comida').agua,
             primera: jornada.items.find((it) => it.tipo === 'pausa').agua === true, una: una.vasos, dos: dos.vasos, meta: 8 };
  });
  expect(r.jornada, 'la jornada entera sirve entre 5 y 8 vasos').toBeGreaterThanOrEqual(5);
  expect(r.jornada).toBeLessThanOrEqual(r.meta);
  expect(r.minSep, 'dos vasos a menos de 50 min').toBeGreaterThanOrEqual(50);
  expect(r.comida, 'la comida siempre lleva vaso').toBe(true);
  expect(r.primera, 'la primera pausa (a los 45 min) no lleva vaso: hace menos de 50 desde el inicio').toBe(false);
  expect(r.una, 'una hora son 1-2 vasos').toBeGreaterThanOrEqual(1);
  expect(r.una).toBeLessThanOrEqual(2);
  expect(r.dos, 'dos horas son 2-3 vasos, no 4').toBeLessThanOrEqual(3);
});

/* ------------------------------------------------------------------ la pausa con menú */
test('al acabar el bloque, «Tu pausa» con el plato y su glifo; «Seguir» arranca el bloque 2 y deja la pausa saltada', async ({ page, context }) => {
  const errores = capturarErrores(page);
  await abrir(page, context, { ritmo: { dia: JORNADA } });
  await page.getByRole('button', { name: 'Empezar jornada', exact: true }).click();
  await page.waitForTimeout(250);
  await terminarBloque(page);
  const modal = page.locator('[data-pace-modal-backdrop]');
  await expect(modal).toContainText('Bloque 1 de 9 · hecho');
  await expect(modal).toContainText('Tu pausa');
  await expect(modal).toContainText('9:45 · Lo que toca ahora.');
  /* la frase de las series (Ez, 15 oct. 2026) encima del nombre */
  await expect(modal.locator('[data-pace-break-ritmo]')).toContainText('Piernas: aún sin mover');
  /* el glifo es una máscara CSS o un SVG según el arte que haya (s138): se mide que pinte algo */
  const glifo = modal.locator('[data-pace-break-glifo]');
  await expect(glifo, 'el plato lleva el glifo de su ejercicio').toHaveCount(1);
  expect(await glifo.evaluate((e) => { const r = e.firstElementChild && e.firstElementChild.getBoundingClientRect(); return r ? Math.round(r.width) : 0; }), 'el glifo no pinta').toBeGreaterThan(30);
  /* s195c: aparte del plato, solo «Hidrátate»; los otros tres módulos no están */
  await expect(modal.getByRole('button', { name: 'Respira', exact: true })).toHaveCount(0);
  await expect(modal.getByRole('button', { name: 'Otra cosa…', exact: true })).toHaveCount(0);
  await expect(modal.locator('[data-pace-break-agua]')).toContainText('Hidrátate');
  /* seguir: el aro arranca el bloque 2 y la parada 1 queda saltada */
  await modal.getByRole('button', { name: 'Seguir con el bloque 2', exact: true }).click();
  await expect(modal).toHaveCount(0);
  await expect(page.locator('[data-pace-dial-fit]')).toHaveAttribute('data-pace-dial-running', '');
  await expect(page.locator('[data-pace-dial-label]').first()).toHaveText('Bloque 2 de 9');
  expect(await page.evaluate(() => getState().ritmo.dia.estados)).toEqual({ 1: 'saltada' });
  const parada = vis(page, '[data-pace-ritmo-linea]').locator('[data-pace-ritmo-parada]').first();
  await expect(parada).toHaveAttribute('data-pace-ritmo-estado-parada', 'saltada');
  await expect(parada).toHaveClass(/pace-rt-saltada/);
  await expect(parada).toContainText('saltada');
  expect(errores).toEqual([]);
});

test('«Hacer la pausa» entra en el plato, y al terminarlo la parada queda hecha', async ({ page, context }) => {
  await abrir(page, context, { ritmo: { dia: JORNADA } });
  await page.getByRole('button', { name: 'Empezar jornada', exact: true }).click();
  await page.waitForTimeout(250);
  await terminarBloque(page);
  await overlaySuperior(page).getByRole('button', { name: 'Hacer la pausa', exact: true }).click();
  await overlaySuperior(page).getByRole('button', { name: 'Empezar', exact: true }).click();
  await expect(page.locator('[data-pace-session-root]')).toHaveCount(1);
  const done = page.locator('[data-pace-session-done]');
  for (let s = 0; s < 400 && (await done.count()) === 0; s++) await segundos(page, 1);
  expect(await done.count(), 'GUARD: la sesión no llegó al cierre').toBeGreaterThan(0);
  await expect.poll(() => page.evaluate(() => (getState().ritmo.dia.estados || {})[1]), { timeout: 5000 }).toBe('hecha');
  /* con la pausa aún corriendo, el cierre no dice «Volver al inicio»: dice cuánta pausa queda (Ez, 2A del 10 nov.) */
  await page.locator('[data-pace-session-footer] [data-pace-cierre-sigue="jornada"] button').first().click();
  /* la pausa sigue ABIERTA (se cierra al empezar el bloque 2) y su parada ya dice hecha */
  expect(await page.evaluate(() => getState().ritmo.dia.pausa)).toBe(1);
  const parada = vis(page, '[data-pace-ritmo-linea]').locator('[data-pace-ritmo-parada]').first();
  await expect(parada).toHaveClass(/pace-rt-ahora/);
  /* y al empezar el bloque 2, hecha se queda (no se pisa con saltada). Desde el 14 oct. el
     aro cuenta la pausa (Ez, 2A): según lo que haya durado la sesión, el botón es «Empezar
     ya el bloque 2» o, acabada la pausa, «Empezar bloque 2». */
  await page.getByRole('button', { name: /^Empezar (ya el )?bloque 2$/ }).click();
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => getState().ritmo.dia.estados)).toEqual({ 1: 'hecha' });
  await expect(vis(page, '[data-pace-ritmo-linea]').locator('[data-pace-ritmo-parada]').first()).toHaveAttribute('data-pace-ritmo-estado-parada', 'hecha');
});

/* La comida no tiene rutina que abrir: «Ir a comer» suma el vaso que la comida lleva y cierra
   la pausa (Ez, 8 oct. 2026). Antes «Hacer la pausa» abría Hidrátate, lo mismo que su fila. */
test('a la hora de comer, «Ir a comer» suma el vaso de la comida y cierra, sin abrir Hidrátate', async ({ page, context }) => {
  /* el jueves 8 de octubre la comida va detrás del bloque 6, como en las fotos de Ez; sin
     `lastActiveDay` el relevo de día pondría `cycle` a cero */
  const JUEVES = Object.assign({}, JORNADA, { fecha: '2026-10-08' });
  await abrir(page, context, { cycle: 5, lastActiveDay: 'Thu Oct 08 2026', ritmo: { dia: JUEVES } }, new Date('2026-10-08T13:20:00+02:00'));
  await page.getByRole('button', { name: 'Empezar bloque 6', exact: true }).filter({ visible: true }).first().click();
  await page.waitForTimeout(250);
  await terminarBloque(page);
  const modal = page.locator('[data-pace-modal-backdrop]');
  await expect(modal).toContainText('Hora de comer');
  await expect(modal).toContainText('Lejos de la pantalla');
  await expect(modal.locator('[data-pace-break-agua]'), 'la comida ya lleva su vaso: sin fila de Hidrátate').toHaveCount(0);
  const antes = await page.evaluate(() => getState().water.today);
  await modal.getByRole('button', { name: 'Ir a comer', exact: true }).click();
  await expect(modal, '«Ir a comer» no cierra la pausa').toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Un vaso menos' }), '«Ir a comer» abre Hidrátate').toHaveCount(0);
  expect(await page.evaluate(() => getState().water.today), '«Ir a comer» no suma el vaso').toBe(antes + 1);
});

/* ------------------------------------------------------------------ recolocar al terminar */
test('si acortas el pomodoro, el día va con esa duración; y si el bloque acaba tarde, la pausa se abre a la hora que es', async ({ page, context }) => {
  await abrir(page, context, { ritmo: { dia: JORNADA } });
  /* el plan dice 45; tú pones el aro a 25 y empiezas: el día se recompone con bloques de 25 */
  await page.getByRole('button', { name: '25 minutos', exact: true }).click();
  await page.getByRole('button', { name: 'Empezar jornada', exact: true }).click();
  await page.waitForTimeout(250);
  expect(await page.evaluate(() => { const p = ritmoPlan(getState()); return { bloque: getState().ritmo.dia.bloque, dur: p.actual.dur, pausa1: p.m.items[1].desde }; }),
    'al empezar con 25, el bloque dura 25 y la primera pausa cae a las 9:25').toEqual({ bloque: 25, dur: 25, pausa1: 565 });
  /* a los 10 minutos lo pausas 3 y sigues: el bloque acaba a las 9:28, no a las 9:25 del plan */
  await page.clock.fastForward(10 * 60 * 1000);
  await page.waitForTimeout(100);
  await page.getByRole('button', { name: 'Pausar foco', exact: true }).click();
  await page.clock.fastForward(3 * 60 * 1000);
  await page.waitForTimeout(100);
  await page.getByRole('button', { name: 'Reanudar foco', exact: true }).click();
  await terminarBloque(page);
  const d = await page.evaluate(() => {
    const p = ritmoPlan(getState()), dia = getState().ritmo.dia;
    return { pausa: p.pausa && p.pausa.desde, hechos: p.hechos, pasado: dia.pasado.map((it) => it.tipo + '@' + it.desde + '+' + it.dur), desde: dia.desde, pendiente: dia.pausaPendiente,
             siguiente: p.actual && p.actual.desde, primera: p.m.items.map((it) => it.tipo).slice(0, 3) };
  });
  expect(d.pasado, 'el bloque hecho duró lo que duró: 28, no 25').toEqual(['foco@540+28']);
  expect(d.pausa, 'la pausa abierta se abre a las 9:28 (el plan decía 9:25)').toBe(568);
  expect(d.pendiente).toBe(true);
  expect(d.primera, 'tras lo hecho, primero la pausa').toEqual(['foco', 'pausa', 'foco']);
  expect(d.siguiente, 'y el bloque 2 detrás de ella').toBe(573);
  await expect(page.locator('[data-pace-modal-backdrop]')).toContainText('9:28 · Lo que toca ahora.');
  await expect(page.locator('[data-pace-sidebar]')).toContainText(/Tu pausa ahora/);
  /* y al empezar el bloque 2 a las 9:34, se recoloca otra vez (la pieza de s194). Hasta las 9:34
     justas y no «6 min más»: lo que tarde en salir la ventana no puede mover la hora del bloque 2
     (en la CI de v0.169.0, cuando se avanzaba de minuto en minuto, empezó a las 9:35). */
  await page.keyboard.press('Escape');
  await pararJornada(page);
  await page.clock.fastForward(await page.evaluate(() => { const t = new Date(); t.setHours(9, 34, 0, 0); return t.getTime() - Date.now(); }));
  await page.waitForTimeout(200);
  await page.getByRole('button', { name: 'Empezar bloque 2', exact: true }).click();
  await page.waitForTimeout(300);
  const e = await page.evaluate(() => { const p = ritmoPlan(getState()); return { actual: p.actual.desde, dur: p.actual.dur, pendiente: getState().ritmo.dia.pausaPendiente, hechos: p.hechos, bloque: getState().ritmo.dia.bloque, siguientes: p.m.focos.slice(1, 4).map((f) => f.dur), aro: getState().focusMinutes }; });
  expect(e.actual).toBe(574);
  expect(e.bloque, 'la duración que pusiste manda el resto del día').toBe(25);
  expect(e.dur, 'y dura lo que marca el aro').toBe(25);
  expect(e.siguientes, 'los bloques que vienen también son de 25').toEqual([25, 25, 25]);
  expect(e.aro, 'y el aro no vuelve a 45').toBe(25);
  expect(e.pendiente).toBe(false);
  expect(e.hechos).toBe(1);
});

/* EL ÚLTIMO BLOQUE NO OFRECE UN BLOQUE QUE NO EXISTE (recorrido del 6 nov. 2026). La ventana
   pintaba «Seguir con el bloque N+1» siempre, también con «Bloque 1 de 1 · hecho»: la media jornada
   elegida a las 12:00 ofrecía «Seguir con el bloque 2». Detrás del último solo queda la pausa de
   cierre, y se salta con «Ahora no», como cualquier otra. */
test('en el último bloque la ventana no ofrece seguir con el siguiente', async ({ page, context }) => {
  const errores = capturarErrores(page);
  const MEDIA = { fecha: '2026-09-18', opcion: 'media', desde: 720, cicloBase: 0, cambios: {} };
  await abrir(page, context, { ritmo: { dia: MEDIA } }, new Date('2026-09-18T12:00:00+02:00'));
  await page.getByRole('button', { name: 'Empezar jornada', exact: true }).click();
  await page.waitForTimeout(250);
  await terminarBloque(page);
  const modal = page.locator('[data-pace-modal-backdrop]');
  await expect(modal, 'GUARD: no es el último bloque').toContainText('Bloque 1 de 1 · hecho');
  await expect(modal.getByRole('button', { name: 'Hacer la pausa', exact: true })).toHaveCount(1);
  await expect(modal.getByRole('button', { name: /^Seguir con el bloque/ }), 'ofrece un bloque que no existe').toHaveCount(0);
  await expect(modal.getByRole('button', { name: 'Ahora no', exact: true })).toHaveCount(1);
  expect(errores).toEqual([]);
});

/* UN FOCO POR LIBRE TRAS EL ÚLTIMO BLOQUE ACABA CON LA VENTANA DE SIEMPRE (Ez, 2A del 7 nov. 2026).
   La pausa de cierre se salta al empezar otra cosa; antes, al acabar ese Foco, `ritmoBloqueTerminado`
   la volvía a abrir y la ventana repetía «Bloque 1 de 1 · hecho» con «Para cerrar, despacio». El
   Foco libre es de 3 min para acabar antes de la salida (13:00): lo de después lo cierra la 1A. */
test('tras el último bloque, un Foco por libre acaba con «Bloque terminado» y el cierre queda saltado', async ({ page, context }) => {
  const MEDIA = { fecha: '2026-09-18', opcion: 'media', desde: 720, cicloBase: 0, cambios: {} };
  await abrir(page, context, { ritmo: { dia: MEDIA } }, new Date('2026-09-18T12:00:00+02:00'));
  await page.getByRole('button', { name: 'Empezar jornada', exact: true }).click();
  await page.waitForTimeout(250);
  await terminarBloque(page);
  await expect(page.locator('[data-pace-modal-backdrop]'), 'GUARD: no es el último bloque').toContainText('Bloque 1 de 1 · hecho');
  await page.keyboard.press('Escape');
  /* Desde la 2.1 A de Ez (16 nov.) el aro cuenta el cierre y su botón es «Hacer la pausa»: para seguir
     por libre, «Cerrar la jornada» primero. */
  await vis(page, '[data-pace-aro-seguir]').click();
  await page.waitForTimeout(250);
  /* Lo que acabar el Foco libre no puede tocar: `ritmoPropuesta` ya no abre su ventana, pero la guarda
     de `ritmoBloqueTerminado` es la que evita que el día se recoloque desde la hora en que acaba
     (congelar lo hecho en `pasado`, mover `desde` y volver a abrir la pausa que empezar cerró). */
  const diaDe = () => page.evaluate(() => {
    const d = getState().ritmo.dia;
    return JSON.stringify({ pasado: d.pasado || null, desde: d.desde, pausa: d.pausa == null ? null : d.pausa });
  });
  await page.evaluate(() => setState({ focusMinutes: 3 }));
  /* «Seguir por libre» del aro retira el día y no arranca (Ez, A del 19 nov. 2026), así que el Foco
     libre se empieza por la otra puerta que lo arranca con el día aún puesto: «Seguir» de la ventana
     (`pace:ritmo-seguir`). Es la guarda de ritmoBloqueTerminado lo que esta prueba vigila. */
  await expect(vis(page, '[data-pace-cta]').first(), 'GUARD: el día cerrado').toHaveText('Seguir por libre');
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('pace:ritmo-seguir')));
  await page.waitForTimeout(250);
  await expect(vis(page, '[data-pace-cta]').first(), 'GUARD: el Foco libre corre').toHaveText(/Pausar/);
  const antes = await diaDe();
  await terminarBloque(page);
  expect(await page.evaluate(() => new Date().getHours() * 60 + new Date().getMinutes()), 'GUARD: el Foco libre acabó pasada la salida').toBeLessThan(13 * 60);
  const ventana = page.locator('[data-pace-modal-backdrop]');
  await expect(ventana).toContainText('Bloque terminado');
  await expect(ventana, 'la ventana repite la pausa de cierre').not.toContainText('Bloque 1 de 1');
  expect(await page.evaluate(() => Object.values(getState().ritmo.dia.estados || {}))).toEqual(['saltada']);
  expect(await diaDe(), 'el Foco libre recoloca el día terminado').toBe(antes);
});
