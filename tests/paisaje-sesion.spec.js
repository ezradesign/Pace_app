/* PACE · E2E · EL PAISAJE EN LA PAUSA (Ez, 27 dic. 2026)
 * =====================================================
 * La escena de la home sigue detrás de la sesión, de la cuenta atrás al cierre: es la misma, no se pulsa, no tapa nada, casi
 * no lleva tinta donde se lee y, en una pantalla baja, empieza debajo del título. En el teléfono no sale, y «Tus rutinas» no toca la ×.
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto } = require('./helpers');

async function respirar(page) {
  await page.getByRole('button', { name: /^Respira/ }).first().click();
  await page.getByRole('heading', { name: 'Coherente 5·5', exact: true }).locator('visible=true').first().click();
  await page.locator('[data-pace-session-root]').waitFor();
}

/* Lo que pinta la lámina de la sesión, y dónde cae su borde de arriba (el dibujo mide 1365 × 768). */
const lamina = (page) => page.evaluate(() => {
  const raiz = document.querySelector('[data-pace-session-root]'), cs = getComputedStyle(raiz, '::before');
  const dibujo = (x) => (x.maskImage.match(/url\("([^"]+)"\)/) || [])[1];
  const alfas = [...cs.backgroundImage.matchAll(/\/ ([\d.]+)\)/g)].map((m) => Number(m[1]));
  return {
    misma: !!dibujo(cs) && dibujo(cs) === dibujo(getComputedStyle(document.querySelector('[data-pace-main-content]'), '::before')),
    z: cs.zIndex, pulsa: cs.pointerEvents, alfas, posicion: cs.maskPosition,
    titulo: document.querySelector('[data-pace-session-title]').getBoundingClientRect().bottom,
  };
});

test('la sesión y su cierre llevan el paisaje de la home, detrás de todo y claro en el centro', async ({ page, context }) => {
  await sembrar(context);
  await page.setViewportSize({ width: 1440, height: 900 });
  await irAlArtefacto(page);
  await respirar(page);
  const mirar = async () => {
    const r = await lamina(page);
    expect(r.misma).toBe(true);
    expect([r.z, r.pulsa]).toEqual(['-1', 'none']);
    expect(r.alfas).toHaveLength(4);
    expect(r.alfas[1]).toBeLessThan(0.08);
    expect(r.alfas[0]).toBeGreaterThan(r.alfas[1] * 4);
  };
  await mirar();
  await page.getByRole('button', { name: 'Empezar ahora' }).click();
  await page.getByRole('button', { name: /Terminar/ }).click();
  await expect(page.locator('[data-pace-session-done]')).toBeVisible();
  await mirar();
});

test('en una pantalla baja, el dibujo empieza debajo del nombre de la rutina', async ({ page, context }) => {
  await sembrar(context);
  await page.setViewportSize({ width: 1536, height: 710 });
  await irAlArtefacto(page);
  await respirar(page);
  const r = await lamina(page);
  /* 1536 de ancho son 864 de alto: no cabe en 710, así que manda el tope de arriba. */
  const tope = r.posicion.match(/max\(100%, ([\d.]+)px\)/);
  expect(tope, r.posicion).not.toBeNull();
  expect(Number(tope[1])).toBeGreaterThanOrEqual(r.titulo - 1);
});

test('en el teléfono, la sesión no lleva paisaje y la home sí', async ({ page, context }) => {
  await sembrar(context);
  await page.setViewportSize({ width: 360, height: 740 });
  await irAlArtefacto(page);
  await respirar(page);
  const pinta = (sel) => page.evaluate((x) => getComputedStyle(document.querySelector(x), '::before').content, sel);
  expect(await pinta('[data-pace-session-root]')).toBe('none');
  expect(await pinta('[data-pace-main-content]')).not.toBe('none');
});

test('en el teléfono, «Tus rutinas» no toca la × de la biblioteca', async ({ page, context }) => {
  await sembrar(context);
  await page.setViewportSize({ width: 360, height: 740 });
  await irAlArtefacto(page);
  await page.getByRole('button', { name: /^Mueve/ }).first().click();
  const enlace = page.locator('.pace-lib-hd .pace-lib-link').locator('visible=true');
  await expect(enlace).toBeVisible();
  await page.waitForTimeout(500);
  const [a, x] = [await enlace.boundingBox(), await page.locator('[data-pace-modal-close]').boundingBox()];
  expect(a.y).toBeGreaterThanOrEqual(x.y + x.height - 1);
});
