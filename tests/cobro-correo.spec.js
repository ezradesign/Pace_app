/* PACE · E2E · EL CÓDIGO DE LA COMPRA, TAMBIÉN POR CORREO
 * =======================================================
 * Ez, 24 dic. 2026: que nadie pierda su código por cerrar /gracias. /api/stripe lo manda con Resend
 * (cobro/correo.js). Su API es falsa y apunta lo que se le manda. En Node, como cobro-avisos.
 *
 * QUE DEFIENDE:
 *  · Sin `RESEND_CLAVE` la venta funciona igual y no se manda nada.
 *  · El correo lleva el mismo código que /gracias, va a quien pagó y en su idioma (o en los dos).
 *  · Una compra, un correo: ni un aviso repetido ni la factura de una mensual mandan otro.
 *  · Si Resend falla, el código ya está guardado y se contesta 502 para que Stripe repita el aviso;
 *    si la dirección no vale, no se insiste. Una compra ajena o sin pagar no manda nada.
 *  · En `VENTAS` no queda la dirección de nadie.
 */
'use strict';

const { test, expect } = require('@playwright/test');
const { importar, ENLACE, almacen, env, evento, aviso } = require('./cobro.helpers');

const CLAVE = 're_prueba';
const SESION = 'cs_live_correo1A2b3C4d5E6f';
const QUIEN = 'lucia@correo.es';
const compra = (extra, ev) => evento('checkout.session.completed', Object.assign({ id: SESION, object: 'checkout.session', mode: 'payment',
  payment_status: 'paid', payment_link: ENLACE.vidaReal, locale: 'es', customer_details: { email: QUIEN, name: 'Lucía' } }, extra), ev);

/* Un Resend falso: contesta por orden lo que diga `estados` (0, sin red) y después, 200. */
function conResend(estados) {
  const mandados = [];
  globalThis.fetch = async (url, o) => {
    const estado = (estados || [])[mandados.length];
    mandados.push(Object.assign({ url: String(url), auth: o.headers.Authorization, llave: o.headers['Idempotency-Key'] }, JSON.parse(o.body)));
    if (estado === 0) throw new Error('sin red');
    return new Response('{}', { status: estado || 200 });
  };
  return mandados;
}

