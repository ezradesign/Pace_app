/* PACE · E2E · EL ARO MIDE SIEMPRE LO MISMO (Ez, 24 dic. 2026)
 * ===========================================================
 * Ez: «el círculo tiene que ser siempre del mismo tamaño si es posible y me gusta que cada actividad
 * tenga descripción». En el ordenador el aro se queda con el alto que deja la tarjeta del día, y sus
 * etiquetas crecían hasta tres filas: a 1906×867, 451 px por libre, 436 con la jornada de 9:00 y 342
 * con la empezada a las 0:36 (18 bloques). Ahora la zona de las etiquetas tiene un alto fijo
 * (ritmo.etiquetas.jsx) y el aro toma con la jornada el tamaño de las actividades
 * (home-geometry.horario.js).
 *
 *  · por libre, con la jornada, con 18 bloques y con la jornada cerrada, el mismo aro (±1 px);
 *  · sin haber visto las actividades en esa ventana, casi el mismo (±2 %): se calcula con lo que
 *    miden, PACE_CARTA_ALTO, que aquí se comprueba contra las de verdad;
 *  · con un día normal todas las paradas llevan su nombre; con uno cargado, siempre la que toca, y
 *    ninguna etiqueta pisa a otra ni se sale del panel.
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto, capturarErrores } = require('./helpers');
const { asentarGeometria } = require('./home.helpers');

const HOY = '2026-12-24';
const JORNADA = { fecha: HOY, opcion: 'jornada', desde: 540, cicloBase: 0, cambios: {} };
const VENTANAS = [[1906, 867], [1536, 734], [1366, 650], [1280, 720]];

async function abrir(page, context, w, h, hora, extra) {
  await page.setViewportSize({ width: w, height: h });
  await sembrar(context, Object.assign({ focusMinutes: 45 }, extra || {}));
  await page.clock.install({ time: new Date(HOY + 'T' + hora + ':00+01:00') });
  await irAlArtefacto(page);
  await page.evaluate(() => document.fonts.ready);
  expect(await asentarGeometria(page), 'el aro no se asentó').toBe(true);
}
async function elegir(page) {
  await page.evaluate(() => ritmoElegir('jornada'));
  await page.waitForTimeout(300);
  expect(await asentarGeometria(page), 'el aro no se asentó').toBe(true);
}

function medir(page) {
  return page.evaluate(() => {
    const body = document.querySelector('[data-pace-home-body]');
    const lin = document.querySelector('[data-pace-ritmo-linea]');
    const o = { aro: Math.round(document.querySelector('[data-pace-dial-fit]').getBoundingClientRect().width), sobra: body.scrollHeight - body.clientHeight, paradas: 0 };
    if (!lin) return o;
    const etiq = [...lin.querySelectorAll('[data-pace-ritmo-etiq]')];
    const cajas = etiq.map((e) => e.getBoundingClientRect());
    const panel = lin.closest('.pace-rt-panel').getBoundingClientRect();
    const nombre = (e) => e.querySelector('.pace-rt-n').getClientRects().length > 0;
    o.paradas = etiq.length;
    o.sinNombre = etiq.filter((e) => !nombre(e)).length;
    o.sinHora = etiq.filter((e) => !e.querySelector('.pace-rt-h').getClientRects().length).length;
    o.tocaConNombre = nombre(lin.querySelector('.pace-rt-toca [data-pace-ritmo-etiq]'));
    o.pisadas = cajas.filter((a, i) => cajas.some((b, j) => j > i && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1)).length;
    o.fuera = cajas.filter((c) => c.left < panel.left + 2 || c.right > panel.right - 2 || c.bottom > panel.bottom - 2).length;
    return o;
  });
}
function sinPisarse(m, donde) {
  expect(m.sinHora, donde + ': una parada sin hora').toBe(0);
  expect(m.tocaConNombre, donde + ': la parada que toca, sin nombre').toBe(true);
  expect(m.pisadas, donde + ': etiquetas que se pisan').toBe(0);
  expect(m.fuera, donde + ': etiquetas fuera del panel').toBe(0);
  expect(m.sobra, donde + ': la home pide scroll').toBeLessThanOrEqual(1);
}

for (const [w, h] of VENTANAS) {
  test(`a ${w}×${h}, el mismo aro por libre, con la jornada y con la jornada cerrada`, async ({ page, context }) => {
    const errores = capturarErrores(page);
    await abrir(page, context, w, h, '09:00');
    const libre = await medir(page);
    /* Lo que miden las actividades con su tarjeta es lo que el motor supone sin recuerdo. */
    const alto = await page.evaluate(() => ({
      hay: document.querySelector('[data-pace-activitybar]').offsetHeight + document.querySelector('[data-pace-spc]').offsetHeight,
      dice: PACE_CARTA_ALTO - PACE_CARTA_APRIETA * parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pace-home-squeeze')),
    }));
    expect(Math.abs(alto.hay - alto.dice), `las actividades miden ${alto.hay} y PACE_CARTA_ALTO dice ${alto.dice}`).toBeLessThanOrEqual(3);

    await elegir(page);
    const dia = await medir(page);
    expect(dia.paradas, 'GUARD: la línea del día no tiene etiquetas').toBeGreaterThan(6);
    expect(Math.abs(dia.aro - libre.aro), `con la jornada, el aro de por libre (${libre.aro}), no ${dia.aro}`).toBeLessThanOrEqual(1);
    expect(dia.sinNombre, 'un día normal lleva el nombre en todas sus paradas').toBe(0);
    sinPisarse(dia, 'la jornada');

    await page.clock.setSystemTime(new Date(HOY + 'T17:40:00+01:00'));
    await page.evaluate(() => setState((s) => Object.assign({}, s)));
    await expect(page.locator('[data-pace-ritmo-estado="hecho"]')).toBeVisible();
    expect(await asentarGeometria(page)).toBe(true);
    const cerrada = await medir(page);
    expect(Math.abs(cerrada.aro - libre.aro), `cerrada, el aro de por libre (${libre.aro}), no ${cerrada.aro}`).toBeLessThanOrEqual(1);
    expect(errores).toEqual([]);
  });

  test(`a ${w}×${h}, empezar de madrugada (18 bloques) no encoge el aro`, async ({ page, context }) => {
    await abrir(page, context, w, h, '00:36');
    const libre = await medir(page);
    await elegir(page);
    await page.locator('[data-pace-cta]').filter({ visible: true }).first().click();
    await page.waitForTimeout(400);
    expect(await asentarGeometria(page)).toBe(true);
    const m = await medir(page);
    expect(m.paradas, 'GUARD: el día no salió cargado').toBeGreaterThan(15);
    expect(Math.abs(m.aro - libre.aro), `con 18 bloques, el aro de por libre (${libre.aro}), no ${m.aro}`).toBeLessThanOrEqual(1);
    sinPisarse(m, '18 bloques');
  });

  test(`a ${w}×${h}, sin haber visto las actividades en esa ventana, casi el mismo aro`, async ({ page, context, browser }) => {
    await abrir(page, context, w, h, '09:00');
    const libre = await medir(page);
    const otro = await browser.newContext({ baseURL: test.info().project.use.baseURL, locale: 'es-ES', timezoneId: 'Europe/Madrid' });
    const nueva = await otro.newPage();
    await abrir(nueva, otro, w, h, '09:00', { ritmo: { dia: JORNADA } });
    const m = await medir(nueva);
    await otro.close();
    expect(m.paradas, 'GUARD: no abrió con la jornada').toBeGreaterThan(6);
    expect(Math.abs(m.aro - libre.aro), `sin recuerdo, ${m.aro}; por libre, ${libre.aro}`).toBeLessThanOrEqual(libre.aro * 0.02);
  });
}

test('ritmoRepartir: en una fila si cabe, sin cruzar un hilo con un texto, y dice cuál no cabe', async ({ page }) => {
  await irAlArtefacto(page);
  const r = await page.evaluate(() => {
    const dias = (n, w) => Array.from({ length: n }, (_, i) => ({ x: (i + 1) * 1000 / (n + 1), w }));
    const cruza = (l, s) => l.some((a, i) => s[i].fila === 1 && l.some((b, j) => s[j].fila === 0 && a.x > b.x + s[j].dx - b.w / 2 && a.x < b.x + s[j].dx + b.w / 2));
    const dos = dias(16, 95), uno = ritmoRepartir(dias(8, 90), 1000, 1), rd = ritmoRepartir(dos, 1000, 2);
    return { uno: uno.sitios && uno.sitios.every((s) => s.fila === 0 && s.dx === 0), dos: !!rd.sitios, cruza: rd.sitios ? cruza(dos, rd.sitios) : null, falla: ritmoRepartir(dias(16, 95), 1000, 1).falla };
  });
  expect(r.uno).toBe(true);
  expect(r.dos).toBe(true);
  expect(r.cruza).toBe(false);
  expect(r.falla).toBeGreaterThan(0);
});
