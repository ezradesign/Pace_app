const CACHE_NAME = 'pace-v0.224.0';
/* s149: el export offline (PACE_standalone) SALE del precache. Es un export
   BAJO DEMANDA congelado a proposito (decision s134): estaba en v0.71.0 con la
   app en v0.81.0, asi que el SW metia un artefacto DIEZ versiones viejo en la
   cache de cada usuario, y ademas lo servia cache-first para siempre. No lo
   enlaza nadie desde la app (verificado: la unica referencia en runtime era
   esta fila). Quien lo tenga cacheado lo pierde solo: el cleanup del `activate`
   borra ENTERA la cache `pace-` de la version anterior.
   Su ruta NO se escribe literal aqui (regla s146: las rutas literales, ni en
   comentarios — hay scripts que leen este archivo por lineas). */
const PRECACHE = [
  '/app/glyphs/assets/ejercicios/90-90.min.webp',
  '/app/glyphs/assets/ejercicios/90-90.webp',
  '/app/glyphs/assets/ejercicios/abrir-y-cerrar-el-puno.min.webp',
  '/app/glyphs/assets/ejercicios/abrir-y-cerrar-el-puno.webp',
  '/app/glyphs/assets/ejercicios/apertura-con-banda.min.webp',
  '/app/glyphs/assets/ejercicios/apertura-con-banda.webp',
  '/app/glyphs/assets/ejercicios/apertura-de-costillas-respiracion.min.webp',
  '/app/glyphs/assets/ejercicios/apertura-de-costillas-respiracion.webp',
  '/app/glyphs/assets/ejercicios/apertura-de-pecho.min.webp',
  '/app/glyphs/assets/ejercicios/apertura-de-pecho.webp',
  '/app/glyphs/assets/ejercicios/apretar-gluteos.min.webp',
  '/app/glyphs/assets/ejercicios/apretar-gluteos.webp',
  '/app/glyphs/assets/ejercicios/barbilla-atras.min.webp',
  '/app/glyphs/assets/ejercicios/barbilla-atras.webp',
  '/app/glyphs/assets/ejercicios/bisagra-de-cadera.min.webp',
  '/app/glyphs/assets/ejercicios/bisagra-de-cadera.webp',
  '/app/glyphs/assets/ejercicios/circulos-de-hombro.min.webp',
  '/app/glyphs/assets/ejercicios/circulos-de-hombro.webp',
  '/app/glyphs/assets/ejercicios/circulos-de-muneca.min.webp',
  '/app/glyphs/assets/ejercicios/circulos-de-muneca.webp',
  '/app/glyphs/assets/ejercicios/circulos-de-tobillo.min.webp',
  '/app/glyphs/assets/ejercicios/circulos-de-tobillo.webp',
  '/app/glyphs/assets/ejercicios/cuadriceps-en-pared.min.webp',
  '/app/glyphs/assets/ejercicios/cuadriceps-en-pared.webp',
  '/app/glyphs/assets/ejercicios/cuello-y-trapecios.min.webp',
  '/app/glyphs/assets/ejercicios/cuello-y-trapecios.webp',
  '/app/glyphs/assets/ejercicios/desliza-el-talon.min.webp',
  '/app/glyphs/assets/ejercicios/desliza-el-talon.webp',
  '/app/glyphs/assets/ejercicios/deslizamientos-en-pared.min.webp',
  '/app/glyphs/assets/ejercicios/deslizamientos-en-pared.webp',
  '/app/glyphs/assets/ejercicios/elevacion-de-puntas.min.webp',
  '/app/glyphs/assets/ejercicios/elevacion-de-puntas.webp',
  '/app/glyphs/assets/ejercicios/elevacion-de-talones.min.webp',
  '/app/glyphs/assets/ejercicios/elevacion-de-talones.webp',
  '/app/glyphs/assets/ejercicios/encogimiento-de-hombros.min.webp',
  '/app/glyphs/assets/ejercicios/encogimiento-de-hombros.webp',
  '/app/glyphs/assets/ejercicios/escalenos.min.webp',
  '/app/glyphs/assets/ejercicios/escalenos.webp',
  '/app/glyphs/assets/ejercicios/estiramiento-de-muneca.min.webp',
  '/app/glyphs/assets/ejercicios/estiramiento-de-muneca.webp',
  '/app/glyphs/assets/ejercicios/extension-de-dedos.min.webp',
  '/app/glyphs/assets/ejercicios/extension-de-dedos.webp',
  '/app/glyphs/assets/ejercicios/extension-toracica.min.webp',
  '/app/glyphs/assets/ejercicios/extension-toracica.webp',
  '/app/glyphs/assets/ejercicios/flexiones-inclinadas.min.webp',
  '/app/glyphs/assets/ejercicios/flexiones-inclinadas.webp',
  '/app/glyphs/assets/ejercicios/flexor-de-cadera.min.webp',
  '/app/glyphs/assets/ejercicios/flexor-de-cadera.webp',
  '/app/glyphs/assets/ejercicios/fondos-en-silla.min.webp',
  '/app/glyphs/assets/ejercicios/fondos-en-silla.webp',
  '/app/glyphs/assets/ejercicios/gateo.min.webp',
  '/app/glyphs/assets/ejercicios/gateo.webp',
  '/app/glyphs/assets/ejercicios/gato-camello.min.webp',
  '/app/glyphs/assets/ejercicios/gato-camello.webp',
  '/app/glyphs/assets/ejercicios/gemelo-en-pared.min.webp',
  '/app/glyphs/assets/ejercicios/gemelo-en-pared.webp',
  '/app/glyphs/assets/ejercicios/giro-sentado.min.webp',
  '/app/glyphs/assets/ejercicios/giro-sentado.webp',
  '/app/glyphs/assets/ejercicios/hueco-abdominal.min.webp',
  '/app/glyphs/assets/ejercicios/hueco-abdominal.webp',
  '/app/glyphs/assets/ejercicios/inclinacion-de-tronco.min.webp',
  '/app/glyphs/assets/ejercicios/inclinacion-de-tronco.webp',
  '/app/glyphs/assets/ejercicios/inclinacion-lateral.min.webp',
  '/app/glyphs/assets/ejercicios/inclinacion-lateral.webp',
  '/app/glyphs/assets/ejercicios/isquio-a-una-pierna.min.webp',
  '/app/glyphs/assets/ejercicios/isquio-a-una-pierna.webp',
  '/app/glyphs/assets/ejercicios/juntar-omoplatos.min.webp',
  '/app/glyphs/assets/ejercicios/juntar-omoplatos.webp',
  '/app/glyphs/assets/ejercicios/marcha-del-elefante.min.webp',
  '/app/glyphs/assets/ejercicios/marcha-del-elefante.webp',
  '/app/glyphs/assets/ejercicios/onda-espinal.min.webp',
  '/app/glyphs/assets/ejercicios/onda-espinal.webp',
  '/app/glyphs/assets/ejercicios/palmas-en-la-mesa.min.webp',
  '/app/glyphs/assets/ejercicios/palmas-en-la-mesa.webp',
  '/app/glyphs/assets/ejercicios/paloma.min.webp',
  '/app/glyphs/assets/ejercicios/paloma.webp',
  '/app/glyphs/assets/ejercicios/pica-en-escritorio.min.webp',
  '/app/glyphs/assets/ejercicios/pica-en-escritorio.webp',
  '/app/glyphs/assets/ejercicios/piernas-elevadas-sentado.min.webp',
  '/app/glyphs/assets/ejercicios/piernas-elevadas-sentado.webp',
  '/app/glyphs/assets/ejercicios/plancha-lateral.min.webp',
  '/app/glyphs/assets/ejercicios/plancha-lateral.webp',
  '/app/glyphs/assets/ejercicios/plancha.min.webp',
  '/app/glyphs/assets/ejercicios/plancha.webp',
  '/app/glyphs/assets/ejercicios/pliegue-adelante.min.webp',
  '/app/glyphs/assets/ejercicios/pliegue-adelante.webp',
  '/app/glyphs/assets/ejercicios/puente-con-marcha.min.webp',
  '/app/glyphs/assets/ejercicios/puente-con-marcha.webp',
  '/app/glyphs/assets/ejercicios/puente-isquio-a-una-pierna.min.webp',
  '/app/glyphs/assets/ejercicios/puente-isquio-a-una-pierna.webp',
  '/app/glyphs/assets/ejercicios/puente-toracico.min.webp',
  '/app/glyphs/assets/ejercicios/puente-toracico.webp',
  '/app/glyphs/assets/ejercicios/rana.min.webp',
  '/app/glyphs/assets/ejercicios/rana.webp',
  '/app/glyphs/assets/ejercicios/remo-con-banda.min.webp',
  '/app/glyphs/assets/ejercicios/remo-con-banda.webp',
  '/app/glyphs/assets/ejercicios/remo-con-tu-mano.min.webp',
  '/app/glyphs/assets/ejercicios/remo-con-tu-mano.webp',
  '/app/glyphs/assets/ejercicios/reset-respiracion.min.webp',
  '/app/glyphs/assets/ejercicios/reset-respiracion.webp',
  '/app/glyphs/assets/ejercicios/rezo-invertido.min.webp',
  '/app/glyphs/assets/ejercicios/rezo-invertido.webp',
  '/app/glyphs/assets/ejercicios/rodar-hacia-abajo.min.webp',
  '/app/glyphs/assets/ejercicios/rodar-hacia-abajo.webp',
  '/app/glyphs/assets/ejercicios/rotacion-externa.min.webp',
  '/app/glyphs/assets/ejercicios/rotacion-externa.webp',
  '/app/glyphs/assets/ejercicios/rotacion-lenta.min.webp',
  '/app/glyphs/assets/ejercicios/rotacion-lenta.webp',
  '/app/glyphs/assets/ejercicios/rotacion-toracica-de-pie.min.webp',
  '/app/glyphs/assets/ejercicios/rotacion-toracica-de-pie.webp',
  '/app/glyphs/assets/ejercicios/rotacion-toracica.min.webp',
  '/app/glyphs/assets/ejercicios/rotacion-toracica.webp',
  '/app/glyphs/assets/ejercicios/sentadilla-a-silla.min.webp',
  '/app/glyphs/assets/ejercicios/sentadilla-a-silla.webp',
  '/app/glyphs/assets/ejercicios/sentadilla-bulgara.min.webp',
  '/app/glyphs/assets/ejercicios/sentadilla-bulgara.webp',
  '/app/glyphs/assets/ejercicios/sentadilla-de-cuadriceps.min.webp',
  '/app/glyphs/assets/ejercicios/sentadilla-de-cuadriceps.webp',
  '/app/glyphs/assets/ejercicios/sentadilla-lateral.min.webp',
  '/app/glyphs/assets/ejercicios/sentadilla-lateral.webp',
  '/app/glyphs/assets/ejercicios/sentadilla-profunda.min.webp',
  '/app/glyphs/assets/ejercicios/sentadilla-profunda.webp',
  '/app/glyphs/assets/ejercicios/sentarse-y-levantarse-del-suelo.min.webp',
  '/app/glyphs/assets/ejercicios/sentarse-y-levantarse-del-suelo.webp',
  '/app/glyphs/assets/ejercicios/silla-en-la-pared.min.webp',
  '/app/glyphs/assets/ejercicios/silla-en-la-pared.webp',
  '/app/glyphs/assets/ejercicios/superman.min.webp',
  '/app/glyphs/assets/ejercicios/superman.webp',
  '/app/glyphs/assets/ejercicios/suspension-activa.min.webp',
  '/app/glyphs/assets/ejercicios/suspension-activa.webp',
  '/app/glyphs/assets/ejercicios/suspension-pasiva.min.webp',
  '/app/glyphs/assets/ejercicios/suspension-pasiva.webp',
  '/app/glyphs/assets/ejercicios/zancada-con-apertura.min.webp',
  '/app/glyphs/assets/ejercicios/zancada-con-apertura.webp',
  '/app/glyphs/assets/ejercicios/zancada-profunda.min.webp',
  '/app/glyphs/assets/ejercicios/zancada-profunda.webp',
  '/',
  '/index.html',
  '/manifest.webmanifest',
  /* La privacidad y la seguridad, por su ruta (la que enlaza Ajustes): sin red, la navegacion
     solo encuentra lo guardado con esa misma ruta (auditoria del 21 oct. de 2026). */
  '/privacy',
  '/safety',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-192-maskable.png',
  '/icons/icon-512-maskable.png',
  '/icons/apple-touch-icon.png',
  /* s104: láminas de Caminos (arte D-4) -- en la web viajan como archivo
     (el standalone las inlinea como data URI); precache = offline fiel. */
  '/app/paths/illustrations/assets/dawn.webp',
  '/app/paths/illustrations/assets/midday.webp',
  '/app/paths/illustrations/assets/afternoon.webp',
  '/app/paths/illustrations/assets/tea.webp',
  '/app/paths/illustrations/assets/dusk.webp',
  '/app/paths/illustrations/assets/weekend.webp',
  '/app/paths/illustrations/assets/breath.webp',
  /* s138: loto de Respira (arte D-4). Mismo trato que las láminas: archivo en
     web + precache, data URI solo en el standalone. Es una MÁSCARA CSS -- si
     no está, el visual `flor` se queda sin dibujo (el fondo se recorta a nada),
     así que va en el precache y no bajo demanda. */
  '/app/breathe/assets/loto.webp',
  /* s175: la VOZ de Respira. Van al precache y no al cacheo-al-usar como la
     pista de fondo: son 204 KB en total y la primera senal suena a los pocos
     segundos de abrir una sesion, asi que llegar tarde se NOTA. */
  '/app/breathe/voz/sulafat-inhala.mp3',
  '/app/breathe/voz/sulafat-manten.mp3',
  '/app/breathe/voz/sulafat-exhala.mp3',
  '/app/breathe/voz/bradford-inhala.mp3',
  '/app/breathe/voz/bradford-manten.mp3',
  '/app/breathe/voz/bradford-exhala.mp3',
  /* Las mismas voces en inglés (14 oct. 2026), 269 KB más. */
  '/app/breathe/voz/sulafat-inhale.mp3',
  '/app/breathe/voz/sulafat-hold.mp3',
  '/app/breathe/voz/sulafat-exhale.mp3',
  '/app/breathe/voz/bradford-inhale.mp3',
  '/app/breathe/voz/bradford-hold.mp3',
  '/app/breathe/voz/bradford-exhale.mp3',
  /* «Más» y «More», el segundo tramo del Suspiro fisiológico (9 nov. 2026), 103 KB más. */
  '/app/breathe/voz/sulafat-mas.mp3',
  '/app/breathe/voz/bradford-mas.mp3',
  '/app/breathe/voz/sulafat-more.mp3',
  '/app/breathe/voz/bradford-more.mp3',
  /* LA VOZ DE MUEVE Y ESTIRA NO VA AQUÍ (Ez, 6A del 21 nov. 2026; auditoría de la 0.212.0, nº 6). Eran
     dieciséis tomas, dos voces por dos idiomas (2,7 MB), para usar una (0,7 MB), y con `addAll`, que es
     todo o nada, una toma que no bajaba dejaba sin instalar la versión nueva. Ahora se bajan las de tu
     voz y tu idioma la primera vez que abres Mueve o Estira (paceVozCuerpoPrecarga), y el fetch de
     abajo las guarda en la caché de la versión: después hablan sin conexión. Sin conexión esa primera
     vez, suena la madera y se vuelve a intentar al abrir la siguiente rutina. */
  /* s146: glifos de logro del usuario, MASCARAS CSS.
     Mismo trato que el loto: archivo en web + precache, data URI solo en el
     standalone.
     ESTAS FILAS LAS REESCRIBE scripts/ingest-glifos-logro.js — no se editan a
     mano. El script localiza esta cabecera por su primera linea y avanza hasta
     el PRIMER cierre de comentario para saber donde insertar. s148: ese cierre
     faltaba, asi que la busqueda se pasaba de largo hasta el del bloque de
     fuentes de abajo y metia los glifos DEBAJO de el, dejando las fuentes sin
     cabecera. Si se toca este comentario, que siga cerrandose aqui. */
  '/app/glyphs/assets/logros/breathe.sessions.10.webp',
  '/app/glyphs/assets/logros/breathe.sessions.50.webp',
  '/app/glyphs/assets/logros/explore.478.webp',
  '/app/glyphs/assets/logros/explore.all.breathe.webp',
  '/app/glyphs/assets/logros/explore.all.extra.webp',
  '/app/glyphs/assets/logros/explore.all.move.webp',
  '/app/glyphs/assets/logros/explore.ancestral.webp',
  '/app/glyphs/assets/logros/explore.atg.webp',
  '/app/glyphs/assets/logros/explore.bhastrika.webp',
  '/app/glyphs/assets/logros/explore.box.webp',
  '/app/glyphs/assets/logros/explore.coherent.webp',
  '/app/glyphs/assets/logros/explore.desk.webp',
  '/app/glyphs/assets/logros/explore.hips.webp',
  '/app/glyphs/assets/logros/explore.kapalabhati.webp',
  '/app/glyphs/assets/logros/explore.nadi.webp',
  '/app/glyphs/assets/logros/explore.neck.webp',
  '/app/glyphs/assets/logros/explore.physiological.webp',
  '/app/glyphs/assets/logros/explore.rounds.webp',
  '/app/glyphs/assets/logros/explore.shoulders.webp',
  '/app/glyphs/assets/logros/explore.tweaks.webp',
  '/app/glyphs/assets/logros/explore.ujjayi.webp',
  '/app/glyphs/assets/logros/first.breath.webp',
  '/app/glyphs/assets/logros/first.cycle.webp',
  '/app/glyphs/assets/logros/first.day.webp',
  '/app/glyphs/assets/logros/first.extra.webp',
  '/app/glyphs/assets/logros/first.plan.webp',
  '/app/glyphs/assets/logros/first.return.webp',
  '/app/glyphs/assets/logros/first.ritual.webp',
  '/app/glyphs/assets/logros/first.sip.webp',
  '/app/glyphs/assets/logros/first.step.webp',
  '/app/glyphs/assets/logros/first.stretch.webp',
  '/app/glyphs/assets/logros/focus.hours.10.webp',
  '/app/glyphs/assets/logros/focus.hours.100.webp',
  '/app/glyphs/assets/logros/focus.hours.50.webp',
  '/app/glyphs/assets/logros/hydrate.week.perfect.webp',
  '/app/glyphs/assets/logros/master.ancestral.10.webp',
  '/app/glyphs/assets/logros/master.antidote.webp',
  '/app/glyphs/assets/logros/master.atg.20.webp',
  '/app/glyphs/assets/logros/master.box.15.webp',
  '/app/glyphs/assets/logros/master.centurion.webp',
  '/app/glyphs/assets/logros/master.coherent.15.webp',
  '/app/glyphs/assets/logros/master.collector.full.webp',
  '/app/glyphs/assets/logros/master.collector.half.webp',
  '/app/glyphs/assets/logros/master.dawn.webp',
  '/app/glyphs/assets/logros/master.dusk.webp',
  '/app/glyphs/assets/logros/master.extra.all.week.webp',
  '/app/glyphs/assets/logros/master.focus.day.webp',
  '/app/glyphs/assets/logros/master.gardener.webp',
  '/app/glyphs/assets/logros/master.hips.20.webp',
  '/app/glyphs/assets/logros/master.hydrate.30.webp',
  '/app/glyphs/assets/logros/master.hydrate.90.webp',
  '/app/glyphs/assets/logros/master.long.focus.webp',
  '/app/glyphs/assets/logros/master.marathon.webp',
  '/app/glyphs/assets/logros/master.midnight.never.webp',
  '/app/glyphs/assets/logros/master.path.all7.webp',
  '/app/glyphs/assets/logros/master.pomodoro.12.webp',
  '/app/glyphs/assets/logros/master.pomodoro.8.webp',
  '/app/glyphs/assets/logros/master.retreat.webp',
  '/app/glyphs/assets/logros/master.rounds.15.webp',
  '/app/glyphs/assets/logros/master.shoulders.20.webp',
  '/app/glyphs/assets/logros/master.silent.day.webp',
  '/app/glyphs/assets/logros/morning.5.webp',
  '/app/glyphs/assets/logros/move.sessions.25.webp',
  '/app/glyphs/assets/logros/season.autumn.webp',
  '/app/glyphs/assets/logros/season.cycle.webp',
  '/app/glyphs/assets/logros/season.equinox.autumn.webp',
  '/app/glyphs/assets/logros/season.equinox.spring.webp',
  '/app/glyphs/assets/logros/season.four.webp',
  '/app/glyphs/assets/logros/season.solstice.summer.webp',
  '/app/glyphs/assets/logros/season.solstice.winter.webp',
  '/app/glyphs/assets/logros/season.spring.webp',
  '/app/glyphs/assets/logros/season.summer.webp',
  '/app/glyphs/assets/logros/season.winter.webp',
  '/app/glyphs/assets/logros/secret.backup.webp',
  '/app/glyphs/assets/logros/secret.bilingual.webp',
  '/app/glyphs/assets/logros/secret.dark.mode.webp',
  '/app/glyphs/assets/logros/secret.first.monday.webp',
  '/app/glyphs/assets/logros/secret.lunch.webp',
  '/app/glyphs/assets/logros/secret.night.owl.webp',
  '/app/glyphs/assets/logros/secret.rain.webp',
  '/app/glyphs/assets/logros/secret.safety.read.webp',
  '/app/glyphs/assets/logros/secret.supporter.webp',
  '/app/glyphs/assets/logros/secret.zen.webp',
  '/app/glyphs/assets/logros/stats.month.first.webp',
  '/app/glyphs/assets/logros/stats.month.focus.webp',
  '/app/glyphs/assets/logros/stats.streak.30.webp',
  '/app/glyphs/assets/logros/stats.year.first.webp',
  '/app/glyphs/assets/logros/streak.100.webp',
  '/app/glyphs/assets/logros/streak.14.webp',
  '/app/glyphs/assets/logros/streak.3.webp',
  '/app/glyphs/assets/logros/streak.30.webp',
  '/app/glyphs/assets/logros/streak.365.webp',
  '/app/glyphs/assets/logros/streak.60.webp',
  '/app/glyphs/assets/logros/streak.7.webp',
  /* s105: fuentes self-hosted (subset latin). En la web viajan como archivo
     (el standalone las inlinea como data URI); precache = offline fiel. */
  /* Una por familia y estilo (tokens.css): las de 300, 500 y 600 eran copias de estas. */
  '/fonts/ebgaramond-400-italic.woff2',
  '/fonts/ebgaramond-400-normal.woff2',
  '/fonts/intertight-400-normal.woff2',
  '/fonts/cormorantgaramond-400-italic.woff2',
  '/fonts/cormorantgaramond-400-normal.woff2'
];

