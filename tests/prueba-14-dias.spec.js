/* PACE · E2E · LOS 14 DÍAS DE PRUEBA DE QUIEN LLEGA NUEVO (Ez, 26 dic. 2026: «A en las dos»)
 * ============================================================================================
 * Con la web vendiendo, quien llega nuevo tiene PACE completo sin tarjeta: espera abierto hasta su
 * primera pausa entera y ahí empiezan los 14 días, con una tarjeta que lo dice. «Ver qué incluye» abre
 * la invitación, que enseña una carta del lunes de ejemplo. Al acabar, un resumen con lo suyo.
 *
 * QUÉ DEFIENDE:
 *  · la prueba empieza al acabar la primera pausa y no antes, dura 14 días, y una segunda pausa ni la
 *    reinicia ni repite la tarjeta;
 *  · sin ninguna pausa empiezan igual a los tres días, con PACE delante, y lo dice el sobre;
 *  · el resumen cuenta solo lo de esos días y no pinta lo que no llega a su umbral; se compra desde ahí;
 *  · una copia importada no la alarga ni la quita, y suma las de pago de quien ya usaba PACE;
 *  · en las apps no hay prueba propia, y con la web vendiendo no se pide además «Da de pastar a la vaca».
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto, capturarErrores, overlaySuperior, acabarBienvenida, RUTA_ARTEFACTO, MEDIODIA } = require('./helpers');

test.use({ serviceWorkers: 'block' });

const DIA = 24 * 3600 * 1000;
const AHORA = MEDIODIA.getTime();
const TARJETA = '[data-pace-premium-tras-pausa]';
const FIN = '[data-pace-premium-hoja="fin"]';

/* La web vende desde el arranque: el enlace del de por vida, puesto en cuanto la tienda existe. */
async function vendiendo(context) {
  await context.addInitScript(() => {
    let tienda;
    Object.defineProperty(window, 'PACE_TIENDA_WEB', { configurable: true, get: () => tienda,
      set: (x) => { x.enlaces = { vida: '/index.html#tienda-vida', mes: null }; tienda = x; } });
  });
}

async function pausaEntera(page) {
  await page.getByRole('button', { name: /^Estira/ }).first().click();
  await overlaySuperior(page).getByRole('heading', { name: 'Escritorio express', exact: true }).filter({ visible: true }).first().click();
  const empezar = overlaySuperior(page).getByRole('button', { name: /^Empezar$/ });
  if (await empezar.count()) await empezar.first().click();
  const done = page.locator('[data-pace-session-done]');
  for (let s = 0; s < 500 && !(await done.count()); s++) { await page.clock.fastForward(1000); await page.waitForTimeout(8); }
  await expect(done, 'GUARD: la sesión no llegó al cierre').toHaveCount(1);
}

const paso = (page) => page.evaluate(() => window.getState().pasoV1);

test('empieza sola al acabar la primera pausa, lo dice una vez y enseña la carta de ejemplo', async ({ page, context }) => {
  test.setTimeout(90_000);
  const errores = capturarErrores(page);
  await vendiendo(context);
  await page.clock.install({ time: MEDIODIA });
  await page.goto(RUTA_ARTEFACTO);
  await page.locator('[role=dialog] [data-pace-cta]').click();
  await page.locator('[data-pace-semana-guardar]').click();
  await acabarBienvenida(page);

  const antes = await paso(page);
  expect(antes).toEqual({ at: antes.at, previo: false, prueba: 'espera' });
  expect(await page.evaluate(() => [window.paceAbiertoAhora(), window.canAccessRoutine('breathe.rounds.long'), window.pacePruebaV1Hasta()])).toEqual([true, true, null]);

  await pausaEntera(page);
  const tarjeta = page.locator(TARJETA);
  await expect(tarjeta).toContainText('Tienes PACE completo 14 días');
  await expect(tarjeta).toContainText('sin tarjeta y sin hacer nada');
  await expect(tarjeta.getByRole('button')).toHaveText(['Entendido', 'Ver qué incluye']);
  const r = await paso(page);
  expect(r.prueba).toBe('empezada');
  expect(r.at, 'cuenta desde la pausa, no desde que llegó').toBeGreaterThan(antes.at);
  expect(r.hasta - r.at).toBe(14 * DIA);

  await tarjeta.getByRole('button', { name: 'Ver qué incluye' }).click();
  const hoja = page.locator('[data-pace-premium-hoja="invita"]');
  await expect(hoja.getByRole('heading')).toHaveText('PACE aprende tu semana');
  await expect(hoja.locator('[data-pace-premium-carta]')).toContainText('Una carta de ejemplo');
  await expect(hoja.locator('[data-pace-premium-carta]')).toContainText('Cuello suave');
  await expect(hoja.locator('[data-pace-premium-carta]')).toContainText('La pausa de las 15:45, que saltaste tres días, pasa a ser de 2 minutos.');
  await expect(hoja.locator('[data-pace-premium-vida]')).toHaveText('Comprar, 9,99 €');
  await hoja.getByRole('button', { name: 'Ahora no' }).click();
  await expect(page.locator('[data-pace-session-done]'), 'al cerrarla se vuelve al final de la pausa').toHaveCount(1);
  await page.getByRole('button', { name: 'Volver al inicio' }).click();

  await page.clock.runFor(1000);
  await pausaEntera(page);
  await expect(page.locator(TARJETA), 'la tarjeta se repite').toHaveCount(0);
  expect(await paso(page), 'la segunda pausa movió los 14 días').toEqual(r);
  await page.clock.fastForward(14 * DIA);
  expect(await page.evaluate(() => [window.paceAbiertoAhora(), window.canAccessRoutine('breathe.rounds.long')])).toEqual([false, false]);
  expect(errores).toEqual([]);
});

