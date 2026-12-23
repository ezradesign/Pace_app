/* PACE · LA FOTO DE LA APP EN LA PORTADA DE /premium, Y LA DE COMPARTIR
 * ====================================================================
 * Uso: node scripts/play/capturas-portada.js [puerto]      (después de `node build-standalone.js`)
 *
 * Deja, en castellano y en inglés, en claro y en oscuro:
 *   - premium/app-escritorio-<idioma>-<claro|oscuro>.webp, la home del ordenador a 1800 × 1125
 *     (1200 × 750 a 1,5×: en la portada va a unos 750 px de ancho, y con la ventana más grande no se leía);
 *   - premium/app-movil-<idioma>-<claro|oscuro>.webp, la del móvil a 720 × 1200 (360 × 600 a 2×);
 * y `og-pace.jpg`, 1200 × 630, la que enseñan WhatsApp o LinkedIn al pegar un enlace (F7A de Ez).
 *
 * Es la app de verdad, con la jornada entera elegida a las 9:05 de un miércoles en que el paisaje es
 * el prado con la vaca (app/paisaje/paisaje.js). Cuando la home cambie, se rehacen con esto: las de
 * antes se hicieron a mano y la web enseñó una app de hacía dos meses.
 */
'use strict';

const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('@playwright/test');
const sharp = require('sharp');
const { ROOT, PUERTO, BASE, CLAVE, guardar, esperarServidor } = require('./capturas');

const MIERCOLES = new Date('2026-10-28T09:05:00+01:00');
const ESCENA = 'prado-vaca';
const JORNADA = { fecha: '2026-10-28', opcion: 'jornada', desde: 540, cicloBase: 0, cambios: {} };
const TAMANOS = [
  { id: 'escritorio', width: 1200, height: 750, escala: 1.5 },
  { id: 'movil', width: 360, height: 600, escala: 2 },
];

async function foto(navegador, lang, oscuro, t) {
  const ctx = await navegador.newContext({ viewport: { width: t.width, height: t.height }, deviceScaleFactor: t.escala,
    locale: lang === 'en' ? 'en-US' : 'es-ES', timezoneId: 'Europe/Madrid', colorScheme: oscuro ? 'dark' : 'light', serviceWorkers: 'block' });
  const semilla = { firstSeen: 1, lang, langAuto: false, palette: oscuro ? 'oscuro' : 'crema', ritmo: { dia: JORNADA } };
  await ctx.addInitScript(([k, v]) => { if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(v)); }, [CLAVE, semilla]);
  const page = await ctx.newPage();
  const errores = [];
  page.on('pageerror', (e) => errores.push(e.message));
  await page.clock.install({ time: MIERCOLES });
  await page.goto(BASE + '/index.html');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(3000);   // el aro entra animado y el paisaje, fundiéndose
  const escena = await page.evaluate(() => document.documentElement.getAttribute('data-pace-escena'));
  if (escena !== ESCENA) throw new Error('el paisaje del 28 de octubre ya no es ' + ESCENA + ', es ' + escena + ': cambia la fecha');
  if (errores.length) throw new Error(errores.join(' | '));
  const png = await page.screenshot();
  await ctx.close();
  return png;
}

/* La tarjeta de compartir: el nombre, la frase y la app en el móvil, sobre el mismo prado a tinta. */
function tarjeta(movil) {
  return `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: 'Cormorant Garamond'; font-style: italic; font-weight: 500; src: url('${BASE}/fonts/cormorantgaramond-500-italic.woff2') format('woff2'); }
@font-face { font-family: 'Inter Tight'; font-weight: 400; src: url('${BASE}/fonts/intertight-400-normal.woff2') format('woff2'); }
html, body { margin: 0; }
.t { position: relative; width: 1200px; height: 630px; overflow: hidden; background: #F2EDE0; color: #1F1C17; font-family: 'Inter Tight', sans-serif; }
.prado { position: absolute; left: -44px; bottom: -10px; width: 830px; height: 467px; background: linear-gradient(to top, rgba(38,49,33,.62), rgba(38,49,33,.5) 40%, transparent 62%);
  -webkit-mask: url('${BASE}/app/paisaje/assets/prado-vaca.webp') left bottom / 100% auto no-repeat; mask: url('${BASE}/app/paisaje/assets/prado-vaca.webp') left bottom / 100% auto no-repeat; }
.vaca { position: absolute; left: 82px; top: 48px; height: 92px; }
h1 { position: absolute; left: 88px; top: 146px; width: 640px; margin: 0; font: italic 500 70px/1.02 'Cormorant Garamond', serif; letter-spacing: -.01em; }
p { position: absolute; left: 90px; top: 306px; margin: 0; font-size: 26px; color: #4A453C; }
.movil { position: absolute; left: 776px; top: 56px; width: 330px; border: 9px solid #1F1C17; border-radius: 46px; overflow: hidden; box-shadow: 0 24px 60px rgba(31,28,23,.22); transform: rotate(-3deg); }
.movil img { display: block; width: 100%; }
</style><div class="t"><div class="prado"></div><img class="vaca" src="${BASE}/premium/vaca.webp">
<h1>Pausas activas para quien trabaja sentado.</h1><p>Sin cuenta, sin anuncios, sin rastreo.</p>
<div class="movil"><img src="data:image/png;base64,${movil.toString('base64')}"></div></div>`;
}

async function main() {
  const servidor = spawn(process.execPath, [path.join(ROOT, '.claude', 'static-server.js')],
    { cwd: ROOT, env: Object.assign({}, process.env, { PORT: String(PUERTO) }), stdio: 'ignore' });
  try {
    await esperarServidor(40);
    const navegador = await chromium.launch();
    for (const lang of ['es', 'en']) for (const oscuro of [false, true]) for (const t of TAMANOS) {
      const webp = await sharp(await foto(navegador, lang, oscuro, t)).webp({ quality: 80 }).toBuffer();
      const nombre = 'app-' + t.id + '-' + lang + '-' + (oscuro ? 'oscuro' : 'claro') + '.webp';
      await guardar(path.join(ROOT, 'premium', nombre), webp);
      console.log(nombre, Math.round(webp.length / 1024) + ' KB');
    }
    const movil = await foto(navegador, 'es', false, { width: 360, height: 640, escala: 2 });
    const page = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
    await page.goto(BASE + '/safety.html');   // desde el mismo servidor, para que carguen sus fuentes
    await page.setContent(tarjeta(movil));
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);
    const jpg = await sharp(await page.screenshot()).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
    await guardar(path.join(ROOT, 'og-pace.jpg'), jpg);
    console.log('og-pace.jpg', Math.round(jpg.length / 1024) + ' KB');
    await navegador.close();
  } finally {
    servidor.kill();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
