/* PACE · la página de PACE completo (/premium) y su lista «Avísame» (Fase 6, 16 oct. 2026)
 * ==========================================
 * Lo que vigila:
 *   · que /premium no pide nada a otro dominio, no tiene scroll lateral a 360 px y va en
 *     castellano y en inglés (opción B de Ez, «Escaparate»);
 *   · que las capturas de PACE completo cargan, van en mosaico también en el móvil sin pasar
 *     de unos 700 px y cambian de idioma con la página;
 *   · que la lista está APAGADA mientras la función no tenga almacén (Ez la enciende al
 *     conectar el KV), y que encendida apunta el correo;
 *   · que el precio de la página, en el plato y en los botones que bajan a él, es el de la tienda
 *     de la web de la app;
 *   · que la portada lleva la app a la izquierda en el ordenador, y el texto encima en el móvil;
 *   · que la línea del margen se llena al bajar y deja hechas las paradas por las que se pasa;
 *   · que la app no lleva analítica ni enlaza a /premium (nunca dentro de la app), y que
 *     /premium no entra en el APK;
 *   · la función de Cloudflare (`functions/api/avisame.js`) con un almacén de mentira.
 * El servidor de la suite no ejecuta funciones: GET /api/avisame da 404, como una web sin
 * almacén. Para «encendida» se responde con `page.route`.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { test, expect } = require('@playwright/test');
const { capturarErrores, RUTA_ARTEFACTO } = require('./helpers');
const { quitarLanding } = require('../scripts/android-www');

const RAIZ = path.join(__dirname, '..');
const PAGINA = '/premium/';

test.describe('a 360 px', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test('/premium no pide nada fuera, cabe a lo ancho y la lista dice que abre pronto', async ({ page, baseURL }) => {
    const errores = capturarErrores(page);
    const fuera = [];
    page.on('request', (r) => { if (!r.url().startsWith(baseURL) && !r.url().startsWith('data:')) fuera.push(r.url()); });
    await page.goto(PAGINA);
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('heading', { name: 'Pausas activas para quien trabaja sentado.' })).toBeVisible();
    expect(fuera).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);

    await expect(page.locator('[data-avisame-pronto]')).toHaveText('La lista abre muy pronto.');
    await expect(page.locator('[data-avisame]')).toBeHidden();
    /* El 404 de la función apagada sale en la consola del navegador: es lo esperado. */
    expect(errores.filter((e) => !/404|Not Found/.test(e))).toEqual([]);
  });
});

/* LAS CAPTURAS DE PACE COMPLETO, en mosaico (Ez, 23 oct., B «optimizando para móvil»): la carta
   del lunes grande; a su lado, tu mes y tu año; debajo, la rutina propia y la de Respira. */
async function mosaico(page) {
  await page.locator('#capturas').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => [...document.querySelectorAll('#capturas img')].every((i) => i.complete && i.naturalWidth > 0));
  return page.evaluate(() => {
    const caja = (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; };
    const imgs = {};
    document.querySelectorAll('#capturas img').forEach((i) => {
      imgs[i.getAttribute('src').split('/').pop().replace(/-(es|en)\.webp$/, '')] = Object.assign(caja(i), { src: i.getAttribute('src'), alt: i.alt });
    });
    return { mosaico: caja(document.querySelector('.mosaico')), imgs };
  });
}
const solapan = (a, b) => a.x + a.w > b.x + 1 && b.x + b.w > a.x + 1 && a.y + a.h > b.y + 1 && b.y + b.h > a.y + 1;