/* s102 (PWA completa): el skipWaiting() incondicional del install se retiró.
   Con él, el SW nuevo activaba al instante y NUNCA existía un worker en
   waiting -> el update prompt era imposible. Ahora el worker nuevo queda en
   waiting hasta que la app lo acepte (mensaje SKIP_WAITING desde el
   UpdatePrompt) o hasta que se cierren todas las pestañas. Las navegaciones
   siguen network-first (s89), así que el HTML fresco llega igual sin esperar
   al SW; el prompt gobierna la activación del worker y su precache. */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE))
  );
});

/* La página pregunta la VERSIÓN de un worker (en espera o el que manda) para no avisar ni recargar
   si ya es esa versión: al recargar, la navegación trae el HTML nuevo antes de que el worker nuevo
   active, y salía «Hay una versión nueva» estando ya en ella. Con esa página como ÚNICA pestaña,
   ACTIVAR_SI_SOLA activa el worker sin preguntar: no cambia nada a la vista y deja de servir la
   copia vieja de los archivos que se llaman igual. Con más pestañas espera: las otras son viejas. */
self.addEventListener('message', (event) => {
  const tipo = event.data && event.data.type;
  if (tipo === 'SKIP_WAITING') self.skipWaiting();
  if (tipo === 'VERSION' && event.ports && event.ports[0]) event.ports[0].postMessage({ version: CACHE_NAME });
  if (tipo === 'ACTIVAR_SI_SOLA') {
    event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((lista) => (lista.length <= 1 ? self.skipWaiting() : undefined)));
  }
});

