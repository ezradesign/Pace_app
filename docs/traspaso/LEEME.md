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

## AL RELEVO (23 dic.): manda sobre todo lo de abajo

- **La miniventana con paisaje (0.227.0, PR #30) y la luz del pomodoro detrás del dibujo (0.226.0, PR #28)**: juntadas el 24 dic.
  con el «Adelante con las dos» de Ez. Lo que dicen de `main` los puntos de abajo es anterior. El pomodoro que mide siempre lo mismo
  (0.228.0, PR #31) y el logo que lleva a la portada (0.229.0, PR #26), también juntados el 24 dic. con su «júntalo».
- **`main` = 0.223.0**, la apariencia con paisajes (PR #22, juntado el 23 dic. con el «júntalo» de Ez). Los doce dibujos están
  aprobados: no se cambian.
- **PR #21 (los avisos cada 50 min), aparte**: Ez, 23 dic., «no me convence». Sigue abierto y no se junta. Su commit de documentos
  partidos por temas entró con el #22.
- **PR #18 = 0.224.0 (la web cobra)**, ya con `main` dentro: espera su propio «júntalo». Al juntarlo se cierra el #16. La venta
  sigue apagada hasta poner el enlace real de Stripe; los pasos, en `docs/launch/cobro-web.md`.
- **El rumbo (Ez, 23 dic., un mes):** vender ya en la web a 9,99 € de por vida y abrir la lista de correo, sin funciones nuevas.
  Windows, solo si hay señales; Android e iPhone, detrás.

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
