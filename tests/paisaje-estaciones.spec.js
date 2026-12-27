/* PACE · E2E · EL PAISAJE POR ESTACIONES
 * =====================================
 * El dibujo de una estación se turna con los de día en sus tres meses, nunca sale de noche, y una
 * estación sin dibujo deja el turno como estaba. Ahí los nombres son de prueba. Y todo nombre de verdad
 * tiene su dibujo, que en el teléfono empieza debajo de los minutos.
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto } = require('./helpers');

test('cada mes saca su estación, de día y sin repetir la de otra', async ({ page }) => {
  await irAlArtefacto(page);
  const r = await page.evaluate(() => {
    const E = window.PACE_ESTACIONES;
    const vistas = (hora) => Array.from({ length: 12 }, (_, mes) => {
      const s = new Set();
      for (let dia = 1; dia <= 28; dia++) s.add(window.paceEscenaDe(new Date(2026, mes, dia, hora)));
      return [...s].filter((e) => e.startsWith('prueba-')).join();
    });
    Object.keys(E).forEach((k) => { E[k] = []; });
    const vacias = [10, 13, 17, 23].map((h) => vistas(h).join(''));
    const sinHueco = window.PACE_ESCENAS.mediodia.includes(window.paceEscenaDe(new Date(2026, 0, 14, 13)));
    Object.keys(E).forEach((k) => { E[k] = ['prueba-' + k]; });
    return { vacias, sinHueco, dia: [10, 13, 17].map(vistas), noche: vistas(23) };
  });
  const i = 'prueba-invierno', p = 'prueba-primavera', v = 'prueba-verano', o = 'prueba-otono';
  const meses = [i, i, p, p, p, v, v, v, o, o, o, i];
  expect(r.vacias).toEqual(['', '', '', '']);
  expect(r.sinHueco).toBe(true);
  expect(r.dia).toEqual([meses, meses, meses]);
  expect(r.noche).toEqual(Array(12).fill(''));
});

test('todas las escenas del turno tienen su dibujo, y se descarga', async ({ page }) => {
  await irAlArtefacto(page);
  const malas = await page.evaluate(async () => {
    const listas = { ...window.PACE_ESCENAS, ...window.PACE_ESTACIONES };
    const nombres = [...new Set(Object.values(listas).flat())];
    const raiz = document.documentElement, caja = document.querySelector('[data-pace-main-content]');
    const fallos = [], rutas = new Set();
    for (const n of nombres) {
      raiz.setAttribute('data-pace-escena', n);
      const m = getComputedStyle(caja, '::before').maskImage.match(/url\("([^"]+)"\)/);
      if (!m) { fallos.push(n); continue; }
      rutas.add(m[1]);
      const im = new Image(); im.src = m[1];
      await im.decode().catch(() => fallos.push(n));
    }
    return { fallos, distintas: rutas.size === nombres.length, total: nombres.length };
  });
  expect(malas).toEqual({ fallos: [], distintas: true, total: 16 });
});

for (const alto of [640, 740]) {
  test('en el teléfono el dibujo no pasa por detrás de los minutos (360x' + alto + ')', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: alto });
    await irAlArtefacto(page);
    const r = await page.evaluate(() => {
      const caja = document.querySelector('[data-pace-main-content]');
      const nombres = Object.values({ ...window.PACE_ESCENAS, ...window.PACE_ESTACIONES }).flat();
      return {
        /* Los dieciséis van arriba, a los hombros del aro: apoyados abajo, siete quedaban detrás de él (27 dic. 2026). */
        abajo: nombres.filter((n) => {
          document.documentElement.setAttribute('data-pace-escena', n);
          const cs = getComputedStyle(caja, '::before');
          return cs.maskSize.split(' ')[0] !== '100%' || /bottom|100%|calc/.test(cs.maskPosition.split(' ').slice(1).join(' '));
        }),
        tinta: Math.min(...nombres.map((n) => {
          document.documentElement.setAttribute('data-pace-escena', n);
          return parseFloat(getComputedStyle(caja, '::before').backgroundImage.match(/\) ([\d.]+)px/)[1]);
        })),
        minutos: document.querySelector('[data-pace-minutos]').getBoundingClientRect().bottom - caja.getBoundingClientRect().top,
      };
    });
    expect(r.abajo).toEqual([]);
    expect(r.tinta).toBeGreaterThanOrEqual(r.minutos - 1);
  });
}

test('en la biblioteca de Mueve la × queda por encima del paisaje', async ({ page, context }) => {
  await sembrar(context);
  await page.setViewportSize({ width: 1280, height: 720 });
  await irAlArtefacto(page);
  await page.locator('[data-pace-activitybar-chip]', { hasText: 'Mueve' }).first().click();
  const cerrar = page.locator('[data-pace-modal-close]');
  await expect(cerrar).toBeVisible();
  expect(await cerrar.evaluate((b) => Number(getComputedStyle(b).zIndex))).toBeGreaterThan(0);
});
