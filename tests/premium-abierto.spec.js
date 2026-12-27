/* PACE · E2E · HASTA v1, LAS RUTINAS PREMIUM ESTAN ABIERTAS
 * =========================================================
 * Decision de Ez (6 oct. 2026): el cobro llega despues de cerrar Android, asi
 * que hasta v1 todas las rutinas premium se pueden usar y los testers de la
 * prueba cerrada las prueban. Se siguen viendo con su «Premium» (dice que seran
 * de pago), pero sin «Pronto». Desde el 20 oct. 2026 tambien el constructor de
 * «Tus rutinas» (Ez: Google tiene que poder revisar toda la app en Play, y en
 * Android no hay codigo ni compra que lo abra). Abrir hasta v1 no es tener PACE
 * completo: `hasPremiumEntitlement` sigue en false sin codigo ni compra.
 * El interruptor es `PREMIUM_ABIERTO_HASTA_V1` (app/state-entitlement.jsx).
 *
 * Contra la version anterior fallan las dos: la tarjeta salia bloqueada, y
 * contra v0.173.2 la segunda: el constructor seguia cerrado.
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { sembrar, conTiendaCerrada, irAlArtefacto, overlaySuperior, capturarErrores } = require('./helpers');

test.beforeEach(async ({ context }) => { await conTiendaCerrada(context); await sembrar(context, { pasoV1: null }); });

test('una rutina premium de Estira sale abierta, con su «PACE completo» y sin «Pronto», y se empieza', async ({ page }) => {
  const errores = capturarErrores(page);
  await irAlArtefacto(page);
  await page.getByRole('button', { name: /^Estira/ }).click();
  const tarjeta = page.locator('[data-pace-lib-card="move.spine.waves"]');
  await expect(tarjeta).toBeVisible();
  await expect(tarjeta).not.toHaveAttribute('data-locked', '1');
  await expect(tarjeta).toContainText('PACE completo');
  await expect(tarjeta).not.toContainText('Pronto');
  /* En toda la biblioteca de Estira no queda ninguna bloqueada. */
  await expect(page.locator('[data-pace-lib-card][data-locked="1"]')).toHaveCount(0);

  await tarjeta.getByRole('button').first().click();
  await overlaySuperior(page).getByRole('button', { name: 'Empezar', exact: true }).click();
  await expect(page.locator('[data-pace-session-root]')).toHaveCount(1);
  expect(errores).toEqual([]);
});

test('hasta v1 se abren las rutinas y «Tus rutinas», sin que eso sea tener PACE completo', async ({ page }) => {
  await irAlArtefacto(page);
  const acceso = await page.evaluate(() => ({
    rutina: window.canAccessRoutine('move.spine.waves'),
    constructor: typeof window.puedeCrearRutinas === 'function' && window.puedeCrearRutinas(),
    completo: window.hasPremiumEntitlement(),
  }));
  expect(acceso.rutina, 'la rutina premium sigue cerrada').toBe(true);
  expect(acceso.constructor, '«Tus rutinas» sigue cerrado hasta v1').toBe(true);
  expect(acceso.completo, 'abrir hasta v1 no es tener PACE completo: sin codigo ni compra, false').toBe(false);
});

/* ABIERTO POR CANAL (Ez, 9 dic. 2026): la web se cierra sola cuando su tienda vende; Android y el
   iPhone siguen abiertos aunque la web venda. Contra la 0.222.0 falla: con el enlace puesto la web
   seguía abierta, porque solo mandaba el interruptor. */
const ENLACE = { vida: '/index.html#tienda-vida', mes: null };
const ponerEnlace = (page) => page.evaluate((e) => { window.PACE_TIENDA_WEB.enlaces = e; }, ENLACE);
const abierto = (page) => page.evaluate(() => ({
  hastaV1: window.paceAbiertoHastaV1(),
  rutina: window.canAccessRoutine('move.spine.waves'),
  constructor: window.puedeCrearRutinas(),
  bienvenida: window.paceBienvenidaCompleto(),
}));

test('en la web: abierta sin enlace de pago; con el enlace, cerrada y vendiendo', async ({ page }) => {
  await irAlArtefacto(page);
  expect(await abierto(page)).toEqual({ hastaV1: true, rutina: true, constructor: true, bienvenida: 'abierto' });
  await ponerEnlace(page);
  expect(await abierto(page)).toEqual({ hastaV1: false, rutina: false, constructor: false, bienvenida: 'compra' });
});

for (const plataforma of ['android', 'ios']) {
  test('en ' + plataforma + ', aunque la web venda, todo sigue abierto hasta v1', async ({ page, context }) => {
    await context.addInitScript((p) => {
      window.Capacitor = { getPlatform: () => p, isNativePlatform: () => true,
        Plugins: { App: { addListener: () => ({ remove() {} }), minimizeApp: () => Promise.resolve() } } };
    }, plataforma);
    await irAlArtefacto(page);
    await ponerEnlace(page);
    expect(await abierto(page)).toEqual({ hastaV1: true, rutina: true, constructor: true, bienvenida: 'abierto' });
  });
}