/* s89 (A-3 auditoria): borrar caches de versiones anteriores. Antes cada
   release dejaba un cache pace-vX.Y.Z huerfano ocupando storage del usuario
   para siempre. */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => {
        const viejas = keys.filter((k) => k.indexOf('pace-') === 0 && k !== CACHE_NAME);
        return pedirOtraVezLoGuardadoAlUsar(viejas)
          .then(() => Promise.all(viejas.map((k) => caches.delete(k))));
      })
      .then(() => self.clients.claim())
  );
});

/* LO QUE SE GUARDA AL USARLO SOBREVIVE A LA VERSIÓN NUEVA (caza de datos del 22 nov. 2026). La voz de
   Mueve y Estira (la de tu voz y tu idioma, 6A de Ez) y la música de Respira no van al precache: se
   guardan en la caché de la versión la primera vez que suenan. Al activar una versión, el borrado de
   las cachés viejas se las llevaba, y sin conexión la rutina volvía a la madera hasta abrirla otra vez
   con red. Se vuelven a pedir a la red y van a la caché nueva; no se copian las viejas, porque una toma
   regrabada con el mismo nombre no casaría con sus tiempos nuevos (Sound.voz.cuerpo.datos.js). Sin red
   no se guarda nada, como antes. La activación no espera a la descarga: solo a saber qué pedir. */
