/* PACE · E2E · LA JORNADA SIGUE SOLA (Ez, 1 ene. 2027)
 * =====================================================
 * Auditoría del 27 dic. 2026: con la jornada en marcha, si no se contestaba a la primera pausa, el
 * bloque siguiente no empezaba y no había más avisos en todo el día. Ahora arranca a la hora que
 * dijo el aviso, y con dos pausas seguidas sin contestar PACE se para y avisa de que espera.
 * Reglas: app/state-ritmo.sigue.jsx. Reloj: app/focus/FocusTimer.sigue.jsx.
 *
 * Contra main caen todas menos la de «tarde» (allí nunca arrancaba nada).
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto, capturarErrores } = require('./helpers');

const NUEVE = new Date('2026-09-18T09:00:00+02:00');
const DIA = { fecha: '2026-09-18', opcion: 'jornada', desde: 540, cicloBase: 0, cambios: {} };
const cta = (p) => p.locator('[data-pace-cta]');
const rotulo = (p) => p.locator('[data-pace-dial-label]').first();
const dia = (p) => p.evaluate(() => getState().ritmo.dia);
const corre = (p) => p.evaluate(() => { const t = JSON.parse(localStorage.getItem('pace.timer.v1') || 'null'); return !!(t && t.endsAt > Date.now()); });

/* De fondo y con permiso: los avisos se apuntan en `__avisos`. */
async function deFondo(context) {
  await context.addInitScript(() => {
    window.__oculta = true; window.__avisos = [];
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (window.__oculta ? 'hidden' : 'visible') });
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => !!window.__oculta });
    const Falsa = function (title, o) { window.__avisos.push({ title, body: (o || {}).body }); };
    Falsa.permission = 'granted'; Falsa.requestPermission = () => Promise.resolve('granted');
    Object.defineProperty(window, 'Notification', { configurable: true, value: Falsa });
    if (navigator.serviceWorker) Object.defineProperty(navigator.serviceWorker, 'getRegistration', { configurable: true, value: () => Promise.resolve(undefined) });
  });
}
async function abrir(page, context, extra) {
  await sembrar(context, Object.assign({ soundOn: false, notifyFocusEnd: true, ritmo: { dia: DIA } }, extra || {}));
  await context.clock.install({ time: NUEVE });
  await irAlArtefacto(page);
  await cta(page).click();
  await expect.poll(() => corre(page), { message: 'GUARD: el bloque 1 no arrancó' }).toBe(true);
}
/* Hasta una hora del día, a saltos de un minuto (`fastForward`: con `runFor` cada segundo repinta y no acaba),
   con un respiro para que React y los candados corran. */
async function hasta(page, hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  const fin = new Date(NUEVE); fin.setHours(h, m, 5, 0);
  for (let i = 0; i < 600; i++) {
    const queda = fin.getTime() - await page.evaluate(() => Date.now());
    if (queda <= 0) break;
    await page.clock.fastForward(Math.min(queda, 60000));
    await page.waitForTimeout(8);
  }
  for (let i = 0; i < 4; i++) { await page.clock.runFor(600); await page.waitForTimeout(40); }
}
const hora = (min) => String(Math.floor(min / 60)).padStart(2, '0') + ':' + String(Math.round(min % 60)).padStart(2, '0');
/* La hora a la que el plan pone el bloque `n`. */
const empiezaA = (p, n) => p.evaluate((k) => ritmoPlan(getState()).m.focos[k - 1].desde, n);

test('de fondo y sin contestar: el bloque 2 arranca a la hora del aviso; tras la segunda pausa, PACE se para y lo dice una vez', async ({ page, context }) => {
  const errores = capturarErrores(page);
  await deFondo(context);
  await abrir(page, context);
  const dos = await empiezaA(page, 2);
  await hasta(page, hora(dos - 2));
  expect(await corre(page), 'arrancó antes de que acabara la pausa').toBe(false);
  await hasta(page, hora(dos));
  await expect(rotulo(page)).toHaveText('Bloque 2 de 9');
  expect(await corre(page), 'el bloque 2 no arrancó a su hora').toBe(true);
  expect((await dia(page)).estados).toEqual({ 1: 'saltada' });

  const tres = await empiezaA(page, 3);
  await hasta(page, hora(tres));
  expect(await corre(page), 'siguió contando sin nadie delante').toBe(false);
  await hasta(page, hora(tres + 60));
  expect(await corre(page)).toBe(false);
  await expect(cta(page)).toHaveText('Empezar bloque 3');
  const avisos = await page.evaluate(() => window.__avisos);
  expect(avisos.map((a) => a.title).filter((x) => x === 'Tu jornada te espera')).toHaveLength(1);
  expect(avisos[avisos.length - 1].body).toBe('Cuando vuelvas, sigue con el bloque 3 de 9.');
  expect(avisos).toHaveLength(3);
  expect(await page.evaluate(() => getState().cycle), 'contó un bloque de más').toBe(2);

  /* De vuelta: se empieza a mano y la cuenta vuelve a cero. */
  await page.evaluate(() => { window.__oculta = false; document.dispatchEvent(new Event('visibilitychange')); });
  await cta(page).click();
  await expect.poll(() => corre(page)).toBe(true);
  expect((await dia(page)).sinContestar).toBe(0);
  expect(errores).toEqual([]);
});

