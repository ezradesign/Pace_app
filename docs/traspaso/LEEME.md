# Traspaso de PACE: léelo primero

Este archivo es para un Claude que empieza de cero, en esta cuenta o en otra, y tiene que retomar PACE sin preguntarle a Ez lo
que ya se decidió. Junto con `CLAUDE.md` y `STATE.md`, basta para seguir. Se actualiza en cada hito (regla en `CLAUDE.md`).
Última actualización: 26 dic. 2026. Los relevos anteriores, en `docs/archive/LEEME_TRASPASO_HASTA_24DIC.md` y los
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

## AL RELEVO (26 dic., noche): manda sobre todo lo demás

**El rumbo (Ez, un mes):** vender en la web a 9,99 € de por vida y abrir la lista de correo, sin funciones nuevas. Windows, solo si
hay señales; Android e iPhone, detrás.

**Los 14 días de prueba, montados (0.231.0, 26 dic.).** «A en las dos» de Ez, en `main` con el PR #37, que llevaba dentro el
PR #36. Con la venta apagada no se nota: empiezan el día que se ponga el enlace de Stripe. Cómo funciona, en la primera
fila de `docs/product/decisiones/cobro.md`; lo que se pidió, en `docs/proposals/prueba-14-dias-26dic/LEEME.md`. **El siguiente paso:** que Ez
pregunte a su gestor si se puede vender sin publicar nombre, domicilio y NIF (LSSI, artículo 10); hasta entonces, lista y venta cerradas.

**`main` = 0.231.0**, con la venta apagada. Antes, el 24 dic., entró esto, todo con el sí de Ez y sin nada a medias:

| Versión | Qué | PR |
|---|---|---|
| 0.226.0 | La luz del pomodoro, detrás del dibujo (la A de tres) | #28 |
| 0.227.0 | La miniventana, con el paisaje de la hora (la A de tres) | #30 |
| 0.228.0 | El pomodoro mide siempre lo mismo y cada pausa lleva su descripción | #31 |
| sin versión | La página de venta nueva; dentro iban el #24 y el #25 | #27 |
| 0.229.0 | El logo lleva a la portada en la web, y antes pregunta | #26 |
| 0.230.0 | La barra lateral con un paisaje arriba, uno distinto cada día (la «D arriba» de ocho dibujos) | #32 |

**0.232.0, los arreglos de la auditoría** (Ez, 26 dic.: «Sí, los arreglos y el reparto»), en `claude/arreglos-auditoria-26dic` (PR #38):
empiezan también sin pausa, /premium los cuenta y las herramientas de compilar quedan sin avisos (sobran los PR #19 y #20). Dentro van también
dos fallos de la segunda auditoría («Sí, los dos»): el botón tapado con «reducir movimiento» y la pausa abierta tarde. En `main` desde el 27 dic. El reparto gratis/PACE completo no cambia.

**0.233.0, la portada con el diseño de la página de venta** (Ez, 27 dic.: «Sí, el mismo diseño»), PR #39, en `main` desde el 27 dic.

**0.234.0, el paisaje en las pausas y los siete del teléfono** (Ez, 27 dic.: «Los dos», paisajes y calendario de Google), en
`claude/paisajes-pausas`. Espera que Ez la vea y su «júntalo». El calendario va aparte, en `claude/calendario-google`, cuando Ez dé el
ID de cliente. La siguiente versión libre es la **0.235.0**.

El 26 dic. entraron sin versión nueva, con el «Juntalos» de Ez: el #29 (el código de la compra, también por correo), el #33 (el relevo y la prueba de los lunes) y el #34 (la prueba de la voz).

**Abierto:**

- **PR #35** (relevo de los correos) y **PR #36** (este relevo, la auditoría y la maqueta; lleva dentro el #35): solo documentos. Esperan el
  «júntalo» de Ez. Si se junta el #36, el #35 sobra.
- **PR #21** (avisos cada 50 min): aparte, a Ez no le convence. Ni juntar ni cerrar. Choca con `main`.
- **#19 y #20**: dependencias, sin revisar; en rojo solo porque el autor del commit no es Ez.

**Lo siguiente, en orden** (el detalle, en `docs/launch/correos-relevo.md`):

1. **Hecho el 26 dic.:** el código de la compra llega por correo en Producción (Resend, dominio verificado, clave puesta; probado con
   una compra de prueba) y `/desistir` está abierto y probado: salen sus dos correos.
2. **Lo que dijo el gestor (Ez, 26 dic.):** los datos legales se ponen todos cuando haya una primera venta efectiva; antes no compensa
   comprometer su dirección ni alquilar otra. Es lo que Ez ya había decidido el 5 nov. (`DECISIONES_PRODUCTO.md`). Ojo:
   `docs/launch/legal-web.md` dice que la ley pide el nombre y la dirección de quien vende **antes** de la compra. Ez aún no ha dicho que se
   abra ni la lista ni la venta.
3. La lista «Avísame» (`docs/launch/avisame.md`): el almacén `pace-avisame` **ya está creado** (KV, datos en la UE), conectado como
   `AVISAME` **solo en vista previa**. Conectarlo en Producción y desplegar **la abre al público**. Antes: el nombre del responsable
   en `privacy.html` (comentario `RESPONSABLE`) y borrar `prueba@example.com`, inventada, con el sí de Ez.
4. El modo real de Stripe (`docs/launch/cobro-web.md`): su aviso tiene otro secreto y en `PACE_ENLACES_STRIPE` va solo el `plink_`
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
