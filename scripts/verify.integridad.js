/**
 * verify.integridad.js - PACE · red de seguridad LOCAL, SEGUNDA TANDA (s152)
 *
 * No es un script suelto: lo invoca `scripts/verify.js` como su tanda [4/4], asi
 * que corre en cada `npm run verify`. Vive aparte solo por tamaño (verify.js
 * estaba en 411 lineas y el limite de CLAUDE.md son 500).
 *
 * QUE CUBRE - exactamente lo que D5 de s149 aparco del verify v1:
 * integridad de **i18n**, **precache**, **glifos** y **catalogos**.
 *
 * DOS CLASES DE COMPROBACION, y conviene no confundirlas:
 *
 *   RELACIONALES - no llevan numero y no caducan nunca: toda mascara tiene su
 *   fichero, todo id de detector existe en el catalogo, ES y EN declaran las
 *   mismas claves. Si una falla, hay algo roto SIEMPRE.
 *
 *   CENSO - los numeros esperados, todos juntos en la constante `CENSO`. Cazan
 *   la desaparicion silenciosa (una rutina que se cae de un grupo, un glifo que
 *   se pierde en un troceo). Al añadir contenido A PROPOSITO hay que subir el
 *   numero aqui: es un acto deliberado de una linea, no un fallo del script.
 *
 * COMO SE SACAN LOS DATOS: del arbol, nunca leyendo a ojo. Cada archivo se
 * compila con el Babel del build y se evalua **dentro de su propia IIFE**, que
 * es como viaja en el artefacto. Eso importa: `GLYPH_SVG` esta declarado como
 * `const` en DOS archivos (achievement-glyphs.jsx y catalog.js) y cargarlos en
 * un ambito compartido revienta con «has already been declared». Lo que cruza
 * de un archivo a otro es lo que se publica en `window`, igual que en produccion.
 */

'use strict';

var fs   = require('fs');
var path = require('path');
var eventos = require('./verify.eventos.js');   // tanda de pace.events.v1 (s155)
var encargo = require('./verify.encargo.js');   // el encargo de arte dice la verdad (s169)
var mascaras = require('./verify.mascaras.js'); // mapa/disco/precache del arte de ejercicio (s173)
var android = require('./verify.android.js');   // las copias de la web en los recursos de Android
var ios = require('./verify.ios.js');           // lo mismo en el iPhone, y las reglas de la App Store
var rutinas = require('./verify.rutinas.js');   // lo que pide cada ejercicio de «Tus rutinas» casa con su texto
var promesas = require('./verify.promesas.js'); // las rutinas gratis y de pago que cuentan /premium y los README

/* --------------------------------------------------------------------------
   CENSO. Cada numero esta MEDIDO del arbol, no estimado, y tiene su sesion.
   Si una de estas cifras cambia porque el contenido crecio a proposito, se
   actualiza AQUI y se anota en el cierre.
   -------------------------------------------------------------------------- */
