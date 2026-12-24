/* PACE · tests/sidebar-lamina.spec.js (24 dic. 2026)
   ==================================================
   EL DIBUJO DE ARRIBA DE LA BARRA LATERAL: la «D arriba» que eligió Ez, con uno distinto cada día.

   · Que nunca salga el mismo dos días seguidos, ni dos de la misma lámina, ni uno que la home enseñe
     ese día: se recorren cuatro años. Con un turno fijo por días se repetía una vez al mes.
   · Que la nieve, la flor y la uva salgan solo en su tiempo.
   · Que todos los dibujos del turno tengan sus medidas y su lámina de verdad.
   · Que el suelo del dibujo caiga donde se apoya la fecha, con el motivo pegado a su lado y sin dejar
     hueco, en la columna, en el cajón y con la barra encogida.
   · Que el dibujo no se lleve los clics ni cambie el alto que mide la escala.

   NO CUBRE: si un motivo queda bonito. Los eligió Ez en las láminas. */
'use strict';
const { test, expect } = require('@playwright/test');
const { sembrar, irAlArtefacto, abrirCajon } = require('./helpers');

const ABIERTA = {
  sidebarCollapsed: false,
  lastActiveDay: new Date().toDateString(),
  _historyMigrated: true,
  _weeklyStatsReindexed_v0_28_8: true,
  _historyRecalculated_v0_28_8: true,
};

test('uno distinto cada día, en su estación y nunca de una lámina que esté en la home', async ({ page, context }) => {
  await sembrar(context, ABIERTA);
  await irAlArtefacto(page);
  const r = await page.evaluate(() => {
    const M = window.SIDEBAR_MOTIVOS, T = window.SIDEBAR_TURNO;
    const lista = (k) => T[k].split(' ');
    const fallos = [], vistos = new Set();
    let ayer = null;
    for (let i = 0; i < 1461; i++) {
      const f = new Date(2026, 0, 1 + i), m = window.sidebarMotivoDe(f), dia = f.toDateString();
      vistos.add(m);
      if (m === ayer) fallos.push(dia + ': repite ' + m);
      if (ayer && M[m][0] === M[ayer][0]) fallos.push(dia + ': la lámina de ayer');
      if (window.paceLaminasDelDia(f).includes(M[m][0])) fallos.push(dia + ': está en la home');
      if (!lista('siempre').concat(lista(window.paceEstacionDe(f))).includes(m)) fallos.push(dia + ': ' + m + ' fuera de su tiempo');
      ayer = m;
    }
    return { fallos: fallos.slice(0, 5), vistos: vistos.size, total: Object.keys(M).length };
  });
  expect(r.fallos).toEqual([]);
  expect(r.vistos, 'todos salen alguna vez').toBe(r.total);
});

test('las láminas que evita son las que la home pinta de verdad', async ({ page, context }) => {
  /* La escena y su lámina no siempre se llaman igual («manana» es dawn). Se le pregunta al CSS. */
  await sembrar(context, ABIERTA);
  await irAlArtefacto(page);
  const malas = await page.evaluate(() => {
    const raiz = document.documentElement, caja = document.querySelector('[data-pace-main-content]');
    const fallos = [];
    for (let i = 0; i < 366; i++) {
      const f = new Date(2027, 0, 1 + i), dichas = window.paceLaminasDelDia(f);
      [3, 9, 13, 18, 22].forEach((h, n) => {
        raiz.setAttribute('data-pace-escena', window.paceEscenaDe(new Date(2027, 0, 1 + i, h)));
        const url = (getComputedStyle(caja, '::before').maskImage.match(/([a-z-]+)\.webp/) || [])[1];
        if (url !== dichas[n]) fallos.push(f.toDateString() + ' ' + h + ' h: ' + url + ' y dice ' + dichas[n]);
      });
    }
    return fallos.slice(0, 5);
  });
  expect(malas).toEqual([]);
});