test.describe('las capturas a 360 px', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test('el mosaico cabe en unos 700 px, con la carta grande y nada montado', async ({ page }) => {
    await page.goto(PAGINA);
    const m = await mosaico(page);
    expect(Object.keys(m.imgs).sort()).toEqual(['ano', 'carta', 'mes', 'respira-honda', 'rutina-propia']);
    /* Con la carta a todo lo ancho medía unos 1300 px. */
    expect(m.mosaico.h).toBeLessThanOrEqual(700);
    const { carta, mes, ano, ...bajo } = m.imgs;
    for (const otra of [mes, ano, ...Object.values(bajo)]) expect(carta.w).toBeGreaterThan(otra.w);
    /* Tu mes y tu año, uno encima del otro al lado de la carta, de su alto. */
    expect(Math.abs(mes.x - ano.x)).toBeLessThan(1);
    expect(mes.x).toBeGreaterThan(carta.x + carta.w);
    expect(Math.abs((ano.y + ano.h) - (carta.y + carta.h))).toBeLessThan(10);
    /* Las otras dos, debajo y del mismo ancho. */
    for (const b of Object.values(bajo)) expect(b.y).toBeGreaterThan(carta.y + carta.h);
    expect(Math.abs(bajo['rutina-propia'].w - bajo['respira-honda'].w)).toBeLessThan(1);
    const todas = Object.values(m.imgs);
    for (let i = 0; i < todas.length; i++) for (let j = i + 1; j < todas.length; j++) expect(solapan(todas[i], todas[j])).toBe(false);
    for (const i of todas) expect(i.x + i.w).toBeLessThanOrEqual(360 - 16 + 1);
  });
});

test('en el ordenador, la carta ocupa las dos filas; en inglés, las capturas en inglés', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(PAGINA + '?lang=en');
  const m = await mosaico(page);
  for (const [id, i] of Object.entries(m.imgs)) expect(i.src).toBe('/premium/' + id + '-en.webp');
  expect(m.imgs.carta.alt).toMatch(/^The Monday letter/);
  const { carta, mes, ano } = m.imgs;
  expect(Math.abs(mes.y - ano.y)).toBeLessThan(1);
  expect(carta.h).toBeGreaterThan(mes.h * 1.8);
  expect(carta.w).toBeGreaterThan(mes.w * 1.8);
  /* De vuelta al castellano, las capturas también. */
  await page.locator('[data-idioma]').click();
  await expect(page.locator('#capturas img.grande')).toHaveAttribute('src', '/premium/carta-es.webp');
  await expect(page.locator('#capturas img.grande')).toHaveAttribute('alt', /^La carta del lunes/);
});

