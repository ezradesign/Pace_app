/* PACE · LA VUELTA A LA PORTADA DESDE EL LOGO (Ez, 23 dic. 2026)
   En la web, el logo de la barra lateral pregunta y lleva a la landing aunque ya se use PACE.
   Lo que se vigila: que pregunte antes, que no se pierda nada, que se pueda volver, que las
   cosquillas de la vaca sigan y que la app instalada se quede como estaba. */
'use strict';

const fs = require('fs');
const path = require('path');
const { test, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto, RUTA_ARTEFACTO, CLAVE_ESTADO } = require('./helpers');

test.use({ serviceWorkers: 'block' });

const LOGO = '[data-pace-sidebar-logo]';
const AVISO = '[data-pace-portada-aviso]';
const cara = (page) => page.evaluate(() => document.documentElement.getAttribute('data-pace-cara'));
const boton = (page, nombre) => page.getByRole('dialog').getByRole('button', { name: nombre });

async function irALaPortada(page) {
  await page.locator(LOGO).click();
  await boton(page, 'Ir a la portada').click();
  await expect(page.locator('#pace-landing h1')).toBeVisible();
}

test('pregunta antes: «Quedarme» y Escape no salen de la app', async ({ page, context }) => {
  await sembrar(context, { sidebarCollapsed: false });
  await irAlArtefacto(page);
  await page.locator(LOGO).click();
  await expect(page.locator(AVISO)).toHaveAttribute('data-pace-portada-aviso', 'nada');
  await boton(page, 'Quedarme').click();
  await expect(page.locator(AVISO)).toHaveCount(0);
  await page.locator(LOGO).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator(AVISO)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator(AVISO)).toHaveCount(0);
  expect(await cara(page)).toBe('app');
});

test('lleva a la portada, recargar se queda en ella y «Abrir PACE» devuelve lo de antes', async ({ page, context }) => {
  await sembrar(context, { sidebarCollapsed: false });
  await irAlArtefacto(page);
  const antes = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).firstSeen, CLAVE_ESTADO);
  await irALaPortada(page);
  await page.reload();
  await expect(page.locator('#pace-landing h1')).toBeVisible();
  await page.locator('.pl-portada .pl-boton[data-pace-abrir]').click();
  await expect(page.locator('[data-pace-dial-number]')).toBeVisible();
  expect(await page.evaluate(() => location.hash)).toBe('');
  expect(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).firstSeen, CLAVE_ESTADO)).toEqual(antes);
  await page.reload();
  expect(await cara(page)).toBe('app');
});

test('Atrás del navegador vuelve a la app, y Adelante a la portada', async ({ page, context }) => {
  await sembrar(context, { sidebarCollapsed: false });
  await irAlArtefacto(page);
  await irALaPortada(page);
  await page.goBack();
  await expect(page.locator('[data-pace-dial-number]')).toBeVisible();
  await page.goForward();
  await expect(page.locator('#pace-landing h1')).toBeVisible();
});

/* Quien tiene eventos y no la marca pasa solo a la app; si la portada la ha pedido, no. El MUTANTE
   quita esa salvedad y tiene que echar de la portada. */
test('con eventos guardados, la portada pedida se queda', async ({ browser }) => {
  const INDEX = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const guarda = '  if (pedida) return;\n';
  if (INDEX.indexOf(guarda) < 0) throw new Error('GUARD: cara.js ya no mira `pedida` antes de la red de los eventos');
  for (const [html, esperada] of [[INDEX, 'landing'], [INDEX.replace(guarda, ''), 'app']]) {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await page.route((u) => u.pathname === '/index.html', (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: html }));
    await page.goto('/privacy.html');
    await page.evaluate(() => new Promise((ok, mal) => {
      const pet = indexedDB.open('pace.events', 1);
      pet.onupgradeneeded = () => pet.result.createObjectStore('contenedor');
      pet.onerror = mal;
      pet.onsuccess = () => {
        const tx = pet.result.transaction('contenedor', 'readwrite');
        tx.objectStore('contenedor').put(JSON.stringify({ events: [{ id: 'x' }] }), 'pace.events.v1');
        tx.oncomplete = () => { pet.result.close(); ok(); };
      };
    }));
    await page.goto(RUTA_ARTEFACTO + '#portada');
    if (esperada === 'app') await expect.poll(() => cara(page), 'MUTANTE').toBe('app');
    else { await page.waitForTimeout(800); expect(await cara(page)).toBe('landing'); }
    await ctx.close();
  }
});

