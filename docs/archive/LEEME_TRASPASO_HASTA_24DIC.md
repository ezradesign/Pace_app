> **Historia.** Copia entera del traspaso hasta el 24 dic. 2026, con los relevos del 9 y del 22 dic. El vigente, `docs/traspaso/LEEME.md`.

# Traspaso de PACE: léelo primero

Este archivo es para un Claude que empieza de cero, en esta cuenta o en otra, y tiene que retomar PACE sin preguntarle a Ez lo
que ya se decidió. Junto con `CLAUDE.md` y `STATE.md`, basta para seguir. Se actualiza en cada hito (regla en `CLAUDE.md`).
Última actualización: 23 dic. 2026. Los relevos anteriores, en `docs/archive/LEEME_TRASPASO_HASTA_9DIC.md` y
`docs/archive/LEEME_TRASPASO_HASTA_19NOV.md`: son historia y solo se abren si hace falta.

## El arranque, en una pantalla

- **Qué es PACE.** App de pausas activas para quien trabaja sentado: Foco (Pomodoro), Respira, Mueve, Estira, Hidrátate, logros
  y «A tu ritmo», que reparte foco y pausas por la jornada. Web en https://pacegrass.app, Android con Capacitor e iPhone por
  TestFlight. **v1.0 es la primera versión de pago, en las tres a la vez** (Ez, 22 oct.).
- **Qué leer.** `CLAUDE.md`, `STATE.md` (el presente y lo que espera a Ez), el primer bloque de abajo, `ROADMAP.md` («Lo que queda
  hasta v1.0») y, antes de tocar un subsistema, su fila en `docs/product/DECISIONES_TECNICAS_VIGENTES.md` (con grep). Las
  decisiones de producto, en `docs/product/DECISIONES_PRODUCTO.md`.
- **Cómo trabaja Ez.** En español, frases completas y sin jerga; si tiene que configurar algo, pasos numerados. **Cualquier
  cambio se le pregunta antes** (23 nov.): auditar y medir sí, tocar no. Decide mirando una página con fotos, opciones con letra
  y una recomendación, y contesta con letras («1A + 2B»). Lo montado va en una rama y no se junta en `main` sin su «júntalo».
  Commits sin línea `Co-Authored-By`. Cada cambio que se note lleva su novedad en el sobre (`app/shell/novedades.data.js`).
- **Dos cuentas de Claude.** Al 85 % de uso, «wip» y push de cada rama; al 90 %, relevo a la otra cuenta (`docs/WORKFLOW.md`
  §10). El «al 100 %» del 21-23 nov. fue solo para esos días (D3 B de Ez). El repo es la única memoria compartida.
- **Lo que no está en el repo, a propósito.** Claves, contraseñas y tokens. Las llaves privadas (Play, códigos de PACE completo,
  Apple) viven fuera; dónde, lo sabe Ez. El correo de contacto de PACE, `hola.ezradesign@gmail.com`, sí está: es público
  (privacidad y ficha de Play).
- **Frase de arranque para la otra cuenta:** «Eres la coordinadora de PACE. Lee CLAUDE.md, STATE.md y el arranque de
  docs/traspaso/LEEME.md, y sigue desde el primer bloque de relevo. Nunca juntes nada en main sin mi sí.»

## AL RELEVO (24 dic.): manda sobre todo lo de abajo

- **El rumbo (Ez, un mes):** vender ya en la web a 9,99 € de por vida y abrir la lista de correo, sin funciones nuevas.
  Windows, solo si hay señales; Android e iPhone, detrás.