var CENSO = {
  /* i18n: claves que declaran `app/i18n/strings/*` en CADA idioma (s152; el
     split de s148 midio 195 sobre su propio alcance, no sobre el total). */
  i18nClaves: 1352,   // +13 con la experiencia de uso (1 ene. 2027): la primera pausa ('primera.*' x6), «5 minutos más», «Ver los pasos» y los vasos en la ventana de la pausa ('break.ritmo.aplazar', '.pasos' y '.vasos'), el aro aplazado y el que espera ('ritmo.aplazada', '.sub' y 'ritmo.sola.espera') y el cierre que se va solo ('session.sigue.solo'). Antes, +1 con los 14 días que empiezan sin pausa ('premium.prueba.sola', Ez, 26 dic. 2026). Antes, +28 con los 14 días de prueba (Ez, 26 dic. 2026): la tarjeta que los empieza ('premium.prueba.*' x2), la invitación con la carta de ejemplo ('premium.inv.*' x4 y 'premium.carta.ejemplo') y el resumen del final ('premium.fin.hoja' y lo suyo, x23); salen 'premium.fin.cuerpo' y '.tuyas'. Antes, -2 con la barra lateral del paisaje (Ez, 24 dic. 2026): se van 'sidebar.agua.mas' y 'sidebar.pausa.a'. Antes, +8 con la vuelta a la portada desde el logo (Ez, 23 dic. 2026): 'portada.ir', '.titulo', '.quedarme' y lo que dice cada caso ('.nada', '.foco', '.parado', '.ritmo' y '.pausa'). Antes, +1 con la miniventana del paisaje (Ez, 24 dic. 2026): tocar la hora lleva a PACE ('mini.ir'). Antes, +3 con la web que cobra (Ez, 9 dic. 2026): la tarjeta tras la primera pausa con todo abierto ('premium.tras.abierto.titulo' y '.texto') y el de por vida solo, a precio de lanzamiento, en la bienvenida abierta ('premium.onb.abierto.vida'). Antes, +6 con la primera impresión (Ez, 26 nov. 2026: la A y lo demás de la auditoría): la tarjeta de PACE completo tras la primera pausa ('premium.tras.titulo', '.texto', '.ver' y '.ahoraNo'), la última parada de la visita de tres ('visita.resto.texto') y «o un foco suelto de 25 min» bajo el día en vista previa ('ritmo.aro.suelto'). Antes, -38 con la U6A de Ez (24 nov. 2026): salen los textos que no pedía ninguna pantalla (la bienvenida antigua 'welcome.*' x6, la barra lateral de antes 'sidebar.*' x19, 'premium.soon', 'focus.cycle', 'session.minutes', '.beginStep', '.skip', 'lib.routines', 'lib.move.meta', 'lib.extra.meta', 'stats.month.empty', '.coming', 'stats.paths.title', 'ach.seal.discover' y 'settings.license'); verify.sinpantalla.js vigila que no vuelva a pasar. Antes, +3 con el pulido del 23 nov. 2026 (Ez, 2A 8A 9A): «Ahora no» en la pregunta del día ('ritmo.ahoraNo'), la semana vacía de Estadísticas ('stats.semana.vacio') y «Escríbenos» en «Tus datos» ('settings.contacto'). Antes, +2 con la barra lateral (Ez, 2A y 3B del 23 nov. 2026): entran «Un vaso más.», «Deshacer» y su título ('sidebar.agua.otro', '.deshacer' y '.deshacer.title') y sale 'sidebar.latest.none' («Aún no hay ninguno»: sin logro el bloque ya no sale). Antes, +1 con la 3A de Ez de la caza web (22 nov. 2026): la miniventana entre dos bloques de la jornada dice «Vuelve a PACE para el bloque N» ('mini.espera.sub'). Antes, +1 con la 1C de Ez de la caza de la 0.212 (21 nov. 2026): en el móvil, bloqueados, la línea de la fila dice el cómo ('settings.notify.sub.blocked.movil'). Antes, +31 al juntar el 19 nov. 2026 los recorridos de tester, la visita guiada, la caza, el aviso del Foco en el PC y la comida (cada rama explica las suyas en su commit). Antes, +3 con los tres pasos de la 1A que caben con su texto nuevo (Ez, 19 nov.): 'move.cambio.atras', '.otroBrazo' y '.otraPierna'. +3 con los cambios dentro de un paso (Ez, 1A del 16 nov.): la palabra de cada tramo ('move.cambio.alReves', '.otroPie' y '.otroLado'). +3 con el cierre como cualquier pausa (Ez, 2.1 A del 16 nov.): el rótulo del aro, lo que dice debajo y su enlace ('ritmo.aro.cierre', 'ritmo.cierre.luego' y 'ritmo.pausa.cerrar'). +28 con las tiendas de las apps (Ez, 3A del 18 nov.; sexta pasada, nº 8 a 12): la mensual sin prueba ('premium.onb.precios.sin' y 'premium.onb.mes'), dónde se cancela y quién cobra ('premium.donde.play', '.apple', 'premium.tienda.play' y '.apple'), la renovación ('premium.tienda.renueva' y '.sin'), el pie ('premium.tienda.condiciones', '.privacidad' y '.restaurar'), cargando y reintentar ('premium.tienda.cargando', '.error' y '.reintentar'), la compra que no sale o espera ('premium.compra.fallo', '.pendiente' y '.pendiente.titulo'), lo que dice después ('premium.ok.prueba' y '.mes'), restaurar ('premium.restaurar.vida', '.mes', '.no' y '.error') y la fila de Ajustes ('premium.settings.mes', '.mes.renueva', '.mes.cancelada', '.mes.prueba' y 'premium.settings.manage.apple'). Antes, +4 con el calendario del iPhone (Ez, 4A del 16 nov.): su nombre y su línea en la hoja ('cal.dest.iphone' y '.sub') y lo que dice sin permiso, con sus Ajustes ('cal.error.permiso.ios' y 'cal.solo.nota.iphone'). Antes, +8 con el archivo «al elegir» de la web sin altas (Ez, 3A del 16 nov.): la frase de la web y la de las apps ('cal.sindia.web' y '.app'), la fila del archivo ('cal.sindia.archivo', '.listo', '.listo.app' y '.hecho') y su botón ('cal.btn.alelegir' y '.cancelar'). Antes, +9 con el calendario a la vista (Ez, 1A y 2A del 16 nov.): el enlace de «¿Cuánto trabajas hoy?» conectado ('cal.enlace.conectado' y '.corto') y la hoja sin día ('cal.sindia.resumen', '.conectado', '.permiso', '.hecho', '.hecho.solo', '.reuniones' y '.reuniones.una'). Antes, +11 con la nota del fin de la semana de prueba (Ez, 2 A+B+C del 16 nov.): la hoja ('premium.fin.titulo', '.cuerpo', '.tuyas' y '.propias'), el sobre ('premium.fin.sobre.gratis', '.una', '.varias', '.mas' y 'premium.fin.y'), «Ver PACE completo» ('premium.fin.ver') y la línea de la biblioteca ('premium.fin.linea'). +1 con el canal mudo del aviso de entrada (Ez, «Dos campanadas» del 16 nov.; novena pasada, nº 7): 'notify.canal.entrada.mudo'. +6 con la voz y la vibración de Mueve y Estira (Ez, 4A y 6A del 15 nov.): la línea de «Marca la fase» ('settings.signal.nota') y la fila «Vibrar» ('settings.vibrar', '.sub', '.no', '.sinSonido' y '.siempre'). Antes, +10 con la copia recordada (Ez, «A+B» del 16 nov.): la línea de «Tus datos» ('settings.copia.nunca', '.hoy', '.ayer', '.hace' y '.safari') y el aviso del sobre ('sobre.copia', '.nueva', '.tipo', '.titulo' y '.donde'). -2 con D-2 (16 nov.): 'path.card.done' y 'path.hydrate.skip' decían lo mismo que 'paths.library.doneToday' y 'path.runner.skip'. +3 con los singulares que destapó verify.plurales.js (16 nov.): 'settings.import.cuerpo.uno', '.dia.uno' («1 logro») y 'ritmo.carta.hechas.una' («1 de 1 pausa hecha»). +8 con el «No» y su porqué (Ez, 4A del 15 nov.): '¿Por qué?' y sus tres porqués ('session.feedback.porque', '.aqui', '.dificil', '.molesto') y lo que dice el acuse ('.aparta.si', '.noAparta', '.molesto.aparta' y '.dolor'). +6 con el aviso a tu hora de entrada (Ez, 1A y 2A del 15 nov.): lo que dice ('notify.entrada.jornada' y '.media'), su canal de Android ('notify.canal.entrada' y '.desc') y el interruptor de «Tu semana» ('ritmo.st.aviso.verbo' y '.resto'). +1 con «la de antes» en la ventana de la pausa (Ez, 5A del 15 nov.): 'break.antes'. +2 con la pregunta de importar (sexta pasada, nº 25 y 5; Ez, 13 nov.): 'settings.import.cuerpo.dia' y 'settings.import.nueva'. +2 con «Avisos a su hora ›» en el primer Foco de Android (Ez, P4 A del 13 nov.): 'focus.exacta' y '.aria'. +3 con el fin del Foco con la campana en Android (Ez, P3 A del 12 nov.): los nombres de sus dos canales ('notify.canal.foco', '.mudo' y '.desc'). +6 con el fin de la pausa en el móvil (auditoría externa 4.F2, 12 nov.): el aviso ('notify.pausa.title', '.body' y '.ritmo') y los nombres de sus dos canales de Android ('notify.canal.pausa', '.mudo' y '.desc'). +1 con lo hecho por tu cuenta en Estadísticas › Hoy (Ez, 6A del 11 nov.): «Además, por tu cuenta» ('stats.hoy.suelta'). +4 con la línea de los lunes (Ez, 3A del 10 nov. y «Linea 2 en el sobre + 3 en la side bar» del 11 nov.): 'lunes.titulo', '.sobre', '.ver' y '.linea'. +3 con el cierre que dice lo que sigue (Ez, 2A del 10 nov. 2026): 'session.sigue.ciclo', '.pausa' y '.pausa.uno'. +1 con la fila para comprar en Ajustes (Ez, 1A del 10 nov. 2026): «Tenerlo para siempre» ('premium.settings.vida'). +2 con «Escuchar ›» en la línea de «Oír» y la música en la línea pequeña de «Suena detrás» (Ez, A2 de la 6A, 9 nov.): 'settings.signal.escuchar' y 'settings.bg.music.nota'. +2 con traer una copia desde la bienvenida (Ez, N3 A del 8 nov.): «¿Tienes una copia?» y «Tráela», bajo «Comenzar» ('onboarding.copia' y '.traer'). +10 con las letras de usabilidad del 8 nov. (Ez, 2A 4A 5A): la pregunta de la barra de arriba con una pausa empezada ('topbar.pausa.title', '.lleva', '.lleva.uno', '.body.foco', '.body.otra', '.volver' y '.seguir'), «Ya la hice por mi cuenta» en la ventana de la pausa y «por tu cuenta» en la línea ('break.ritmo.cuenta' y 'ritmo.cuenta'), y «Tu jornada, hasta las 17:00» en el aro ('ritmo.aro.hasta', aparte de 'ritmo.hasta', que siguen usando las losetas de «Una hora»). +2 con las letras del día de v1 (Ez, 2A y 3B del 7 nov.): la línea de las rutinas propias en la hoja del día de v1 ('premium.pasov1.propias') y lo que dice la hoja de PACE completo sin tienda desde v1 ('premium.v1.despues'). +2 con lo que eligió Ez de PACE abierto horas (7 nov.: V2 A): el aro de la jornada cerrada con todos sus bloques ('ritmo.aro.tuyo' y 'ritmo.aro.libre'). +4 con la auditoría de accesibilidad del 7 nov.: el nombre del grupo de los minutos del Foco y «25 minutos» de cada cifra ('focus.minutes.grupo' y '.n'), y cada vaso de Hidrátate, lleno o vacío ('hydrate.vaso.lleno' y '.vacio'); al juntarla con el recorrido, -1: su 'hydrate.glass' («Vaso 3 de 8») sale porque las dos dicen lo mismo y la de la auditoría dice además si está lleno. +2 con lo que eligió Ez del recorrido (7 nov.: 1A y 5A): lo hecho en el aro con el día cerrado ('ritmo.aro.hecho') y el nombre de cada vaso de Hidrátate ('hydrate.glass', que sale al juntar). +1 con el material de la tarjeta que faltaba (recorrido del 6 nov.): «con silla» de las rutinas con silla ('lib.gear.chair'), que salía «chair». +3 con lo que explica «Auto» (Ez, 6 nov.: la B): lo que dice al tocar el interruptor, encendido y apagado, y la línea de «Prepárate» con Auto apagado ('move.auto.on', '.off' y '.prep'), al juntarlo en la tanda. +5 con la jornada como paso actual (Ez, 1A 2B y X del 5 nov.), al juntarla en la tanda. +1 con el calendario «en pruebas» de la web (Ez, 29 oct.). +9 con el sobre con varias cosas (Ez, 1C 3A del 5 nov.). +2 con el único plan a la venta (Ez, 5 nov.). +9 con lo que pasa sin querer y Respira la primera vez (Ez, 5 nov.). -2 con los logros sin «Pronto» (Ez, 5 nov.). +14 con el paso a paso de todas las horas (Ez, la D del 5 nov.): 16 de 'ritmo.hora.*' por las 2 de 'ritmo.inicio.*'. Antes, +2 con la hora de inicio de la media jornada (Ez, la C del 4 nov.): su título y cómo va ahora ('ritmo.inicio.titulo' y '.sub'). Antes, +1 con el botón para desistir (Ez, 1A del 30 oct.): su fila en Ajustes ('premium.settings.desistir'). Antes, +7 con los textos que no inventan (Ez, 30 oct.): «Ahora no, quiero probar primero» y su línea en la bienvenida ('ritmo.st.ahoraNo' y '.nota'), cuándo se leyeron las reuniones y si falló ('cal.reuniones.leidas', '.fallo' y '.fallo.nunca') y que las pausas se cambian desde PACE, en la hoja y en cada pausa del calendario ('cal.solo.cambiar' y 'cal.p.texto.cambiar'). Antes, +9 con lo de producto del grupo 2 (Ez, 1A 2A 4B del 30 oct.): el sobre de la carta del lunes, sin leer y leído ('ritmo.carta.sobre' y '.nueva'), lo que dice la carta ya contestada ('ritmo.carta.leida.dejar' y '.cambiada'), la fila «Ahora» del móvil antes del primer bloque ('ritmo.frase.movil.empieza') y mirar un ejercicio en «Antes de empezar» ('preview.paso.ver', '.volver', '.haces' y '.cuidado'). Antes, +4 con la pausa que se ve en Mueve y Estira (Ez, P8 B del 29 oct.): «Sesión en pausa», «Descansa», qué pasa al volver y «Sigues en» del 3, 2, 1 ('move.pausa.*'). Antes, +1 con «Con una basta» en los descansos de «Levántate y sube» (Ez, P6 A del 29 oct.: 'move.unaBasta'). Antes, +3 con lo que dice la flecha del runner de Mueve y Estira (Ez, P5 A del 29 oct.): «Hecho», «Saltar descanso» y «Siguiente lado» ('move.flecha.*'); «Terminar antes» pasa a «Terminar serie» sin cambiar de clave. Antes, +3 con lo que no deja guardar una rutina propia (Ez, «C6 A», 29 oct.): diez rutinas ya ('custom.save.tope'), la rutina borrada en otra pestaña ('custom.save.borrada') y «Guardarla como nueva» ('custom.save.comoNueva'). Antes, +8 con el borrador de «Tus rutinas» (Ez, «U1 B», 29 oct.): «Seguir con tu borrador», lo que dice el constructor al retomarlo, nuevo o de una rutina que existe ('custom.draft.seguir', '.sigues', '.sigues.edit'), «Empezar de cero» y «Deshacer los cambios» ('.cero', '.deshacer') y cuándo se dejó ('.cuando.hoy', '.ayer', '.dia'). Antes, +2 con la tarjeta del catálogo (revisión de ChatGPT del 28 oct., R2 y R3): «sentado o de pie» ('lib.where.either') y las series de varios ejercicios ('lib.series.cada'). Antes, +1 con «Tus rutinas» (revisión de ChatGPT del 28 oct., C3): la silla con respaldo de «Extensión torácica» y «Giro sentado» ('preview.eq.chair'). Antes, +1 con los avisos del iPhone (28 oct.): el aviso que iOS no dejó poner, en Ajustes ('settings.notify.fallo.ios'); el de Android pasa a 'settings.notify.fallo.android' sin cambiar la cuenta. Antes, +12 con lo que faltaba para vender (Ez, 1A 2A 3A del 28 oct.): la hoja del día de v1 ('premium.pasov1.*' x9: el título, lo que dice, «estas se quedan», «y n más», lo gratis, «Entendido» y los tres módulos), su fila de Ajustes ('premium.settings.prueba'), «¿Lo has perdido?» debajo del código ('premium.code.lost') y la compra que no se abre ('premium.compra.error'). Antes, +10 con Android a fondo (27 oct.): el aviso fijo con el móvil bloqueado (Ez, N4 A: su título con y sin «A tu ritmo» y lo que dice detrás, 'notify.fijo.*' x9) y el aviso que Android no dejó poner, en Ajustes ('settings.notify.fallo'). Antes, +30 con «Qué te ayuda» (Ez, 1A 2A 3A del 27 oct.): su pestaña ('stats.tab.ayuda') y la vista ('stats.ayuda.*' x29: la cabecera y las semanas, el pie, «Todavía es pronto» y «Lo demás saldrá…», y las tres ideas con sus frases por franja y duración). Antes, +1 con la revisión de los textos de Mueve y Estira (27 oct.): el aviso común de parar con dolor o mareo en «Antes de empezar» ('preview.aviso'). Antes, +24 con la bienvenida y los Ajustes (Ez, 1C 2A 3A del 27 oct.): la visita guiada por la home ('visita.*' x13), PACE completo abierto hasta v1 al final de la bienvenida ('premium.onb.abierto.lede', '.precios' y '.aviso'), «Visita guiada» en Ajustes ('settings.visita') y los avisos de PACE para borrar e importar ('settings.aviso.no', 'settings.reset.*' x4, 'settings.import.*' x4), que sustituyen a las dos preguntas del navegador ('settings.confirm.reset' y '.import' salen). Antes, +11 con el cobro web (Ez, 2A 3A del 26 oct.): «Gestionar la suscripción» y dónde ('premium.settings.manage', '.play', '.web'), el código caducado con su motivo ('premium.settings.sinred', '.terminada', '.caducada'), el canje de la mensual sin «para siempre» ('premium.ok.title.monthly') y la hoja del fin de la prueba ('premium.trial.title', '.body', '.cancel', '.keep'). Antes, +6 con el «Auto» de Mueve y Estira (Ez, 1A del 25 oct.): el interruptor y su título ('move.auto' y '.title'), las reps a tu ritmo ('move.repsPace'), lo que dice la línea de abajo cuando espera ('move.tapDone' y '.tapGo') y la frase de colocarse sin Auto ('move.placeHintMano'). Antes, +4 con las capas de Mueve y Estira (Ez, 23 oct.: 2A): la banda en «Qué necesitas» y en la tarjeta ('preview.eq.band', 'lib.gear.band'), el paso que se puede saltar ('preview.opcional') y su botón ('move.skipOptional'). Antes, +13 con las pausas con bloques cortos (Ez, 22 oct.: 4a 4b 5a 5b): la invitación, «Ver ejercicio», «Seguir», la elección del aro y la hoja ('bloques.*' x9), y la frase de preparación de una rutina de un paso, en singular ('move.prepCopy.*.uno' x4: decía «1 pasos»). Antes, +2 con los Ajustes del móvil sin scroll (Ez, 2A del 22 oct.): entran «Copias, borrar y código» y su vuelta ('settings.datos.abrir' y '.volver') y la nota de Android pasa a la línea pequeña de su fila ('settings.notify.exact.note' sale y entra '.sub', más corta). Antes, +2 con la pared opcional de «Espalda de oficina» (Ez, 22 oct.: «Una pared, si la necesitas» y «pared opcional»); +4 con «Tus rutinas» (auditoría del 21-22 oct.: 'preview.need.unknown', 'custom.step.perSide', 'custom.builder.needWork' y 'session.notCountedCopy.sinTrabajo'); +5 con lo que dice el calendario que se mantiene solo (Ez, 22 oct.: «A · Cuatro casos»): el enlace poniendo al día y sin poder ('cal.enlace.poniendo' y '.fallo'), el fallo con la hora del próximo intento ('cal.solo.fallo'), su nota ('cal.solo.nota.fallo') y «Reintentar» ('cal.btn.reintentar'). Antes, +3 con la auditoría de los datos (21 oct.): la copia que entra sin el registro de sesiones ('settings.msg.import.partial'), el borrado que el navegador no deja hacer ('settings.msg.reset.err') y la copia de las apps que se cancela en el menú de compartir ('settings.msg.export.cancel'). Antes, -1 con el cuerpo entero (Ez, 20 oct.: «B · Se quita»): la frase de después de comer ('ritmo.frase.comida'). Antes, +35 con el motor de la semana (17 oct.): la carta del lunes ('ritmo.carta.*' x25, en strings/carta.js) y lo aprendido en «Tu semana» ('ritmo.aprendido.*' x10). Antes, +6 con el último paso de la bienvenida, PACE completo con sus dos precios (Ez, 16 oct.): 'premium.onb.titulo', '.lede', '.precios', '.probar', '.vida' y '.aviso'. Antes, +1 con la revisión de los ejercicios (16 oct.): el descanso entre rondas de Bhastrika y Kapalabhati ('breathe.phase.respira.suave'). Antes, +11 con las series de «A tu ritmo» (Ez, 15 oct.): la frase de encima del nombre ('ritmo.frase.*' x5) y las seis zonas ('ritmo.zona.*'). Antes, +2 con los bloques cortos juntos (15 oct.): el aviso del bloque que acaba sin pausa detrás ('notify.ritmo.seguido' y '.cuerpo'). Antes, +5 con Estadísticas «Hoy» (15 oct., Fase 4): la pestaña ('stats.tab.today'), el agua contra la meta ('stats.hoy.vasos.de'), «Por libre» y su frase sin pausas ('stats.hoy.libre' y '.vacio') y la pestaña cerrada ('stats.cerrado'). Antes, +33 con el calendario que se mantiene solo (14 oct.): la forma en que la pausa abre el evento ('cal.p.*' x6), la casilla y su candado ('cal.mantener*' x3), cómo va ('cal.solo.*' x13), «Poner al día» y «Desconectar» con su pregunta ('cal.btn.poner', '.desconectar', 'cal.desc.*' x5), lo hecho ('cal.hecho.solo', 'cal.puesto') y el enlace ('cal.enlace.aldia', '.poner'). Antes, +5 con la pausa entera (14 oct.): los dos platos de la pausa larga ('ritmo.y', 'ritmo.sigue.meta' y '.cta') y el aro que cuenta la pausa ('ritmo.pausa.luego' y '.ya'). Antes, +1 con la app del iPhone (14 oct.): la nota de los avisos apagados en los ajustes del iPhone ('settings.notify.blocked.ios'); las cinco claves de la app que eran '.android' pasan a '.app' sin cambiar la cuenta. Antes, +33 con PACE completo (12 oct., al juntar su rama): PACE completo, su invitación, el código y su fila de Ajustes ('premium.*', en strings/premium.js). Antes, +3 en la caza del Foco y lo guardado (12 oct.): la pregunta antes de cambiar los minutos con un bloque empezado ('focus.cambioMin.title') y el aviso de que el navegador no deja guardar ('guardar.aviso' y 'guardar.entendido'). Antes, +12 en la barra lateral del cuaderno (9 oct.): entran 18 (las frases de Hoy, el agua con la meta, la racha sin «mejor», la pausa con su rótulo, «Bibliotecas» y los vasos de la home frente a la meta) y salen 6 (las cuatro casillas de Hoy y sus dos unidades). «ritmo.sidebar», «ritmo.sidebar.ahora», las seis de «ritmo.llevas» y «ritmo.numeros» ya no las lee nadie, pero se quedan hasta juntar la rama de la pausa, que escribe en el mismo archivo. Antes, +2 en la pausa más elegante: la comida de «A tu ritmo» ('break.ritmo.comida', '.conAgua' y '.comer') y la fila de Hidrátate ('break.ritmo.vaso'), y salen los dos atajos ('break.shortcut' y 'break.ritmo.shortcut'). Antes, +6 en las respuestas de Ez a la caza de bugs: la línea de Ajustes que dice que la voz solo habla castellano ('settings.signal.sub.en') y la pregunta antes de cambiar de modo con un Foco empezado ('topbar.cambio.*' x5). Antes, +6 en los cambios visibles de la caza de bugs: el aviso de seguridad por técnica ('breathe.safety.body.intro.bold' pasa a '.both', '.apnea' y '.hiper'), el singular de Estadísticas ('stats.year.activeDays.1', 'stats.year.maxStreak.1', 'stats.unit.glasses.1') y el tooltip de «Ya doné» ('support.donated.title'). Antes, +4 en la caza de bugs: las flechas de Estadísticas › Mes y › Año se anuncian en el idioma de la app ('stats.month.prev' y '.next', 'stats.year.prev' y '.next'). Antes, +18 en «¿Cómo es tu semana?» ('ritmo.st.*' x14, 'ritmo.dias' y el día ya contestado, 'ritmo.manana.*' x3). Antes, +2 en v0.146.0: el motivo de una pausa de Respira ('ritmo.motivo.respira' y 'break.prop.ritmo.respira'), que se pintaba como clave. Antes, +2 en la pregunta del móvil: los rótulos de la línea del día ('ritmo.dia.empiezas' y '.terminas'). Antes, -2 en v0.144.0: el runner de Mueve y Estira ya no espera a «Estoy listo» ('session.imReady' y 'move.placeReadyHint'). Antes, +4 en v0.143.4: la bienvenida en Android ('welcome.value.local.sub.android') y la preparacion por postura ('move.prepCopy' pasa a '.standing', '.seated', '.floor' y '.any'). Antes, +2 en v0.142.0: «Alarmas y recordatorios» en Ajustes. Antes, +2 en v0.141.0: la tarjeta por libre del móvil ('ritmo.tarjeta.horas' y '.comienza'). Antes, +47 en v0.140.0: el dia en el calendario ('cal.*' x46 y 'ritmo.ocupado'). Antes, +4 en v0.137.0: los textos de Android en Ajustes (aviso, nota de bloqueo, pie y copia). Antes, +7 del aviso de la pausa con su nombre ('notify.ritmo.*' x7) y +11 de la red de error y el rescate
                     // +9 en s176: el bloque de sonido por funcion (8) y el filtro «Sin retencion» de Respira (1)
                     // +1 en s161: tweaks.palette.auto (tercera pill de paleta)
                     // +1 en s166: focus.startPause (el CTA en Pausa/Larga)
                     // +3 en s166: stats.hold.label/min/sec (el tiempo de retencion)

  /* glifos */
  glifosEjercicio: 53,          // exercise-glyphs.jsx + .extra.jsx (s148); +6 el 23 oct.: los seis ejercicios nuevos (3A), con el glifo de su módulo hasta su dibujo
  mascarasLogro: 94,            // achievement-masks.js (+16 el 5 nov.: los dibujos de Ez que no sustituyen a otro; s146/s147; +19 en s167; +1 el 14 oct.: «Cuarto creciente»)
  mascarasVisiblesDeSalida: 83, // las que un usuario nuevo ve pintadas (+13 el 5 nov.: los dibujos de Ez; +1 el 14 oct.: «Cuarto creciente»; +17 en s167,
                                //   -1 al pasar explore.tweaks a secreto)
  mascarasDeSecreto: 11,        // + estas, solo al desbloquear su secreto (+3 el 5 nov.: Lluvia mental, Primer lunes y Zen accidental; +2 en s167:
                                //   secret.dark.mode y secret.lunch)

  /* catalogo de logros */
  logros: 96,                   // ACHIEVEMENT_CATALOG (s146)
  logrosConDetector: 88,        // IMPLEMENTED_ACHIEVEMENTS
  logrosDisponibles: 88,        // §15.4 denominador unico: el «0/88» de la UI
  logrosSecretos: 13,           // +1 en s167: explore.tweaks («Curiosidad»)
  categorias: 7,                // CAT_META

  /* catalogos de contenido */
  /* estira 14 -> 17 en s178: entran TRES rutinas de oficina, la primera `move.hips.standing` («Caderas de pie»). El censo midio
     que las CUATRO rutinas de caderas pedian suelo y que las cinco sin suelo eran todas de
     tren superior. Es una rutina ANADIDA: no se retiro ninguna. */
  /* mueve 14 -> 15 y estira 17 -> 18 con las series de «A tu ritmo» (Ez, 15 oct. 2026): «Piernas
     de pie» (`extra.legs.standing`) y «Espalda de pie» (`move.back.standing`), las dos gratis. */
  /* mueve 15 -> 14 y estira 18 -> 19 con las tres capas (Ez, 23 oct. 2026: 2A): a Estira pasan
     Postura reset, Manos y antebrazos y Espalda de oficina (es estirar); a Mueve entran «Fuerza en
     suelo» y «Espalda con banda»; ATG y Ancestral salen de la lista (`EXTRA_ROUTINES_FUERA`, que
     no se cuenta aquí) sin borrar su id. */
  respira: 20, mueve: 14, estira: 19, caminos: 7,

  /* service worker */
  precache: 288,                // +12 el 23 dic.: nueve paisajes de portada y tres de actividades. Antes, +7 el 22 dic.: las láminas del paisaje, a tinta (scripts/ingest-paisaje.py). Antes, -16 el 21 nov.: la voz de Mueve y Estira sale del precache y se baja al abrir una rutina, solo la tuya (Ez, 6A). Antes, +8 el 16 nov.: la voz de Mueve y Estira en inglés, cuatro tomas por voz. Antes, +8 el 15 nov.: la voz de Mueve y Estira en castellano, cuatro tomas por voz (las filas las escribe scripts/voz-cuerpo-tomas.js). Antes, +4 el 9 nov.: «Más» y «More» del Suspiro, en las dos voces. Antes, -7 el 9 nov.: las fuentes, una por familia y estilo (las de 300, 500 y 600 eran copias). Antes, +16 el 5 nov.: las máscaras de los dibujos de logro de Ez (los cuatro que sustituyen a un dibujo equivocado no suman fila). Antes, +2 el 5 nov.: Rana, con su miniatura (Palmas en la mesa cambia de archivo y no suma fila). Antes, +16 el 29 oct.: ocho ejercicios con dibujo nuevo, cada uno con su miniatura (Bisagra de cadera, Gemelo en pared, Desliza el talón, Remo con banda, Rotación torácica de pie, Inclinación de tronco, Remo con tu mano y Pica en escritorio). Los seis que cambian de dibujo no suman fila. Antes, +2 el 21 oct.: la privacidad y la seguridad, por su ruta. Antes, +1 el 14 oct.: el dibujo de «Cuarto creciente». Antes, +6 el 14 oct.: las voces de Respira en inglés (las dos voces, tres palabras). Antes, +3 en s176: las tres locuciones de `bradford`. filas de PRECACHE (s149; +19 mascaras de logro en s167; +47 glifos de ejercicio y sus 47 miniaturas en s170;
                                //  +20 en s171: la 2a tanda sube el arte de ejercicio de 47 a 57 identidades, y cada una son DOS filas;
                                //  +4 en s173: la 3a tanda son 4 dibujos pero solo DOS identidades nuevas -- «Fondos en silla» y
                                //  «Deslizamientos en pared» ya tenian fila y la reutilizan, asi que suman 0)
};