const PACE_GUARDADO_AL_USAR = ['/app/move/voz/', '/app/breathe/musica/'];
function pedirOtraVezLoGuardadoAlUsar(viejas) {
  return Promise.all(viejas.map((k) => caches.open(k).then((c) => c.keys())))
    .then((listas) => {
      const urls = [];
      listas.forEach((lista) => lista.forEach((req) => {
        const u = new URL(req.url);
        if (u.origin === self.location.origin && PACE_GUARDADO_AL_USAR.some((p) => u.pathname.indexOf(p) === 0) && urls.indexOf(req.url) === -1) urls.push(req.url);
      }));
      urls.forEach((url) => {
        fetch(url).then((r) => {
          if (r && r.status === 200 && r.type !== 'opaque') return caches.open(CACHE_NAME).then((c) => c.put(url, r));
          return undefined;
        }).catch(() => {});
      });
    })
    .catch(() => {});
}

/* s102: click en la notificación de fin de Pomodoro -> enfocar la app (o
   abrirla si no hay ventana). La notificación se muestra desde la página
   (FocusTimer.support.jsx) vía registration.showNotification. */
/* El aviso que salta solo (app/ui/recordar.web.js): lo contestado se cuenta a todas las páginas, y
   `tuya` a la que se pone delante, que es la que abre la rutina. «En 10 min» y cerrarlo no traen a nadie. */
