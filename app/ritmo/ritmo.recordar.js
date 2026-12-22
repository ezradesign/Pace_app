/* PACE · Foco · Cuerpo
   Copyright © 2026 ezradesign
   Licensed under the Elastic License 2.0 — see LICENSE

   ritmo.recordar.js — LOS AVISOS QUE SALTAN SOLOS: LA REGLA
   ============================================================
   Un aviso para parar sin haber empezado un Foco (Ez, 22 dic. 2026: «solo notifica cuando es
   necesario»). Aquí solo está CUÁNDO, sin navegador, sin estado y sin reloj propio: quien llama dice
   qué hora es y qué pasa. Lo usa la web (ui/recordar.web.js) y es la misma regla que usará el
   escritorio, que además sabrá si la persona no está delante (`ausente`).

   Los valores son los que Ez aprobó el 9 dic. (P03): cada 50 min, «En 10 min», 30 s a la vista y 5 min
   de respiro al volver. Un solo aviso a la vez y ninguno atrasado: tras un hueco no sale una ráfaga.

   LO QUE PASA (`c`), de lo que más manda a lo que menos:
     activo    encendido por la persona
     jornada   dentro de su horario de hoy y fuera de la comida
     haciendo  un Foco (también en pausa), una pausa o una sesión: tienen sus propios avisos
     ausente   no está delante (solo lo sabe el escritorio)
     reunion   una reunión conocida

   Apagado, fuera de la jornada o haciendo algo, la cuenta vuelve a cero. En una reunión se sigue
   sentado: la cuenta corre y el aviso espera a que acabe, con su respiro. Una ausencia no cuenta como
   rato sentado ni como descanso.

   `var`/`function` a propósito (un `const` no cruza la IIFE del artefacto). */

var RECORDAR = {
  cada: 50 * 60000,
  luego: 10 * 60000,
  visible: 30000,
  respiro: 5 * 60000,
  /* Con la pestaña detrás, Chrome da un tic por minuto; más que esto es el equipo dormido. */
  hueco: 150000,
};

function recordarNuevo(ahora) {
  return { visto: ahora, lleva: 0, espera: 0, luego: null, desde: null };
}

/* Un tic. Devuelve la memoria nueva y qué hacer: 'avisar', 'cerrar' (el que está a la vista) o null. */
function recordarPaso(m, c, ahora) {
  var r = Object.assign({}, m || recordarNuevo(ahora));
  var dt = ahora - r.visto;
  var hueco = dt < 0 || dt > RECORDAR.hueco;
  var abierto = r.desde != null;
  r.visto = ahora;
  if (!c || !c.activo || !c.jornada || c.haciendo) {
    return { m: recordarNuevo(ahora), que: abierto ? 'cerrar' : null };
  }
  if (hueco || c.ausente || c.reunion) {
    if (c.reunion && !c.ausente && !hueco) r.lleva += dt;
    r.espera = ahora + RECORDAR.respiro;
    r.desde = null;
    /* El que estaba a la vista no se ha contestado: vuelve cuando toque, no antes del respiro. */
    return { m: r, que: abierto ? 'cerrar' : null };
  }
  if (abierto) {
    if (ahora - r.desde < RECORDAR.visible) return { m: r, que: null };
    return { m: recordarNuevo(ahora), que: 'cerrar' };
  }
  r.lleva += dt;
  var toca = r.luego != null ? ahora >= r.luego : r.lleva >= RECORDAR.cada;
  if (!toca || ahora < r.espera) return { m: r, que: null };
  r.luego = null;
  r.desde = ahora;
  return { m: r, que: 'avisar' };
}

/* La respuesta al aviso: «En 10 min» lo guarda; «Ahora» y cerrarlo empiezan otra cuenta. */
function recordarResponder(m, respuesta, ahora) {
  var r = recordarNuevo(ahora);
  if (respuesta === 'luego') r.luego = ahora + RECORDAR.luego;
  return r;
}

/* ¿Es hora de trabajar? Con el día ya elegido manda lo elegido; si no, tu semana, y sin semana
   guardada, de lunes a viernes. «Hoy voy por libre» es ir sin plan, no un día libre: avisa igual. */
function recordarJornada(R, min) {
  var tipo = (R.dia && R.dia.opcion) || R.habitual || RITMO_SEMANA_DEFECTO[(R.diaSemana || semanaISO(ritmoHoy()).diaSemana) - 1];
  if (tipo === 'libre') return false;
  var h = tipo === 'media' ? R.horario.media : R.horario;
  if (min < h.inicio || min >= h.salida) return false;
  if (tipo === 'media' || R.horario.sinComida) return true;
  return min < R.horario.comida || min >= R.horario.comida + R.horario.comidaDur;
}

/* La pausa que se propone: corta y junto a la mesa, de los mismos pozos que «A tu ritmo» (acceso,
   veto y seguridad incluidos), una vez de Estira y otra de Mueve. */
function recordarRutina(s, vez) {
  var pozos = ritmoPozos(s, ritmoHoy());
  var cortas = function (l) { return (l || []).filter(function (r) { return r.min >= 1 && r.min <= 3; }); };
  var a = cortas(pozos.estira), b = cortas(pozos.mueve);
  var turno = vez % 2 ? [b, a] : [a, b];
  var l = turno[0].length ? turno[0] : turno[1];
  return l.length ? l[Math.floor(vez / 2) % l.length] : null;
}