/* ==========================================================================
   Sandbox: extraido a verify.sandbox.js en s168 (regla §1, este archivo
   llego a 503 lineas). Se le dan los mismos nombres locales a proposito:
   asi las 5 llamadas de las tandas se quedan como estaban.
   ========================================================================== */
var sandbox = require('./verify.sandbox.js');
var nuevoSandbox = sandbox.nuevoSandbox;
var cargar = sandbox.cargar;

function cuentaItems(grupos) {
  return Object.keys(grupos || {}).reduce(function (n, k) {
    return n + (((grupos[k] || {}).items || []).length);
  }, 0);
}

/* Compara un numero contra su censo. Un solo sitio para el mensaje, que dice
   siempre las dos salidas posibles: o falta algo, o el censo esta viejo. */
function censo(ctx, etiqueta, real, esperado) {
  if (real === esperado) { ctx.ok(etiqueta + ': ' + real); return true; }
  ctx.falla(etiqueta + ': ' + real + ', se esperaban ' + esperado +
            ' -- o se ha perdido algo por el camino, o el contenido crecio a ' +
            'proposito y toca subir el numero en CENSO (scripts/verify.integridad.js)');
  return false;
}

function listaCorta(arr, n) {
  var m = n || 6;
  return arr.slice(0, m).join(', ') + (arr.length > m ? ' … (+' + (arr.length - m) + ')' : '');
}

