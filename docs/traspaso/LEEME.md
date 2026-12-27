# Traspaso de PACE: léelo primero

Este archivo es para un Claude que empieza de cero, en esta cuenta o en otra, y tiene que retomar PACE sin preguntarle a Ez lo
que ya se decidió. Junto con `CLAUDE.md` y `STATE.md`, basta para seguir. Se actualiza en cada hito (regla en `CLAUDE.md`).
Última actualización: 27 dic. 2026, 20:20 (Madrid). Los relevos anteriores, en `docs/archive/LEEME_TRASPASO_HASTA_24DIC.md` y los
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

## AL RELEVO (27 dic., noche): manda sobre todo lo demás

**El rumbo (Ez, un mes):** vender en la web a 9,99 € de por vida y abrir la lista de correo. Windows, solo si hay señales; Android e
iPhone, detrás.

**`main` = 0.235.0** (`87fa5e6`), publicada en pacegrass.app y con sus pruebas en verde. **La venta sigue apagada.** La 0.236.0 está
cogida por el PR #43; la siguiente libre es la **0.237.0**.

| Rama | Qué lleva | Estado |
|---|---|---|
| `claude/project-thread-dv1vee` (`056fac3`), PR #43 | La 0.236.0: el enlace de pago real. **Juntarlo abre la venta** | Borrador. Sus pruebas están en rojo |
| `claude/project-thread-440zhe`, PR #44 **sobre la rama del #43** | El arreglo de esas pruebas, este relevo y la auditoría | Borrador. No toca la app |
| `claude/project-thread-aeo28z` (`78f41de`) | Solo el informe de la auditoría, que ya va también en la de arriba | Sin PR; no hace falta juntarla |
| `claude/project-thread-l36wmm` (`8107c06`), PR #21 | Avisos cada 50 min | A Ez no le convence. Ni juntar ni cerrar |

Todo lo hecho está en GitHub: no queda nada en ninguna máquina.

### 1. Abrir la venta: qué está hecho y qué falta

**Hecho y comprobado (27 dic.):**

- **Enlace real de 9,99 €** en Stripe, cuenta `ezradesign`: `plink_1UrLCWJweaohZyG6Owy7AFWf`. No crear otro ni compartirlo.
- **Aviso de pago real.** En Stripe, «PACE venta web» (`we_1UrMPjJweaohZyG6cUQR8SwQ`, estilo «Resumen», cuatro eventos). El viejo, «PACE»
  (estilo «Breve», que la web no entiende), está deshabilitado, no borrado.
- **Cloudflare** (cuenta Pace-App, proyecto `paceweb`, Producción): el `plink_` real está en `PACE_ENLACES_STRIPE`, Ez pegó la clave del aviso
  y se desplegó otra vez. Un aviso real sin pago dio **200 OK** y uno con firma falsa se rechaza. `STRIPE_LECTURA` ya es la real.
- Con esto las compras de **prueba** ya no dan código en Producción.

**Falta, en este orden:**

1. **Las pruebas del PR #43 en verde.** Fallaban unas 265 y cuatro de los seis trozos se cortaban a los 25 minutos. No era un fallo de la
   app: con la web vendiendo, quien ya usaba PACE ve una vez la hoja de «14 días de PACE completo» (lo decidió Ez), y esa hoja tapaba los
   botones; otras pruebas daban por hecha la tienda cerrada. El arreglo (`tests/helpers.js`: `conPruebaVista`, `SIN_PRUEBA`,
   `conTiendaCerrada`) va en el PR #44. Su primera batería (27 dic., noche) dejó 13 en rojo, todas por el mismo motivo y ninguna un fallo de
   la app: nueve cerraban PACE completo a mano sin contar los 14 días, una buscaba «Entendido» donde ya sale «Comprar», y tres medían la
   barra lateral con «Da de pastar a la vaca», que no sale cuando la web vende. Arregladas; **mirar que la batería entera acabe en verde**.
   Safari ya está en verde: en el #43 fallaba una sola, por la misma hoja delante.
2. **Pasar el arreglo a la rama del #43**: juntar el PR #44 en ella, con el permiso de Ez. No llega a `main`.
3. **El gestor.** Ez tiene el texto para preguntarle si puede vender sin publicar nombre, domicilio y NIF (LSSI, artículo 10). Falta la
   respuesta. El 26 dic. dijo que los datos legales van con la primera venta; `docs/launch/legal-web.md` los pide **antes** de la compra.
4. **El «júntalo» de Ez para el #43.** Al juntarlo se abre la venta y empiezan los 14 días de todos.
5. **Mirar la primera venta de verdad**: que le llegue el código. Un pago real entero aún no se ha visto.

El enlace de prueba nunca va a `main`. No crear otra llave k2. La guía es `docs/launch/cobro-web.md`. Al devolver una compra, el código sigue
valiendo hasta anularlo a mano en la versión siguiente.

### 2. La auditoría del 27 dic.: Ez no ha elegido

Cinco mejoras, en `docs/audits/auditoria-mejoras-27dic.md`. La más importante: si no contestas a un aviso, la jornada se para y no vuelve a
avisar. **Pregunta sin contestar:** qué maquetar primero, la 1 y la 2 juntas (recomendado), la 4, o nada hasta abrir la venta. No hay maqueta
ni código empezado.

### 3. El calendario de Google en la web

**Ya está programado y apagado**, no es una función nueva: escribe el día, esquiva las reuniones y cada pausa avisa desde el calendario. El
botón no sale porque `CALENDARIO_IDS` (`app/ritmo/ritmo.calendario.web.js`) está vacío. Ez eligió encenderlo el 27 dic. («Los dos»). **Falta que dé de alta
PACE en Google y pegue el ID de cliente**, que no es secreto; los pasos, en `docs/CALENDARIO_ALTAS.md`. Después: ponerlo en una rama
llamada `claude/calendario-google` (su vista previa es una de las direcciones que registra), probarlo con su cuenta de verdad, porque
hasta hoy solo se ha probado con respuestas simuladas, y pedir la revisión de Google. Outlook, detrás.

### 4. Abierto y sin prisa

- **PR #21**: choca con `main`.
- **La lista «Avísame»** (`docs/launch/avisame.md`): el almacén `pace-avisame` está creado y conectado como `AVISAME` **solo en vista previa**.
  Conectarlo en Producción y desplegar **la abre al público**. Antes: el nombre del responsable en `privacy.html` (comentario
  `RESPONSABLE`) y borrar `prueba@example.com`, inventada, con el sí de Ez.
- **Propuesto a Ez y sin decidir** (`docs/audits/segunda-auditoria-27dic.md`): «5 minutos más», «No me pongas esta rutina», repasar la carta
  del lunes, Windows en la bandeja y poner `/beta` con el diseño nuevo.

### Lo que ahorra tiempo

- **Reddit está bloqueado para Claude**, en la búsqueda y en el navegador. No reintentar: que Ez pegue los hilos.
- La batería entera corre en GitHub, unos 20 minutos por PR. En la nube, las pruebas sueltas necesitan
  `executablePath: '/opt/pw-browsers/chromium'` y su `PACE_E2E_PORT`. La suite no corre si `index.html` no es el build de las fuentes.
- Desde la nube se abre pacegrass.app, pero no las vistas previas. El navegador interno de Claude solo se alcanza desde la nube si Ez
  acepta la tarjeta de conectar su ordenador, y ahí las sesiones de Stripe y Cloudflare las abre Ez. `/#portada` enseña la portada y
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
