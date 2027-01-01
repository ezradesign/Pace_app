# Traspaso de PACE: léelo primero

Este archivo es para un Claude que empieza de cero, en esta cuenta o en otra, y tiene que retomar PACE sin preguntarle a Ez lo
que ya se decidió. Junto con `CLAUDE.md` y `STATE.md`, basta para seguir. Se actualiza en cada hito (regla en `CLAUDE.md`).
Última actualización: 27 dic. 2026, por la tarde. Los relevos anteriores, en `docs/archive/LEEME_TRASPASO_HASTA_24DIC.md` y los
que ese nombra: son historia y solo se abren si hace falta.

## El arranque, en una pantalla

- **Qué es PACE.** App de pausas activas para quien trabaja sentado: Foco (Pomodoro), Respira, Mueve, Estira, Hidrátate, logros
  y «A tu ritmo», que reparte foco y pausas por la jornada. Web en https://pacegrass.app, Android con Capacitor e iPhone por
  TestFlight. **v1.0 es la primera versión de pago, en las tres a la vez** (Ez, 22 oct.); la web vende antes el de por vida.
- **Qué leer.** `CLAUDE.md`, `STATE.md` (el presente y lo que espera a Ez) y el relevo de abajo. Antes de tocar un subsistema, su
  fila en `docs/product/DECISIONES_TECNICAS_VIGENTES.md` (con grep). Las decisiones de producto, en
  `docs/product/DECISIONES_PRODUCTO.md`; el orden hasta v1, en `ROADMAP.md`.
- **Lo que no está en el repo, a propósito.** Claves, contraseñas y tokens. Las llaves privadas (Play, códigos de PACE completo,
  Apple) viven fuera; dónde, lo sabe Ez. El correo de contacto de PACE, `hola.ezradesign@gmail.com`, sí está: es público.
- **Prompt para la otra cuenta:** `docs/traspaso/PROMPT_COORDINADOR.md`.

## Las reglas de Ez

- **Español, frases cortas, sin jerga y pocos tokens.** Leer solo lo necesario, pocos hilos y sin subagentes. Si tiene que
  configurar algo, pasos numerados. A «¿qué toca?», **una sola cosa**: se pierde con mucho abierto.
- **Nada se junta en `main` sin su «júntalo» para ese PR** y con las pruebas en verde. Un «perfecto» o un «me gusta» suelto no lo
  es, salvo que conteste a esa pregunta. Commits sin línea `Co-Authored-By`.
- **Los secretos los pega siempre Ez** en la web de Cloudflare, Stripe o Resend; nunca se piden por el chat. Claude le deja las
  páginas abiertas en su navegador interno, nunca en el Brave de Ez, y luego despliega y comprueba.
- **Lo visual se enseña antes**, con opciones con letra y una recomendación, y Ez elige. Conservar la esencia: zen, sin recargar y
  **sin inventar nada que la app no tenga**; sus glifos y sus paisajes. Todo en español y en inglés.
- En cada hilo, optimizar el esfuerzo para la mejor calidad de producto.
- **Dos cuentas de Claude.** Al 91 % de uso (Ez, 26 dic.; antes 85 %), «wip» y push de cada rama, el relevo en GitHub y un prompt para Ez; entonces se cambia
  (`docs/WORKFLOW.md` §10). Al cambiar, se archivan los hilos viejos. El repo es la única memoria compartida: los artefactos y los
  archivos de la otra cuenta pueden no abrirse, y no hacen falta para seguir.

## AL RELEVO (27 dic., tarde): manda sobre todo lo demás

**El rumbo (Ez, un mes):** vender en la web a 9,99 € de por vida y abrir la lista de correo. Windows, solo si hay señales; Android e
iPhone, detrás.

