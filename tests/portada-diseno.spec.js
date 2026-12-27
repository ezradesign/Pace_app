/* PACE · LA PORTADA CON EL DISEÑO DE /premium (Ez, 27 dic. 2026: «Sí, el mismo diseño»)
 * ====================================================================================
 * Ez echó en falta en la web las tarjetas de colores de Respira y las demás: estaban en /premium y la portada
 * seguía con el diseño de noviembre. Ahora las dos se ven igual. Lo que se vigila:
 *  · las cuatro tarjetas, del mismo color que en /premium, y lo que es gratis y lo que no, con sus mismas palabras;
 *  · la línea del margen se llena al bajar y nada sale de la ventana, de 320 a 1920 px, en los dos idiomas;
 *  · devolver una compra lleva a /desistir, no a escribir un correo;
 *  · quien ya usa PACE, que lleva la portada escondida en su index.html, no descarga ni una de sus fotos.
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto, RUTA_ARTEFACTO, capturarErrores } = require('./helpers');

test.use({ storageState: { cookies: [], origins: [] }, serviceWorkers: 'block' });

/* Lo que se lee en una hoja o una tarjeta, sin el idioma escondido. */
const leer = (page, raiz, pre) => page.evaluate(([r, p]) => {
  const de = (e, s) => [...e.querySelectorAll(s)].filter((x) => x.getClientRects().length).map((x) => x.innerText.trim());
  const caja = document.querySelector(r);
  return {
    pausas: [...caja.querySelectorAll('.' + p + 'pausas > div')].map((d) => [d.innerText.trim(), getComputedStyle(d).backgroundColor]),
    hojas: [...caja.querySelectorAll('.' + p + 'hoja')].map((h) => de(h, 'h2, .' + p + 'sub, li b, li small')),
    promesas: de(caja, '.' + p + 'promesas li'),
  };
}, [raiz, pre]);

for (const idioma of ['es', 'en']) {
  test('las tarjetas de color y lo que es gratis dicen lo mismo que /premium · ' + idioma, async ({ page }) => {
    await page.goto('/premium/index.html?lang=' + idioma);
    const premium = await leer(page, 'main', '');
    const errores = capturarErrores(page);
    await page.goto(RUTA_ARTEFACTO + '?lang=' + idioma);
    await expect(page.locator('#pace-landing h1')).toBeVisible();
    const portada = await leer(page, '#pace-landing', 'pl-');
    expect(premium.pausas, 'GUARD: /premium ya no tiene sus cuatro tarjetas').toHaveLength(4);
    expect(portada).toEqual(premium);
    expect(errores).toEqual([]);
  });
}

test('la línea del margen se llena al bajar, y las paradas pasadas se quedan hechas', async ({ page }) => {
  await page.goto(RUTA_ARTEFACTO);
  const paradas = await page.locator('.pl-parada').count();
  expect(paradas).toBe(5);
  await expect(page.locator('.pl-parada.hecha')).toHaveCount(0);
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.locator('.pl-parada.hecha')).toHaveCount(paradas);
  await page.evaluate(() => scrollTo(0, 0));
  await expect(page.locator('.pl-parada.hecha')).toHaveCount(0);
});

test('nada sale de la ventana ni se parte, de 320 a 1920 px, en los dos idiomas', async ({ page }) => {
  for (const idioma of ['es', 'en']) {
    await page.goto(RUTA_ARTEFACTO + '?lang=' + idioma);
    for (const [w, h] of [[320, 568], [360, 740], [430, 932], [600, 900], [700, 900], [820, 1180], [900, 700], [960, 640], [1140, 800], [1366, 768], [1920, 1080]]) {
      await page.setViewportSize({ width: w, height: h });
      const mal = await page.evaluate(() => {
        const vistos = [...document.querySelectorAll('#pace-landing :is(h1, h2, p, li, a, button, summary, img)')].filter((e) => e.getClientRects().length);
        const out = vistos.filter((e) => { const c = e.getBoundingClientRect(); return c.left < -0.5 || c.right > document.documentElement.clientWidth + 0.5; }).map((e) => e.tagName + ' ' + (e.innerText || e.alt).slice(0, 40));
        if (document.documentElement.scrollWidth > innerWidth) out.push('scroll lateral');
        const a = document.querySelector('#pace-landing .pl-idioma').getBoundingClientRect();
        const h1 = document.querySelector('#pace-landing h1'), alto = parseFloat(getComputedStyle(h1).lineHeight);
        const r = document.createRange(); r.selectNodeContents(h1);
        /* La caja de la letra es más alta que su línea (Cormorant): se mide la línea, que es lo que se ve. */
        for (const b of r.getClientRects()) {
          const aire = Math.max(0, (b.height - alto) / 2);
          if (b.width && b.right > a.left && b.left < a.right && b.bottom - aire > a.top && b.top + aire < a.bottom) { out.push('el titular pisa ES·EN'); break; }
        }
        return out;
      });
      expect(mal, idioma + ' ' + w + '×' + h).toEqual([]);
    }
  }
});

test('devolver una compra lleva a /desistir, en los dos idiomas', async ({ page }) => {
  for (const idioma of ['es', 'en']) {
    await page.goto(RUTA_ARTEFACTO + '?lang=' + idioma);
    const pregunta = page.locator('.pl-preg details').last();
    await pregunta.locator('summary').click();
    await expect(pregunta.locator('a:visible')).toHaveAttribute('href', '/desistir/');
  }
});

/* La portada viaja dentro del index.html de todos. El MUTANTE es la misma página con la portada delante: ahí sí las pide. */
test('quien ya usa PACE no descarga las fotos de la portada', async ({ page, context }) => {
  const pedidas = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (/^\/(premium|beta)\//.test(u.pathname)) pedidas.push(u.pathname); });
  await sembrar(context, {});
  await irAlArtefacto(page);
  await page.waitForLoadState('networkidle');
  expect(pedidas).toEqual([]);
  await page.goto(RUTA_ARTEFACTO + '#portada');   // la cara se recarga sola, como con el logo de la app
  await expect(page.locator('#pace-landing h1')).toBeVisible();
  await expect.poll(() => pedidas.length, 'GUARD: con la portada delante sí se piden').toBeGreaterThan(0);
});