/* ==========================================================================
   i18n -- paridad de claves ES/EN
   ========================================================================== */
function chequeaI18n(ctx, declarados) {
  var strings = declarados.filter(function (f) { return f.indexOf('app/i18n/strings/') === 0; });
  var content = declarados.filter(function (f) { return f.indexOf('app/i18n/content/') === 0; });

  if (!strings.length) {
    ctx.falla('i18n: PACE.html no declara ni un archivo de app/i18n/strings/ -- el analisis no ha mirado nada');
    return null;
  }

  /* ORDEN: `content/*` parchea EN por encima de `strings/*` (añade el inglés del contenido), asi
     que tiene que cargar DESPUES del ultimo strings. Si se adelanta, sus
     traducciones de contenido las pisa el catalogo base y nadie se entera. */
  var ultimoStrings = declarados.lastIndexOf(strings[strings.length - 1]);
  var primerContent = content.length ? declarados.indexOf(content[0]) : Infinity;
  if (primerContent < ultimoStrings) {
    ctx.falla('i18n: `' + content[0] + '` carga ANTES de `' + strings[strings.length - 1] +
              '` -- los patches EN de content/* tienen que ir al final');
  } else {
    ctx.ok('orden i18n correcto: ' + strings.length + ' de strings/* y luego ' + content.length + ' de content/*');
  }

  var sb = nuevoSandbox();
  var errores = [];
  strings.forEach(function (f) { var e = cargar(ctx, sb, f); if (e) errores.push(e); });

  var S = sb.PACE_STRINGS || {};
  var esS = Object.keys(S.es || {});
  var enS = Object.keys(S.en || {});
  var setEs = new Set(esS), setEn = new Set(enS);

  content.forEach(function (f) { var e = cargar(ctx, sb, f); if (e) errores.push(e); });
  errores.forEach(function (e) { ctx.falla('i18n: no se pudo evaluar ' + e); });

  var esFinal = Object.keys(S.es || {});
  var enFinal = Object.keys(S.en || {});

  /* RELACIONAL: la biyeccion. Es lo que de verdad no puede fallar nunca. */
  var sinEN = esS.filter(function (k) { return !setEn.has(k); });
  var sinES = enS.filter(function (k) { return !setEs.has(k); });
  if (sinEN.length) ctx.falla('i18n: ' + sinEN.length + ' clave(s) en ES sin su EN: ' + listaCorta(sinEN));
  if (sinES.length) ctx.falla('i18n: ' + sinES.length + ' clave(s) en EN sin su ES: ' + listaCorta(sinES));
  if (!sinEN.length && !sinES.length) {
    ctx.ok('paridad ES/EN en strings/*: ' + esS.length + ' = ' + enS.length + ', biyectiva');
  }
  censo(ctx, 'claves i18n por idioma', esS.length, CENSO.i18nClaves);

  /* RELACIONAL: `content/*` es un patch de INGLES. Si un dia añade una clave ES
     deja de ser un patch y el desequilibrio global se vuelve inexplicable. */
  var contentTocaES = esFinal.filter(function (k) { return !setEs.has(k); });
  if (contentTocaES.length) {
    ctx.falla('i18n: content/* añade ' + contentTocaES.length + ' clave(s) al ESPAÑOL (' +
              listaCorta(contentTocaES) + ') -- content/* solo parchea EN');
  }

  /* El desequilibrio global (509 ES contra 1274 EN) es NORMAL y esta explicado:
     la diferencia son exactamente las claves que aporta content/*. Asertar
     `esFinal === enFinal` seria un rojo permanente por leer mal el diseño. */
  var aportaContent = enFinal.length - enS.length;
  if (enFinal.length - esFinal.length !== aportaContent) {
    ctx.falla('i18n: el desequilibrio global (' + esFinal.length + ' ES contra ' + enFinal.length +
              ' EN) ya no lo explican los patches de content/*');
  } else {
    ctx.ok('desequilibrio global explicado: ' + esFinal.length + ' ES / ' + enFinal.length +
           ' EN = ' + aportaContent + ' claves de contenido solo en EN');
  }

  /* Las devuelve para que chequeaLogros contraste los labelKey de CAT_META
     contra ellas: son dos tandas distintas y hasta s168 no se hablaban. */
  return S;
}

