/* PACE · E2E · LOS AVISOS QUE SALTAN SOLOS (Ez, 22 dic. 2026)
 * ==========================================================
 * Un aviso para parar sin haber empezado un Foco: cada 50 min dentro de la jornada, «En 10 min», 30 s a
 * la vista y 5 min de respiro al volver (los valores del 9 dic.). Primero la regla sola
 * (app/ritmo/ritmo.recordar.js), con su hora por parámetro; luego la web (app/ui/recordar.web.js).
 * NO CUBRE: cómo lo pinta Windows o macOS, ni los toques en sus botones dentro del service worker real:
 * el worker se ejecuta aquí con un `self` de mentira.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { test, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto, capturarErrores } = require('./helpers');

const MIN = 60000;
const LUNES = new Date('2026-10-05T09:30:00+02:00');
const SABADO = new Date('2026-10-10T09:30:00+02:00');
const HORARIO = { inicio: 540, comida: 840, comidaDur: 60, salida: 1020 };
const SEMANA = ['jornada', 'jornada', 'jornada', 'jornada', 'jornada', 'libre', 'libre'];

/* La regla, en Node: sin página. Un tic por minuto, como una pestaña detrás. */
function regla() {
  const caja = {};
  vm.createContext(caja);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../app/ritmo/ritmo.recordar.js'), 'utf8'), caja);
  return caja;
}
function correr(R, tramos, m0, t0) {
  let m = m0 || null, t = t0 || 0;
  const pasos = [];
  if (!m) m = R.recordarPaso(null, Object.assign({ activo: true, jornada: true }, tramos[0][1]), t).m;
  for (const [min, c] of tramos) {
    for (let i = 0; i < min; i++) {
      t += MIN;
      const p = R.recordarPaso(m, Object.assign({ activo: true, jornada: true }, c), t);
      m = p.m;
      if (p.que) pasos.push(p.que + ' ' + t / MIN);
    }
  }
  return { pasos, m, t };
}

test('la regla · avisa a los 50 min, se va solo y vuelve a contar entero', () => {
  expect(correr(regla(), [[110, {}]]).pasos).toEqual(['avisar 50', 'cerrar 51', 'avisar 101', 'cerrar 102']);
});

test('la regla · apagado, fuera de la jornada o haciendo algo no avisa, y al volver cuenta desde cero', () => {
  for (const c of [{ activo: false }, { jornada: false }, { haciendo: true }]) {
    expect(correr(regla(), [[45, {}], [60, c], [49, {}]]).pasos, JSON.stringify(c)).toEqual([]);
  }
  expect(correr(regla(), [[45, {}], [25, { haciendo: true }], [50, {}]]).pasos).toEqual(['avisar 120']);
});

test('la regla · en una reunión espera, y sale con cinco minutos de respiro, una sola vez', () => {
  expect(correr(regla(), [[40, {}], [60, { reunion: true }], [20, {}]]).pasos).toEqual(['avisar 105', 'cerrar 106']);
});

test('la regla · un aviso a la vista se quita si empieza una reunión o un Foco', () => {
  expect(correr(regla(), [[50, {}], [3, { reunion: true }]]).pasos).toEqual(['avisar 50', 'cerrar 51']);
  expect(correr(regla(), [[50, {}], [3, { haciendo: true }]]).pasos).toEqual(['avisar 50', 'cerrar 51']);
});

test('la regla · el equipo dormido no suma ni deja una ráfaga; el reloj atrasado tampoco', () => {
  const R = regla();
  const a = correr(R, [[49, {}]]);
  const despierta = R.recordarPaso(a.m, { activo: true, jornada: true }, a.t + 300 * MIN);
  expect(despierta.que).toBeNull();
  expect(correr(R, [[40, {}]], despierta.m, a.t + 300 * MIN).pasos.length).toBe(2);
  const atras = R.recordarPaso(a.m, { activo: true, jornada: true }, a.t - 120 * MIN);
  expect(atras.que).toBeNull();
  expect(atras.m.lleva).toBe(49 * MIN);
});

test('la regla · una ausencia no cuenta', () => {
  expect(correr(regla(), [[30, {}], [30, { ausente: true }], [21, {}]]).pasos).toEqual(['avisar 80', 'cerrar 81']);
});

test('la regla · «En 10 min» vuelve a los diez; saltar, a los cincuenta', () => {
  const R = regla();
  const a = correr(R, [[50, {}]]);
  expect(correr(R, [[12, {}]], R.recordarResponder(a.m, 'luego', a.t), a.t).pasos).toEqual(['avisar 60', 'cerrar 61']);
  expect(correr(R, [[50, {}]], R.recordarResponder(a.m, 'saltar', a.t), a.t).pasos).toEqual(['avisar 100']);
});

