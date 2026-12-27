/* PACE · la app en inglés, tras la caza de bugs del 7 de octubre
 * ==============================================================
 * Una prueba por cada arreglo de la parte en inglés (ingles-N en
 * `docs/traspaso/CAZA_BUGS_7OCT.md`), cada una con el defecto que vio la caza:
 * todas salen rojas contra la app de antes y verdes con el arreglo. Las que se
 * leen en pantalla se leen en pantalla; las que dependen de un escenario largo
 * (la pausa de «A tu ritmo», el cierre de una sesión) lo recorren con el reloj
 * de Playwright, como las pruebas de las que copian el escenario.
 *
 * Decisiones de Ez del 8 de octubre que se defienden aquí: en inglés nunca
 * suena la voz castellana (ingles-2; desde el 14 oct., la voz habla inglés); cambiar de modo arriba con un Foco
 * empezado pregunta antes (ingles-3); la pestaña sigue al idioma y la PWA se
 * llama «PACE» (ingles-6); ni «seal» ni «badge» (ingles-14; desde el 7 nov., la barra dice «Latest
 * achievement», como el «Último logro» del español).
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { MEDIODIA, sembrar, irAlArtefacto, overlaySuperior, conTiendaCerrada } = require('./helpers');

const EN = { lang: 'en' };

async function abrirBiblioteca(page, nombre) {
  await page.getByRole('button', { name: new RegExp('^' + nombre) }).first().click();
  await page.locator('.pace-lib').first().waitFor({ state: 'visible' });
  await page.waitForTimeout(300);
}

/* ingles-1 */
test('ingles-1 · el aviso de seguridad se titula como la tarjeta', async ({ page, context }) => {
  await sembrar(context, EN);
  await irAlArtefacto(page);
  await abrirBiblioteca(page, 'Breathe');
  await page.getByRole('heading', { name: 'Express Rounds', exact: true }).first().click();
  await expect(overlaySuperior(page).locator('h3')).toHaveText('Express Rounds');
});

/* ingles-2 · Ez, 8 oct.: en inglés no podía sonar la voz castellana, y sonaba el tono. Desde el
   14 oct. hay voces inglesas: en inglés suena la voz, en inglés, y nunca la castellana. */
test('ingles-2 · en inglés la voz habla inglés, nunca castellano', async ({ page, context }) => {
  await sembrar(context, Object.assign({ soundOn: true, voiceOn: true, voice: 'sulafat' }, EN));
  await irAlArtefacto(page);
  const voz = () => page.evaluate(async () => {
    const v = paceVozInit(paceVozActiva());
    const hasta = Date.now() + 6000;
    while (Date.now() < hasta && !Object.keys(v).every((k) => v[k].listo)) await new Promise((res) => setTimeout(res, 100));
    return {
      encendida: paceVozEncendida(),
      cabe: ['breathe.inhale', 'breathe.hold', 'breathe.exhale'].map((s) => paceVozCabe(s, 6)),
      archivos: Object.keys(v).map((k) => v[k].audio.src.split('/').pop()).sort(),
    };
  });
  expect(await voz(), 'con la app en inglés suena la voz castellana, o ninguna').toEqual({
    encendida: true, cabe: [true, true, true],
    archivos: ['sulafat-exhale.mp3', 'sulafat-hold.mp3', 'sulafat-inhale.mp3', 'sulafat-more.mp3'],
  });
  await page.keyboard.press('t');
  await expect(page.locator('[data-pace-aj-fila="signal"]')).not.toContainText('only speaks Spanish');
});