test('con la lista encendida, el correo se apunta con el idioma de la página', async ({ page }) => {
  let enviado = null;
  await page.route('**/api/avisame', async (route) => {
    const r = route.request();
    if (r.method() === 'GET') return route.fulfill({ status: 200, contentType: 'application/json', body: '{"abierta":true}' });
    enviado = r.postDataJSON();
    return route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await page.goto(PAGINA + '?lang=en');
  await expect(page.getByRole('heading', { name: 'Active breaks for people who work at a desk.' })).toBeVisible();
  await expect(page.locator('[data-avisame-pronto]')).toBeHidden();

  await page.locator('#avisame-correo').fill('Alguien@Ejemplo.com');
  await page.locator('[data-avisame] button').click();
  await expect(page.locator('[data-avisame-estado]')).toHaveText('You are on the list. We will let you know.');
  expect(enviado).toEqual({ correo: 'Alguien@Ejemplo.com', idioma: 'en', web: '' });

  /* El botón de idioma vuelve al castellano y lo recuerda. */
  await page.locator('[data-idioma]').click();
  await expect(page.getByText('¿La prefieres en el móvil?')).toBeVisible();
  await page.goto(PAGINA);
  await expect(page.getByText('¿La prefieres en el móvil?')).toBeVisible();
});

test('el precio de /premium es el de la tienda de la web en todos sus sitios, en los dos idiomas', async ({ page }) => {
  await page.goto(RUTA_ARTEFACTO);
  await page.waitForFunction(() => typeof window.paceTiendaPrecioTexto === 'function');
  const tienda = await page.evaluate(() => {
    const pr = window.PACE_TIENDA_WEB.precios;
    const f = (p, l) => window.paceTiendaPrecioTexto(p, l);
    return { es: f(pr.vida, 'es'), en: f(pr.vida, 'en'), dias: pr.mes.pruebaDias };
  });
  for (const lang of ['es', 'en']) {
    await page.goto(PAGINA + '?lang=' + lang);
    await expect(page.locator('[data-precio=vida]')).toHaveText(tienda[lang]);
    /* Los de la portada y el cierre lo llevan escrito: con otro precio, dirían uno y cobrarían otro. */
    const botones = page.locator('a[href="#precio"]');
    await expect(botones).toHaveCount(2);
    for (const b of await botones.all()) await expect(b).toContainText(tienda[lang]);
    /* Y no hay otro precio en la página: el mensual vuelve con v1. */
    const cifras = (await page.locator('body').innerText()).match(/€\s?\d+[.,]\d\d|\d+[.,]\d\d\s?€/g);
    expect(new Set(cifras.map((c) => c.replace(/\s/g, ' ')))).toEqual(new Set([tienda[lang].replace(/\s/g, ' ')]));
  }
  expect(tienda.dias).toBe(7);
});

/* La portada (Ez, 23 dic. 2026): en el ordenador, la app a la izquierda y el texto a la derecha, en columnas que no
   se pisan; con menos sitio, el texto encima. */
test('la portada lleva la app a la izquierda en el ordenador y debajo del texto en el móvil, en los dos idiomas', async ({ page }) => {
  const cajas = () => page.evaluate(() => {
    const c = (q) => { const r = document.querySelector('.portada ' + q).getBoundingClientRect(); return { x: r.left, y: r.top, dcha: r.right, bajo: r.bottom, ancho: r.width }; };
    return { app: c('.foto'), h1: c('h1'), botones: c('.botones'), nota: c('.nota:not([hidden])'), idioma: c('.idioma'), ultimo: c('.botones a:last-child'), texto: c('div'),
      pisa: (() => { const g = document.createRange(), i = document.querySelector('.idioma').getBoundingClientRect(); g.selectNodeContents(document.querySelector('h1'));
        return [...g.getClientRects()].some((r) => r.right > i.left && r.left < i.right && r.bottom - r.height * 0.2 > i.top && r.top + r.height * 0.2 < i.bottom); })(),   // la caja de la letra lleva aire arriba y abajo
      sobra: document.documentElement.scrollWidth - innerWidth };
  });
  for (const lang of ['es', 'en']) {
    for (const width of [960, 1100, 1280, 1536, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(PAGINA + '?lang=' + lang);
      const c = await cajas();
      const donde = lang + ' a ' + width;
      expect(c.app.ancho, donde + ': la app, más ancha que el texto').toBeGreaterThan(c.texto.ancho * 1.5);
      for (const t of [c.h1, c.botones, c.nota]) expect(t.x, donde + ': el texto, a la derecha de la app').toBeGreaterThan(c.app.dcha + 24);
      expect(c.nota.bajo, donde + ': el texto cabe a la altura de la app').toBeLessThan(c.app.bajo + 24);
      expect(c.ultimo.dcha, donde + ': los dos botones caben en su columna').toBeLessThanOrEqual(c.texto.dcha + 1);
      expect(Math.abs(c.idioma.y - c.h1.y), donde + ': ES·EN, a la altura del titular').toBeLessThan(20);
      expect(c.pisa, donde + ': el titular no se mete debajo de ES·EN').toBe(false);
      expect(c.sobra, donde).toBeLessThanOrEqual(0);
    }
    for (const width of [360, 820]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(PAGINA + '?lang=' + lang);
      const c = await cajas();
      expect(c.app.y, lang + ' a ' + width + ': la app, debajo del texto').toBeGreaterThan(c.nota.bajo);
      expect(c.pisa).toBe(false);
      expect(c.sobra).toBeLessThanOrEqual(0);
    }
  }
});

test('la línea del margen se llena al bajar y deja hechas las paradas por las que se pasa', async ({ page }) => {
  await page.goto(PAGINA);
  const paradas = page.locator('.jornada .parada');
  await expect(paradas).toHaveCount(await page.locator('.jornada section').count());
  await expect(page.locator('.parada.hecha')).toHaveCount(0);
  await page.locator('#precio h2').evaluate((e) => scrollTo(0, e.getBoundingClientRect().top + scrollY - innerHeight * 0.3));
  await expect(page.locator('#precio .parada')).toHaveClass(/hecha/);
  await expect(paradas.last()).not.toHaveClass(/hecha/);
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await expect(page.locator('.parada.hecha')).toHaveCount(await paradas.count());
  await page.evaluate(() => scrollTo(0, 0));
  await expect(page.locator('.parada.hecha')).toHaveCount(0);
});

test('la app no lleva analítica ni enlaza a /premium, y /premium no entra en el APK', async () => {
  const fuentes = ['index.html', 'PACE.html'].map((f) => fs.readFileSync(path.join(RAIZ, f), 'utf8'));
  for (const html of fuentes) {
    expect(html).not.toMatch(/cloudflareinsights|data-cf-beacon/);
    /* La landing de la raíz (solo web) enlaza a /premium, como /premium enlaza a la app: lo que se promete
       es que la APP no lo haga, y a las apps el index.html llega sin ella (quitarLanding). */
    expect(quitarLanding(html)).not.toMatch(/["'(]\/premium\b/);
  }
  const apk = fs.readFileSync(path.join(RAIZ, 'scripts', 'android-www.js'), 'utf8');
  expect(apk).not.toMatch(/premium/);
  /* Lo que sirven las funciones es vivo: el service worker no lo guarda. */
  expect(fs.readFileSync(path.join(RAIZ, 'sw.js'), 'utf8')).toMatch(/pathname\.indexOf\('\/api\/'\) === 0\) return;/);
});

test.describe('la función /api/avisame', () => {
  let fn;
  test.beforeAll(async () => { fn = await import(pathToFileURL(path.join(RAIZ, 'functions', 'api', 'avisame.js')).href); });

  function almacen() {
    const datos = new Map();
    let escrituras = 0;
    return { datos, get escrituras() { return escrituras; },
      get: async (k) => (datos.has(k) ? datos.get(k) : null),
      put: async (k, v) => { escrituras++; datos.set(k, v); } };
  }
  /* La caché de Cloudflare (caches.default), de mentira: en Node no existe. */
  function cacheDeMentira() {
    const datos = new Map();
    return { datos,
      match: async (req) => (datos.has(req.url) ? new Response(datos.get(req.url)) : undefined),
      put: async (req, res) => { datos.set(req.url, await res.text()); } };
  }
  function post(cuerpo, origen, ip) {
    const headers = { 'Content-Type': 'application/json' };
    if (origen) headers.Origin = origen;
    if (ip) headers['CF-Connecting-IP'] = ip;
    return new Request('https://pacegrass.app/api/avisame', { method: 'POST', headers, body: typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo) });
  }
  test.afterEach(() => { delete globalThis.caches; });

  test('sin almacén está cerrada; con él, abierta', async () => {
    const sin = await fn.onRequestGet({ env: {} });
    expect(sin.status).toBe(503);
    const con = await fn.onRequestGet({ env: { AVISAME: almacen() } });
    expect(con.status).toBe(200);
    expect(await con.json()).toEqual({ abierta: true });
    expect(con.headers.get('Cache-Control')).toBe('no-store');
    expect((await fn.onRequestPost({ request: post({ correo: 'a@b.es' }), env: {} })).status).toBe(503);
  });

  test('guarda el correo en minúsculas con el día y el idioma, y nada más', async () => {
    const kv = almacen();
    const r = await fn.onRequestPost({ request: post({ correo: '  Alguien@Ejemplo.COM ', idioma: 'en', web: '' }, 'https://pacegrass.app'), env: { AVISAME: kv } });
    expect(await r.json()).toEqual({ ok: true });
    expect([...kv.datos.keys()]).toEqual(['alguien@ejemplo.com']);
    const guardado = JSON.parse(kv.datos.get('alguien@ejemplo.com'));
    expect(Object.keys(guardado).sort()).toEqual(['fecha', 'idioma']);
    expect(guardado.idioma).toBe('en');
    expect(guardado.fecha).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test('un correo a medias no entra, el robot no se guarda y otra web no puede apuntar a nadie', async () => {
    const kv = almacen();
    const malo = await fn.onRequestPost({ request: post({ correo: 'alguien@' }), env: { AVISAME: kv } });
    expect(malo.status).toBe(400);
    expect(await malo.json()).toEqual({ ok: false, motivo: 'correo' });
    const robot = await fn.onRequestPost({ request: post({ correo: 'robot@spam.com', web: 'http://x' }), env: { AVISAME: kv } });
    expect(await robot.json()).toEqual({ ok: true });
    const otra = await fn.onRequestPost({ request: post({ correo: 'a@b.es' }, 'https://otra.web'), env: { AVISAME: kv } });
    expect(otra.status).toBe(403);
    expect(kv.datos.size).toBe(0);
  });

  /* S4 (auditoría del 22 oct.): sin límites, un robot podía llenar la lista y gastar las
     escrituras del almacén. Contra v0.176.0 caen las tres. */
  test('S4 · el mismo correo otra vez no se vuelve a escribir', async () => {
    const kv = almacen();
    await fn.onRequestPost({ request: post({ correo: 'a@b.es', idioma: 'es' }), env: { AVISAME: kv } });
    const antes = kv.datos.get('a@b.es');
    const otra = await fn.onRequestPost({ request: post({ correo: 'A@B.es', idioma: 'en' }), env: { AVISAME: kv } });
    expect(await otra.json()).toEqual({ ok: true });
    expect(kv.escrituras, 'el correo repetido se escribe otra vez').toBe(1);
    expect(kv.datos.get('a@b.es'), 'el repetido pisa la fecha y el idioma').toBe(antes);
  });

  test('S4 · desde una misma conexión, a la sexta en una hora se para, y la IP no se guarda', async () => {
    const cache = cacheDeMentira();
    globalThis.caches = { default: cache };
    const kv = almacen();
    const estados = [];
    for (let i = 1; i <= 7; i++) {
      const r = await fn.onRequestPost({ request: post({ correo: 'robot' + i + '@spam.com' }, null, '203.0.113.7'), env: { AVISAME: kv } });
      estados.push(r.status);
    }
    expect(estados, 'no hay límite por conexión').toEqual([200, 200, 200, 200, 200, 429, 429]);
    expect(kv.datos.size).toBe(5);
    /* Otra conexión sigue pudiendo apuntarse. */
    const otra = await fn.onRequestPost({ request: post({ correo: 'persona@ejemplo.com' }, null, '198.51.100.2'), env: { AVISAME: kv } });
    expect(otra.status).toBe(200);
    /* Ni en el almacén ni en la caché queda la IP. */
    const todo = JSON.stringify([...kv.datos]) + JSON.stringify([...cache.datos]);
    expect(todo).not.toContain('203.0.113.7');
    expect(todo).not.toContain('198.51.100.2');
  });

  test('S4 · un cuerpo enorme no se lee', async () => {
    const kv = almacen();
    const r = await fn.onRequestPost({ request: post(JSON.stringify({ correo: 'a@b.es', relleno: 'x'.repeat(5000) })), env: { AVISAME: kv } });
    expect(r.status).toBe(413);
    expect(kv.datos.size).toBe(0);
  });
});