const RECORDAR_TAG = 'pace-recordar';
function recordarContesta(notificacion, respuesta) {
  return clients.matchAll({ type: 'window', includeUncontrolled: true }).then((lista) => {
    const rutina = notificacion.data && notificacion.data.rutina;
    lista.forEach((c, i) => c.postMessage({ type: RECORDAR_TAG, respuesta, rutina, tuya: i === 0 }));
    if (respuesta !== 'ahora') return undefined;
    return lista.length ? lista[0].focus() : clients.openWindow('/');
  });
}
const esRecordar = (n) => !!(n.data && n.data.pace === RECORDAR_TAG);

self.addEventListener('notificationclose', (event) => {
  if (esRecordar(event.notification)) event.waitUntil(recordarContesta(event.notification, 'saltar'));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  if (esRecordar(event.notification)) {
    event.waitUntil(recordarContesta(event.notification, event.action === 'luego' ? 'luego' : 'ahora'));
    return;
  }
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) return c.focus();
      }
      return clients.openWindow('/');
    })
  );
});

/* Lo que tarda la red en una navegación antes de dar la copia guardada (2.T2). */
const PACE_RED_TOPE_MS = 3000;

/* La copia de una navegación: la suya, y el respaldo a la app solo para las rutas de la app. Antes
   cualquier navegacion sin red ni copia propia recibia la de la raiz: la privacidad, /premium o una
   ruta que no existe se abrian como la app, con su direccion (auditoria del 21 oct. de 2026).
   Devuelve la respuesta o null. */
