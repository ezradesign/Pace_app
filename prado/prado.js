/* PACE · «El prado», prototipo (1 ene. 2027) · LO QUE SE VE
   =========================================================
   Una vaca que pasta mientras trabajas. La hierba que queda es el rato que llevas sentado: no hay
   avisos, números ni botones a la vista. Aquí solo se pinta; cuándo cambia, en jornada.js.

   La vaca es la de app/paisaje/assets/prado-vaca.webp, cortada en piezas (docs/prado/vaca.py), y los
   prados son los paisajes de la home. Nada de esto está en la app: es una página aparte, de prueba. */
(function () {
  'use strict';
  var PIEZAS = {"e":1.7,"p":{"cuerpo":[0,0,394,248,80,20],"cuello0":[398,0,286,377,-34,-8],"cuello1":[688,0,286,377,-34,-8],"cuello2":[978,0,286,377,-34,-8],"cuello3":[1268,0,286,377,-34,-8],"cuello4":[0,381,286,377,-34,-8],"cuello5":[290,381,286,377,-34,-8],"cuello6":[580,381,286,377,-34,-8],"cuello7":[870,381,286,377,-34,-8],"cuello8":[1160,381,286,377,-34,-8],"cola0":[0,762,187,214,246,50],"cola1":[191,762,187,214,246,50],"cola2":[382,762,187,214,246,50],"cola3":[573,762,187,214,246,50],"cola4":[764,762,187,214,246,50],"pata_del":[955,762,58,156,126,114],"pata_del2":[1017,762,42,121,148,134],"pata_tra":[1063,762,95,190,237,92],"pata_tra2":[1162,762,58,109,237,137]},"piv":{"pata_del":[144.0,125.0],"pata_del2":[158.0,137.0],"pata_tra":[267.5,112.5],"pata_tra2":[261.5,141.5]}};
  var PRADOS = [
    ['dawn', 'Los cipreses'], ['fuente', 'La fuente'], ['trigal', 'El molino'], ['primavera', 'Los almendros'],
    ['midday', 'Las chumberas'], ['vinedo', 'El viñedo'], ['puente', 'El puente'], ['otono', 'El castañar'],
    ['weekend', 'La cabaña'], ['pueblo-noche', 'El pueblo'], ['invierno', 'La nevada'], ['dusk', 'El farol']
  ];
  /* La luz de cada hora, los mismos colores que la miniventana de la app. */
  var LUCES = [[0, '#BC8A5A'], [5.5, '#BC8A5A'], [7.5, '#EBC59C'], [10, '#EFC47C'], [13, '#EDBB52'], [15.5, '#EDB458'],
    [18.5, '#D9774A'], [20, '#CB7450'], [21.5, '#BC8A5A'], [24, '#BC8A5A']];
  var TONOS = ['#3E5A3A', '#566B49', '#6E7B58', '#2F3E2B', '#1F1C17'];
  var PAPEL = '#F2EDE0';

  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function luzDe(hora) {
    var i = 1;
    while (i < LUCES.length - 1 && hora >= LUCES[i][0]) i++;
    var a = LUCES[i - 1], b = LUCES[i], k = (hora - a[0]) / (b[0] - a[0]), A = rgb(a[1]), B = rgb(b[1]);
    return A.map(function (v, n) { return Math.round(v + (B[n] - v) * k); });
  }
  function azar(s) { return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function suave(x, a, b) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }

  var base = '/app/paisaje/assets/';
  var imagenes = {};
  function imagen(src) {
    return imagenes[src] || (imagenes[src] = new Promise(function (ok, mal) {
      var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { mal(new Error(src)); }; i.src = src;
    }));
  }

  /* Un lienzo con su prado. `op.vaca` y `op.suelo` son partes del alto: la tira del escritorio y la página
     grande llevan la vaca a distinto tamaño. */
  function Prado(lienzo, op) {
    this.c = lienzo; this.op = Object.assign({ vaca: .46, suelo: .87, tope: .9 }, op);
    this.g = lienzo.getContext('2d'); this.fondos = {}; this.hojas = []; this.w = this.h = 0; this.cambio = 1;
    var yo = this;
    this.listo = imagen('/prado/vaca.webp').then(function (i) { yo.vacaImg = i; });
  }
  Prado.prototype.medir = function () {
    var w = this.c.clientWidth, h = this.c.clientHeight, d = Math.min(2, (this.c.ownerDocument.defaultView || window).devicePixelRatio || 1);
    if (!w || !h) return false;
    if (w === this.w && h === this.h && d === this.d) return true;
    this.w = w; this.h = h; this.d = d; this.c.width = Math.round(w * d); this.c.height = Math.round(h * d);
    this.fondos = {}; this.sembrar(); return true;
  };
  /* La hierba: matas de trazos finos. Las de detrás de la vaca y las de delante. */
  Prado.prototype.sembrar = function () {
    var r = azar(7), w = this.w, h = this.h, suelo = h * this.op.suelo, alta = h * this.op.vaca * .42, n = Math.round(w / alta * 21), i, j;
    this.hojas = [];
    for (i = 0; i < n; i++) {
      var x = (i + r()) / n * 1.06 - .03, fila = r(), delante = fila > .42;
      var y = suelo + (fila - .42) * (h - suelo) * (delante ? 1.15 : .5), m = 3 + Math.floor(r() * 4), grande = .55 + r() * .6;
      for (j = 0; j < m; j++) {
        this.hojas.push({ x: x + (r() - .5) * alta * .32 / w, y: y + r() * 2, l: alta * grande * (.5 + r() * .6), i: (r() - .38) * .75, a: .016 + r() * .016,
          t: r() < .16 ? 4 : Math.floor(r() * 4), d: delante, f: r() * 6.28, r: (r() - .5) * .035, e: r() < .07 });
      }
    }
    this.hojas.sort(function (p, q) { return p.y - q.y; });
    this.flores = [];
    for (i = 0; i < 12; i++) this.flores.push({ x: .06 + ((i * .382) % 1) * .88, y: suelo + (.25 + r() * .6) * (h - suelo), l: alta * (.62 + r() * .3), i: (r() - .5) * .4, f: r() * 6.28 });
  };
  Prado.prototype.fondo = function (n) {
    var yo = this, k = typeof n === 'string' ? n : PRADOS[((n % PRADOS.length) + PRADOS.length) % PRADOS.length][0];
    if (this.fondos[k]) return this.fondos[k].lienzo;
    var f = this.fondos[k] = { lienzo: null };
    imagen(base + k + '.webp').then(function (i) {
      if (yo.fondos[k] !== f) return;
      var l = document.createElement('canvas'), w = yo.w * yo.d, h = yo.h * yo.d;
      l.width = w; l.height = h;
      var W = Math.max(w, h / .78 * 16 / 9), H = W * 9 / 16, g = l.getContext('2d');
      g.imageSmoothingQuality = 'high';
      g.drawImage(i, (w - W) / 2, h - H * yo.op.tope, W, H);
      g.globalCompositeOperation = 'source-in'; g.fillStyle = '#1F1C17'; g.fillRect(0, 0, w, h);
      f.lienzo = l; yo.cambio = 1;
    }, function () {});
    return null;
  };
  Prado.prototype.hierba = function (delante, e, t) {
    var g = this.g, w = this.w, yo = this, soplo = e.quieta ? 0 : (.5 + .5 * Math.sin(t * .11)) * (.5 + .5 * Math.sin(t * .037 + 2));
    for (var tono = 0; tono < TONOS.length; tono++) {
      g.beginPath();
      for (var n = 0; n < this.hojas.length; n++) {
        var b = this.hojas[n];
        if (b.d !== delante || b.t !== tono) continue;
        var q = suave(b.x + b.r, e.siega - .012, e.siega + .03);      // 0, sin tocar; 1, comida
        var l = b.l * (1 - q * .78), x = b.x * w, v = (b.i + Math.sin(t * .9 + b.x * 8 + b.f * .25) * .13 * soplo) * l, a = Math.max(.45, b.l * b.a) * (1 - q * .3);
        g.moveTo(x, b.y); g.quadraticCurveTo(x - a * 1.9 + v * .2, b.y - l * .45, x + v, b.y - l);
        g.quadraticCurveTo(x + a * 1.9 + v * .2, b.y - l * .4, x, b.y);
        if (b.e && q < .5) for (var s = 0; s < 4; s++) { var z = l * (1 + s * .075); g.moveTo(x + v * 1.06 + a * 1.6, b.y - z); g.ellipse(x + v * 1.06 + (s % 2 ? a : -a), b.y - z, a * 1.1, a * 2, .4 * (s % 2 ? 1 : -1), 0, 6.3); }
      }
      g.fillStyle = TONOS[tono]; g.globalAlpha = tono === 4 ? .8 : .9; g.fill();
    }
    g.globalAlpha = 1;
    if (!delante) return;
    /* Una amapola por cada vez que te has levantado hoy. No se las come. */
    this.flores.slice(0, e.flores || 0).forEach(function (f) {
      var v = (f.i + Math.sin(t * .9 + f.f) * .1 * soplo) * f.l, x = f.x * w, y = f.y - f.l, a = Math.max(2, f.l * .17);
      g.strokeStyle = '#33452F'; g.lineWidth = Math.max(.8, f.l * .035); g.beginPath(); g.moveTo(x, f.y); g.quadraticCurveTo(x + v * .2, f.y - f.l * .6, x + v, y); g.stroke();
      /* Cuatro pétalos y el botón, vista casi de frente. */
      g.fillStyle = '#B9583A';
      [[-.62, .05], [.62, .05], [0, -.5], [0, .42]].forEach(function (z, n) { g.beginPath(); g.ellipse(x + v + z[0] * a, y + z[1] * a, a * (n < 2 ? .72 : .8), a * (n < 2 ? .74 : .6), 0, 0, 6.3); g.fill(); });
      g.strokeStyle = 'rgba(31,28,23,.45)'; g.lineWidth = Math.max(.5, a * .07); g.beginPath();
      [-1.9, -.9, .2, 1.3, 2.4].forEach(function (z) { g.moveTo(x + v + Math.cos(z) * a * .35, y + Math.sin(z) * a * .3); g.lineTo(x + v + Math.cos(z) * a * .95, y + Math.sin(z) * a * .75); }); g.stroke();
      g.fillStyle = '#1F1C17'; g.beginPath(); g.arc(x + v, y, a * .24, 0, 6.3); g.fill();
    });
  };
  /* La vaca: `x` es dónde tiene el morro al pastar (0 a 1), `k` la cabeza (0 abajo, 1 arriba), `paso` la fase de andar. */
  Prado.prototype.vaca = function (e) {
    var g = this.g, P = PIEZAS, h = this.h * this.op.vaca, esc = h / 195, img = this.vacaImg;
    if (!img || e.x == null) return;
    var bota = e.paso == null ? 0 : Math.abs(Math.sin(e.paso * 2)) * 1.6;
    g.save(); g.translate(e.x * this.w, this.h * this.op.suelo + h * .03); g.scale(esc * (e.mira > 0 ? -1 : 1), esc); g.translate(-34, -203);
    function pon(n, dy) { var p = P.p[n]; g.drawImage(img, p[0], p[1], p[2], p[3], p[4], p[5] + (dy || 0), p[2] / P.e, p[3] / P.e); }
    function pata(n, fase) {
      var z = P.piv[n], a = e.paso == null ? 0 : Math.sin(e.paso + fase) * .25, alza = e.paso == null ? 0 : Math.max(0, Math.cos(e.paso + fase)) * 5;
      g.save(); g.translate(z[0], z[1] - alza); g.rotate(a); g.translate(-z[0], -z[1]); pon(n, 0); g.restore();
    }
    g.fillStyle = 'rgba(31,28,23,.13)'; g.beginPath(); g.ellipse(200, 205, 100, 7, 0, 0, 6.3); g.fill();
    pata('pata_del2', 3.14); pata('pata_tra2', 4.71);
    pon('cuerpo', -bota); pon('cuello' + Math.round(Math.max(0, Math.min(1, e.k)) * 8), -bota);
    pata('pata_del', 0); pata('pata_tra', 1.57); pon('cola' + (e.cola == null ? 2 : e.cola), -bota);
    g.restore();
  };
  Prado.prototype.pintar = function (e, t) {
    if (!this.medir()) return;
    var g = this.g, w = this.w, h = this.h, L = luzDe(e.hora), sol = Math.max(.08, Math.min(.92, (e.hora - 7) / 13));
    g.setTransform(this.d, 0, 0, this.d, 0, 0); g.imageSmoothingQuality = 'high';
    g.fillStyle = PAPEL; g.fillRect(0, 0, w, h);
    var r = Math.max(w * .55, h), luz = g.createRadialGradient(w * sol, h * .72, 0, w * sol, h * .72, r), f = e.apagada ? .34 : .6;
    luz.addColorStop(0, 'rgba(' + L + ',' + f + ')'); luz.addColorStop(1, 'rgba(' + L + ',0)');
    g.fillStyle = luz; g.fillRect(0, 0, w, h);
    var a = this.fondo(e.prado), b = e.antes != null && e.cruce < 1 ? this.fondo(e.antes) : null, c = e.cruce == null ? 1 : e.cruce;
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (b) { g.globalAlpha = .62 * (1 - c); g.drawImage(b, 0, 0); }
    if (a) { g.globalAlpha = .62 * c; g.drawImage(a, 0, 0); }
    g.globalAlpha = 1; g.setTransform(this.d, 0, 0, this.d, 0, 0);
    this.hierba(false, e, t); this.vaca(e); this.hierba(true, e, t);
  };
  window.Prado = Prado; window.PRADOS = PRADOS; Prado.luz = luzDe; Prado.imagen = imagen;

  /* CÓMO SE MUEVE. Recibe en qué está el prado (`fase`, `p`) y decide postura, pasos y rabo. Casi siempre está
     quieta comiendo: lo que se mueve todo el rato, cansa. */
  function Vaca(op) {
    this.op = Object.assign({ continua: false, paso: .16 }, op);
    this.x = 1.15; this.k = .5; this.mira = -1; this.fase = null; this.siega = 1.15; this.anda = false; this.recorre = 0;
    this.cola = null; this.proxCola = 3; this.proxAlza = 50; this.alza = 0; this.asoma = null;
  }
  Vaca.DESDE = .6; Vaca.HASTA = .1;
  Vaca.prototype.entra = function () { this.x = 1.06; this.mira = -1; this.siega = 1.06; this.asoma = null; this.fase = null; this.anda = false; };
  /* `largo`: lo que mide la vaca en partes del ancho; el paso va con ella. */
  Vaca.prototype.mover = function (dt, t, fase, p, largo, sigue) {
    var quiere, k = 0, v = this.op.paso * largo * 2.4;
    if (fase !== this.fase) { this.fase = fase; this.desde = t; this.asoma = null; }
    if (fase === 'pasta' || fase === 'viene') {
      quiere = Vaca.DESDE - (Vaca.DESDE - Vaca.HASTA) * p; this.mira = -1;
      if (this.x > Vaca.DESDE + .04) k = .5;
      else {
        if (!this.op.continua && Math.abs(quiere - this.x) < .018 && !this.anda) quiere = this.x;
        if (t > this.proxAlza) { this.alza = t + 6; this.proxAlza = t + 70 + Math.random() * 80; }
        k = t < this.alza ? .5 + .03 * Math.sin(t * 5) : .09 * Math.max(0, Math.sin(t * 1.7)) * (Math.sin(t * .43) > -.3 ? 1 : 0);
      }
    } else if (fase === 'mira') {
      quiere = this.x; k = (t - this.desde) % 38 > 32 ? .25 : .95;
    } else {                                                   // se va, y de vez en cuando asoma
      var va = t - this.desde, cada = this.op.asoma || 720;
      if (this.asoma == null) { quiere = -1.2 * largo - .05; k = .62; this.mira = -1; if (this.x <= -1.05 * largo && va > cada) { this.asoma = t; this.mira = 1; this.x = -.06; } }
      else if (t - this.asoma < 22) { quiere = largo * .55; k = .85; }
      else { quiere = -.08; k = .7; if (this.x <= -.06) { this.asoma = null; this.desde = t; this.x = -1.1 * largo; } }
    }
    /* Al final también cae la mata del borde, a la que llega sin moverse: con la hierba acabada no queda nada en pie. */
    var resto = fase === 'mira' ? .2 : Math.max(0, (p - .85) / .15) * .2;
    if (sigue && sigue.quieta) { this.x = quiere; this.k = k > .3 ? k : 0; this.anda = false; this.paso = null; if (fase !== 'ida') this.siega = Math.min(this.siega, this.x + .01 - resto); return; }
    var d = quiere - this.x, an = Math.abs(d) > .002 && (this.anda || Math.abs(d) > .004);
    if (an) { var q = Math.sign(d) * Math.min(Math.abs(d), v * dt); this.x += q; this.recorre += Math.abs(q) / largo; this.anda = Math.abs(d) > .003; } else this.anda = false;
    if (fase !== 'ida') this.siega = Math.min(this.siega, this.x + .01 - resto);
    this.k += Math.max(-1.1 * dt, Math.min(1.1 * dt, k - this.k));
    this.paso = this.anda ? this.recorre * 15 : null;
    if (t > this.proxCola) { this.cola = t; this.proxCola = t + 5 + Math.random() * 10; }
    var u = this.cola == null ? 9 : t - this.cola;
    this.rabo = u >= 0 && u < 1.5 ? Math.round(2 + 2 * Math.sin(u * 8.4) * (1 - u / 1.5)) : 2;
  };
  window.Vaca = Vaca;
})();