- **En `main`, el 24 dic.:** la 0.226.0 (PR #28, la luz del pomodoro detrás del dibujo) y la 0.227.0 (PR #30, la miniventana con
  paisaje), con el «Adelante con las dos» de Ez; la 0.228.0 (PR #31, el pomodoro mide siempre lo mismo), y **la página de venta
  nueva** (PR #27, sin versión nueva), con su «júntalo». Ez eligió la maqueta H y pidió la app a la izquierda y el texto a la derecha: `docs/product/DECISIONES_PRODUCTO.md`. Llevaba dentro
  el #24 (las fotos) y el #25 (el relevo de antes). Hará «correcciones para afinarla más tarde»: van en `premium/index.html`.
- **La web cobra desde la 0.224.0, con la venta apagada**: `PACE_TIENDA_WEB.enlaces.vida` y `ENLACE_VIDA` de `/premium` están en
  `null`. Se encienden a la vez, con el mismo enlace.
- **El logo lleva a la portada en la web, y antes pregunta** (0.229.0, PR #26, que nació como 0.225.0): juntado el 24 dic. con su «júntalo».
- **La barra lateral con un paisaje arriba** (0.230.0, rama `claude/project-thread-yag707`): la «D arriba», elegida por Ez el 24 dic.
  entre ocho dibujos, con 26 imágenes que se turnan por días. Espera su «júntalo». Que cambie cada día según la estación y no repita
  la lámina de la portada se le propuso y aún no lo ha confirmado: `app/shell/Sidebar.lamina.jsx`.

- **PR #21 (avisos cada 50 min):** aparte, a Ez no le convence. Ni juntar ni cerrar. **#19 y #20:** dependencias, sin revisar;
  en rojo solo porque el autor del commit no es Ez.
- **Cobro web** (guía: `docs/launch/cobro-web.md`). **La compra de prueba funciona entera** (23 dic., 22:20): el secreto del aviso
  es el bueno, Stripe avisa, la web crea el código y PACE completo se activa. Lo que falta, en orden:
  1. Resend (`RESEND_CLAVE`; `docs/launch/desistir.md`).
  2. La lista de correo: el almacén `pace-avisame`, enlazado como `AVISAME` (`docs/launch/avisame.md`).
  3. El modo real: su aviso tiene otro secreto, y en `PACE_ENLACES_STRIPE` va solo el `plink_` del enlace nuevo.
- **Los secretos los pega siempre Ez** en la web de Cloudflare o de Stripe. Claude le deja las páginas abiertas en su navegador
  interno, nunca en el Brave de Ez, y luego despliega y comprueba. Nunca se piden por el chat.
- **Datos del cobro que no hay que volver a buscar:** cuenta de Stripe `ezradesign`; enlace de prueba
  https://buy.stripe.com/test_3cI00kf83awSa9Q4kh6wE02 (`plink_1UpuV8JweaohZyG6sdwxxA6f`). Los de 19,99 € y 2,99 € son antiguos: ni
  usarlos ni tocarlos. Cloudflare, cuenta Pace-App, proyecto `paceweb`. No crear otra llave k2.
- **Recordárselo a Ez antes de abrir la venta real o la lista de correo:** aclarar con su gestor si lo de aplazar los datos legales
  era solo por el alta o también por lo que se publica en la web.
- **Al cambiar de cuenta,** se archivan los hilos viejos.

## AL RELEVO (22 dic.)

- **`main` = 0.222.1** (PR #17). El PR #18 (0.223.0: la web cobra, 9,99 € de por vida, con la venta apagada hasta tener el
  enlace de Stripe) está en verde y espera el «júntalo» de Ez. Lo que hace Ez para cobrar sigue como el 9 dic., abajo.
- **Dirección de Ez (22 dic.): escritorio y web** (`ROADMAP.md`). Deja sin efecto el «Escritorio: después de v1» de abajo.
  Se empieza por los avisos que saltan solos, un motor para los dos, probado primero en la web (Ez, 22 dic.).
- **Escritorio**: en `feat/desktop` solo hay documentos y maquetas. El prototipo de bandeja de Codex, según esas notas, está
  solo en el PC de Ez (rama `feat/desktop-d1-bandeja`): hay que subirlo a GitHub.
- **Ahorrar tokens (Ez, 22 dic.)**: las decisiones técnicas van por temas y se buscan recortadas; `ROADMAP.md` y este archivo,
  sin historia.

## AL RELEVO (9 dic.)

- **Después (9 dic., tarde):** el #15 (0.222.0) está juntado. **0.223.0 (hoy 0.224.0) en `claude/web-cobra-9dic`** (su PR espera el «júntalo»):
  PACE completo, abierto por canal con `paceAbiertoHastaV1()` (Android e iPhone hasta v1; la web, hasta que
  `PACE_TIENDA_WEB.enlaces.vida` tenga el enlace de Stripe, y entonces se cierra sola). Ez decidió: en la web solo el de por
  vida, **9,99 € «precio de lanzamiento», sin tachar 19,99 €** (nunca se vendió a ese precio); la tarjeta tras la primera pausa
  dice «Ahora tienes PACE completo» mientras está abierto. Lleva minimatch 11.0.10 (cierra el #16 de Dependabot). Las dos
  «decisiones abiertas» y el «Sin empezar» de abajo quedan resueltos con esto.

- **`main` = 0.221.0** (PR #14, la primera impresión, juntado el 9 dic. con el «adelante» de Ez). El AAB firmado está en los
  artefactos del CI (`pace-play-v0.221.0`); su borrador de release no se creó (GitHub dio un 500 al crearlo; un reintento ya gastado).
- **PR #15 = 0.222.0** (el pulido del 26 nov.), en verde y sin conflictos: **espera el «júntalo» de Ez**. Al juntarlo, la 0.222.0
  saca su AAB y es la que se sube a la prueba cerrada de Play y a TestFlight. PR #16 (Dependabot, minimatch) en rojo, sin mirar.
- **Decisión de Ez (9 dic.): Android e iPhone siguen con PACE completo abierto; la web cobra cuanto antes.** Hoy
  `PREMIUM_ABIERTO_HASTA_V1` (app/state-entitlement.jsx) es uno para todo: hay que separarlo por canal (abierto en lo nativo;
  en la web, cerrado cuando la tienda web tenga enlace). Lo leen también state-paso-v1.js (semana de prueba de quien ya usaba la
  web), valoracion.js, ritmo.lunes.jsx, OnboardingCompleto.jsx, /premium y /beta (`DIA_V1`) y los verify `dia-v1`, `compras` y
  `android`. **Sin empezar**: no se cierra la web antes de que Ez tenga Stripe listo.
- **Lo que hace Ez antes de cobrar** (`docs/launch/cobro-web.md`, `docs/launch/desistir.md`): nombre, NIF y contacto del aviso
  legal y la revisión del gestor; Resend para `/desistir`; `npm run licencia:k2` y su secreto en Cloudflare con el KV
  `pace-ventas`; en Stripe, el webhook, el enlace de pago, la llave `rk_` de solo lectura y los `plink_` en Cloudflare.
- **Dos decisiones abiertas de Ez:** (1) el texto de la tarjeta de PACE completo tras la primera pausa
  (`app/ui/PremiumTrasPausa.jsx`): hoy dice «Esto es PACE gratis» aunque todo está abierto, y como sale una sola vez los testers
  la gastan antes de que haya venta. Recomendado: texto honesto mientras está abierto («Ahora tienes PACE completo…»).
  (2) Qué se vende en la web: recomendado solo el de por vida, 19,99 € (lo decidido el 5 nov.); el mensual, después.
- **Escritorio:** después de v1. Primero la PWA, luego Microsoft Store con PWABuilder (alta gratis) y la app del iPhone en los Mac;
  Tauri solo si hay demanda. La rama `feat/desktop` (solo documentos) se queda como está.
- Los informes del 9 dic.: https://claude.ai/artifact/Y7qTtUJDzjkAxjdWoVeZRi (estado y plan) y
  https://claude.ai/artifact/PihB42ZsYRZDDjx7oBbsNq (los PR 14 y 15).
