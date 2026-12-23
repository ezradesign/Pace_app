/* PACE · E2E · EL PAISAJE POR ESTACIONES
 * =====================================
 * El dibujo de una estación se turna con los de día en sus tres meses, nunca sale de noche, y una
 * estación sin dibujo deja el turno como estaba. Los nombres son de prueba: así vale antes y después
 * de que lleguen los dibujos.
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { irAlArtefacto } = require('./helpers');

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
    const sinHueco = window.paceEscenaDe(new Date(2026, 0, 14, 13));
    Object.keys(E).forEach((k) => { E[k] = ['prueba-' + k]; });
    return { vacias, sinHueco, dia: [10, 13, 17].map(vistas), noche: vistas(23) };
  });
  const i = 'prueba-invierno', p = 'prueba-primavera', v = 'prueba-verano', o = 'prueba-otono';
  const meses = [i, i, p, p, p, v, v, v, o, o, o, i];
  expect(r.vacias).toEqual(['', '', '', '']);
  expect(r.sinHueco).toBe('mediodia');
  expect(r.dia).toEqual([meses, meses, meses]);
  expect(r.noche).toEqual(Array(12).fill(''));
});