**`main` = 0.234.0**, publicada en pacegrass.app y con la batería en verde. **La venta sigue apagada.** El 26 y el 27 dic. entraron, con el sí de Ez:
los 14 días de prueba (0.231.0, PR #37), los arreglos de la auditoría (0.232.0, #38) y la portada con el diseño de la página de venta
(0.233.0, #39) y los paisajes en las pausas (0.234.0, #40). El reparto gratis/PACE completo se queda como está. #19 y #20 están cerrados. La siguiente versión libre es la **0.237.0**.

**1 ene. 2027:** `main` = 0.235.0. La 0.236.0 (rama `claude/project-thread-8ilz2i`) hace que la jornada siga sola y espera el «júntalo» de
Ez; después, Ez publica un post en r/SideProject para recoger opiniones, con el enlace directo `https://pacegrass.app/?go=focus`. El PR #43
(abrir la venta), que se llamaba 0.236.0, tiene que pasar a 0.237.0 al ponerse al día con `main`.

### 1. Enlace de pago: lo pidió Ez el 27 dic. («pon el enlace de pago»), y el gestor, después

No hay nada hecho en modo real. En orden:

1. Ez entra en Stripe (cuenta `ezradesign`, no Mosaico) en el navegador interno de Claude, nunca en su Brave.
2. Crear en modo **real** el enlace de 9,99 €, pago único, IVA incluido, igual que el de prueba, y con la misma vuelta
   (`/gracias/?sesion={CHECKOUT_SESSION_ID}`). No sirven los dos reales antiguos, de 19,99 € y 2,99 €: ni usarlos ni tocarlos.
3. Mirar si `STRIPE_AVISO_SECRETO` y `STRIPE_LECTURA`, en Cloudflare, son de **prueba**. Si lo son, quien compre de verdad **no
   recibirá su código**: hay que crear el aviso y la llave de lectura en modo real, y los pega Ez.
4. Ez añade el `plink_` real a `PACE_ENLACES_STRIPE` (Cloudflare, cuenta Pace-App, proyecto `paceweb`, Producción) y se vuelve a desplegar.
5. Un PR que pone el enlace a la vez en `PACE_TIENDA_WEB.enlaces.vida` (`app/state-compra.js`) y en `ENLACE_VIDA` (`premium/index.html`), hoy
   en `null`. **Al juntarlo se abre la venta** y empiezan los 14 días de todos: necesita su «júntalo».

**El enlace de prueba nunca va a `main`:** https://buy.stripe.com/test_3cI00kf83awSa9Q4kh6wE02 (`plink_1UpuV8JweaohZyG6sdwxxA6f`), solo para
vistas previas. Con él la compra funciona entera desde el 23 dic. El correo con el código (Resend) y `/desistir` funcionan en
Producción. No crear otra llave k2. La guía es `docs/launch/cobro-web.md`. Al devolver una compra, el código sigue valiendo hasta anularlo a
mano en la versión siguiente.

**El gestor:** sin respuesta sobre si se puede vender sin publicar nombre, domicilio y NIF (LSSI, artículo 10). El 26 dic. dijo que los datos
legales van con la primera venta efectiva; `docs/launch/legal-web.md` dice que la ley los pide **antes** de la compra. Recordárselo a Ez antes
de juntar el PR de la venta.

### 2. Los paisajes en las pausas

El PR #40 (0.234.0) está en `main` desde el 27 dic. («Juntalo aunque en el móvil no me convencen tanto»). De dos propuestas para el
teléfono, Ez eligió la B: **sin paisaje en las pausas del móvil**. Va en la 0.235.0 (`claude/project-thread-dv1vee`), que lleva dentro
también este relevo. Espera su «júntalo».

### 3. El calendario de Google en la web

**Ya está programado y apagado**, no es una función nueva: escribe el día, esquiva las reuniones y cada pausa avisa desde el calendario. El
botón no sale porque `CALENDARIO_IDS` (`app/ritmo/ritmo.calendario.web.js`) está vacío. Ez eligió encenderlo el 27 dic. («Los dos»). **Falta que dé de alta
PACE en Google y pegue el ID de cliente**, que no es secreto; los pasos, en `docs/CALENDARIO_ALTAS.md`. Después: ponerlo en una rama
llamada `claude/calendario-google` (su vista previa es una de las direcciones que registra), probarlo con su cuenta de verdad, porque
hasta hoy solo se ha probado con respuestas simuladas, y pedir la revisión de Google. Outlook, detrás.

### 4. Abierto y sin prisa

- **PR #21** (avisos cada 50 min): a Ez no le convence. Ni juntar ni cerrar. Choca con `main`.
- **La lista «Avísame»** (`docs/launch/avisame.md`): el almacén `pace-avisame` está creado y conectado como `AVISAME` **solo en vista previa**.
  Conectarlo en Producción y desplegar **la abre al público**. Antes: el nombre del responsable en `privacy.html` (comentario
  `RESPONSABLE`) y borrar `prueba@example.com`, inventada, con el sí de Ez.
- **Propuesto a Ez y sin decidir** (`docs/audits/segunda-auditoria-27dic.md`): «5 minutos más», «No me pongas esta rutina», repasar la carta
  del lunes, Windows en la bandeja y poner `/beta` con el diseño nuevo.

### Lo que ahorra tiempo

- **Reddit está bloqueado para Claude**, en la búsqueda y en el navegador. No reintentar: que Ez pegue los hilos.
- La batería entera corre en GitHub, unos 20 minutos por PR. En la nube, las pruebas sueltas necesitan
  `executablePath: '/opt/pw-browsers/chromium'` y su `PACE_E2E_PORT`. La suite no corre si `index.html` no es el build de las fuentes.
- Desde la nube no se abre pacegrass.app ni las vistas previas; con el navegador interno de Claude, sí. `/#portada` enseña la portada y
  `/?go=breathe`, la app.
- El autor de los commits es Ez (`ezradesign`, su correo `noreply` de GitHub); si no, `verify` y los checks fallan.

**Si Ez pide retoques:**

- **La página de venta** («ya haremos correcciones para afinarla más tarde»): en `premium/index.html`. Si cambia la home de la app, sus
  fotos se rehacen con `node scripts/play/capturas-portada.js`; ya enseñan la barra nueva. El navegador guarda las fotos unas cuatro
  horas: tras publicar, Ctrl+F5 para verlas.
- **La barra lateral**: se le enseñaron 26 imágenes numeradas, y el número es el orden de `SIDEBAR_MOTIVOS`
  (`app/shell/Sidebar.lamina.jsx`; 1 molino, 2 vaca, 3 puente… 26 lago). Para quitar una, se borra su nombre de `SIDEBAR_TURNO`. El
  diseño está decidido: no se vuelve a proponer.

**El escritorio**, aparcado: un icono en la bandeja que solo avisa cuando hace falta (`ROADMAP.md`; diseño, en `feat/desktop`). El
prototipo de Codex está solo en el PC de Ez: para no perderlo, `git push -u origin feat/desktop-d1-bandeja` (el repo es público).
