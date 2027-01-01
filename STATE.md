# PACE · Estado

**Versión:** v0.236.0 · 1 ene. 2027 (la jornada sigue sola al acabar la pausa, y se para tras dos sin contestar). La 0.235.0, del 27 dic. (en el teléfono, las pausas van sin paisaje). La 0.234.0, del mismo día (el paisaje sigue detrás de la pausa y en la home del teléfono se ven los dieciséis). La 0.233.0, del mismo día (la portada, con el diseño de la página de venta). La 0.232.0, del 26 dic. (los arreglos de la auditoría: los 14 días empiezan también sin pausa y /premium los cuenta). La 0.231.0, del mismo día, trajo los 14 días de PACE completo, que se ven cuando la web venda. La 0.230.0, del 24 dic. (la barra lateral con un paisaje arriba, uno distinto cada día; la «D arriba» de Ez). El mismo día entraron la 0.229.0 (el logo lleva a la portada en la web), la 0.228.0 (el pomodoro mide siempre lo mismo) y la 0.227.0 (la miniventana, con el paisaje de la hora). Los testers tienen la 0.205.0. Qué trajo cada versión: `CHANGELOG.md`. Las reglas que no se pueden
romper: `docs/product/DECISIONES_TECNICAS_VIGENTES.md`.

## Dirección (Ez, 22 dic.): escritorio y web