/* ingles-3 */
test('ingles-3 · arriba dice Break y Long break, y con un Foco empezado pregunta antes de cambiar', async ({ page, context }) => {
  await sembrar(context, EN);
  await page.clock.install({ time: MEDIODIA });
  await irAlArtefacto(page);
  const tabs = page.locator('[data-pace-tabs] button');
  await expect(tabs).toHaveText(['Focus', 'Break', 'Long break']);
  const modo = () => page.evaluate(() => getState().focusMode);
  /* Sin bloque empezado, cambia sin preguntar. */
  await tabs.nth(1).click();
  expect(await modo()).toBe('pausa');
  await tabs.nth(0).click();
  await page.getByRole('button', { name: 'Start Focus', exact: true }).click();
  await page.clock.fastForward(5 * 60 * 1000);
  await tabs.nth(1).click();
  const dialogo = page.getByRole('dialog', { name: 'Switch to a short break?' });
  await expect(dialogo, 'el bloque se perdía sin preguntar').toBeVisible();
  await expect(dialogo).toContainText('Switching now ends it without counting it');
  expect(await modo()).toBe('foco');
  /* «Keep focusing» deja el bloque como estaba. */
  await dialogo.getByRole('button', { name: 'Keep focusing', exact: true }).click();
  await expect(dialogo).toHaveCount(0);
  expect(await modo()).toBe('foco');
  await expect(page.locator('[data-pace-dial-fit]')).toHaveAttribute('data-pace-dial-running', '');
  /* En pausa también pregunta; «Switch» cambia. (Con Espacio no: al cerrar el
     diálogo el foco vuelve a la pestaña «Break» y Espacio la pulsaría.) */
  await page.getByRole('button', { name: 'Pause', exact: true }).click();
  await tabs.nth(2).click();
  const larga = page.getByRole('dialog', { name: 'Switch to a long break?' });
  await larga.getByRole('button', { name: 'Switch', exact: true }).click();
  expect(await modo()).toBe('larga');
});

/* «Long break» es más largo que «Long»: en el móvil partía en dos líneas y la
   pill bajaba sobre los iconos. Se mide contra todos los controles, como
   topbar-pill-movil.spec.js (el botón de menú vive fuera de la topbar). */
for (const [w, h] of [[390, 844], [412, 915]]) {
  test(`ingles-3 · en el móvil «Long break» cabe en una línea y no pisa nada · ${w}`, async ({ page, context }) => {
    await page.setViewportSize({ width: w, height: h });
    await sembrar(context, EN);
    await irAlArtefacto(page);
    const r = await page.evaluate(() => {
      const pill = document.querySelector('[data-pace-tabs]');
      const p = pill.getBoundingClientRect();
      const lineas = [...pill.querySelectorAll('button')].map((b) => {
        const rg = document.createRange(); rg.selectNodeContents(b);
        return new Set([...rg.getClientRects()].map((q) => Math.round(q.top))).size;
      });
      const pisa = [...document.querySelectorAll('button, a, [role="button"]')]
        .filter((e) => !pill.contains(e) && e.getBoundingClientRect().width > 0)
        .filter((e) => { const q = e.getBoundingClientRect();
          return Math.min(q.right, p.right) - Math.max(q.left, p.left) > 0 && Math.min(q.bottom, p.bottom) - Math.max(q.top, p.top) > 0; })
        .map((e) => e.getAttribute('aria-label') || e.textContent.trim());
      return { visible: p.width > 0, lineas, pisa };
    });
    expect(r.visible, 'GUARD: la pill no se ve a este tamaño').toBe(true);
    expect(r.lineas, 'una pestaña parte su texto').toEqual([1, 1, 1]);
    expect(r.pisa, 'la pill pisa otros controles').toEqual([]);
  });
}

/* ingles-4 */
test('ingles-4 · la cabecera de Estira dice la categoría y no la etiqueta interna', async ({ page, context }) => {
  await sembrar(context, EN);
  await irAlArtefacto(page);
  await abrirBiblioteca(page, 'Stretch');
  await page.evaluate(() => { const t = [...document.querySelectorAll('[data-pace-lib-card="move.neck.3"]')].find((e) => e.getBoundingClientRect().width > 0); (t.querySelector('.pace-lib-hit') || t).click(); });
  await overlaySuperior(page).getByRole('button', { name: 'Start', exact: true }).click();
  const cabecera = page.locator('[data-pace-session-header]').first();
  await expect(cabecera).toBeVisible();
  const antetitulo = (await cabecera.locator('div').first().locator('> *').first().textContent()).trim();
  expect(antetitulo, 'sale la etiqueta interna').not.toMatch(/^(SIT|HIP|SHLD|ATG|ANC)$/);
  expect(antetitulo).toBe('Neck');
});