test('«Ahora no» es contestar: la jornada sigue, y la ventana no se queda abierta', async ({ page, context }) => {
  await abrir(page, context);
  for (const n of [2, 3, 4]) {
    const t = await empiezaA(page, n);
    await hasta(page, hora(t - 1));
    const modal = page.locator('[data-pace-modal-backdrop]');
    await modal.getByRole('button', { name: 'Ahora no', exact: true }).click();
    await expect(modal).toHaveCount(0);
    await hasta(page, hora(t));
    await expect(rotulo(page)).toHaveText(`Bloque ${n} de 9`);
    expect(await corre(page), `el bloque ${n} no arrancó tras «Ahora no»`).toBe(true);
  }
});

test('a la vista y sin tocar nada: al arrancar el bloque 2 se cierra la ventana de la pausa', async ({ page, context }) => {
  await abrir(page, context);
  const dos = await empiezaA(page, 2);
  await hasta(page, hora(dos - 1));
  await expect(page.locator('[data-pace-modal-backdrop]'), 'GUARD: la ventana de la pausa').toHaveCount(1);
  await hasta(page, hora(dos));
  await expect(page.locator('[data-pace-modal-backdrop]')).toHaveCount(0);
  expect(await corre(page)).toBe(true);
});

async function hacerLaPausa(page) {
  const modal = page.locator('[data-pace-modal-backdrop]');
  await modal.getByRole('button', { name: 'Hacer la pausa', exact: true }).click();
  await modal.getByRole('button', { name: 'Empezar', exact: true }).click();
  await expect(page.locator('[data-pace-session-root]')).toHaveCount(1);
}
test('con una sesión delante se espera: arranca al salir de ella', async ({ page, context }) => {
  await abrir(page, context);
  const dos = await empiezaA(page, 2);
  await hasta(page, hora(dos - 1));
  await hacerLaPausa(page);
  await hasta(page, hora(dos + 4));
  await expect(page.locator('[data-pace-session-root]'), 'GUARD: la sesión sigue').toHaveCount(1);
  await expect(page.locator('[data-pace-session-done]'), 'GUARD: la sesión sigue').toHaveCount(0);
  expect(await corre(page), 'el bloque arrancó en mitad del ejercicio').toBe(false);
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-pace-session-root]')).toHaveCount(0);
  await hasta(page, hora(dos + 5));
  expect(await corre(page), 'al salir de la sesión, el bloque no arrancó').toBe(true);
});

test('hecha la pausa y con su cierre aún en pantalla, el bloque arranca a su hora', async ({ page, context }) => {
  await abrir(page, context);
  const dos = await empiezaA(page, 2);
  await hasta(page, hora(dos - 5));
  await hacerLaPausa(page);
  const fin = page.locator('[data-pace-session-done]');
  for (let i = 0; i < 280 && !(await fin.count()); i++) { await page.clock.fastForward(1000); await page.waitForTimeout(8); }
  await expect(fin, 'GUARD: la sesión no llegó a su cierre').toHaveCount(1);
  expect(await corre(page)).toBe(false);
  await hasta(page, hora(dos));
  expect(await corre(page), 'el cierre en pantalla paró la jornada').toBe(true);
  expect((await dia(page)).estados).toEqual({ 1: 'hecha' });
  expect((await dia(page)).sinContestar).toBe(0);
});