La web, muy atractiva y útil, para venderla. El escritorio, un icono en la bandeja que solo avisa cuando hace falta, con un
panel pequeño como el de una extensión del navegador y las estadísticas a mano para quien las quiera (`ROADMAP.md`; diseño, en
`feat/desktop`). **Los avisos que saltan solos (PR #21) quedan aparte**: no convencen a Ez
(23 dic.); el PR sigue abierto.
Lo guardado en etiquetas `archive/*-25nov` está en `docs/archive/LEEME_TRASPASO_HASTA_9DIC.md`.

**Este mes (Ez, 23 dic.):** vender en la web a 9,99 € de por vida y abrir la lista de correo, sin funciones nuevas. Windows, solo
si hay señales; Android e iPhone, detrás. La página de venta nueva (`/premium`) ya está, con la venta apagada, y el cobro de
prueba funciona entero.

## Dónde estamos

- **Web** en https://pacegrass.app, publicada desde `dist/` (`node scripts/web-dist.js`). La raíz tiene dos caras
  (`landing/cara.js`): quien ya usa PACE ve la app y quien llega nuevo, la landing. `/premium` con «Avísame», `/beta`, `/gracias`
  y `/recuperar`.
- **Android**: cada push a `main` compila el APK y el AAB firmado (`pace-play-vX.Y.Z`). **iPhone**, dentro de v1: TestFlight se
  sube desde GitHub sin Mac. La 0.205.0 está en revisión en la prueba cerrada de Play y en TestFlight desde el 15 nov.
- **La app**, entera: Foco, Respira, Mueve, Estira, Hidrátate, logros, Estadísticas con «Qué te ayuda» y «A tu ritmo».
  PACE completo, abierto por canal (`paceAbiertoHastaV1`, 0.224.0): en Android y el iPhone, hasta v1
  (`PREMIUM_ABIERTO_HASTA_V1`); en la web, hasta que su tienda tenga el enlace de pago de Stripe. La web vende solo el de por
  vida, a 9,99 € «precio de lanzamiento» (sin tachar nada). La compra de las apps, escrita y apagada hasta las altas. Los Caminos, ocultos hasta después de v1 (`SHOW_CAMINOS`).

## Lo siguiente

**Los 14 días de prueba están en `main`** (0.231.0, PR #37, 26 dic.). No se notan hasta que la web venda.
La 0.232.0 (PR #38, en `main` desde el 27 dic.) los empieza también sin pausa a los tres días y los cuenta en /premium; lleva además dos fallos de la segunda auditoría (el botón tapado con «reducir movimiento» y la pausa abierta tarde). El reparto gratis/PACE completo se queda como está (Ez, 26 dic.).
La 0.233.0 (PR #39, en `main` desde el 27 dic.) pone en la portada el diseño de /premium.
La 0.234.0 (PR #40, en `main` desde el 27 dic.) lleva el paisaje a las pausas. La 0.235.0 (PR #42, en `main` desde el 27 dic.) lo quita en el teléfono.
La 0.236.0 (rama `claude/project-thread-8ilz2i`) hace que la jornada siga sola: espera el «júntalo» de Ez. Después, su post en Reddit (r/SideProject, con el
enlace directo https://pacegrass.app/?go=focus). El PR #43, que abre la venta, pasa a ser la 0.237.0.
**El calendario de Google en la web** está programado y apagado: falta el ID de cliente que da Ez (`docs/CALENDARIO_ALTAS.md`; Ez, 27 dic.: «Los dos») y probarlo con una cuenta de verdad.

**Para vender en la web** (paso a paso, en `docs/traspaso/LEEME.md`): el código de compra por
correo y `/desistir` ya funcionan (26 dic.). **Ez pidió el enlace de pago el 27 dic.; el gestor, después.** Falta: 1) el modo real de Stripe, sin empezar; 2) que Ez diga si se abre la lista «Avísame», y con qué nombre. El día que se pegue su enlace en `PACE_TIENDA_WEB.enlaces.vida` y en `ENLACE_VIDA` de
/premium, la web se cierra sola y todos tienen sus 14 días. Android e iPhone siguen abiertos (Ez, 9 dic.).

**Lo de abajo, hasta v1, va detrás.** El orden hasta v1 está en `ROADMAP.md` («Lo que queda hasta v1.0», al día el 23 nov.). El tramo de código está hecho: **la
fecha de v1 la ponen los 12 testers con sus 14 días seguidos, que aún no han empezado, y las altas de Ez para cobrar.**

1. Subir la 0.220.0 de prueba a Play y a TestFlight. Las
   notas y el «Qué probar» de la 0.218.0 (`docs/launch/google-play/SUBIDAS.md`) siguen siendo ciertas en la 0.220.0.
2. Los testers: 12 durante 14 días seguidos (hay 5 o 6; `/beta` y el grupo, listos: `testers.md`).
3. Las altas: perfil de pagos de Play; acuerdo de apps de pago de Apple (banco, W-8BEN, programa para pequeñas empresas y
   una dirección visible en la UE); los datos del aviso legal (nombre, NIF y contacto), la revisión profesional; Google y Microsoft para el calendario de la web (v1 sale con él «en pruebas», Ez, 16 nov.).
4. El día de v1: apagar `PREMIUM_ABIERTO_HASTA_V1`, quitar «Da de pastar a la vaca» y probar comprar, restaurar y cancelar.

## Espera a Ez

- **Quitar algún dibujo de la barra lateral**, si alguno no le gusta: por su nombre, en `SIDEBAR_TURNO` (`app/shell/Sidebar.lamina.jsx`).
- **Entrar en Stripe** en el navegador interno de Claude, para crear el enlace real de 9,99 € (27 dic.; los pasos, en `LEEME.md`).
- **Dar su «júntalo»** a la 0.236.0, la jornada que sigue sola, y publicar después el post de Reddit.
- **Dar de alta PACE en Google** y pasar el ID de cliente (`docs/CALENDARIO_ALTAS.md`).
- **Preguntar al gestor** si se puede vender sin publicar nombre, domicilio y NIF, y decir si se abre la lista. Lo último que dijo (26 dic.): los datos legales, con la primera venta efectiva; `docs/launch/legal-web.md` los pide antes de cobrar.
- **Afinar la página de venta** cuando la vea con calma (24 dic.).
- **La «A»**: elegir las reglas de los avisos (R1-R6) antes de montar nada.
- **Subir la 0.220.0** a la prueba interna de Play (y de ahí a la cerrada) y a TestFlight, con las notas de `SUBIDAS.md`.
  «Escríbenos» ya escribe a `hola.ezradesign@gmail.com` (Ez, 24 nov.).
- **Probar en sus aparatos**: la miniventana en su Chrome, el aviso de la web del móvil con la pantalla bloqueada (la 4 del
  móvil, 22 nov.), los pasos de cinco minutos de la página de las apps, lo privado del calendario en Android, la voz de Respira.
- **Play Console**, al subir la siguiente beta: volver a pegar el párrafo «A tu ritmo» de `docs/launch/google-play/ficha.md`
  (es y en). **TestFlight**: dar la versión al grupo «Testers iPhone».
- **Stripe** (`docs/launch/cobro-web.md`): la compra de prueba funciona entera (23 dic.); para vender el de por vida en la web
  faltan lo legal y el modo real. El mensual llega con v1.
- **Sin decidir**: S3, el código portable. **Sin empezar**: la revisión de un fisioterapeuta que pide `CONTENT.md`; los
  dibujos de dos logros (Año nuevo, que se repite, y Vaca feliz).
- **Cuentas**: la verificación en dos pasos en GitHub, Cloudflare, Stripe, Google y Apple; mandar a cada tester su enlace
  de `codigos-tester.csv`; una segunda copia de las llaves privadas fuera de casa (dónde están, lo sabe Ez). «Avísame»: el
  nombre que firma su privacidad, conectar `pace-avisame` (ya creado) en Producción y el token de Web Analytics solo para /premium.

La lista por orden y sin jerga, en `docs/traspaso/hoja-de-ruta-20oct.html` (al día el 24 nov.), que se publica como la hoja de pasos de cada cuenta (https://claude.ai/artifact/5iWBfHE7kD3dUVocdskmb6 y
https://claude.ai/artifact/EcLj6io4wM9pGjtQ5wd1CT) y la de solo lo pendiente (UkETeVK2Ee97N8kSvupwC8 y LtUEUn4yjYXjyq4AqJEtqV).
Ez se pierde con mucho abierto: a «¿qué toca?», una sola cosa.

## Deuda conocida, sin fecha

- A 320×568 la home del móvil pide scroll (Ez lo acepta), y por debajo de ~470 px de alto en el ordenador ampliado.
- El aviso a mitad de un bloque largo · N9, la barra lateral durante un Foco (falta el vídeo de Ez) · los botones del aviso
  fijo de Android (la C de N4) · la pseudolocalización.
- Riesgo aceptado (Ez, 22 oct.): dos pestañas que apuntan algo a la vez (`tests/pestanas-estado.spec.js`).
- Al volver los Caminos, tres casos de la auditoría del 21 oct. (`olvidarCuerpoGuardada` con `inPath`, «¿Salir del Camino?»
  sin suspender la sesión de debajo y sin `usePaceDialogo`). Y, después de v1, borrar el reloj de barra, el analógico y el
  círculo «orgánico» (D6 B de Ez, 23 nov.; `app/flags.js`).

La historia: `CHANGELOG.md`, `git log -- STATE.md` y `docs/traspaso/LEEME.md`. El `STATE.md` de antes de s200, en
`docs/archive/STATE_HASTA_S200.md`.