/* Nuevo, con los 14 días acabados hace una hora. `finVisto` frena la hoja mientras se siembra. */
const AT = AHORA - 14 * DIA - 3600000;
const ACABADA = { totalFocusMin: 300, pasoV1: { at: AT, previo: false, prueba: 'empezada', hasta: AT + 14 * DIA, finVisto: 1 } };

async function abrirFin(page, context, estado, pausas, focos) {
  await vendiendo(context);
  await page.clock.install({ time: MEDIODIA });
  await sembrar(context, Object.assign({}, ACABADA, estado));
  await irAlArtefacto(page);
  await page.evaluate(async ([at, nPausas, nFocos]) => {
    await window.paceEventsInitialize();
    let n = 0;
    const pon = async (type, cuando, payload) => {
      const e = window.makeEvent({ type, runId: 'run-14-' + (n++), occurredAt: new Date(cuando).toISOString(), payload });
      if (!e) throw new Error('makeEvent devolvió null: ' + type);
      await window.eventsWebAppend(e);
    };
    const sesion = (module, routineId, s, motivo) => ({ module, routineId, completionReason: motivo || 'natural', elapsedSeconds: s, activeSeconds: s, plannedSeconds: s, plannedSecondsSource: 'declared' });
    /* De antes de la prueba y dejada a medias: ninguna cuenta. */
    await pon('session.completed', at - 86400000, sesion('stretch', 'move.neck.3', 120));
    await pon('session.completed', at + 86400000, sesion('stretch', 'move.neck.3', 30, 'early'));
    for (let i = 0; i < nPausas; i++) await pon('session.completed', at + 86400000 * (i % 9) + 7200000 + i * 60000, sesion('stretch', 'move.neck.3', 120));
    for (let i = 0; i < nFocos; i++) await pon('session.completed', at + 86400000 * (i % 9) + 3600000, sesion('focus', 'focus.25', 1500));
  }, [AT, pausas, focos]);
  await page.evaluate(() => { const p = Object.assign({}, window.getState().pasoV1); delete p.finVisto; window.setState({ pasoV1: p }); });
  await page.clock.runFor(62000);
  await expect(page.locator(FIN)).toBeVisible();
}

test('al acabar, el resumen cuenta lo de esos días y se compra desde ahí', async ({ page, context }) => {
  const errores = capturarErrores(page);
  const hasta = new Date(AHORA + 21 * DIA).toISOString().slice(0, 10);
  await abrirFin(page, context, { ritmo: { libre: true, aprendido: { cortas: [{ hora: 945, hasta }] } } }, 12, 14);
  const hoja = page.locator(FIN);
  await expect(hoja).toHaveAttribute('data-pace-fin-version', 'resumen');
  await expect(hoja.getByRole('heading')).toHaveText('Tus 14 días con PACE completo');
  await expect(hoja).toContainText('Acaban hoy. Esto es lo que ha pasado:');
  expect(await hoja.locator('[data-pace-fin-datos] > div').allTextContents()).toEqual(['12pausas hechas', '9días con PACE', '1cambio en tu semana']);
  await expect(hoja.locator('[data-pace-fin-fila="hora"]')).toContainText(/Tu hora de Foco(entre las|hacia las) \d+/);
  await expect(hoja.locator('[data-pace-fin-fila="cambio"]')).toContainText('la pausa de las 15:45, más corta');
  await expect(hoja.locator('[data-pace-fin-fila="ayudo"]'), 'sin respuestas no se dice qué ayudó').toHaveCount(0);
  await hoja.locator('[data-pace-fin-comprar]').click();
  await expect.poll(() => page.evaluate(() => location.hash)).toBe('#tienda-vida');
  await expect(hoja).toHaveCount(0);
  expect(errores).toEqual([]);
});

