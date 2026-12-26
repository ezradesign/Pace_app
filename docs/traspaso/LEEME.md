# Traspaso de PACE: léelo primero

Este archivo es para un Claude que empieza de cero, en esta cuenta o en otra, y tiene que retomar PACE sin preguntarle a Ez lo
que ya se decidió. Junto con `CLAUDE.md` y `STATE.md`, basta para seguir. Se actualiza en cada hito (regla en `CLAUDE.md`).
Última actualización: 24 dic. 2026, por la tarde. Los relevos anteriores, en `docs/archive/LEEME_TRASPASO_HASTA_24DIC.md` y los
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
- **Dos cuentas de Claude.** Al 85 % de uso, «wip» y push de cada rama, el relevo en GitHub y un prompt para Ez; al 90 % se cambia
  (`docs/WORKFLOW.md` §10). Al cambiar, se archivan los hilos viejos. El repo es la única memoria compartida: los artefactos y los
  archivos de la otra cuenta pueden no abrirse, y no hacen falta para seguir.

## AL RELEVO (24 dic., tarde): manda sobre todo lo demás

**El rumbo (Ez, un mes):** vender en la web a 9,99 € de por vida y abrir la lista de correo, sin funciones nuevas. Windows, solo si
hay señales; Android e iPhone, detrás.

**`main` = 0.230.0**, publicada, con la venta apagada. Entró el 24 dic., todo con el sí de Ez y sin nada a medias:

| Versión | Qué | PR |
|---|---|---|
| 0.226.0 | La luz del pomodoro, detrás del dibujo (la A de tres) | #28 |
| 0.227.0 | La miniventana, con el paisaje de la hora (la A de tres) | #30 |
| 0.228.0 | El pomodoro mide siempre lo mismo y cada pausa lleva su descripción | #31 |
| sin versión | La página de venta nueva; dentro iban el #24 y el #25 | #27 |
| 0.229.0 | El logo lleva a la portada en la web, y antes pregunta | #26 |
| 0.230.0 | La barra lateral con un paisaje arriba, uno distinto cada día (la «D arriba» de ocho dibujos) | #32 |

La siguiente versión libre es la **0.231.0**.

**Abierto:**

- **PR #29** (`claude/project-thread-fl6byj`, sin versión nueva): el código de la compra llega también por correo. Apagado hasta que
  haya clave de Resend, así que juntarlo no manda nada. **Espera el «júntalo» de Ez.**
- **PR #33** (`claude/project-thread-xj10vi`, sin versión): este relevo y el arreglo de `tests/lunes.spec.js`, que a veces caía sin motivo
  («scroll: 140»). **Espera el «júntalo» de Ez.**
- **PR #34** (`claude/project-thread-yag707`, sin versión): arregla `tests/sw-voz-actualiza.spec.js`, que falla alguna vez con carga; si cae
  en otro PR, es eso. **Espera el «júntalo» de Ez.**
- **PR #21** (avisos cada 50 min): aparte, a Ez no le convence. Ni juntar ni cerrar. Choca con `main`.
- **#19 y #20**: dependencias, sin revisar; en rojo solo porque el autor del commit no es Ez.

**Lo siguiente, en orden** (el detalle, en `docs/launch/correos-relevo.md`, que llega con el PR #29):

1. **Ez: crear la cuenta de Resend** (https://resend.com/signup). No consta que la tenga. Y su «júntalo» al #29.
2. El dominio `pacegrass.app` en Resend, con sus registros en Cloudflare, y Ez pega `RESEND_CLAVE` en `paceweb`, Producción
   (`docs/launch/desistir.md`). Eso abre también `/desistir`.
3. Desplegar y pedir a Stripe que reenvíe el aviso de la compra de prueba: tiene que llegar el correo con el código. La compra del
   23 dic. **sirve hasta el 26 dic.**; después hace falta otra compra de prueba, que no cobra. Y probar `/desistir`.
4. **Ez pregunta a su gestor** si aplazar los datos legales era solo por el alta o también por lo que se publica en la web.
   **Recordárselo antes de abrir la lista o la venta real.**
5. La lista «Avísame» (`docs/launch/avisame.md`): el almacén `pace-avisame` **ya está creado** (KV, datos en la UE), conectado como
   `AVISAME` **solo en vista previa**. Conectarlo en Producción y desplegar **la abre al público**. Antes: el nombre del responsable
   en `privacy.html` (comentario `RESPONSABLE`) y borrar `prueba@example.com`, inventada, con el sí de Ez.
6. El modo real de Stripe (`docs/launch/cobro-web.md`): su aviso tiene otro secreto y en `PACE_ENLACES_STRIPE` va solo el `plink_`
   del enlace nuevo. La venta se enciende poniendo ese enlace a la vez en `PACE_TIENDA_WEB.enlaces.vida` y en `ENLACE_VIDA` de
   `/premium`, que hoy están en `null`.

**Datos del cobro que no hay que volver a buscar.** La compra de prueba funciona entera desde el 23 dic.: Stripe avisa, la web crea el
código y PACE completo se activa. Cuenta de Stripe `ezradesign`; enlace de prueba
https://buy.stripe.com/test_3cI00kf83awSa9Q4kh6wE02 (`plink_1UpuV8JweaohZyG6sdwxxA6f`). Los de 19,99 € y 2,99 € son antiguos: ni
usarlos ni tocarlos. Cloudflare, cuenta Pace-App, proyecto `paceweb`. No crear otra llave k2.

**Si Ez pide retoques:**

- **La página de venta** («ya haremos correcciones para afinarla más tarde»): en `premium/index.html`. Si cambia la home de la app, sus
  fotos se rehacen con `node scripts/play/capturas-portada.js`; ya enseñan la barra nueva. El navegador guarda las fotos unas cuatro
  horas: tras publicar, Ctrl+F5 para verlas.
- **La barra lateral**: se le enseñaron 26 imágenes numeradas, y el número es el orden de `SIDEBAR_MOTIVOS`
  (`app/shell/Sidebar.lamina.jsx`; 1 molino, 2 vaca, 3 puente… 26 lago). Para quitar una, se borra su nombre de `SIDEBAR_TURNO`. El
  diseño está decidido: no se vuelve a proponer.

**Para después del lanzamiento, decidido por Ez (24 dic.):** conectar el calendario de Gmail y Outlook para ajustar la jornada. El primer
paso propuesto es cargar el calendario desde un archivo, sin conectar cuentas.

**El escritorio**, aparcado: un icono en la bandeja que solo avisa cuando hace falta (`ROADMAP.md`; diseño, en `feat/desktop`). El
prototipo de Codex está solo en el PC de Ez: para no perderlo, `git push -u origin feat/desktop-d1-bandeja` (el repo es público).