test('con un Foco en marcha lo dice, y al volver sigue contando', async ({ page, context }) => {
  await sembrar(context, { sidebarCollapsed: false });
  await irAlArtefacto(page);
  await page.getByRole('button', { name: /^Empezar (foco|pausa)/ }).click();
  await expect.poll(() => page.evaluate(() => !!(JSON.parse(localStorage.getItem('pace.timer.v1') || '{}').endsAt))).toBe(true);
  const fin = await page.evaluate(() => JSON.parse(localStorage.getItem('pace.timer.v1')).endsAt);
  await page.locator(LOGO).click();
  await expect(page.locator(AVISO)).toHaveAttribute('data-pace-portada-aviso', 'foco');
  await boton(page, 'Ir a la portada').click();
  await expect(page.locator('#pace-landing h1')).toBeVisible();
  await page.locator('.pl-portada .pl-boton[data-pace-abrir]').click();
  await expect(page.locator('[data-pace-dial-number]')).toBeVisible();
  await expect.poll(() => page.evaluate(() => paceEnSesion() && paceFocoEmpezado())).toBe(true);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('pace.timer.v1')).endsAt)).toBe(fin);
});

test('con una pausa suelta empezada avisa de que se pierde', async ({ page, context }) => {
  await sembrar(context, { sidebarCollapsed: false, focusMode: 'pausa' });
  await irAlArtefacto(page);
  await page.getByRole('button', { name: /^Empezar (foco|pausa)/ }).click();
  await page.locator(LOGO).click();
  await expect(page.locator(AVISO)).toHaveAttribute('data-pace-portada-aviso', 'pausa');
  await expect(page.locator(AVISO)).toContainText('se pierde');
});

test('diez clics seguidos siguen siendo cosquillas: dan el logro y no preguntan', async ({ page, context }) => {
  await sembrar(context, { sidebarCollapsed: false });
  await irAlArtefacto(page);
  await page.locator(LOGO).click({ clickCount: 10, delay: 5 });
  await expect.poll(() => page.evaluate(() => !!getState().achievements['secret.cow.click'])).toBe(true);
  await page.waitForTimeout(500);
  await expect(page.locator(AVISO)).toHaveCount(0);
});

test('en la app instalada no hay portada: el logo solo hace cosquillas', async ({ page, context }) => {
  await context.addInitScript(() => {
    const o = window.matchMedia.bind(window);
    window.matchMedia = (q) => o(/display-mode:\s*browser/.test(q) ? '(min-width: 99999px)' : q);
  });
  await sembrar(context, { sidebarCollapsed: false });
  await page.goto(RUTA_ARTEFACTO + '#portada');
  await page.locator('[data-pace-dial-number]').waitFor({ state: 'visible' });
  await page.locator(LOGO).click();
  await page.waitForTimeout(500);
  await expect(page.locator(AVISO)).toHaveCount(0);
});

test.describe('en el móvil', () => {
  test.use({ viewport: { width: 360, height: 640 } });
  test('desde el cajón, la ventana cabe y Escape no cierra el cajón', async ({ page, context }) => {
    await sembrar(context, {});
    await irAlArtefacto(page);
    await page.locator('[data-pace-sidebar-open]').click();
    await page.locator(LOGO).click();
    await expect(page.locator(AVISO)).toBeVisible();
    for (const n of ['Ir a la portada', 'Quedarme']) await expect(page.getByRole('dialog').getByRole('button', { name: n }).last()).toBeInViewport({ ratio: 1 });
    await page.keyboard.press('Escape');
    await expect(page.locator(AVISO)).toHaveCount(0);
    await expect(page.locator('[data-pace-sidebar]')).toBeVisible();
  });
});