/* ==========================================================================
   Precache del service worker
   ========================================================================== */
function chequeaPrecache(ctx, mascaras) {
  var sw = fs.readFileSync(path.join(ctx.ROOT, 'sw.js'), 'utf8');
  var m = sw.match(/const PRECACHE = \[([\s\S]*?)\n\];/);
  if (!m) {
    ctx.falla('precache: no se reconoce el array PRECACHE en sw.js -- el analisis no ha mirado nada');
    return;
  }
  var cuerpo = m[1];

  /* Trampa de s146/s149: `ingest-glifos-logro.js` y compañia leen sw.js POR
     LINEAS, asi que una ruta escrita literal y entrecomillada DENTRO de un
     comentario les cuenta como fila. Por eso las rutas no van en la prosa. */
  var enProsa = [];
  var reCom = /\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, c;
  while ((c = reCom.exec(cuerpo))) {
    var r = /['"][^'"\n]*\/[^'"\n]*['"]/g, y;
    while ((y = r.exec(c[0]))) enProsa.push(y[0]);
  }
  if (enProsa.length) {
    ctx.falla('precache: ' + enProsa.length + ' ruta(s) escritas literales y entrecomilladas en los ' +
              'COMENTARIOS de PRECACHE (' + listaCorta(enProsa) + ') -- hay scripts que leen sw.js por ' +
              'lineas y las cuentan como fila (regla s146)');
  }

  var filas = [];
  var limpio = cuerpo.replace(reCom, '');
  var re = /'([^']+)'/g, x;
  while ((x = re.exec(limpio))) filas.push(x[1]);

  censo(ctx, 'filas de PRECACHE', filas.length, CENSO.precache);

  var dups = filas.filter(function (v, i) { return filas.indexOf(v) !== i; });
  if (dups.length) ctx.falla('precache: fila(s) duplicadas: ' + listaCorta([...new Set(dups)]));

  /* EL aserto que importa: `addAll` es ATOMICO. Una sola 404 tira el install
     entero y deja al usuario sin offline -- sin ruido en consola de la app.
     Una ruta sin extension es la pagina `.html` que la sirve, como en Cloudflare (`/privacy`). */
  var faltan = filas.filter(function (p) {
    var r = (p === '/') ? 'index.html' : p.replace(/^\//, '');
    var hay = function (f) { try { return fs.statSync(path.join(ctx.ROOT, f)).isFile(); } catch (e) { return false; } };
    return !hay(r) && !(path.extname(r) === '' && hay(r + '.html'));
  });
  if (faltan.length) {
    ctx.falla('precache: ' + faltan.length + ' fila(s) SIN archivo en disco (' + listaCorta(faltan) +
              ') -- `addAll` es atomico: una sola 404 tira el install entero y el usuario se queda sin offline');
  } else {
    ctx.ok(filas.length + ' filas de PRECACHE con archivo real en disco');
  }

  /* RELACIONAL: el mapa de mascaras y el precache tienen que decir lo mismo.
     Arte que entra al mapa y no al precache = sello en blanco offline. */
  if (mascaras) {
    var enPre = new Set(filas.filter(function (p) { return p.indexOf('/app/glyphs/assets/logros/') === 0; }));
    var deMapa = Object.keys(mascaras).map(function (id) { return '/' + mascaras[id]; });
    var sinPre = deMapa.filter(function (p) { return !enPre.has(p); });
    var sobran = [...enPre].filter(function (p) { return deMapa.indexOf(p) < 0; });
    if (sinPre.length) ctx.falla('precache: ' + sinPre.length + ' mascara(s) del mapa que NO estan precacheadas: ' + listaCorta(sinPre));
    if (sobran.length) ctx.falla('precache: ' + sobran.length + ' fila(s) de logros que ya no estan en el mapa: ' + listaCorta(sobran));
    if (!sinPre.length && !sobran.length) ctx.ok(deMapa.length + ' mascaras de logro: mapa y precache coinciden');
  }

  /* Las devuelve para que `verify.mascaras.js` cruce las de EJERCICIO contra su
     mapa (s173). Se pasan ya parseadas a proposito: dos parseos del mismo array
     pueden divergir, y entonces el rojo no diria nada. */
  return filas;
}