/* ingles-5 */
test('ingles-5 · Estadísticas › Year dice «1 day» en singular', async ({ page, context }) => {
  await sembrar(context, EN);
  await irAlArtefacto(page);
  /* Un día con ritmo es un día con minutos de sesión: el agua sola no cuenta. */
  await page.evaluate(() => completeBreathSession('breathe.box', 2, 0));
  await page.keyboard.press('s');
  await page.getByRole('button', { name: 'Year', exact: true }).click();
  const pie = page.getByText(/active day/);
  await expect(pie).toHaveText('1 active day');
  await expect(page.getByText(/longest streak/)).toHaveText('longest streak: 1 day');
});

/* ingles-6 */
test('ingles-6 · la pestaña sigue al idioma y la PWA se llama PACE', async ({ page, context }) => {
  await sembrar(context, EN);
  await irAlArtefacto(page);
  /* Sin « — vX.Y.Z»: lo que se publica lleva el nombre limpio (tests/pestana-cuenta.spec.js). */
  await expect(page).toHaveTitle('PACE · Focus · Body');
  await page.evaluate(() => setState({ lang: 'es' }));
  await expect(page).toHaveTitle('PACE · Foco · Cuerpo');
  const manifest = await page.evaluate(() => fetch('/manifest.webmanifest').then((r) => r.json()));
  expect(manifest.name).toBe('PACE');
});

/* ingles-7 */
test('ingles-7 · «1 glass» en la semana, en el total del mes y en el día', async ({ page, context }) => {
  await sembrar(context, EN);
  await irAlArtefacto(page);
  await page.evaluate(() => addWaterGlass(1));
  await page.keyboard.press('s');
  await page.getByRole('button', { name: 'Week', exact: true }).click();   /* se abre en «Today» (Fase 4) */
  const tarjeta = page.locator('[data-pace-week-cards] > div').nth(3);
  await expect(tarjeta.locator('> div').last(), 'la tarjeta decía «1 / glasses»').toHaveText('glass');
  await page.getByRole('button', { name: 'Month', exact: true }).click();
  const totales = page.locator('.pace-heatmap-totals');
  await expect(totales.locator('> span').last(), 'el total del mes decía «1 glasses»').toHaveText('1 glass');
  await page.locator('.pace-heatmap-cell.has-data').first().hover();
  const globo = page.getByText(/ · 1 glass/).first();
  await expect(globo, 'el día decía «1 glasses»').toBeVisible();
  await expect(globo).not.toContainText('glasses');
});

/* ingles-8 */
test('ingles-8 · el «I donated →» se explica en inglés', async ({ page, context }) => {
  await conTiendaCerrada(context);   // vendiendo, la web no pide apoyo (Ez, 26 dic. 2026)
  await sembrar(context, EN);
  await irAlArtefacto(page);
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('pace:open-support')));
  const boton = page.getByRole('button', { name: /I donated/ });
  await expect(boton).toHaveAttribute('title', 'Add a private stamp. No verification needed.');
});

/* ingles-10 */
for (const [w, h] of [[360, 718], [1280, 720]]) {
  test(`ingles-10 · «At your pace.» va entera en su línea · ${w}`, async ({ page, context }) => {
    await page.setViewportSize({ width: w, height: h });
    await sembrar(context, Object.assign({ firstSeen: null }, EN));
    await page.goto('/index.html');
    const sub = page.getByText('At your pace.', { exact: true });
    await sub.waitFor({ state: 'visible' });
    await page.evaluate(() => document.fonts.ready);
    const lineas = await sub.evaluate((el) => {
      const r = document.createRange(); r.selectNodeContents(el);
      return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size;
    });
    expect(lineas, '«At your / own pace.» partida en dos líneas').toBe(1);
  });
}