test('con pocas pausas, la hoja corta: seguir gratis va primero', async ({ page, context }) => {
  await abrirFin(page, context, {}, 3, 0);
  const hoja = page.locator(FIN);
  await expect(hoja).toHaveAttribute('data-pace-fin-version', 'corta');
  await expect(hoja).toContainText('Has hecho 3 pausas: aún es pronto para que PACE te conozca.');
  await expect(hoja.locator('[data-pace-fin-datos]')).toHaveCount(0);
  await expect(hoja.locator('[data-pace-fin-seguir], [data-pace-fin-comprar]')).toHaveText(['Seguir gratis', 'Comprar, 9,99 €']);
});

test('importar una copia no alarga ni quita los 14 días, y suma las de pago de antes', async ({ page, context }) => {
  await sembrar(context);
  await irAlArtefacto(page);
  const r = await page.evaluate((DIA_) => {
    const at = Date.now() - 3 * DIA_;
    const mio = { at, previo: false, prueba: 'empezada', hasta: at + 14 * DIA_ };
    const con = (entrante) => window.pacePasoV1Conservar({ pasoV1: mio }, entrante).pasoV1;
    return { mio,
      otraEspera: con({ pasoV1: { at: at + DIA_, previo: false, prueba: 'espera' } }),
      vieja: con({ routineCounts: { 'rutina.extra.hang.bar': 2, 'rutina.move.neck.3': 1 } }),
      esperando: window.pacePasoV1Conservar({ pasoV1: { at, previo: false, prueba: 'espera' } }, { pasoV1: mio }).pasoV1 };
  }, DIA);
  expect(r.otraEspera).toEqual(r.mio);
  expect(r.vieja).toEqual(Object.assign({}, r.mio, { rutinas: ['extra.hang.bar'] }));
  expect(r.esperando).toEqual(r.mio);
});

test('sin ninguna pausa empiezan solos a los tres días, con PACE delante, y lo dice el sobre', async ({ page, context }) => {
  await vendiendo(context);
  await page.clock.install({ time: MEDIODIA });
  await sembrar(context, { pasoV1: { at: AHORA, previo: false, prueba: 'espera' } });
  await irAlArtefacto(page);
  const sobre = page.locator('[data-pace-sobre]').filter({ visible: true });
  await page.clock.fastForward(2 * DIA);
  await page.clock.runFor(61000);
  expect((await paso(page)).prueba, 'a los dos días todavía espera').toBe('espera');

  /* Fuera de la pestaña no empiezan: quien vuelve al mes tiene sus 14 días enteros. */
  await page.evaluate(() => Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }));
  await page.clock.fastForward(20 * DIA);
  await page.clock.runFor(61000);
  expect((await paso(page)).prueba, 'empezaron sin PACE delante').toBe('espera');
  await page.evaluate(() => { delete document.hidden; });
  await page.clock.runFor(61000);
  const r = await paso(page);
  expect([r.prueba, r.sola, r.previo, r.hasta - r.at]).toEqual(['empezada', true, false, 14 * DIA]);
  expect(r.at, 'cuentan desde que vuelve').toBeGreaterThan(AHORA + 22 * DIA);

  await sobre.first().click();
  const nota = page.locator('[data-pace-sobre-item="prueba"]');
  await expect(nota).toContainText('Tienes PACE completo 14 días');
  await expect(nota).toContainText(/Duran hasta el \d+ de \p{L}+, sin tarjeta/u);
  expect((await paso(page)).avisado, 'abrir el sobre la da por leída').toBe(true);
});

test('en una app no hay prueba propia; con la web vendiendo no se pide para la vaca', async ({ page, context }) => {
  await vendiendo(context);
  await sembrar(context, { pasoV1: { at: 1, previo: false, prueba: 'espera' } });
  await irAlArtefacto(page);
  expect(await page.evaluate(() => [window.pacePruebaV1Espera(), window.paceApoyoVisible()])).toEqual([true, false]);
  expect(await page.evaluate(() => { window.paceTiendaCanal = () => 'play'; return [window.pacePruebaV1Espera(), window.pacePruebaV1Empezar()]; })).toEqual([false, false]);
});