test.describe('/api/stripe manda el código por correo', () => {
  let stripe, fetchDeVerdad, errorDeVerdad;
  test.beforeAll(async () => { stripe = await importar('functions/api/stripe.js'); fetchDeVerdad = globalThis.fetch; errorDeVerdad = console.error; });
  test.beforeEach(() => { console.error = () => {}; });
  test.afterEach(() => { globalThis.fetch = fetchDeVerdad; console.error = errorDeVerdad; });
  const manda = (kv, ev, extra) => stripe.onRequestPost({ request: aviso(ev), env: env(kv, Object.assign({ RESEND_CLAVE: CLAVE }, extra)) });

  test('sin la llave de Resend, la venta da su código y no se manda nada', async () => {
    const mandados = conResend(), kv = almacen();
    const r = await manda(kv, compra(), { RESEND_CLAVE: undefined });
    expect(await r.json()).toEqual({ ok: true, codigo: true });
    expect(kv.datos.has('sesion:' + SESION)).toBe(true);
    expect(kv.datos.has('correo:' + SESION)).toBe(false);
    expect(mandados).toHaveLength(0);
  });

  test('el mismo código que /gracias, a quien pagó, una sola vez, y sin guardar su dirección', async () => {
    const mandados = conResend(), kv = almacen(), ev = compra();
    for (let i = 0; i < 3; i++) expect((await manda(kv, ev)).status).toBe(200);
    expect(mandados).toHaveLength(1);
    const c = mandados[0], codigo = kv.datos.get('sesion:' + SESION);
    expect(c).toMatchObject({ url: 'https://api.resend.com/emails', auth: 'Bearer ' + CLAVE, llave: 'codigo-' + SESION,
      from: 'PACE <codigo@pacegrass.app>', to: [QUIEN], reply_to: 'hola.ezradesign@gmail.com', subject: 'Tu código de PACE completo' });
    for (const cuerpo of [c.text, c.html]) {
      expect(cuerpo).toContain('https://pacegrass.app/#codigo=' + encodeURIComponent(codigo));
      expect(cuerpo.split(codigo).length, 'el código va en el enlace y suelto, para pegarlo').toBe(3);
      expect(cuerpo).toContain('https://pacegrass.app/desistir/');
      expect(cuerpo).not.toContain('compra de prueba');
    }
    expect(c.html, 'nada de fuera: ni imágenes ni estilos').not.toMatch(/<img|<link|url\(/);
    expect(kv.datos.get('ttl:correo:' + SESION)).toBe(90 * 24 * 3600);
    expect(JSON.stringify([...kv.datos]), 'quedó la dirección guardada').not.toMatch(/lucia|Lucía/);
  });

  test('en su idioma; si Stripe no lo dice, en los dos; y la de prueba lo avisa', async () => {
    const mandados = conResend();
    await manda(almacen(), compra({ locale: 'en-GB' }));
    await manda(almacen(), compra({ locale: null }, { livemode: false }));
    expect(mandados[0].subject).toBe('Your PACE Complete code');
    expect(mandados[0].text).not.toContain('Guarda este correo');
    expect(mandados[1].subject).toBe('Tu código de PACE completo · Your PACE Complete code');
    expect(mandados[1].text).toContain('el código vale tres días');
    expect(mandados[1].text).toContain('the code lasts three days');
  });

  test('si Resend no puede, el código ya está guardado, Stripe repite y el correo sale entonces con ese código', async () => {
    for (const falla of [0, 401, 403, 429, 500]) {
      const mandados = conResend([falla]), kv = almacen(), ev = compra();
      expect((await manda(kv, ev)).status, 'con un ' + falla).toBe(502);
      const codigo = kv.datos.get('sesion:' + SESION);
      expect(codigo, 'el fallo del correo dejó la compra sin código').toBeTruthy();
      expect((await manda(kv, ev)).status).toBe(200);
      expect(kv.datos.get('sesion:' + SESION)).toBe(codigo);
      expect(mandados).toHaveLength(2);
      expect(mandados[1].text).toContain(codigo);
    }
  });

  test('una dirección que no vale no se reintenta; un envío en marcha no se da por hecho', async () => {
    const mandados = conResend([422]), kv = almacen(), ev = compra();
    expect((await manda(kv, ev)).status).toBe(200);
    expect((await manda(kv, ev)).status).toBe(200);
    expect(mandados).toHaveLength(1);

    const otro = almacen();
    conResend([409]);
    expect((await manda(otro, ev)).status).toBe(200);
    expect(otro.datos.has('correo:' + SESION)).toBe(false);
  });

  test('una compra ajena, sin pagar o sin dirección no manda nada, y la factura de una mensual tampoco', async () => {
    const mandados = conResend(), kv = almacen();
    await manda(kv, compra({ payment_link: 'plink_1OtraCosa000009' }));
    await manda(kv, compra({ payment_status: 'unpaid' }));
    expect(mandados).toHaveLength(0);
    expect(await (await manda(kv, compra({ customer_details: null }))).json()).toEqual({ ok: true, codigo: true });
    expect(mandados).toHaveLength(0);

    const sub = 'sub_1CorreoAbCd', fin = Math.floor(Date.now() / 1000) + 40 * 24 * 3600;
    await manda(kv, compra({ id: SESION + 'mes', mode: 'subscription', subscription: sub, payment_link: ENLACE.mesReal }));
    await manda(kv, evento('invoice.paid', { id: 'in_correo', object: 'invoice', customer_email: QUIEN, subscription: sub,
      lines: { data: [{ period: { end: fin } }] } }));
    expect(mandados).toHaveLength(1);
  });
});