/* El escenario de la pausa, como en pausa-propone.spec.js: estado sembrado antes de cargar
   (con `lastActiveDay`, o el relevo de día pone el plan y el agua a cero) y el bloque
   terminado minuto a minuto. */
async function hastaLaPausa(page, context, estado) {
  await context.addInitScript((e) => {
    if (localStorage.getItem('pace.state.v2')) return;
    localStorage.setItem('pace.state.v2', JSON.stringify(Object.assign(
      { firstSeen: 1, lang: 'en', langAuto: false, palette: 'crema', lastActiveDay: new Date().toDateString() }, e)));
  }, estado);
  /* Sin hora fija: el guion de arriba corre antes que el reloj falso y fecha
     `lastActiveDay` con el día de verdad. */
  await page.clock.install({ time: MEDIODIA });
  await irAlArtefacto(page);
  await page.getByRole('button', { name: 'Start Focus', exact: true }).click();
  await page.waitForTimeout(250);
  for (let i = 0; i < 30; i++) {
    await page.clock.fastForward(60 * 1000);
    await page.waitForTimeout(60);
    if (await page.locator('[data-pace-break-shortcut]').count()) break;
  }
  await expect(page.locator('[data-pace-break-shortcut]'), 'no se abrió la pausa').toHaveCount(1);
}

/* ingles-11 */
test('ingles-11 · la pausa no dice «You have not breathed today»', async ({ page, context }) => {
  await hastaLaPausa(page, context, { focusMinutes: 25, water: { today: 3, goal: 8 }, plan: { extra: true, muevete: true } });
  const prop = page.locator('[data-pace-break-prop]');
  await expect(prop).toContainText('No Breathe session yet today');
  await expect(prop).not.toContainText('have not');
});

/* ingles-12 */
test('ingles-12 · la pausa de «A tu ritmo» habla inglés natural', async ({ page, context }) => {
  await sembrar(context, Object.assign({
    profile: { need: 'body', time: 'block', environment: 'home', completedAt: 1 },
    ritmo: { dia: { fecha: '2026-09-18', opcion: 'jornada', desde: 540, cicloBase: 0, cambios: {} } },
  }, EN));
  await page.clock.install({ time: new Date('2026-09-18T09:00:00+02:00') });
  await irAlArtefacto(page);
  await page.waitForTimeout(400);
  await page.getByRole('button', { name: 'Start the day', exact: true }).click();
  await page.waitForTimeout(250);
  for (let i = 0; i < 60; i++) {
    await page.clock.fastForward(60 * 1000);
    await page.waitForTimeout(60);
    if (await page.locator('[data-pace-break-shortcut]').count()) break;
  }
  /* El texto final lo pone la sesión de la pausa (claude/pausa-elegante), que reescribe
     'break.ritmo.sub': aquí solo se pide que no vuelva la traducción literal ni la clave. */
  const modal = page.locator('[data-pace-modal-backdrop]');
  await expect(modal).toContainText('Your break');
  await expect(modal).not.toContainText('what the menu had for now');
  await expect(modal).not.toContainText('break.ritmo.sub');
});