/* ==========================================================================
   Glifos de ejercicio
   ========================================================================== */
function chequeaGlifosEjercicio(ctx, declarados) {
  var base  = 'app/glyphs/exercise-glyphs.jsx';
  var extra = 'app/glyphs/exercise-glyphs.extra.jsx';

  /* `.extra.jsx` MUTA el mapa del hermano en vez de crear otro (s148). Lleva un
     guard que lanza si se invierte el orden, pero comprobarlo aqui es gratis. */
  var iBase = declarados.indexOf(base), iExtra = declarados.indexOf(extra);
  if (iBase < 0 || iExtra < 0) {
    ctx.falla('glifos: PACE.html no declara ' + (iBase < 0 ? base : extra));
  } else if (iExtra < iBase) {
    ctx.falla('glifos: `' + extra + '` carga ANTES que `' + base + '` -- muta su mapa, no crea uno propio');
  }

  var sb = nuevoSandbox();
  ['app/custom/exercise-aliases.js', base, extra].forEach(function (f) {
    var e = cargar(ctx, sb, f);
    if (e) ctx.falla('glifos: no se pudo evaluar ' + e);
  });
  censo(ctx, 'glifos de ejercicio', Object.keys(sb.EXERCISE_GLYPHS || {}).length, CENSO.glifosEjercicio);
}

