/* PACE · SOLO PARA LA VISTA PREVIA DE claude/experiencia-web. NO VA A MAIN.
   ========================================================================
   `?go=inicio&prisa=1` enseña un día entero en unos minutos, para que Ez vea cómo sigue sola la jornada
   sin esperar 45 minutos: adelanta el reloj de la página (Date), nunca los ejercicios. Empieza siempre en
   un lunes a las 9:05 y de cero, y al salir de la prueba borra lo que dejó. Solo en *.pages.dev y en local.
   Para quitarlo: este archivo y su <script> en PACE.html. */
(function () {
  var h = location.hostname;
  if (!(h === '127.0.0.1' || h === 'localhost' || /\.paceweb\.pages\.dev$/.test(h))) return;
  var prisa = /[?&]prisa=1/.test(location.search);
  var borrar = function () {
    Object.keys(localStorage).forEach(function (k) { if (k.indexOf('pace') === 0) localStorage.removeItem(k); });
  };
  try {
    if (!prisa) {   /* un estado con fecha de mañana en adelante solo lo deja la prueba rápida */
      var ult = (JSON.parse(localStorage.getItem('pace.state.v2') || '{}') || {}).lastActiveDay;
      if (ult && new Date(ult) > new Date()) borrar();
      return;
    }
    borrar();
  } catch (e) { return; }

  var Real = Date, lunes = new Real();
  lunes.setDate(lunes.getDate() + ((8 - lunes.getDay()) % 7)); lunes.setHours(9, 5, 0, 0);
  var adelanto = lunes.getTime() - Real.now(), antes = Real.now();
  function Reloj() {
    if (!(this instanceof Reloj)) return new Real(Reloj.now()).toString();
    return arguments.length ? new (Function.prototype.bind.apply(Real, [null].concat([].slice.call(arguments))))() : new Real(Reloj.now());
  }
  Reloj.now = function () { return Real.now() + Math.round(adelanto); };
  Reloj.parse = Real.parse; Reloj.UTC = Real.UTC; Reloj.prototype = Real.prototype;
  window.Date = Reloj;

  var hay = function (s) { return !!document.querySelector(s); };
  var ritmo = function () {
    if (hay('[data-pace-session-root]')) return 1;
    if (hay('[data-pace-timer-wrap][data-pace-modo="foco"] [data-pace-dial-running]')) return 90;
    if (hay('[data-pace-break-ritmo]')) return 10;
    if (hay('[data-pace-dial-running]') || (window.ritmoAplazada && ritmoAplazada(getState()))) return 15;
    return 1;
  };
  setInterval(function () { var t = Real.now(); adelanto += (t - antes) * (ritmo() - 1); antes = t; }, 100);

  document.addEventListener('DOMContentLoaded', function () {
    var n = document.createElement('div');
    n.textContent = 'Prueba rápida: el reloj va acelerado';
    n.style.cssText = 'position:fixed;left:50%;bottom:6px;transform:translateX(-50%);z-index:9999;pointer-events:none;'
      + 'font:12px/1.4 system-ui;padding:3px 10px;border-radius:99px;background:rgba(40,36,28,.72);color:#f6f1e4';
    document.body.appendChild(n);
  });
})();