/* Con la comida a las 11:00: a las 14:00 eran cinco horas de reloj a saltos y en el CI pasaban del minuto. */
test('tras la comida también sigue', async ({ page, context }) => {
  await abrir(page, context, { ritmo: { horario: { inicio: 540, comida: 660, comidaDur: 30, salida: 1020 }, dia: DIA } });
  const tras = await page.evaluate(() => { const p = ritmoPlan(getState()); const i = p.m.items.findIndex((x) => x.tipo === 'comida'); return { c: p.m.items[i].desde, n: p.m.focos.findIndex((f) => f.desde > p.m.items[i].desde) + 1 }; });
  for (let n = 2; n < tras.n; n++) {
    await hasta(page, hora(await empiezaA(page, n) - 1));
    await page.keyboard.press('Escape');
    await hasta(page, hora(await empiezaA(page, n)));
  }
  const t = await empiezaA(page, tras.n);
  await hasta(page, hora(t - 5));
  expect(await corre(page), 'un bloque corre en plena comida').toBe(false);
  await hasta(page, hora(t));
  await expect(rotulo(page)).toHaveText(new RegExp(`^Bloque ${tras.n} de `));
  expect(await corre(page), 'después de comer la jornada se quedó parada').toBe(true);
});

test('dos bloques cortos juntos: un minuto para la invitación y sigue, sin gastar la cuenta', async ({ page, context }) => {
  await deFondo(context);
  await sembrar(context, { soundOn: false, notifyFocusEnd: true, focusMinutes: 15, ritmo: { horario: { inicio: 540, comida: 840, comidaDur: 60, salida: 1020 } } });
  await context.clock.install({ time: NUEVE });
  await irAlArtefacto(page);
  await page.evaluate(() => { ritmoElegir('jornada'); ritmoElegirMinutos(15); });
  await cta(page).click();
  await expect.poll(() => corre(page)).toBe(true);
  const junta = await page.evaluate(() => { const p = ritmoPlan(getState()); return ritmoDetras(p.m, p.m.focos[0]).tipo; });
  expect(junta, 'GUARD: el bloque 1 no va pegado al 2').toBe('foco');
  await hasta(page, '09:15');
  await expect(cta(page), 'GUARD: la invitación').toHaveText('Ver ejercicio');
  expect(await corre(page)).toBe(false);
  await hasta(page, '09:16');
  expect(await corre(page)).toBe(true);
  expect(await page.evaluate(() => getState().cycle)).toBe(1);
  expect((await dia(page)).sinContestar || 0).toBe(0);
  expect((await page.evaluate(() => window.__avisos))[0].body).toContain('Sigue el bloque 2.');
});

test('el equipo dormido: si la hora pasó hace rato, no arranca solo', async ({ page, context }) => {
  await abrir(page, context);
  const dos = await empiezaA(page, 2);
  await hasta(page, hora(dos - 2));
  await page.clock.fastForward(40 * 60000);
  await hasta(page, hora(dos + 42));
  expect(await corre(page)).toBe(false);
  await expect(cta(page)).toHaveText('Empezar bloque 2');
});

test('dos pestañas: el bloque 2 arranca una vez y las dos lo enseñan', async ({ context }) => {
  const a = await context.newPage();
  await abrir(a, context);
  const b = await context.newPage();
  await irAlArtefacto(b);
  await expect(cta(b)).toHaveText('Pausar foco');
  const dos = await empiezaA(a, 2);
  await hasta(a, hora(dos));
  await expect(rotulo(a)).toHaveText('Bloque 2 de 9');
  await expect(rotulo(b)).toHaveText('Bloque 2 de 9');
  await expect(cta(a)).toHaveText('Pausar foco');
  await expect(cta(b)).toHaveText('Pausar foco');
  expect((await dia(a)).sinContestar).toBe(1);
  await hasta(a, hora(await empiezaA(a, 3) - 1));
  expect(await a.evaluate(() => getState().cycle), 'el bloque 2 contó dos veces').toBe(2);
});

/* En la pausa el aro lleva menos dentro y la tarjeta del día sube. A la vuelta nadie volvía a medir:
   se quedaba 11 px por encima del pie del botón, en todos los tamaños de ordenador. */
test('en el ordenador, al volver de la pausa la tarjeta del día no tapa el botón del aro', async ({ page, context }) => {
  await abrir(page, context);
  const aire = () => page.evaluate(() => {
    const linea = [...document.querySelectorAll('[data-pace-ritmo-linea]')].find((e) => e.getBoundingClientRect().height > 0);
    let t = linea; while (t && getComputedStyle(t).borderTopWidth === '0px') t = t.parentElement;
    return Math.round(t.getBoundingClientRect().top - document.querySelector('[data-pace-cta]').getBoundingClientRect().bottom);
  });
  const antes = await aire();
  expect(antes, 'GUARD: el botón ya estaba tapado antes de la pausa').toBeGreaterThan(0);
  await hasta(page, hora(await empiezaA(page, 2)));
  await expect(rotulo(page)).toHaveText('Bloque 2 de 9');
  await expect.poll(aire).toBeGreaterThanOrEqual(antes - 2);
});