/* ==========================================================================
   Logros: catalogo + mascaras. Devuelve el mapa de mascaras para el precache.
   ========================================================================== */
function chequeaLogros(ctx, STR) {
  var sb = nuevoSandbox();
  ['app/glyphs/achievement-glyphs.jsx', 'app/glyphs/achievement-masks.js',
   'app/achievements/catalog.js'].forEach(function (f) {
    var e = cargar(ctx, sb, f);
    if (e) ctx.falla('logros: no se pudo evaluar ' + e);
  });

  var CAT  = sb.ACHIEVEMENT_CATALOG || [];
  var IMP  = [].concat([...(sb.IMPLEMENTED_ACHIEVEMENTS || [])]);
  var META = sb.CAT_META || {};
  var MASK = sb.ACHIEVEMENT_MASKS || {};

  if (!CAT.length) { ctx.falla('logros: el catalogo sale VACIO -- el analisis no ha mirado nada'); return null; }

  var ids = CAT.map(function (a) { return a.id; });
  var setIds = new Set(ids);
  var secretos = new Set(CAT.filter(function (a) { return a.secret; }).map(function (a) { return a.id; }));

  censo(ctx, 'logros en el catalogo', CAT.length, CENSO.logros);
  censo(ctx, 'logros con detector', IMP.length, CENSO.logrosConDetector);
  censo(ctx, 'logros secretos', secretos.size, CENSO.logrosSecretos);
  censo(ctx, 'categorias de logro', Object.keys(META).length, CENSO.categorias);
  /* §15.4: el denominador unico. Es el «N/88» que ve el usuario en la UI, y el
     bug que arreglo s146b fue justo que sidebar y modal dividian por numeros
     distintos. Si esto se descuadra, la promesa de la UI vuelve a mentir. */
  censo(ctx, 'logros disponibles (§15.4, el denominador de la UI)',
        sb.ACHIEVEMENTS_AVAILABLE, CENSO.logrosDisponibles);

  var dup = [...new Set(ids.filter(function (v, i) { return ids.indexOf(v) !== i; }))];
  if (dup.length) ctx.falla('logros: id(s) duplicados en el catalogo: ' + listaCorta(dup));

  var impFuera = IMP.filter(function (id) { return !setIds.has(id); });
  if (impFuera.length) {
    ctx.falla('logros: ' + impFuera.length + ' detector(es) para un id que NO esta en el catalogo (' +
              listaCorta(impFuera) + ') -- nadie puede verlos');
  }

  var catsFuera = [...new Set(CAT.map(function (a) { return a.cat; }))].filter(function (c) { return !META[c]; });
  if (catsFuera.length) ctx.falla('logros: categoria(s) usadas sin entrada en CAT_META: ' + listaCorta(catsFuera));

  /* RELACIONAL (s168) · el reves del anterior. `catsFuera` cazaba la familia
     usada y no declarada; esta caza la DECLARADA y vacia, que es el error de
     la otra mano: Achievements.jsx itera CAT_META, asi que una familia sin
     logros pinta su cabecera y debajo nada. Es el fallo exacto que se rozaba
     al disolver «estadisticas» en s168 -- si los cuatro se mueven y la
     entrada de CAT_META se queda, el panel abre una seccion vacia. */
  var famVacias = Object.keys(META).filter(function (c) {
    return !CAT.some(function (a) { return a.cat === c; });
  });
  if (famVacias.length) {
    ctx.falla('logros: ' + famVacias.length + ' familia(s) declaradas en CAT_META SIN un solo logro (' +
              listaCorta(famVacias) + ') -- el panel pinta su cabecera y debajo nada');
  } else {
    ctx.ok('las ' + Object.keys(META).length + ' familias de CAT_META tienen al menos un logro');
  }

  /* RELACIONAL (s168) · el labelKey contra i18n, en los DOS idiomas. Nadie lo
     miraba: una familia nueva con su labelKey sin escribir pinta la CLAVE CRUDA
     de cabecera («ach.cat.jornada») y ni el verify ni la suite se enteraban. */
  if (!STR || !STR.es || !Object.keys(STR.es).length) {
    ctx.falla('logros: no me han pasado las cadenas i18n -- no he podido mirar un solo labelKey');
  } else {
    var sinEtiqueta = [];
    Object.keys(META).forEach(function (c) {
      var k = META[c].labelKey;
      if (!k) { sinEtiqueta.push(c + ' (sin labelKey)'); return; }
      if (!(k in STR.es)) sinEtiqueta.push(c + ' -> ' + k + ' (falta ES)');
      if (!(k in (STR.en || {}))) sinEtiqueta.push(c + ' -> ' + k + ' (falta EN)');
    });
    if (sinEtiqueta.length) {
      ctx.falla('logros: ' + sinEtiqueta.length + ' etiqueta(s) de familia sin cadena i18n: ' +
                listaCorta(sinEtiqueta) + ' -- el panel pintaria la clave cruda');
    } else {
      ctx.ok('las ' + Object.keys(META).length + ' etiquetas de familia existen en ES y en EN');
    }
  }

  /* Un secreto cuenta como DISPONIBLE aunque no tenga detector (§15.4: «su
     mecanica es intriga, no pronto»), asi que entra en el denominador de la UI
     sin que nadie pueda ganarlo. Salio midiendo: quitarle el detector a un
     secreto no movia el denominador, y ese es exactamente el bug que arreglo
     s146b entrando por la puerta de atras. Hoy los 12 secretos tienen detector. */
  var secretosSinDetector = [...secretos].filter(function (id) { return IMP.indexOf(id) < 0; });
  if (secretosSinDetector.length) {
    ctx.falla('logros: ' + secretosSinDetector.length + ' secreto(s) SIN detector (' +
              listaCorta(secretosSinDetector) + ') -- un secreto cuenta como disponible en el ' +
              'denominador de §15.4 aunque nadie pueda ganarlo');
  } else {
    ctx.ok('los ' + secretos.size + ' secretos tienen detector (si no, entrarian en el denominador sin ser ganables)');
  }

  /* --- mascaras --- */
  var maskIds = Object.keys(MASK);
  censo(ctx, 'mascaras de logro en el mapa', maskIds.length, CENSO.mascarasLogro);

  var maskFuera = maskIds.filter(function (id) { return !setIds.has(id); });
  if (maskFuera.length) {
    ctx.falla('mascaras: ' + maskFuera.length + ' mascara(s) para un id que NO esta en el catalogo (' +
              listaCorta(maskFuera) + ') -- ese dibujo no lo ve nadie');
  }

  var sinFichero = maskIds.filter(function (id) { return !fs.existsSync(path.join(ctx.ROOT, MASK[id])); });
  if (sinFichero.length) {
    ctx.falla('mascaras: ' + sinFichero.length + ' entrada(s) del mapa sin su .webp en disco: ' + listaCorta(sinFichero));
  }

  var dirLogros = path.join(ctx.ROOT, 'app', 'glyphs', 'assets', 'logros');
  var enDisco = fs.existsSync(dirLogros)
    ? fs.readdirSync(dirLogros).filter(function (f) { return /\.webp$/.test(f); }) : [];
  var usados = new Set(maskIds.map(function (id) { return path.basename(MASK[id]); }));
  var huerfanos = enDisco.filter(function (f) { return !usados.has(f); });
  if (huerfanos.length) {
    ctx.falla('mascaras: ' + huerfanos.length + ' .webp en disco que el mapa no referencia: ' + listaCorta(huerfanos));
  }
  if (!maskFuera.length && !sinFichero.length && !huerfanos.length) {
    ctx.ok(maskIds.length + ' mascaras: id en el catalogo, .webp en disco y sin huerfanos');
  }

  /* LA CUENTA QUE CONFUNDIO A DOS SESIONES (s150 conto 53 sellos, s151 conto
     54, y el mapa tiene 58). No es un bug de nadie: `Achievements.jsx`
     (`isSecret = a.secret && !unlocked`) pinta una `?` en vez del glifo mientras
     el secreto siga bloqueado, asi que las mascaras de secreto NO se ven hasta
     desbloquear su logro. s151 vio 54 en vez de 53 porque midio el onboarding en
     ingles y eso desbloquea `secret.bilingual`. Se aserta la descomposicion
     entera para que el numero de la pantalla deje de sorprender.
     s167: 77 = 70 visibles + 7 de secreto (entraron secret.dark.mode y
     secret.lunch). Los numeros de arriba eran 58 = 53 + 5. */
  var maskSecretas = maskIds.filter(function (id) { return secretos.has(id); });
  censo(ctx, 'mascaras que solo aparecen al desbloquear su secreto', maskSecretas.length, CENSO.mascarasDeSecreto);
  censo(ctx, 'mascaras que un usuario nuevo ve pintadas', maskIds.length - maskSecretas.length,
        CENSO.mascarasVisiblesDeSalida);

  /* s169: el encargo necesita AMBOS. Se devuelven juntos en vez de que otro
     modulo vuelva a cargar el sandbox -- duplicarlo fue el defecto de
     `revision-glifos.js` que s168 tuvo que arreglar. */
  return { MASK: MASK, CAT: CAT };
}

