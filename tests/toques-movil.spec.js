/* PACE · E2E · EN EL MÓVIL, LOS BOTONES PEQUEÑOS SE TOCAN CON EL DEDO (v0.161.0)
 * ==============================================================================
 * El recorrido del 13 oct. encontró una treintena de botones del móvil por debajo de los
 * 32 px de alto. Ez pidió agrandar lo que se puede tocar sin cambiar cómo se ve
 * (app/ui/toques.css.jsx). Aquí se MIDE con el dedo, no con la caja: se recorre la columna
 * del centro del botón píxel a píxel y se cuenta cuánto alto responde a ese botón. Y se
 * comprueba que ningún botón le quita el centro a otro.
 *
 * Contra v0.160.0 cae: la zona tocable medía lo que la caja (18-29 px).
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { sembrar, conTiendaCerrada, irAlArtefacto } = require('./helpers');

test.use({ viewport: { width: 360, height: 718 }, hasTouch: true });

/* Alto que responde a `sel` (n-ésimo visible) en la columna de su centro, y si algún control
   visible de la pantalla tiene su centro tapado por otro. */
async function medir(page, sel, n) {
  return page.evaluate(([s, i]) => {
    const vis = (e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
    const el = [...document.querySelectorAll(s)].filter(vis)[i || 0];
    if (!el) return null;
    el.scrollIntoView({ block: 'center' });
    const b = el.getBoundingClientRect(); const x = b.left + b.width / 2;
    let alto = 0;
    for (let y = Math.max(0, b.top - 30); y <= Math.min(innerHeight - 1, b.bottom + 30); y++) {
      const t = document.elementFromPoint(x, y);
      if (t && (t === el || el.contains(t))) alto++;
    }
    /* Solo dentro de la pantalla del botón medido (una ventana, Ajustes, la barra, la visita…):
       lo que queda debajo de una ventana ya está tapado a propósito. La tarjeta de la visita
       cae sobre «Comienza» u otro botón de la home según la hora. */
    const raiz = el.closest('[data-pace-visita], [data-pace-completo-hoja], [data-pace-modal-card], [data-pace-tweaks-panel], aside, [data-pace-scene-card], [data-pace-session-root]') || document.body;
    const ctrl = (e) => e && e.closest('button, [role="button"], a[href]');
    const robados = [...raiz.querySelectorAll('button, [role="button"], a[href]')].filter(vis).filter((o) => {
      const c = o.getBoundingClientRect();
      const t = document.elementFromPoint(c.left + c.width / 2, c.top + c.height / 2);
      const quien = ctrl(t);
      return quien && quien !== o && !o.contains(quien) && !quien.contains(o) && raiz.contains(quien);
    }).map((o) => (o.innerText || o.getAttribute('aria-label') || '').trim().slice(0, 20));
    return { caja: Math.round(b.height), alto, robados };
  }, [sel, n]);
}

async function exigir(page, sel, minimo, nombre, n) {
  const m = await medir(page, sel, n);
  expect(m, 'no encuentro ' + nombre).not.toBeNull();
  expect(m.alto, nombre + ': se toca en ' + m.alto + ' px (la caja mide ' + m.caja + ')').toBeGreaterThanOrEqual(minimo);
  expect(m.robados, 'botones a los que otro les tapa el centro').toEqual([]);
}

test('bienvenida, home, barra y biblioteca', async ({ page, context }) => {
  await irAlArtefacto(page);
  await exigir(page, '[data-pace-scene-card] button[title]', 40, '«ES · EN»');
  await page.getByRole('button', { name: /^Comenzar$/ }).click();
  await exigir(page, '[data-pace-scene-card] [data-pace-toque]', 40, '«← Atrás»');
  await exigir(page, '[data-pace-semana-saltar]', 34, '«Ahora no, quiero probar primero»');
  /* Detrás, la visita guiada (PACE completo ya no va aquí: Ez, 26 nov. 2026). */
  await page.locator('[data-pace-semana-guardar]').click();
  await page.locator('[data-pace-visita]').waitFor();
  await exigir(page, '[data-pace-visita-saltar]', 40, '«Saltar la visita»');
  await exigir(page, '[data-pace-visita-siguiente]', 40, '«Siguiente» de la visita');
  await page.locator('[data-pace-visita-saltar]').click();
  await exigir(page, '[data-pace-toque]', 40, 'los minutos del foco');
  await page.getByRole('button', { name: /Abrir panel/ }).click();
  await exigir(page, '[data-pace-hoy-celda]', 40, 'el agua de la barra');
  await page.locator('aside[data-pace-sidebar]').getByRole('button', { name: /Abrir Mueve/ }).click();
  await exigir(page, '.pace-lib-link', 28, '«Tus rutinas»');
});

test('la pantalla de PACE completo, fuera de la bienvenida: «Entendido»', async ({ page, context }) => {
  await conTiendaCerrada(context); /* «Entendido» solo sale sin nada que comprar; si la web vende, van «Comprar» y «Ahora no» */
  await sembrar(context);
  await irAlArtefacto(page);
  await page.evaluate(() => window.paceAbrirCompleto());
  await exigir(page, '[data-pace-onb-comenzar]', 40, '«Entendido» de PACE completo');
});

test('la pantalla de PACE completo con la web vendiendo: «Comprar» y «Ahora no»', async ({ page, context }) => {
  await sembrar(context);
  await irAlArtefacto(page);
  await page.evaluate(() => window.paceAbrirCompleto());
  await exigir(page, '[data-pace-onb-vida]', 40, '«Comprar» de PACE completo');
  await exigir(page, '[data-pace-onb-ahora]', 40, '«Ahora no» de PACE completo');
});

test('ajustes, estadísticas y apoyo', async ({ page, context }) => {
  await sembrar(context);
  await irAlArtefacto(page);
  await page.keyboard.press('t');
  await expect(page.locator('.pace-aj-pild').first()).toBeVisible();
  await exigir(page, '.pace-aj-pild', 36, 'las píldoras de Ajustes', 4);
  await exigir(page, '.pace-aj-sw', 28, 'el interruptor de sonido');
  await exigir(page, '.pace-aj-cerrar', 40, 'la × de Ajustes');
  await exigir(page, '.pace-aj-paso > button', 36, 'el «−» de los vasos');
  /* Desde la 2A de Ez (22 oct. 2026), en el móvil «Tus datos» y su pie van en su propia hoja.
     Las tres entradas de las líneas de título: «Visita guiada ›», «Tu semana ›» y esta (3A del 27 oct.). */
  /* «Visita guiada ›» va entre la × y las píldoras del idioma, que distan 40 px: 30 de caja, 6
     libres arriba y las píldoras le pisan 3 abajo (toques.css.jsx). Mide 33; 36 se lo quitaría
     a las píldoras. */
  await exigir(page, '.pace-aj-sec-accion', 32, '«Visita guiada ›»', 0);
  await exigir(page, '.pace-aj-pild', 32, 'las píldoras del idioma, bajo «Visita guiada ›»', 0);
  /* «Escuchar ›» (Ez, A2 de la 6A, 9 nov. 2026) va en la línea del título «Oír», como «Visita guiada ›». */
  await exigir(page, '[data-pace-aj-escuchar]', 32, '«Escuchar ›»', 0);
  /* «Copias…» por su sección plegada y no por su orden: «Escuchar ›» suma una entrada delante. */
  await exigir(page, '[data-pace-aj-plegada] .pace-aj-sec-accion', 36, '«Copias, borrar y PACE completo ›»', 0);
  await page.locator('[data-pace-aj-plegada] .pace-aj-sec-accion').filter({ visible: true }).first().click();
  await exigir(page, '.pace-aj-volver', 36, 'la «‹» que vuelve de Tus datos');
  /* 16 oct. 2026 (auditoría): «Seguridad» y «Privacidad» medían 15 px de alto. */
  await exigir(page, '.pace-aj-pie a', 24, 'los enlaces del pie de Ajustes');
  await page.keyboard.press('Escape');
  await page.keyboard.press('s');
  await exigir(page, '[data-pace-stats-tabs] > button', 40, 'las pestañas de Estadísticas');
});

/* Caza del móvil (22 nov. 2026): «Ponle ritmo al día», en Estadísticas › Hoy, se tocaba en 15 px; y
   Foco, Pausa y Larga, que salen arriba en los móviles altos, en 26. Contra la 0.214.0 cae. */
test('«Ponle ritmo al día» en Estadísticas, y Foco, Pausa y Larga en un móvil alto', async ({ page, context }) => {
  await sembrar(context);
  await irAlArtefacto(page);
  await page.keyboard.press('s');
  await exigir(page, '[data-pace-hoy-volver]', 34, '«Ponle ritmo al día»');
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(400);
  for (let i = 0; i < 3; i++) await exigir(page, '[data-pace-tabs] > button', 38, 'Foco, Pausa y Larga (' + (i + 1) + ')', i);
});
