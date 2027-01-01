/* PACE · «La cita», prototipo. Rellena una cita que se repite de lunes a viernes: un enlace para Google, o un .ics para
   Outlook y Apple. No habla con ningún calendario. El enlace de dentro (/prado/ahora/) es siempre el mismo. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, DURA = 5, TITULO = 'Pausa sin prisa', VENTANAS = new URLSearchParams(location.search).get('a') === 'calendario', ENLACE = location.origin + (VENTANAS ? '/prado/calendario/' : '/prado/ahora/');
  if (VENTANAS) $('.detras').hidden = true;
  var TEXTO = 'Abre la pausa de hoy: ' + ENLACE + '\n\nSi te pilla en mitad de algo, termina y ábrela después. Si hoy no toca, no pasa nada.\n\n¿Con alguien? Invítale a esta cita, como a una reunión.';
  var hora = '11:30';
  function dos(n) { return ('0' + n).slice(-2); }
  /* La primera: hoy, si es laborable y aún no ha pasado la hora; si no, el siguiente día laborable. */
  function primera() { var h = hora.split(':'), d = new Date(); d.setHours(+h[0], +h[1], 0, 0); if (d <= new Date()) d.setDate(d.getDate() + 1); while (d.getDay() % 6 === 0) d.setDate(d.getDate() + 1); return d; }
  function local(d) { return d.getFullYear() + dos(d.getMonth() + 1) + dos(d.getDate()) + 'T' + dos(d.getHours()) + dos(d.getMinutes()) + '00'; }
  function google() {
    var a = primera(), b = new Date(+a + DURA * 6e4), q = { action: 'TEMPLATE', text: TITULO, dates: local(a) + '/' + local(b), ctz: Intl.DateTimeFormat().resolvedOptions().timeZone, recur: 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR', details: TEXTO, location: ENLACE, crm: 'AVAILABLE' };
    return 'https://calendar.google.com/calendar/render?' + Object.keys(q).filter(function (k) { return q[k]; }).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
  }
  /* Hora sin zona: es la del reloj de quien la abre. Las líneas, de 75 bytes como mucho, como pide la norma. */
  function plegar(l) { var e = new TextEncoder(), r = '', n = 0; Array.from(l).forEach(function (c) { var b = e.encode(c).length; if (n + b > 73) { r += '\r\n '; n = 1; } r += c; n += b; }); return r; }
  function escapa(s) { return s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n'); }
  function ics() {
    var a = primera(), b = new Date(+a + DURA * 6e4), z = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PACE//La cita//ES', 'METHOD:PUBLISH', 'BEGIN:VEVENT', 'UID:pace-cita-' + hora.replace(':', '') + '@pacegrass.app', 'DTSTAMP:' + z, 'DTSTART:' + local(a), 'DTEND:' + local(b), 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR', 'SUMMARY:' + escapa(TITULO), 'DESCRIPTION:' + escapa(TEXTO), 'LOCATION:' + escapa(ENLACE), 'URL:' + ENLACE, 'TRANSP:TRANSPARENT', 'X-MICROSOFT-CDO-BUSYSTATUS:FREE', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + escapa(TITULO), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].map(plegar).join('\r\n') + '\r\n';
  }
  /* LA SEMANA DIBUJADA */
  var DE = 9, A = 18, OTROS = [[[9, 1, 'Equipo'], [12, 1.5, 'Cliente'], [14, 1, 'Comida']], [[10, 1, 'Revisión'], [14, 1, 'Comida'], [16, .9, 'Llamada']], [[9, 1, 'Equipo'], [12.5, 1, 'Informe'], [14, 1, 'Comida']], [[9.5, 1.5, 'Cliente'], [14, 1, 'Comida'], [15.9, 1, 'Equipo']], [[10, 1.2, 'Cierre'], [14, 1, 'Comida']]];
  function pc(h) { return ((h - DE) / (A - DE) * 100) + '%'; }
  (function () { var r = '', h; for (h = DE; h < A; h++) r += '<s data-h="' + h + ':00" style="top:' + pc(h) + '"></s>'; OTROS.forEach(function (c) { r += '<div class="col">' + c.map(function (e) { return '<div style="top:' + pc(e[0]) + ';height:calc(' + (e[1] / (A - DE) * 100) + '% - 2px)">' + e[2] + '</div>'; }).join('') + '<div class="p">' + TITULO + '</div></div>'; }); $('#rejilla').innerHTML = r; })();
  function poner(h) {
    if (!/^\d\d:\d\d$/.test(h)) return; hora = h; var x = h.split(':'), n = Math.max(DE, Math.min(A - .5, +x[0] + x[1] / 60));
    document.querySelectorAll('.col .p').forEach(function (e) { e.style.top = pc(n); }); $('#otra').value = h; $('#google').href = google();
    document.querySelectorAll('[name=h]').forEach(function (r) { r.checked = r.value === h; });
  }
  document.querySelectorAll('[name=h]').forEach(function (r) { r.addEventListener('change', function () { poner(r.value); }); });
  $('#otra').addEventListener('change', function () { poner(this.value); });
  $('#google').addEventListener('click', function () { this.href = google(); $('#ayuda').textContent = 'En Google, pulsa «Guardar». Te avisará con los minutos que tengas puestos en tu calendario: puedes cambiarlos en la cita.'; });
  $('#ics').addEventListener('click', function () {
    var l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([ics()], { type: 'text/calendar;charset=utf-8' })); l.download = 'pausa-pace.ics'; l.click(); setTimeout(function () { URL.revokeObjectURL(l.href); }, 4000);
    $('#ayuda').textContent = 'Se ha descargado «pausa-pace.ics». Ábrelo y guarda la cita. En el Outlook de la web: Agregar calendario, Cargar desde archivo.';
  });
  poner('11:30'); window.CITA = { google: google, ics: ics, poner: poner };
})();
