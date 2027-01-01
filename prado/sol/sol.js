/* PACE · «El sol», segundo prototipo (1 ene. 2027) · A TU RITMO, EN EL ESCRITORIO
   ===============================================================================
   Ez, al ver la vaca: «le falta mucho del corazón de PACE, quizás la vaca sea demasiado». Aquí lo que se mira
   es el aro, que en PACE siempre fue un sol. Mientras trabajas cruza el paisaje de la hora. Cuando toca parar
   se acerca, trae la pausa dentro (Estira, Mueve, Respira o Hidrátate) y respira a cinco y cinco, el
   compás de «Coherente 5·5». No avisa de la pausa: la pausa empieza ahí, sin tocar nada.

   El día sigue solo por el reloj, 45 y 5. No se mira si estás o no delante: «no interpretar ausencia de entrada
   como descanso» (Ez, 30 nov. 2026). No pide permisos, no apunta pausas que no sabe y no resta nada.

   Todo lo que se dibuja es de la app: paisajes, figuras de los ejercicios, loto, gota, colores de cada pausa
   y, en Respira, la voz. La vaca queda al fondo, pequeña: es la firma.
   Deprisa, para verlo entero: ?prisa=60. */
(function () {
  'use strict';
  var MIN = 60000, BLOQUE = 45 * MIN, PAUSA = 5 * MIN, VUELTA = BLOQUE + PAUSA, CLAVE = 'pace.sol.v1';
  var EJ = '/app/glyphs/assets/ejercicios/', TINTA = '#1F1C17', PAPEL = '#F2EDE0';
  /* Cada pausa: su color en la app, su sitio del valle (`x`, en puntos de valle.webp), su voz y lo que enseña el sol.
     El día empieza por el agua: en la oficina la gente se levanta a por agua o café, casi nunca solo a estirar (Time for
     Break, CHI 2018). */
  var PAUSAS = [
    { n: 'Hidrátate', c: '#5F8A9B', x: 2760, voz: 'paseo', gota: true, pasos: [[null, 'Un vaso de agua, de pie']] },
    { n: 'Estira', c: '#6B7A8F', x: 4560, voz: 'hombros', pasos: [['encogimiento-de-hombros', 'Hombros arriba, y suelta'], ['circulos-de-hombro', 'Círculos con un brazo'], ['rotacion-externa', 'Abre las manos']] },
    { n: 'Respira', c: '#C97A5D', x: 6400, loto: true, pasos: [[null, '']] },
    { n: 'Mueve', c: '#9A7B4F', x: 7930, voz: 'piernas', pasos: [['elevacion-de-talones', 'De puntillas, y baja'], ['sentadilla-a-silla', 'Siéntate y levántate'], ['gemelo-en-pared', 'Gemelo en la pared']] },
    { n: 'Estira', c: '#6B7A8F', x: 9020, voz: 'espalda', pasos: [['rotacion-toracica-de-pie', 'Gira el tronco'], ['bisagra-de-cadera', 'La cadera atrás'], ['inclinacion-de-tronco', 'Inclínate a un lado']] },
    { n: 'Hidrátate', c: '#5F8A9B', x: 10400, voz: 'paseo', gota: true, pasos: [[null, 'Agua, y mira lejos']] },
    { n: 'Respira', c: '#C97A5D', x: 12120, loto: true, pasos: [[null, '']] }
  ];
  var VACAS = [1130, 3080, 5720, 8370, 10840];      // dónde pasta, siempre al fondo
  /* Qué figura acompaña a cada rótulo de la pausa hablada. */
  var DE_LA_VOZ = { 'Hombros': 'encogimiento-de-hombros', 'Círculos con un brazo': 'circulos-de-hombro', 'El otro brazo': 'circulos-de-hombro', 'Abrir las manos': 'rotacion-externa',
    'De puntillas': 'elevacion-de-talones', 'Gemelo': 'gemelo-en-pared', 'La otra pierna': 'gemelo-en-pared', 'Giro del tronco': 'rotacion-toracica-de-pie', 'La cadera atrás': 'bisagra-de-cadera', 'De lado': 'inclinacion-de-tronco', 'El otro lado': 'inclinacion-de-tronco' };
  /* Las de brazos y tronco se ven de cintura para arriba: en una franja pequeña, entera no se leería. */
  var BUSTO = { 'encogimiento-de-hombros': .45, 'circulos-de-hombro': .45, 'rotacion-externa': .43, 'rotacion-toracica-de-pie': .46, 'inclinacion-de-tronco': .45 };
  function mezcla(a, b, k) { return a + (b - a) * k; }
  function suave(k) { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }

  /* EL RITMO: dónde va el día. Solo depende del reloj. */
  var PRISA = Math.max(1, Math.min(600, +(new URLSearchParams(location.search).get('prisa')) || 1)), t0 = Date.now();
  function ahora() { var n = Date.now(); return PRISA === 1 ? n : t0 + (n - t0) * PRISA; }
  function Ritmo(a) {
    try { this.d = JSON.parse(localStorage.getItem(CLAVE)) || null; } catch (e) { this.d = null; }
    if (!this.d || !this.d.dias) this.d = { van: 0, dias: {} };
    this.inicio = a; this.ultimo = a; this.van = this.d.van;
  }
  Ritmo.prototype.hoy = function (a) { var d = new Date(a), k = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); return this.d.dias[k] || (this.d.dias[k] = { abierta: 0, voz: 0 }); };
  Ritmo.prototype.estado = function (a) {
    var s = Math.max(0, a - this.inicio), v = Math.floor(s / VUELTA), r = s - v * VUELTA, n = this.van + v;
    return { n: n, pausa: r >= BLOQUE, p: r < BLOQUE ? r / BLOQUE : (r - BLOQUE) / PAUSA, queda: Math.ceil((r < BLOQUE ? BLOQUE - r : VUELTA - r) / MIN) };
  };
  Ritmo.prototype.saltar = function (a) {                        // «Parar ya» o «Ya estoy»
    var e = this.estado(a); this.van = e.n + (e.pausa ? 1 : 0); this.inicio = e.pausa ? a : a - BLOQUE;
  };
  Ritmo.prototype.latido = function (a) {
    var h = a - this.ultimo; this.ultimo = a;
    if (h > PAUSA) { this.van = this.estado(a - h).n; this.inicio = a; } else this.hoy(a).abierta += h / 1000;      // el ordenador ha dormido: bloque nuevo
  };
  Ritmo.prototype.guardar = function (a) { this.d.van = this.estado(a).n; try { localStorage.setItem(CLAVE, JSON.stringify(this.d)); } catch (e) {} };

  /* EL DIBUJO. Un solo lugar, «El valle», montado con piezas de los paisajes de la app (docs/prado/valle.py): cada día sale de
     la señal del camino y llega al pueblo, y cada pausa tiene su sitio. El lienzo y la vaca son del primer prototipo. */
  var ALTO = 760, ANCHO = 12600, LEJOS = 8200;
  function Sol(lienzo, op) {
    this.l = new Prado(lienzo, Object.assign({ vaca: .1, suelo: .74, tope: .9 }, op)); this.z = 0; this.figuras = {}; this.fx = null; this.fk = 1;
    var yo = this, V = '/prado/sol/'; this.valle = {};
    this.listo = Promise.all([this.l.listo, Prado.imagen('/app/breathe/assets/loto.webp').then(function (i) { yo.loto = tintar(i, '#A85E43'); })].concat(['lejos', 'valle', 'tapa', 'tapa-lejos'].map(function (n) { return Prado.imagen(V + n + '.webp').then(function (i) { yo.valle[n] = i; }); })));
    this.cam = null; this.capa = document.createElement('canvas');
    this.vaca = new Vaca(); 
  }
  function tintar(i, color) {
    var c = document.createElement('canvas'), g = c.getContext('2d'); c.width = i.naturalWidth; c.height = i.naturalHeight;
    g.drawImage(i, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height); return c;
  }
  /* La figura, recortada a lo que ocupa: cada dibujo deja un margen distinto. */
  Sol.prototype.figura = function (n) {
    var yo = this; if (this.figuras[n] !== undefined) return this.figuras[n];
    this.figuras[n] = null;
    Prado.imagen(EJ + n + '.webp').then(function (i) {
      var q = 96, c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = c.height = q; g.drawImage(i, 0, 0, q, q);
      var d = g.getImageData(0, 0, q, q).data, a = q, b = q, e = 0, f = 0;
      for (var y = 0; y < q; y++) for (var x = 0; x < q; x++) if (d[(y * q + x) * 4 + 3] > 40) { a = Math.min(a, x); e = Math.max(e, x + 1); b = Math.min(b, y); f = Math.max(f, y + 1); }
      var s = i.naturalWidth / q; yo.figuras[n] = { i: i, x: a * s, y: b * s, w: (e - a) * s, h: (f - b) * s };
    }, function () {});
    return null;
  };
  /* `e`: { n, pausa, p, hora, voz (el rótulo que suena) }. Devuelve lo que hay que escribir al lado del sol. */
  Sol.prototype.pintar = function (e, dt, t) {
    var L = this.l; if (!L.medir()) return null;
    var g = L.g, w = L.w, h = L.h, N = PAUSAS.length, i = e.n % N, P = PAUSAS[i], esc = h / ALTO, ve = w / esc;
    this.z = Math.max(0, Math.min(1, this.z + (e.pausa ? dt : -dt) / 2.6));
    /* Dónde mira: durante el bloque se anda de un sitio al siguiente, tan despacio que no se ve mover. */
    var hasta = P.x - .85 * ve, de = i ? PAUSAS[i - 1].x - .85 * ve : 300, cam = Math.max(0, Math.min(ANCHO - ve, e.pausa ? hasta : mezcla(de, hasta, suave(e.p * .96)))), salto = this.cam != null && Math.abs(cam - this.cam) > ve;
    if (salto) this.velo = 1; this.velo = Math.max(0, (this.velo || 0) - dt / 2);
    this.cam = this.cam == null || salto ? cam : this.cam + (cam - this.cam) * Math.min(1, dt * 1.6); cam = this.cam;
    var z = suave(this.z), luz = Prado.luz(e.hora), aire = .5 - .5 * Math.cos(t * Math.PI / 5);
    /* De la mañana a la tarde del bloque: sale por la izquierda, sube y se pone por la derecha. */
    var p = e.pausa ? 1 : e.p; if (!e.pausa && z > 0) p = 0;
    if (e.pausa) this.sale = 1; else if (z === 0) this.sale = 0;
    var x = mezcla((.09 + .82 * p) * w, L.op.solx * w, z), y = mezcla(h * (.62 - .4 * Math.sin(Math.PI * p)), h * .5, z), D = mezcla(h * .34, h * .86, z) * (1 - z * .13 * (1 - aire));
    var k = this.z > 0 || e.pausa ? P : null, col = z > .02 && k ? (e.pausa ? P.c : PAUSAS[(e.n + PAUSAS.length - 1) % PAUSAS.length].c) : '#C0774A';

    g.setTransform(L.d, 0, 0, L.d, 0, 0); g.globalAlpha = 1; g.imageSmoothingQuality = 'high'; g.fillStyle = PAPEL; g.fillRect(0, 0, w, h);
    var R = mezcla(w * .42, w * .6, z), q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, 'rgba(' + luz + ',' + (.62 - .12 * (1 - aire) * z) + ')'); q.addColorStop(1, 'rgba(' + luz + ',0)');
    g.fillStyle = q; g.fillRect(0, 0, w, h);

    if (z < .5) this.detras(g, x, y, D, e, col, z, aire, P, cam, esc);
    var f = mezcla(.74, .42, z) * (1 - this.velo * .8);
    g.globalAlpha = f; this.hoja(g, 'lejos', cam * .5, esc, LEJOS, w); this.hoja(g, 'valle', cam, esc, ANCHO, w); g.globalAlpha = 1;
    /* La vaca, al fondo y sin hacer nada. */
    if (z < 1) { var V = this.vaca; V.mover(dt, t, 'pasta', 0, .1, {}); g.globalAlpha = .8 * (1 - z); VACAS.forEach(function (q) { var u = (q - cam) * esc / w; if (u > -.15 && u < 1.1) L.vaca({ x: u, k: V.k, mira: -1, paso: null, cola: V.rabo }); }); }
    g.globalAlpha = 1;
    /* Un claro en el paisaje, donde va la palabra. */
    if (z > 0) { g.save(); g.translate(w * .7, h * .52); g.scale(w * .3, h * .42); var cl = g.createRadialGradient(0, 0, .1, 0, 0, 1); cl.addColorStop(0, 'rgba(244,236,218,' + .9 * z + ')'); cl.addColorStop(.55, 'rgba(244,236,218,' + .66 * z + ')'); cl.addColorStop(1, 'rgba(244,236,218,0)'); g.fillStyle = cl; g.beginPath(); g.arc(0, 0, 1, 0, 6.3); g.fill(); g.restore(); }
    if (z >= .5) this.aro(g, x, y, D, e, col, z, 1, aire, P);
    return this.texto(e, P, t, aire);
  };
  /* Una hoja del valle, desde donde mira la cámara. La de lejos se repite. */
  Sol.prototype.hoja = function (g, n, cam, esc, ancho, w) {
    var im = this.valle[n], k = im.naturalWidth / ancho, ve = w / esc, a = ((cam % ancho) + ancho) % ancho, hecho = 0;
    while (hecho < ve - .5) { var t = Math.min(ve - hecho, ancho - a); g.drawImage(im, a * k, 0, t * k, im.naturalHeight, hecho * esc, 0, t * esc + .6, ALTO * esc); hecho += t; a = 0; }
  };
  /* El sol, por detrás de los montes y de los árboles: se pinta aparte y se le quita lo que tapan. */
  Sol.prototype.detras = function (g, x, y, D, e, col, z, aire, P, cam, esc) {
    var L = this.l, c = this.capa, q; if (c.width !== L.c.width || c.height !== L.c.height) { c.width = L.c.width; c.height = L.c.height; }
    q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, c.width, c.height); q.setTransform(L.d, 0, 0, L.d, 0, 0);
    this.aro(q, x, y, D, e, col, z, 1, aire, P); q.globalAlpha = (1 - z) * .94; q.globalCompositeOperation = 'destination-out';
    this.hoja(q, 'tapa-lejos', cam * .5, esc, LEJOS, L.w); this.hoja(q, 'tapa', cam, esc, ANCHO, L.w); q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1;
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.setTransform(L.d, 0, 0, L.d, 0, 0);
  };
  Sol.prototype.aro = function (g, x, y, D, e, col, z, alfa, aire, P) {
    var r = D / 2, i, q = g.createRadialGradient(x, y, r * .1, x, y, r);
    q.addColorStop(0, 'rgba(255,250,235,.97)'); q.addColorStop(.72, 'rgba(252,238,204,.95)'); q.addColorStop(1, 'rgba(246,216,158,.92)');
    var c = g.createRadialGradient(x, y, r * .9, x, y, r * 1.55); c.addColorStop(0, 'rgba(244,206,140,' + mezcla(.55, .35 + .3 * aire, z) + ')'); c.addColorStop(1, 'rgba(244,206,140,0)');
    g.fillStyle = c; g.beginPath(); g.arc(x, y, r * 1.55, 0, 6.3); g.fill();
    g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
    var an = mezcla(1.6, 2.2, z) * Math.max(1, D / 150); g.lineWidth = an; g.strokeStyle = 'rgba(108,102,86,.35)'; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.stroke();
    g.strokeStyle = 'rgba(31,28,23,.32)'; g.lineWidth = Math.max(.7, D / 190); g.beginPath();
    for (i = 0; i < 48; i++) { var s = i / 48 * 6.2832; g.moveTo(x + Math.cos(s) * r * .9, y + Math.sin(s) * r * .9); g.lineTo(x + Math.cos(s) * r * (i % 4 ? .87 : .84), y + Math.sin(s) * r * (i % 4 ? .87 : .84)); }
    if (D > 70) g.stroke();
    var fin = -Math.PI / 2 + 6.2832 * Math.max(.002, Math.min(1, e.p)); g.strokeStyle = col; g.lineWidth = an * 1.25; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, fin); g.stroke();
    g.fillStyle = col; g.beginPath(); g.arc(x + Math.cos(fin) * r, y + Math.sin(fin) * r, an * 1.5, 0, 6.3); g.fill();
    if (!e.pausa || z < .5) return;
    /* LO QUE TRAE DENTRO */
    var m = (z - .5) * 2, paso = this.paso(e, P);
    if (paso[0] !== this.fx) { this.fx = paso[0]; this.fk = 0; } this.fk = Math.min(1, this.fk + .07);
    if (P.loto && this.loto) { var l = D * (.62 + .12 * aire); g.save(); g.globalAlpha = m * .8; g.translate(x, y); g.rotate(aire * .12); g.drawImage(this.loto, -l / 2, -l / 2, l, l); g.restore(); }
    else if (P.gota) this.gota(g, x, y, D * .56, P.c, m, e.p);
    else if (paso[0]) {
      var f = this.figura(paso[0]); if (!f) return;
      var bu = BUSTO[paso[0]], k = bu ? Math.min(D * .84 / (f.h * bu), D * .84 / f.w) : Math.min(D * .72 / f.h, D * .66 / f.w), W = f.w * k, H = f.h * k, arriba = bu ? y + r * .98 - H * bu : y - H / 2;
      g.save(); g.globalAlpha = m * this.fk; if (bu) { g.beginPath(); g.arc(x, y, r * .985, 0, 6.3); g.clip(); } g.drawImage(f.i, f.x, f.y, f.w, f.h, x - W / 2, arriba, W, H); g.restore();
    }
  };
  Sol.prototype.gota = function (g, x, y, H, c, m, p) {
    var r = H * .36, by = y + H / 2 - r; g.save(); g.globalAlpha = m; g.beginPath(); g.moveTo(x, y - H / 2); g.bezierCurveTo(x + r * .3, y - H * .22, x + r, by - r * .75, x + r, by); g.arc(x, by, r, 0, Math.PI); g.bezierCurveTo(x - r, by - r * .75, x - r * .3, y - H * .22, x, y - H / 2); g.closePath();
    g.strokeStyle = TINTA; g.lineWidth = Math.max(1.1, H * .018); g.stroke(); g.clip();
    var a = y + H / 2 - H * (.12 + .74 * Math.min(1, p * 1.6)); g.fillStyle = c; g.globalAlpha = m * .55; g.beginPath(); g.moveTo(x - r, a);
    for (var i = 0; i <= 10; i++) g.lineTo(x - r + i * r / 5, a + Math.sin(i * 1.1 + p * 120) * H * .012); g.lineTo(x + r, y + H); g.lineTo(x - r, y + H); g.fill(); g.restore();
  };
  Sol.prototype.paso = function (e, P) {
    if (e.voz != null) return [DE_LA_VOZ[e.voz] || null, e.voz];
    return P.pasos[Math.min(P.pasos.length - 1, Math.floor(e.p * P.pasos.length))];
  };
  Sol.prototype.texto = function (e, P, t, aire) {
    if (!e.pausa) return null;
    return { n: P.n, c: P.c, s: P.loto ? (Math.floor(t / 5) % 2 ? 'Exhala' : 'Inhala') : this.paso(e, P)[1] };
  };
  Object.assign(window, { Sol: Sol, Ritmo: Ritmo, SolPausas: PAUSAS, solAhora: ahora, SOL_PRISA: PRISA });
})();