/* ---- La web ---- */
async function abrir(page, context, { ritmo, cuando, permiso = 'granted', sinSembrar } = {}) {
  if (!sinSembrar) await sembrar(context, { soundOn: false, lang: 'es', ritmo: Object.assign({ semanaTipo: SEMANA, horario: HORARIO, recordar: true }, ritmo) });
  await context.addInitScript((p) => {
    window.__avisos = []; window.__cerrados = 0; window.__permiso = p;
    Object.defineProperty(Notification, 'permission', { configurable: true, get: () => window.__permiso });
    Notification.requestPermission = () => { window.__permiso = 'granted'; return Promise.resolve('granted'); };
    const reg = {
      showNotification: (title, o) => { window.__avisos.push({ title, tag: o.tag, silent: o.silent, rutina: o.data && o.data.rutina, actions: (o.actions || []).map((x) => x.title) }); return Promise.resolve(); },
      getNotifications: () => Promise.resolve([{ tag: 'pace-recordar', close: () => { window.__cerrados++; } }]),
    };
    navigator.serviceWorker.getRegistration = () => Promise.resolve(reg);
  }, permiso);
  await context.clock.install({ time: cuando || LUNES });
  await irAlArtefacto(page);
}
/* A saltos de un minuto: es el tic de una pestaña detrás. */
async function pasar(page, min) {
  for (let i = 0; i < min; i++) await page.clock.fastForward(MIN);
}
const avisos = async (page) => (await page.evaluate(() => window.__avisos)).filter((a) => a.tag === 'pace-recordar');
const contestar = (page, respuesta, rutina) => page.evaluate(([r, id]) => {
  navigator.serviceWorker.dispatchEvent(new MessageEvent('message', { data: { type: 'pace-recordar', respuesta: r, rutina: id, tuya: true } }));
}, [respuesta, rutina]);

test('la web · avisa a los 50 min con una pausa corta, sin sonido y con sus dos botones; se va; y «Ahora» abre su ficha', async ({ page, context }) => {
  const errores = capturarErrores(page);
  await abrir(page, context);
  await pasar(page, 48);
  expect(await avisos(page), 'avisó antes de hora').toEqual([]);
  await pasar(page, 4);
  await expect.poll(async () => (await avisos(page)).length).toBe(1);
  const [a] = await avisos(page);
  expect(a.title).toMatch(/^Una pausa: .+ · [1-3] min$/);
  expect(a.silent).toBe(true);
  expect(a.actions).toEqual(['Ahora', 'En 10 min']);
  /* Uno antes de ponerlo (que no quede otro en la bandeja) y otro al irse. */
  await pasar(page, 2);
  await expect.poll(() => page.evaluate(() => window.__cerrados), { message: 'no se fue solo' }).toBe(2);
  await contestar(page, 'ahora', a.rutina);
  await expect(page.getByRole('dialog').getByRole('button', { name: 'Empezar', exact: true })).toBeVisible();
  expect(errores).toEqual([]);
});

test('la web · con un Foco en marcha calla y «Ahora» no le pone nada encima', async ({ page, context }) => {
  await abrir(page, context);
  await page.locator('[data-pace-cta]').click();
  await pasar(page, 2);
  expect(await page.evaluate(() => ritmoFocoCorriendo()), 'GUARD: no hay Foco').toBe(true);
  expect(await page.evaluate(() => recordarContexto(getState()).haciendo)).toBe(true);
  await contestar(page, 'ahora', 'move.desk.quick');
  await page.clock.runFor(1000);
  expect(await page.getByRole('dialog').count()).toBe(0);
});

for (const [caso, op] of [
  ['apagado', { ritmo: { recordar: false } }],
  ['un sábado libre', { cuando: SABADO }],
  ['sin permiso', { permiso: 'denied' }],
]) {
  test('la web · ' + caso + ', no avisa', async ({ page, context }) => {
    await abrir(page, context, op);
    await pasar(page, 70);
    expect(await avisos(page)).toEqual([]);
  });
}

test('la web · la jornada: la comida, la salida y la media se respetan; ir por libre no es un día libre', async ({ page, context }) => {
  await abrir(page, context);
  const r = await page.evaluate(() => {
    const R = ritmoDe(getState()), con = (x) => Object.assign({}, R, x);
    return {
      entrada: recordarJornada(R, 539), dentro: recordarJornada(R, 540), comida: recordarJornada(R, 850),
      tarde: recordarJornada(R, 900), salida: recordarJornada(R, 1020),
      media: recordarJornada(con({ dia: { opcion: 'media' } }), R.horario.media.salida + 1),
      porLibre: recordarJornada(con({ libre: true }), 600),
      sinSemana: recordarJornada(con({ habitual: null, diaSemana: 0 }), 600),
    };
  });
  expect(r).toEqual({ entrada: false, dentro: true, comida: false, tarde: true, salida: false, media: false, porLibre: true, sinSemana: true });
});

