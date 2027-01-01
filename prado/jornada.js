/* PACE · «El prado», prototipo · CUÁNDO CAMBIA
   ============================================
   El rato sentado se cuenta solo. 45 minutos de hierba, 5 con la cabeza en alto y, si sigues ahí, la vaca se
   va al prado siguiente y te espera allí. Te levantas (tres minutos sin tocar el ordenador, o la pausa con
   voz) y al volver está en un sitio nuevo. No se enfada, no resta y no cuenta rachas: levantarse suma una
   amapola, y no levantarse no quita nada.

   Todo se queda en este navegador (`pace.prado.v1`); el prototipo no manda nada a ninguna parte.
   No toca `pace.state.v2`, el estado de la app. Para verlo deprisa: /prado/?prisa=60 (un minuto por segundo). */
(function () {
  'use strict';
  var CLAVE = 'pace.prado.v1', MIN = 60000;
  var PRISA = Math.max(1, Math.min(600, +(new URLSearchParams(location.search).get('prisa')) || 1));
  var PASTA = 45 * MIN, MIRA = 5 * MIN, FUERA = 3 * MIN;

  function diaDe(ms) { var d = new Date(ms); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function leer() { try { var v = JSON.parse(localStorage.getItem(CLAVE)); if (v && v.dias) return v; } catch (e) {} return { prado: Math.floor(Date.now() / 86400000) % 12, pausa: 0, dias: {} }; }

  function Jornada(ahora) {
    this.d = leer(); this.inicio = ahora; this.aus = null; this.ultimo = ahora; this.voz = null; this.alLevantarse = null; this.alVolver = null;
  }
  Jornada.prototype.guardar = function () { try { localStorage.setItem(CLAVE, JSON.stringify(this.d)); } catch (e) {} };
  Jornada.prototype.hoy = function (ahora) { var k = diaDe(ahora); return this.d.dias[k] || (this.d.dias[k] = { abierta: 0, ratos: [] }); };
  Jornada.prototype.sentado = function (ahora) { return Math.max(0, (this.aus == null ? ahora : Math.min(ahora, this.aus)) - this.inicio); };
  Jornada.prototype.estado = function (ahora) {
    var s = this.sentado(ahora);
    return { fase: this.voz ? 'viene' : s < PASTA ? 'pasta' : s < PASTA + MIRA ? 'mira' : 'ida', p: this.voz ? 0 : Math.min(1, s / PASTA), min: Math.floor(s / MIN), prado: this.d.prado, flores: this.hoy(ahora).ratos.length, fuera: this.aus != null && ahora - this.aus >= FUERA };
  };
  /* Se ha levantado. `como`: 'sola' (se ha notado) o 'voz'. */
  Jornada.prototype.levantarse = function (ahora, como) {
    var fin = this.aus == null ? ahora : this.aus, s = this.sentado(ahora);
    if (s >= MIN) this.hoy(fin).ratos.push({ h: new Date(fin).toTimeString().slice(0, 5), m: Math.round(s / MIN), f: s < PASTA ? 'pasta' : s < PASTA + MIRA ? 'mira' : 'ida', c: como });
    this.d.prado = (this.d.prado + 1) % 12; this.inicio = ahora; this.guardar();
    if (this.alLevantarse) this.alLevantarse(como);
  };
  /* Nadie toca el ordenador desde `desde`. */
  Jornada.prototype.ausente = function (desde) { if (this.aus == null) this.aus = desde; };
  Jornada.prototype.presente = function (ahora) {
    if (this.aus == null) return;
    var aus = this.aus;
    /* Si el rato nuevo ya había empezado mientras no estabas (la pausa con voz), solo se pone a cero. */
    if (aus < this.inicio) { this.aus = null; this.inicio = ahora; }
    else if (ahora - aus >= FUERA && !this.voz) { this.levantarse(ahora, 'sola'); this.aus = null; }
    else this.aus = null;
    if (this.alVolver) this.alVolver();
  };
  /* El latido: suma lo que lleva abierta y nota un ordenador dormido, que no avisa de nada. */
  Jornada.prototype.latido = function (ahora) {
    var hueco = ahora - this.ultimo;
    if (hueco > FUERA && this.aus == null && !this.voz) { this.ausente(this.ultimo); this.presente(ahora); }
    else if (hueco > 0) this.hoy(ahora).abierta += Math.min(hueco, MIN) / 1000;
    this.ultimo = ahora;
  };
  Jornada.prototype.siguientePausa = function (lista) { var n = lista[this.d.pausa % lista.length]; this.d.pausa++; this.guardar(); return n; };
  Jornada.prototype.resumen = function () {
    var d = this.d.dias;
    return Object.keys(d).sort().map(function (k) {
      var r = d[k].ratos;
      return k + ' · abierta ' + Math.round(d[k].abierta / 60) + ' min · ' + r.length + (r.length === 1 ? ' levantada' : ' levantadas') + (r.length ? ': ' + r.map(function (x) { return x.h + ' (' + x.m + ' min, ' + ({ pasta: 'con hierba', mira: 'cabeza en alto', ida: 'se había ido' })[x.f] + (x.c === 'voz' ? ', con voz' : '') + ')'; }).join(', ') : '');
    }).join('\n');
  };
  Jornada.PRISA = PRISA; Jornada.T = { PASTA: PASTA, MIRA: MIRA, FUERA: FUERA };
  /* El reloj de la prueba: el de verdad, o acelerado con `?prisa=`. */
  var t0 = Date.now();
  Jornada.ahora = function () { var n = Date.now(); return PRISA === 1 ? n : t0 + (n - t0) * PRISA; };
  window.Jornada = Jornada;
})();