function copiaDeNavegacion(request) {
  return caches.match(request).then((cached) => {
    if (cached) return cached;
    const ruta = new URL(request.url).pathname;
    if (ruta === '/' || ruta === '/index.html') return caches.match('/').then((app) => app || null);
    return null;
  });
}

/* s89 (A-3 auditoria): navegaciones HTML pasan a network-first (con fallback
   a cache si no hay red) para que las actualizaciones lleguen sin esperar al
   re-chequeo del SW. El resto de assets sigue cache-first. */
self.addEventListener('fetch', (event) => {
  /* s178 (auditoria) · LA CACHE API SOLO ACEPTA GET. Los dos `cache.put` de
     abajo reciben `event.request` tal cual, y con un HEAD o un POST la Cache API
     RECHAZA la promesa. Como ninguna de las dos cadenas lleva `.catch()`, eso
     era una rejection NO CAPTURADA en cada peticion no-GET que pasara por aqui.
     Se sale antes de tocar nada: sin `respondWith`, el navegador la resuelve por
     su cuenta, que es exactamente lo que queremos para algo que no cacheamos.
     NO se arregla con un `.catch()` mudo a proposito: enterrar el error deja el
     fallo indistinguible de que no lo haya (la leccion de s177). */
  if (event.request.method !== 'GET') return;
  /* LO DE OTROS DOMINIOS NO SE GUARDA (14 oct. 2026). Todo lo de PACE es del
     propio dominio (las fuentes también); fuera solo están Google y Microsoft,
     y guardar su respuesta devolvía SIEMPRE la primera lista de eventos y de
     reuniones: el calendario creaba otra vez lo que ya estaba y las reuniones
     nuevas no llegaban. */
  if (new URL(event.request.url).origin !== self.location.origin) return;
  /* LO DE /api/ TAMPOCO (16 oct. 2026): son respuestas vivas de las funciones de
     Cloudflare (la lista «Avísame» de /premium). Guardada, la página seguiría viendo
     la lista cerrada o abierta según el día en que se visitó por primera vez. */
  if (new URL(event.request.url).pathname.indexOf('/api/') === 0) return;
  if (event.request.mode === 'navigate') {
    let guardada = Promise.resolve();
    const red = fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type !== 'opaque') {
          const clone = response.clone();
          guardada = caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    /* CON UNA WIFI MALA, LA COPIA A LOS 3 S (auditoría externa del 10 nov., 2.T2). La red no tenía
       tope: con una conexión que ni llega ni falla, PACE instalada se quedaba en blanco hasta que el
       navegador se rendía. Si a los PACE_RED_TOPE_MS la red no ha contestado y hay copia, se da la
       copia; la respuesta de la red, cuando llega, se guarda para la vez siguiente (`waitUntil`). Sin
       copia, se sigue esperando a la red: un error a los 3 s no ayuda a nadie. */
    event.waitUntil(red.then(() => guardada, () => {}));
    event.respondWith(new Promise((resolver) => {
      let dada = false;
      const dar = (r) => { if (!dada) { dada = true; resolver(r); } };
      const tope = setTimeout(() => {
        copiaDeNavegacion(event.request).then((copia) => { if (copia) dar(copia); }, () => {});
      }, PACE_RED_TOPE_MS);
      red.then((response) => { clearTimeout(tope); dar(response); }, () => {
        clearTimeout(tope);
        copiaDeNavegacion(event.request).then((copia) => dar(copia || Response.error()), () => dar(Response.error()));
      });
    }));
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type === 'opaque') {
          return response;
        }
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      });
    })
  );
});