test('la web · «Tu semana» lo enciende, pide el permiso y lo guarda', async ({ page, context }) => {
  await abrir(page, context, { ritmo: { recordar: undefined }, permiso: 'default' });
  await page.evaluate(() => ritmoSemanaAbrir());
  const sw = page.getByRole('switch', { name: 'Recuérdame parar cada 50 min, con PACE abierto' });
  await expect(sw).toHaveAttribute('aria-checked', 'false');
  await sw.click();
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  expect(await page.evaluate(() => Notification.permission)).toBe('granted');
  await expect.poll(() => avisos(page), { message: 'al encenderlo no enseñó la muestra' }).toHaveLength(1);
  expect((await avisos(page))[0].actions).toEqual([]);
  await page.locator('[data-pace-semana-guardar]').click();
  expect(await page.evaluate(() => getState().ritmo.recordar)).toBe(true);
});

test('la bienvenida · lo ofrece con la semana, apagado, y «Comenzar» lo guarda', async ({ page, context }) => {
  await abrir(page, context, { sinSembrar: true });
  await page.getByRole('button', { name: 'Comenzar' }).click();
  const sw = page.getByRole('switch', { name: 'Recuérdame parar cada 50 min, con PACE abierto' });
  await expect(sw).toHaveAttribute('aria-checked', 'false');
  await sw.click();
  await page.locator('[data-pace-semana-guardar]').click();
  await expect.poll(() => page.evaluate(() => (getState().ritmo || {}).recordar)).toBe(true);
});

test('en Ajustes, la entrada dice que ahí están los recordatorios', async ({ page, context }) => {
  await abrir(page, context);
  await page.getByRole('button', { name: 'Abrir ajustes' }).click();
  await page.getByRole('button', { name: /^Tu semana y recordatorios/ }).click();
  await expect(page.locator('[data-pace-semana-aviso]')).toBeVisible();
});

test('la web · bloqueados en el navegador, el interruptor sale apagado y lo dice', async ({ page, context }) => {
  await abrir(page, context, { permiso: 'denied' });
  await page.evaluate(() => ritmoSemanaAbrir());
  await expect(page.locator('[data-pace-semana-aviso] [role="switch"]')).toHaveAttribute('aria-checked', 'false');
  await expect(page.locator('[data-pace-semana-aviso-nota]')).toContainText('Bloqueados');
});

/* ---- El service worker, con un `self` de mentira ---- */
async function worker(paginas) {
  const oyentes = {}, dicho = [];
  const lista = Array.from({ length: paginas }, (_, i) => ({ postMessage: (d) => dicho.push([i, d.respuesta, d.tuya]), focus: () => { dicho.push([i, 'delante']); } }));
  const clients = { matchAll: () => Promise.resolve(lista), openWindow: (u) => { dicho.push(['abre', u]); } };
  const caja = { self: { addEventListener: (k, f) => { (oyentes[k] = oyentes[k] || []).push(f); }, location: { origin: 'https://x' }, clients }, clients, caches: {}, URL, fetch: () => {}, setTimeout, clearTimeout, console };
  vm.createContext(caja);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf8'), caja);
  return async (tipo, action, data) => {
    dicho.length = 0;
    const esperas = [];
    oyentes[tipo].forEach((f) => f({ action, notification: { data, close() {} }, waitUntil: (p) => esperas.push(p) }));
    await Promise.all(esperas);
    return dicho.slice();
  };
}

test('el worker · «Ahora» trae una página y se lo cuenta a todas; «En 10 min» y cerrar no traen a nadie; el del Foco, como siempre', async () => {
  const D = { pace: 'pace-recordar', rutina: 'move.desk.quick' };
  const dos = await worker(2);
  expect(await dos('notificationclick', 'ahora', D)).toEqual([[0, 'ahora', true], [1, 'ahora', false], [0, 'delante']]);
  expect(await dos('notificationclick', '', D)).toContainEqual([0, 'delante']);
  expect(await dos('notificationclick', 'luego', D)).toEqual([[0, 'luego', true], [1, 'luego', false]]);
  expect(await dos('notificationclose', '', D)).toEqual([[0, 'saltar', true], [1, 'saltar', false]]);
  expect(await dos('notificationclose', '', undefined)).toEqual([]);
  expect(await dos('notificationclick', '', undefined)).toEqual([[0, 'delante']]);
  expect(await (await worker(0))('notificationclick', 'ahora', D)).toEqual([['abre', '/']]);
});

test('en un móvil, la web no lo ofrece: con la pantalla apagada no corre', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, locale: 'es-ES' });
  await sembrar(context, { lang: 'es', ritmo: { semanaTipo: SEMANA, horario: HORARIO, recordar: true } });
  const page = await context.newPage();
  await irAlArtefacto(page);
  await page.evaluate(() => ritmoSemanaAbrir());
  await expect(page.locator('[data-pace-semana-hoja]')).toBeVisible();
  await expect(page.locator('[data-pace-semana-aviso]')).toHaveCount(0);
  await context.close();
});
