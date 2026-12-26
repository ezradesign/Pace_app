/* PACE · E2E · LA VOZ GUARDADA SIGUE TRAS UNA VERSIÓN NUEVA (caza de datos del 22 nov. 2026)
 * ==========================================================================================
 * La voz de Mueve y Estira no va al precache (Ez, 6A del 21 nov.): se guarda en la caché de la
 * versión la primera vez que suena, y desde ahí habla sin conexión. Al activar la versión siguiente,
 * `activate` borraba la caché vieja entera, voz incluida: quien actualizaba en casa y abría una
 * rutina en el tren la oía con madera. Ahora la versión nueva vuelve a pedir a la red lo que la vieja
 * tenía guardado al usarlo (sw.js, `pedirOtraVezLoGuardadoAlUsar`).
 *
 * LA VERSIÓN NUEVA LA DA EL SERVIDOR, como tras publicar: esta prueba tiene el suyo, que pasa todo al
 * de la suite menos `sw.js`. Con `context.route` fallaba alguna vez, con carga: `sw.js?nueva=1`
 * quedaba activo con la caché de la versión de antes, o sea que la ruta no se le había aplicado, y la
 * nueva no salía nunca. Y la da con cualquier dirección, también sin `?nueva=1`: al activarse, la
 * página recarga y la app registra `sw.js` otra vez.
 * En main cae: tras activar, la voz no está en ninguna caché y sin red no llega.
 */
'use strict';

const fs = require('fs');
const http = require('http');
const path = require('path');
const { test: base, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto, esperarEnPagina, estadoYaAbrio } = require('./helpers');

const VOZ = '/app/move/voz/sulafat-es-numeros.mp3';
const NUEVA = 'pace-v9.9.9';

const test = base.extend({
  /* `publicado.sw`: el `sw.js` que da el servidor; mientras sea null, el del repo. */
  publicado: async ({}, use) => { await use({ sw: null }); },
  baseURL: async ({ baseURL, publicado }, use) => {
    const servidor = http.createServer((req, res) => {
      if (publicado.sw && req.url.split('?')[0] === '/sw.js') {
        res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(publicado.sw);
        return;
      }
      http.get(new URL(req.url, baseURL), (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); })
        .on('error', () => res.destroy());
    });
    await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
    await use('http://127.0.0.1:' + servidor.address().port);
    servidor.closeAllConnections();
    await new Promise((ok) => servidor.close(ok));
  },
  storageState: async ({ baseURL }, use) => { await use(estadoYaAbrio(baseURL)); },
});

test('la voz de Mueve guardada al usarla se oye sin conexión también después de actualizar', async ({ page, context, publicado }) => {
  await sembrar(context);
  await irAlArtefacto(page);
  for (let i = 0; i < 4 && !(await page.evaluate(() => !!navigator.serviceWorker.controller)); i++) {
    await page.waitForTimeout(1000);
    await irAlArtefacto(page);
  }
  expect(await page.evaluate(() => !!navigator.serviceWorker.controller), 'GUARD: la página no quedó controlada').toBe(true);

  /* La voz suena una vez con red: queda en la caché de esta versión. */
  await page.evaluate((voz) => fetch(voz).then((r) => r.arrayBuffer()), VOZ);
  await esperarEnPagina(page, async (voz) => !!(await caches.match(voz)), VOZ, { timeout: 10_000 });

  /* Sale la versión nueva: desde aquí el servidor la da en `sw.js`. La prueba la registra con otra
     dirección para que el navegador la instale ya (lo que hace «Actualizar» es el SKIP_WAITING). */
  publicado.sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8').replace(/const CACHE_NAME = '[^']+'/, "const CACHE_NAME = '" + NUEVA + "'");
  expect(publicado.sw, 'GUARD: la versión nueva no lleva su nombre').toContain(NUEVA);
  await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.register('sw.js?nueva=1');
    await new Promise((ok) => { const mira = () => (reg.waiting ? ok() : setTimeout(mira, 100)); mira(); });
    reg.waiting.postMessage({ type: 'SKIP_WAITING' });
  });
  await esperarEnPagina(page, async (n) => { const k = await caches.keys(); return k.length === 1 && k[0] === n; }, NUEVA, { timeout: 20_000 });

  await expect.poll(() => page.evaluate(([voz, n]) => caches.open(n).then((c) => c.match(voz)).then((r) => !!r), [VOZ, NUEVA]),
    { message: 'la voz guardada no pasó a la caché de la versión nueva', timeout: 10_000 }).toBe(true);
  await context.setOffline(true);
  const sinRed = await esperarSinRed(page);
  expect(sinRed, 'sin conexión, la voz no llega').toBe(200);
});

/* La página recarga al activarse la versión nueva: se pide la voz cuando ya ha vuelto. */
async function esperarSinRed(page) {
  let r = null;
  await esperarEnPagina(page, async (voz) => { window.__vozSinRed = await fetch(voz).then((x) => x.status, () => 'sin respuesta'); return true; }, VOZ, { timeout: 10_000 });
  r = await page.evaluate(() => window.__vozSinRed);
  return r;
}