/* ingles-14 */
test('ingles-14 · ni «seal» ni «badge»: la barra dice «Latest achievement», como «Último logro»', async ({ page, context }) => {
  await sembrar(context, EN);
  await irAlArtefacto(page);
  /* Sin logros, el bloque ya no sale (3B de Ez, 23 nov.): se mira el texto del rótulo, no que se vea. */
  expect(await page.evaluate(() => Object.values(window.PACE_STRINGS.en).includes('Latest achievement')),
    'el rótulo del último logro en inglés no es «Latest achievement»').toBe(true);
  const raros = await page.evaluate(() => Object.entries(window.PACE_STRINGS.en)
    .filter(([, v]) => /\b(seals?|badges?)\b/i.test(String(v))).map(([k, v]) => k + ' = ' + v));
  expect(raros, 'quedan textos en inglés con «seal» o «badge»').toEqual([]);
  expect(await page.evaluate(() => window.PACE_STRINGS.en['ach.toast.new'])).toBe('New stamp');
});

/* ingles-15 */
test('ingles-15 · el cierre pregunta «Did this break help?»', async ({ page, context }) => {
  await sembrar(context, EN);
  await page.clock.install({ time: MEDIODIA });
  await irAlArtefacto(page);
  await abrirBiblioteca(page, 'Breathe');
  await page.getByRole('heading', { name: 'Physiological Sigh', exact: true }).first().click();
  const sesion = page.locator('[data-pace-session-root]');
  await sesion.getByRole('button', { name: 'Start now', exact: true }).click();
  await expect(page.locator('[data-pace-breathe-phase]')).toBeVisible();
  /* Más de medio minuto: con menos, el cierre es «Sesión sin contar» (sesiones-7). */
  for (let i = 0; i < 31; i++) { await page.clock.fastForward(1000); await page.waitForTimeout(12); }
  await sesion.getByRole('button', { name: /Finish/ }).click();
  await expect(sesion).toContainText('Did this break help?');
});

/* ingles-17 · Ez eligió 24 h, como el resto de la app («Until 17:00»), y «Sep» para
   septiembre, como Estadísticas: Chrome escribe «Sept» en en-GB. */
test('ingles-17 · horas en 24 h y «Sep» en septiembre', async ({ page, context }) => {
  await sembrar(context, EN);
  await page.clock.install({ time: new Date('2026-09-18T10:00:00') });
  await irAlArtefacto(page);
  const doceHoras = await page.evaluate(() => Object.entries(window.PACE_STRINGS.en)
    .filter(([, v]) => /\d\s*(am|pm)\b/i.test(String(v))).map(([k, v]) => k + ' = ' + v));
  expect(doceHoras, 'quedan horas en am/pm').toEqual([]);
  const fecha = page.locator('[data-pace-sidebar-fecha]').first();
  await expect(fecha, 'la fecha de la barra lateral no está en inglés').toHaveText(/^Friday\s*18 September$/);
  await expect(page.getByText(/\bSept\b/)).toHaveCount(0);
  await page.evaluate(() => completeBreathSession('breathe.box', 2, 0));
  await page.keyboard.press('s');
  await page.getByRole('button', { name: 'Month', exact: true }).click();
  await page.locator('.pace-heatmap-cell.has-data').first().hover();
  /* «September» entero es la fecha de la barra lateral, no el globo. */
  const globo = page.getByText(/18 Sep(?!tember)/).first();
  await expect(globo, 'el día del mes dice «Sept»').toBeVisible();
  await expect(globo).not.toContainText('Sept');
  /* La barra lateral escribe la fecha entera, sin puntos ni comas, en los dos idiomas. */
  await page.keyboard.press('Escape');
  await page.evaluate(() => setState({ lang: 'es' }));
  await expect(fecha, 'la fecha castellana de la barra lateral cambió').toHaveText(/^Viernes\s*18 de septiembre$/);
});

/* ingles-16 */
test('ingles-16 · el aviso de grupo vacío no dice «All 2 in flows»', async ({ page, context }) => {
  await sembrar(context, EN);
  await irAlArtefacto(page);
  await abrirBiblioteca(page, 'Stretch');
  await page.getByRole('button', { name: /^Right here/ }).first().click();
  const lib = page.locator('.pace-lib').first();
  await expect(lib).toContainText(/(All|None of the) \d+ routines in/);
  await expect(lib).not.toContainText(/All \d+ in/);
});