test('todos los dibujos tienen su lámina y sus medidas', async ({ page, context }) => {
  await sembrar(context, ABIERTA);
  await irAlArtefacto(page);
  const malos = await page.evaluate(() => {
    const raiz = getComputedStyle(document.documentElement);
    const enTurno = Object.values(window.SIDEBAR_TURNO).join(' ').split(' ');
    const fallos = enTurno.filter((m) => !window.SIDEBAR_MOTIVOS[m]).map((m) => m + ' no tiene medidas');
    Object.entries(window.SIDEBAR_MOTIVOS).forEach(([m, [lam, lado, ancho, cima, pie]]) => {
      if (!/\.webp/.test(raiz.getPropertyValue('--lam-' + lam))) fallos.push(m + ' no tiene lámina');
      if (!/^(derecha|izquierda)$/.test(lado) || !(ancho > 0 && ancho <= 1) || !(cima >= 0 && cima < pie && pie < 1)) fallos.push(m + ' mal medido');
    });
    return fallos;
  });
  expect(malos).toEqual([]);
});

for (const [piel, width, height] of [['la columna', 1536, 714], ['la columna encogida', 1280, 600], ['el cajón', 360, 740], ['el cajón en el suelo de la escala', 360, 560]]) {
  test('el suelo del dibujo cae bajo la fecha, sin huecos a los lados: ' + piel, async ({ page, context }) => {
    await page.setViewportSize({ width, height });
    await sembrar(context, ABIERTA);
    await irAlArtefacto(page);
    await abrirCajon(page);
    await page.evaluate(() => document.fonts.ready);
    const caja = page.locator('[data-pace-sidebar-lamina]');
    await expect(caja).toHaveAttribute('aria-hidden', 'true');
    const r = await page.evaluate(() => {
      const el = document.querySelector('[data-pace-sidebar-lamina]'), i = el.firstElementChild, cs = getComputedStyle(i);
      const [lam, lado, , , pie] = window.SIDEBAR_MOTIVOS[el.getAttribute('data-pace-sidebar-lamina')];
      /* El navegador deja «calc(p% + n px)» y «max(100%, clamp(…))»: se resuelven en una caja de sonda. */
      const sonda = document.createElement('div');
      sonda.style.cssText = 'position:absolute;visibility:hidden;width:' + cs.maskSize.replace(/ auto$/, '');
      el.appendChild(sonda);
      const ancho = sonda.getBoundingClientRect().width, W = el.getBoundingClientRect().width;
      sonda.remove();
      const escala = W / el.offsetWidth, alto = ancho / escala * .5628;
      const y = cs.maskPosition.match(/calc\((-?[\d.]+)% ([+-]) ([\d.]+)px\)/);
      const arriba = (+y[1] / 100) * (el.offsetHeight - alto) + (y[2] === '-' ? -1 : 1) * y[3];
      const fecha = document.querySelector('[data-pace-sidebar-fecha]');
      const b = document.querySelector('[data-pace-hoy-celda][data-modulo="water"]').getBoundingClientRect();
      return {
        lam: new RegExp(lam + '\\.webp').test(cs.maskImage), lado: (lado === 'derecha' ? /^(right 0px|100%|calc\(100%)/ : /^(left 0px|0px|0%)/).test(cs.maskPosition),
        cubre: ancho >= W - .5, suelo: Math.round(arriba + pie * alto),
        entreLogoYFecha: fecha.offsetParent.offsetTop + fecha.offsetTop,
        clic: getComputedStyle(el).pointerEvents, agua: b.width > 0,
      };
    });
    expect(r.lam, 'es su lámina').toBe(true);
    expect(r.lado, 'pegado a su lado').toBe(true);
    expect(r.cubre, 'el dibujo cubre la barra de lado a lado').toBe(true);
    expect(r.suelo, 'el suelo, a 160 px').toBe(160);
    expect(r.entreLogoYFecha, 'la fecha empieza justo debajo').toBeGreaterThan(160);
    expect(r.entreLogoYFecha).toBeLessThan(176);
    expect(r.clic).toBe('none');
  });
}