/* ==========================================================================
   Catalogos de contenido
   ========================================================================== */
function chequeaContenido(ctx) {
  var sb = nuevoSandbox();
  /* `MOVE_ROUTINES` es `var` y los otros tres son `const`: dentro de la IIFE
     ninguno cruza, asi que se piden por EXPRESION al cargar cada archivo. */
  [['app/breathe/BreatheLibrary.jsx', { __B: 'BREATHE_ROUTINES' }],
   ['app/move/move.data.js',          { __M: 'MOVE_ROUTINES' }],
   /* s178: el dato de Estira se troceo en DOS por la regla §1. Se cargan los dos y se
      pide el objeto del segundo, que es el que ya lleva los cuatro grupos: pedirlo del
      primero daria 8 rutinas de 17 y el censo lo llamaria «se ha perdido algo». */
   ['app/extra/extra.data.js',        { __E1: 'EXTRA_ROUTINES' }],
   ['app/extra/extra.data.piernas.js', { __E: 'window.EXTRA_ROUTINES' }],
   ['app/paths/registry.js',          { __P: 'PATH_CATALOG' }]].forEach(function (par) {
    var e = cargar(ctx, sb, par[0], par[1]);
    if (e) ctx.falla('catalogos: no se pudo evaluar ' + e);
  });

  censo(ctx, 'rutinas de Respira', cuentaItems(sb.__B), CENSO.respira);
  censo(ctx, 'rutinas de Mueve',   cuentaItems(sb.__M), CENSO.mueve);
  censo(ctx, 'rutinas de Estira',  cuentaItems(sb.__E), CENSO.estira);
  promesas.chequeaPromesas(ctx, { respira: sb.__B, mueve: sb.__M, estira: sb.__E });
  censo(ctx, 'Caminos', (sb.__P || []).length, CENSO.caminos);
}

/* ========================================================================== */
function tandaIntegridad(ctx, declarados) {
  console.log('\n[4/4] Integridad de catalogos, i18n, precache y glifos ...');
  var STR = chequeaI18n(ctx, declarados);
  chequeaGlifosEjercicio(ctx, declarados);
  var logros = chequeaLogros(ctx, STR);
  var filasPre = chequeaPrecache(ctx, logros && logros.MASK);
  mascaras.chequeaMascarasEjercicio(ctx, filasPre, listaCorta);
  chequeaContenido(ctx);
  eventos.chequeaEventos(ctx, declarados, listaCorta);
  encargo.chequeaEncargo(ctx, logros, listaCorta);
  android.chequeaAndroid(ctx);
  ios.chequeaIos(ctx);
  rutinas.chequeaRutinas(ctx, STR, listaCorta);
}

/* Lo que ESTA tanda sigue sin cubrir. Se suma al bloque que verify.js imprime
   en cada pasada, tambien en verde: lo que se añade, se declara. */
var NO_CUBRE = [
  'i18n: que la clave EXISTA en los dos idiomas, no que el texto este traducido, ' +
    'sea correcto ni QUEPA (s151: 85 px por columna en la placa del onboarding)',
  'catalogos: se cuentan entradas, no se valida su contenido (dosis, cues, pasos, acceso)',
  /* s154: la segunda mitad de este hueco ya la cubre «npm run test:e2e», que
     compara las rutas DECLARADAS aqui con las que el navegador tiene de verdad
     en su cache. Lo que sigue sin cubrir este script es el disco contra el
     servidor. */
  'precache: que el archivo exista en DISCO, no que el navegador lo cachee ' +
    '-- el contraste con la cache real lo hace «npm run test:e2e» (s154)',
  'glifos: se cuentan mapa y ficheros -- ni un pixel del dibujo se mira',
  /* s168 */
  'familias de logro: se comprueba que ninguna este vacia y que su etiqueta exista en los ' +
    'dos idiomas, NO que cada logro este en la familia correcta -- eso es criterio, no dato, ' +
    'y es justo lo que s168 movio a mano',
  'los numeros del CENSO son un censo: si el contenido crece a proposito, hay que subirlos a mano',
];

module.exports = { tandaIntegridad: tandaIntegridad,
                   NO_CUBRE: NO_CUBRE.concat(eventos.NO_CUBRE_EVENTOS)
                                     .concat(encargo.NO_CUBRE_ENCARGO)
                                     .concat(mascaras.NO_CUBRE_MASCARAS)
                                     .concat(android.NO_CUBRE_ANDROID)
                                     .concat(ios.NO_CUBRE_IOS)
                                     .concat(rutinas.NO_CUBRE_RUTINAS), CENSO: CENSO };
