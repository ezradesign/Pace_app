# PACE · Decisiones de evolución de producto

> **Manda en las decisiones de producto.** Qué documento manda en cada cosa lo dice la tabla
> «Dónde vive cada cosa» de [`CLAUDE.md`](../../CLAUDE.md).
>
> **Canónico de la evolución post-v0.51.0.** Destilado de los documentos de
> evolución ([`docs/archive/PACE_EVOLUTION_CONTEXT.md`](../archive/PACE_EVOLUTION_CONTEXT.md)
> —ARCHIVADO en s130, no gobierna— + 2 bloques de ideas, 2026-07)
> contrastados con el código real en
> [`audit-evolucion-v0.51.0`](../audits/audit-evolucion-v0.51.0.md).
> Las sesiones que toquen contenido, actividades, Caminos, stats o el plan
> de evolución leen **este archivo**, no los documentos originales ni la
> auditoría completa. Se actualiza al cerrar cada sesión del plan
> (sustituir, no acumular — mismo contrato que STATE.md).
>
> **Jerarquía:** [`AUDITORIA_SISTEMA_PACE.md`](./AUDITORIA_SISTEMA_PACE.md) y
> [`AUDITORIA_DOCUMENTAL.md`](./AUDITORIA_DOCUMENTAL.md) son historia: si dicen otra cosa,
> gana este archivo. `STATE.md` fija el presente y lo siguiente.

---

## El paisaje también en la pausa (Ez, 27 dic. 2026: «Los dos», paisajes y calendario de Google)

La escena de la portada sigue detrás de Respira, Estira y Mueve, de la cuenta atrás al cierre: la misma, más clara y casi sin tinta en
el centro. En el teléfono, los dieciséis dibujos asoman por los hombros del reloj. No hacen falta más fondos por ahora.
En las pausas del teléfono, sin paisaje (Ez, 27 dic.: la B, tras verlo; se le propuso también a los lados del círculo).

## La app con los paisajes: la luz, la miniventana, el aro y la barra (Ez, 24 dic. 2026)

Cada cosa salió de láminas con opciones; lo descartado no se vuelve a proponer.
- **La luz del pomodoro**, la A de tres: una luz detrás del dibujo. El halo de antes parecía un neón pegado encima.
- **La miniventana**, el paisaje de tres (Paisaje, Aro, Línea), «pero que vaya cambiando dependiendo del momento del día»; de la miel a la
  terracota, sin azules ni rosas.
- **El pomodoro**, «siempre del mismo tamaño», y cada pausa del día con su descripción.
- **La barra lateral**, la «D arriba» de ocho: su barra de siempre, con un dibujo detrás del logo. 26 dibujos que cambian cada día, según la
  estación y sin repetir el de la portada.
- **El logo**, en la web, lleva a la portada y antes pregunta: «se perdería el proceso».
- **Después del lanzamiento:** conectar el calendario de Gmail y Outlook para ajustar la jornada. Primer paso propuesto: cargarlo desde un
  archivo, sin conectar cuentas.

## La página de venta: los paisajes, la app en grande y un solo precio (Ez, 23 dic. 2026)

Tras ocho vueltas de maqueta (https://claude.ai/artifact/SqEAQtta5nRTNrFbLz5nWG), Ez eligió la H. Lo que pidió, para no deshacerlo:
**conservar el diseño que ya teníamos** (la D, muy recargada, «pierde la esencia»), con las láminas de la app de fondo; **la app en
grande y nada inventado** que no salga en ella; **la línea del día por el margen**, que se llena al bajar, con un glifo por sección
del mismo trazo que los de la app; tarjetas de color cortas con el dibujo de su biblioteca; sin logo en la cabecera ni «Media
jornada»; ES·EN a la altura del titular. Ya montada: en el ordenador, **la app a la izquierda y el texto a la derecha**, con el molino a
su pie; en el móvil, el texto primero. Un solo plato, el de por vida: el mensual vuelve con v1.

**La portada, igual (Ez, 27 dic. 2026: «Sí, el mismo diseño»).** Ez echó en falta las tarjetas de color al abrir pacegrass.app: solo
estaban en /premium. La portada lleva ahora el mismo diseño y las mismas palabras, con dos diferencias a propósito: el botón lleno es
«Abrir PACE, es gratis», y no dice el precio. Si cambia una, cambia la otra (`tests/portada-diseno.spec.js`). /beta sigue con el de noviembre.

## El aro como paso actual de la jornada: 1A y 2B (Ez, 5 nov. 2026)

Sobre la propuesta de ChatGPT, mirando `docs/proposals/jornada-paso-actual.html` (https://claude.ai/artifact/JT45Q7FuqAurUChGqLhqgg).
**1A, el camino contenido**: la ventana de la pausa se queda; si se cierra, el botón del aro es «Hacer la pausa» y «Empezar ya el
bloque 2» baja a enlace. «Comienza» pasa a «Preparar jornada». Dentro de la jornada, «Pausar foco» y «Reanudar foco». «Después: …»
en el escritorio y «Pausa terminada» al acabar el tiempo. Foco / Pausa / Larga y los minutos se quedan a la vista: quitarlos fue
el camino B, descartado, y también la propuesta de ChatGPT de añadir «Terminar por hoy» (la salida sigue siendo «Hoy voy por libre»).
**2B**: la tarjeta sin jornada del escritorio pierde el subtítulo y baja las losetas, y el aro crece. **Y con la jornada elegida se
quita la frase «Cada bloque es un pomodoro…»** (X, la recomendada, sobre https://claude.ai/artifact/14Ufp389qs3tXZUkPgW8vX): el aro
pasa de 392 a 426 px a 1917×857 y de 305 a 332 a 1536×710.

## Vender antes de v1 (Ez, 5 nov. 2026)

- **Solo el de por vida, solo en la web, hasta v1.** «Solo el de por vida hasta v1 y en web (no android e ios) ya podríamos cerrar
  la parte premium». Hasta v1 PACE completo está abierto: quien pagara cada mes pagaría por algo gratis. El mensual llega con v1, y
  antes hay que juntar un arreglo del cobro mensual que espera revisión.
- **Sus datos legales, al registrar la primera venta real; la revisión profesional, en un mes**, hablado con el gestor. Ez lo decide
  sabiendo que `docs/launch/legal-web.md` pide esos datos antes de cobrar. El gestor se lo confirma el 26 dic.: todo, cuando haya
  una primera venta efectiva; antes no compensa comprometer su dirección ni alquilar otra.

## Lo legal para vender en la web: 1A 2A 3A 4A 5A (Ez, 30 oct. 2026)

Con Managed Payments cobra Link (Stripe) y lleva el IVA, pero el vendedor es Ez (`docs/launch/legal-web.md`). Página:
`docs/launch/legal-web-para-ez.html`. 1A, el botón «Desistir del contrato aquí» con formulario y acuse por correo (Resend);
2A, los 14 días de la ley se quedan, sin casilla de renuncia (Ez preguntó por 7: el desistimiento legal no baja de 14, y
la devolución sin preguntas ya promete 14); 3A, la devolución sin preguntas cuenta desde la compra o el primer cobro; 4A,
el correo de Link antes de cada cobro; 5A, «de por vida» es mientras PACE se ofrezca, con aviso de 6 meses si cierra.
Los textos legales se publican con los datos de Ez y tras la revisión de un profesional.

## Los textos que no inventan y la carta del lunes para luego (Ez, 30 oct. 2026)

- **Los textos** (página `docs/proposals/textos-honestos-30oct.html`): 1A 2A 3B 4A, 5A con «Has terminado un Foco de 45
  minutos» («mejor que acabas»), 6 como estaba, 7A 8A 9A 10A 11A 12A, 13A «por el momento» y 14A. El calendario va en
  /premium en una pregunta, fuera de la lista de lo que se vende. El 3, en la fila del título del escritorio, va solo y
  en dos líneas, y Ez lo juntó así.
- **La carta del lunes y el primer día** (maqueta `docs/traspaso/archivos/grupo2-30oct/maqueta.html`): 1A, la carta se
  deja para luego con su × y espera en un sobre junto a Estadísticas, cerrado sin leer y abierto ya leído; Ez: «se
  puede utilizar para actualizaciones, alguna notificación puntual», así que el sobre queda listo para otras fuentes,
  pero hasta v1 solo lleva la carta. 2A, la fila «Ahora» del móvil dice dónde se empieza el día. 3A, que la prueba de 7
  días llegue a enseñar la carta (U4), después de v1. 4B, en «Antes de empezar» se mira cómo se hace cada ejercicio.

## El runner, «Tus rutinas» y el calendario en v1 (Ez, 29 oct. 2026)

- **El runner** (maqueta `docs/proposals/runner-claro-29oct.html` en su rama): B3 A, la flecha cuenta las repeticiones con
  banda y «Saltar este paso» va junto al número; P5 A, una palabra bajo cada botón; P6 A, «Con una basta» en el descanso
  entre dos series de lo mismo, pero **centrada debajo de «SEGUNDOS»** («queda mejor cuadrada debajo de segundos»); y P8 B,
  el velo de «Sesión en pausa», **dejando a la vista el círculo del dibujo** («que se pueda ver la bola del dibujo arriba»),
  con 3, 2, 1 al reanudar.
- **«Tus rutinas»** (maqueta `docs/proposals/tus-rutinas-u1-c6-29oct.html` en su rama): U1 B, un solo borrador que espera
  en el dispositivo, sin preguntar al cerrar; C6 A, una línea encima de Guardar que dice por qué no se puede.
- **El calendario en v1**, la recomendada: en Android entra en PACE completo, diciendo sus límites; en la web va «en
  pruebas» y no se vende como motivo para pagar hasta que esté el llavero (que recuerda la conexión). /premium y los
  textos lo cuentan así.

## Lanzar con lo más útil y mejorar después (Ez, 28 oct. 2026, noche)

Tras ocho revisiones de ChatGPT en una noche (`docs/audits/chatgpt-28oct/`) y su consejo de cerrar el alcance, Ez:
«implementemos lo más útil para lanzar la app y que el resto lo vayamos implementando poco a poco, pero que cuando la
lancemos sea realmente útil y los siguientes pasos sean de mejora y actualización». Se traduce en la lista única en tres
grupos del `LEEME.md` de esa carpeta: lo que bloquea publicar o cobrar y lo que bloquea entender PACE el primer día van
antes de v1; lo demás, después, con lo que digan los testers y las primeras compras. Una recomendación no bloquea v1
por ser de ChatGPT: cuenta qué daño evita o qué recorrido imprescindible permite. El alcance del calendario en v1, decidido
el 29 oct. (arriba).

## Lo que falta para vender: 1A 2A 3A 4A; y el aviso de fin en los móviles: A (Ez, 28 oct. 2026)

Sobre la maqueta `docs/proposals/vender-punto-12-28oct.html` (el punto 12 del ROADMAP), Ez eligió las cuatro
recomendadas. **1A**: el día de v1, quien ya usaba PACE ve una sola vez una hoja con su semana de prueba y las rutinas de
pago que se le quedan para siempre, sin vender nada, y Ajustes dice hasta cuándo dura. **2A**: `/recuperar` devuelve el
código de una compra con el correo y el número del recibo, y PACE enlaza a ella con «¿Lo has perdido?». **3A**: la
invitación acaba con los botones de compra, como la bienvenida, en cuanto la tienda esté lista. **4A**: la ventana de
valorar sale también en el iPhone; cambia el «solo Android» del 15 oct. (punto 6 de «Cómo se vende PACE completo»). Dio
el «júntalo» tras ver las fotos del montaje, y ese día pidió «Las rutinas más profundas» en vez de «más hondas».

Sobre los textos del aviso de fin (`docs/proposals/avisos-iphone-28oct.html`), Ez eligió la **A**: en Android y en el
iPhone, con «A tu ritmo», el aviso de fin de un bloque dice la pausa que toca y a qué hora vuelves, con las palabras de
la web, en vez de «Foco completado». Las dos, en `main` con la 0.185.0.

## La prueba cerrada espera a la versión definitiva (Ez, 28 oct. 2026)

Tras juntar «Qué te ayuda», Android a fondo y el arreglo de las pruebas (0.184.0), Ez decidió no subir esa versión a la
prueba cerrada: espera a tener la versión de prueba definitiva, con el punto 12 (lo que falta para vender), los avisos
del iPhone, sus 16 dibujos y el logo nuevo, y la sube a Google Play y a TestFlight a la vez. Se le dijo antes que los 14
días de Google empiezan cuando hay 12 testers apuntados, tengan la versión que tengan, así que esperar retrasa v1 lo
mismo que la espera. Mientras, Stripe para la web.

**Cambia la noche del 28 oct.** Con la lista única para lanzar en tres grupos (`docs/audits/chatgpt-28oct/LEEME.md`), se le
preguntó a Ez si la versión de prueba subía sin esperar al grupo 2, que llegaría como actualizaciones. Ez: **«Sí, sin
esperar»**. Sube en cuanto estén los 16 dibujos, el logo y B4 y C3, lo de seguridad del grupo 1 en las apps: los
ejercicios que no dicen dónde ni con qué colocarse («silla sin ruedas», la banda).

## El aviso con el móvil bloqueado: N4 A · N4b A (Ez, 27 oct. 2026)

Sobre la maqueta https://claude.ai/artifact/7UeHuMypeom7TinrAXoKpL (`docs/proposals/aviso-bloqueado-27oct.html`), por
la coordinadora. Ez: «Vale la A ahora». **N4 A, la cuenta que corre sola**: mientras corre un Foco y PACE está en el
fondo o el móvil bloqueado, un aviso fijo dice «Foco · bloque 2 de 9», lo que queda (la cuenta atrás de Android, que
no gasta batería) y «Hasta las 10:40. Luego, tu pausa: …»; sin «A tu ritmo», «Foco · 25 min» y la hora. No sale con
PACE delante; se va al volver, al pausar o al reiniciar, y al acabar lo cambia el aviso de fin, que es el único que
suena. Sin botones: tocarlo abre PACE. **N4b A**: va con «Aviso al terminar», sin fila nueva en Ajustes. Antes a Ez le
gustaba la C (con «Pausar») «si los botones funcionan»; tal como estaba dibujada, «Pausar» abría PACE en vez de pausar
con el móvil bloqueado, y pausar de verdad pide más pieza nativa. **La pieza (`PaceAvisoFijo.java`) queda preparada
para añadir los botones más adelante, sin montarlos.** Solo Android: en el iPhone sería otra cosa (una Live Activity).

## «Qué te ayuda»: 1A 2A 3A (Ez, 27 oct. 2026)

Lo último de pago de Estadísticas (§31.4 y §37.4 de `STATS_DESTINO_PROPUESTA.md`). Sobre la maqueta
https://claude.ai/artifact/6e5BmLDHsLmYPqmVtX26eD (`docs/proposals/que-te-ayuda-27oct.html`), Ez eligió las tres
recomendadas, con sus palabras: «A tres ideas + 2A + 3a».

- **1A · Tres ideas.** Lo que te sienta bien (las rutinas a las que contestaste «Sí» o «Un poco» en «¿Te ayudó esta
  pausa?»), tu hora de Foco (cuándo empiezan los Focos que terminas, y de cuántos minutos) y después del Foco (cuántos
  tuvieron una pausa en los 15 minutos siguientes). Cada una sale sola cuando llega a su umbral. Cuenta veces, «5 de
  6», nunca porcentajes, notas ni rachas. Al pie: «No es un consejo médico». Los Focos a medias no se apuntan, así que
  no se dice con qué duración «te cunde» el Foco; solo cuándo lo terminas.
- **2A · Callado antes.** «Todavía es pronto» y una frase, sin contadores ni barras. Con una o dos ideas fuera, las
  que faltan no se nombran: «Lo demás saldrá cuando haya bastante para decirlo».
- **3A · Una pestaña más.** «Hoy · Semana · Mes · Año · Qué te ayuda». Es de PACE completo: sin él, candado como Mes
  y Año y la invitación sin cambiar de pestaña, que pasa a decir «Tu mes, tu año y qué te ayuda». Hasta v1 está abierta
  para todos (`PREMIUM_ABIERTO_HASTA_V1`).

Montado en v0.183.0 (rama `claude/que-te-ayuda-maqueta-6c3534`). Quedan fuera, dicho en la maqueta: el agua (no hay
registro por vaso), la retención de Respira (invita a perseguirla) y la duración de Foco que mejor te va (haría falta
apuntar los Focos que se dejan a medias).

## Cobrar en la web: 1A 2A 3A (Ez, 26 oct. 2026)

Sobre la maqueta https://claude.ai/artifact/RE7fBBgo79RhA34a5igCoV. **1A**: la página de gracias con «Abrir PACE con tu
código» de un toque, y el código con Copiar, Descargar y Mandármelo. **2A**: el aviso dos días antes de que acabe la
prueba es una hoja al abrir PACE, sin lista de ventajas, con «Gestionar la suscripción» y «Seguir con la prueba».
**3A**: «Gestionar» en su propia fila, debajo de «PACE completo · Hasta el…». Lo monta la sesión `seguridad-cobro`.

## Mueve y Estira, cómo quedan: 1A 2A 3A 4A (Ez, 23 oct. 2026, noche)

Sobre la página con fotos de la app real (https://claude.ai/artifact/9L6RZTPCYpZH57iywsNnHE,
`docs/proposals/mueve-estira-elegir-23oct.html`), tras las tres respuestas de ChatGPT y su comprobación
(`mueve-estira-comprobacion-23oct.md`). Ez eligió las cuatro recomendadas:

1. **Los textos, todos de una vez y ya**, en una versión pequeña: seis nombres que no dicen lo que enseñan
   («Círculos de hombro» → «Círculos de brazos», «Inclinación lateral» → «Inclinación de cuello», «Hueco en silla» →
   «Piernas elevadas sentado», «Puente isquio a una pierna» → «Puente a una pierna», «Palmas al suelo» → «Palmas en la
   mesa», «Apertura de costillas + respiración» → «Respirar a cuatro apoyos»), tres cuentas que no casan (Rana,
   balanceo y no 70 s quieta; Rotación lenta, 3 por lado; Círculos de muñeca, 4 por sentido) y los ~40 avisos de la
   columna «Corrección» de la tercera respuesta, en español y en inglés. Sin cambiar qué rutinas hay ni ningún dibujo;
   lo guardado con el nombre viejo sigue funcionando.
2. **Tres capas.** «Para empezar», arriba: diez pausas de 2-3 min y dosis bajas, 4 en Mueve y 6 en Estira, hechas solo
   con ejercicios que ya existen; rehacen las rutinas de hoy que se parecen y guardan su id (historial, logros y
   «Continúa» las siguen reconociendo), más «Fuerza en suelo», nueva. Son las que propone «A tu ritmo». Debajo, el
   resto ordenado: lo que es estirar pasa a Estira (Postura reset, Grip + antebrazos como «Manos y antebrazos» y
   Espalda de oficina sin la banda), el puente pasa a Mueve, la banda y la barra van a «Con material» y se pueden
   saltar sin perder la rutina, y lo exigente baja a «Para ir a más», que solo sale si se elige. ATG y Ancestral dejan
   de salir en la lista; los cuatro ejercicios ambiguos (sentadilla de cuádriceps, puente torácico, onda espinal,
   marcha del elefante) salen de sus rutinas hasta tener texto y dibujo claros. Ningún ejercicio se borra. Los nombres
   nuevos de las rutinas son los de la página y se pueden cambiar.
3. **Seis ejercicios nuevos**: remo con banda, remo con tu mano (la alternativa sin banda), bisagra de cadera,
   desliza el talón, inclinación de tronco y gemelo en pared. Los dibuja Ez; mientras, el glifo del módulo. Los
   abdominales quedan en plancha con rodillas, desliza el talón y, para ir a más, plancha lateral y hueco (Ez no pidió
   encogimientos). Los siete dibujos que no casan se rehacen igualmente.
4. **«Para empezar», entera gratis**, también «Fuerza en suelo». De pago: lo que ya lo es, «Espalda con banda» y la
   variedad de un día a otro. Lo que hoy es gratis sigue gratis. La dificultad no pone el precio.

**Los logros de ATG y Ancestral** (Ez, 24 oct., A sobre https://claude.ai/artifact/CZmu2xWwyid26tEG6gn1Ei): al salir
esas dos rutinas de la lista, quien ya tenga «ATG asentado», «Ancestral», «Rodillas de acero» o «Primitiva» los
conserva y los ve; a quien no, dejan de salir en Logros. «Cuerpo de campo» pide las otras cuatro movilidades (Caderas,
Hombros, Cuello, Escritorio).

## Mueve y Estira de fondo, y la paleta automática (Ez, 23 oct. 2026)

Tras probar 0.174.0 en su Android. **Mueve y Estira son los dos bloques centrales y tienen que ser originales y
útiles**: Estira, solo estiramientos (casi yoga o pilates); Mueve, fuerza en un cuarto sin objetos (calistenia sin
tecnicismos). Silla, mesa y pared valen para todos; banda, barra y demás son un extra, en rutinas aparte y
saltables sin perder la cuenta. Cada rutina con un sentido propio, aunque algún ejercicio se repita. Los dibujos
nuevos los hace Ez. **Cómo se revisa: inventario + ChatGPT** (A, la recomendada): el inventario y el texto para
ChatGPT en `docs/proposals/mueve-estira-inventario-23oct.html` (https://claude.ai/artifact/AvZHxJKrvrHQUcJKB2NEqp);
lo que proponga ChatGPT se comprueba ejercicio a ejercicio y Ez elige en una página.

**La paleta automática sigue el modo oscuro del móvil, como ahora** (A, la recomendada). Para que cambie de noche,
Ez programa el modo oscuro de Android «del atardecer al amanecer»; la luz nocturna no la puede leer ninguna app. Las
franjas de Android que no siguen la paleta (N2) son un fallo aparte y se arreglan.

## El iPhone entra en v1 (Ez, 22 oct. 2026)

Ez tiene muchos testers con iPhone y eligió, entre tres opciones (TestFlight ya y la App Store después de v1,
la recomendada; el iPhone dentro de v1; como estaba), **el iPhone dentro de v1**: TestFlight en cuanto haya
cuenta, y la App Store el mismo día que Android, con la compra de Apple. Sustituye a «iOS llega después de
v1» (s137 y `CLAUDE.md`). Asumido al elegir: más trabajo antes de v1 y una revisión más, así que v1 puede
salir más tarde.

- **Lo que pide a Ez, y fija la fecha de v1 junto a Play**: la cuenta de Apple Developer a su nombre (99 $ al
  año; Apple tarda uno o dos días en aprobarla) y la llave de la API de App Store Connect
  (`docs/launch/app-store/guia.html`, puntos 3 y 4); para vender, el acuerdo de apps de pago con banco y
  W-8BEN, el programa para pequeñas empresas (15 %) y una dirección visible en la UE (vale un apartado de
  correos).
- **Lo que hace la coordinadora**: la firma y la subida a TestFlight desde GitHub (no hay Mac), el
  apartado del iPhone en `privacy.html` (se le enseña antes) y el texto de «qué probar». Con la Fase 6, la
  compra de Apple como tercera tienda (`app/state-compra.js`, hoy `'ninguno'` en el iPhone) por el mismo
  interruptor, con «Restaurar compras» y códigos de oferta para los testers; la ficha, las capturas del
  simulador y la revisión (que no parezca «solo una web», guía §9).
- **Precios**: los mismos de v1 (2,99 € al mes con 7 días gratis, o 19,99 € de por vida). La guía del 14
  oct. habla solo de la compra única: la mensual va como suscripción de Apple.
- **Los testers de iPhone no cuentan para los 12 de Google Play**; mientras no haya TestFlight, prueban la
  web en Safari con su código.

## Lo que Ez vio en su móvil (22 oct. 2026)

Ez instaló la prueba interna de Play y probó PACE en su Android. Comprobado en el código:

- **Logros, solo con la sesión entera** (lo eligió Ez). Hasta hoy contaba para los logros toda sesión
  con 30 s o más de práctica (`PACE_MINIMO_CUENTA_S`), aunque se pulsara «Terminar antes». Ahora una
  sesión terminada antes suma sus minutos a la semana, pero no gana logros.
- **Bloques cortos: las guiadas como hoy y, entre ellas, una invitación de 2 min para moverse** (Ez, 22
  oct., tras consultarlo con ChatGPT; descarta su regla de «la guiada a los 15 min» y el botón «¿Pausa
  ahora?»). La evidencia no fija un intervalo para todo el mundo; romper el tiempo sentado no exige una
  rutina entera. Por partes: primero, con bloques de 5, 10 o 15, al acabar el bloque que llega a 15-20
  min de foco desde la última pausa, «Dos minutos para moverte», con «Hacerla» y «Seguir», sin rutina,
  sin cambiar de pantalla, sin logros, y que puede repetirse en el día (no consume rutinas). Si toca una
  guiada, no hay invitación. El aviso a mitad de un bloque largo (45 min o más), después de verlo.
  Antes de montarlo, maqueta para Ez. Nunca se promete un beneficio de salud por hacerla.
  **Y la persona elige** (Ez, el mismo día, también de ChatGPT): al escoger un bloque corto, «¿Ejercicio
  después de cada bloque? A mi ritmo · Después de cada bloque». «A mi ritmo» (por defecto) es lo de
  arriba; «Después de cada bloque», una pausa guiada tras cada bloque, sin invitaciones aparte, con
  rutinas que pueden repetirse en el día pero nunca dos seguidas. Gratis: lo de pago da variedad, no el
  permiso de elegir el ritmo. Va en la misma maqueta.
- **Maqueta del 22 oct.** (https://claude.ai/artifact/RHBJDiTX5Rix3EXYfN8ugj, de la sesión «Maqueta: inicio,
  Ajustes y la voz»): Ez eligió **1A 2A 3A**. 1A: la home abre siempre con los módulos y la tarjeta corta
  («Tú eliges las horas · Comienza» abre la pregunta); sin contestar ya no es «por libre» (que además quita
  del calendario las pausas de hoy). Sin scroll en ningún caso. 2A: «Tus datos» pasa a su propia hoja y
  los Ajustes del móvil ocupan el 79 %, sin scroll (hoy miden 743 px en la web y 812 en Android, con 525
  de hueco). 3A: se quita el chasquido del final del «exhala» de la voz grave; la palabra dura 1,20 s y
  así suena en las rondas sin acelerarla ni grabarla, y deja de sonar ese chasquido en las rutinas lentas.
- **Las pausas con bloques cortos: 4a A · 4b A · 4c A** (Ez, 22 oct. por la noche, sobre
  https://claude.ai/artifact/LjDEPtgQssnNm16iZ8EJdA). 4a: «Dos minutos para moverte» sale en el aro, bajo la hora,
  con «Hacerla» y «Seguir»; «Hacerla» cuenta dos minutos en el aro con una frase (el texto, de la consulta de Ez a
  ChatGPT; nunca se junta con uno de ejemplo). 4b: «A mi ritmo · Después de cada bloque» se elige dentro del aro, en
  la línea que hoy dice «Foco breve», con el desplegable de las horas del día, **solo con el día empezado** (tras
  «¿Cuánto trabajas hoy?»): en la home con los módulos y sin día no sale (Ez: «no tiene sentido»). 4c: sin día
  preparado vale la misma regla, con la última elección guardada o, si nunca eligió, «A mi ritmo» (lectura de la
  coordinadora, dicha a Ez): los bloques cortos se juntan hasta media hora, con la invitación entre medias y la
  ventana de la pausa a la media hora (su regla del 15 oct., «al menos cada 30 minutos»). Se monta después de juntar
  «Pausas, logros y créditos», que toca el aro.
  **Al pulsar «Hacerla»** (Ez, la misma noche, cambia la 4a): sale UN ejercicio de los que ya hay en Mueve o Estira
  que se hace junto a la mesa, sin suelo ni material, con su título, su instrucción, su duración propia aunque pase
  de dos minutos y el glifo genérico del módulo (no el del ejercicio). Sin texto nuevo ni consulta a ChatGPT. Para
  qué, en palabras de Ez: «tener opción a hacerlos con más frecuencia en pomodoros cortos, o no». La invitación
  cambiará de nombre, porque ya no son siempre dos minutos. Antes de montarlo, maqueta.
  **Pregunta 5: 5a A · 5b B, con un cambio** (Ez, 22 oct., ~22:15, sobre
  https://claude.ai/artifact/H7mBXKbcv1mR8pVSg61N5d): la invitación dice «Un momento para moverte»; al pulsar
  «Hacerla» sale una hoja abajo y de ahí se pasa a la pantalla de ejercicio de siempre (la de Mueve o Estira), con
  ese ejercicio. Dentro del aro, no («en el timer no vale»). Sus palabras: «no vamos a hacer ejercicios nuevos, la
  duración no importa, la cuestión es ofrecer una pausa si el usuario quiere». Los ejercicios, los 31 de
  `docs/proposals/hacerla-reparto.md`. **Sobre las fotos de ese recorrido, Ez dijo «sí»** (22 oct., noche), con las dos
  recomendaciones de la sesión: al acabar no se pregunta «¿Te ayudó?» (un «No» a un ejercicio apartaría la rutina
  entera de donde sale) y sus minutos suman a la semana, sin logros ni contar como rutina hecha. **El botón no dice
  «Hacerla»** («suena raro esa palabra en el botón»): dice **«Ver ejercicio»** («See exercise»), junto a «Seguir».
- **Una página para captar testers de Android** (idea de Ez, 22 oct. noche): `pacegrass.app/beta`, con un grupo
  de Google como lista de testers de Play. Ez eligió la **A** (como /premium, con las capturas de Google Play) y
  «PACE completo de por vida, en la web y en Android». **La letra de /beta y /premium, como la app**: títulos en
  Cormorant itálica y botones como el de «Empezar» del Foco, con los colores clásicos de PACE para darle un toque
  (https://claude.ai/artifact/KMBL3zRVKHADG5GR5uSKri; Ez: «todo tiene que tener mucho más estilo PACE»).
## Lo que dice el calendario que se mantiene solo: cuatro casos (Ez, 22 oct. 2026)

C2 de la auditoría externa del 22 oct. La hoja y el enlace decían «Calendario al día» también en
el minuto antes de escribir un cambio y cuando escribir había fallado (sin red, o el calendario no
contesta). Sobre la tabla de `docs/traspaso/archivos/calendario-estado-22oct/tabla.md`, Ez eligió
**«A · Cuatro casos»**: «Calendario al día» cuando no hay nada por escribir; «Poniendo al día…» el
minuto antes y mientras escribe; «No se pudo poner al día», con la hora del próximo intento
(«lo intenta otra vez a las 10:36»), la nota «PACE lo vuelve a intentar cada 5 minutos» y el botón
«Reintentar», que escribe al momento sin abrir ninguna ventana; y «Poner al día» cuando falta el
permiso, como antes. Lo que dice la hoja es siempre verdad. Montado en v0.174.3.

## Tus rutinas y las cifras de Estadísticas (Ez, 22 oct. 2026)

Con la maqueta de la auditoría del 21-22 oct. delante (`docs/proposals/rutinas-y-cifras-auditoria.html`,
https://claude.ai/artifact/XdRVMjxUYbQR4iNoLH84DW), Ez eligió las cinco recomendadas, «1A 2A 3A 4A 5A»:

- **1A · Ejercicios por lados en tus rutinas: «30 s por lado».** 30 + 30 y el cambio de lado, como
  en las rutinas de PACE; el total de la rutina ya lo cuenta.
- **2A · «Hoy» por libre: la tarjeta de la sesión dice lo mismo que el total de Cuerpo.** Lo de
  arriba es la suma de lo de abajo. Cada sesión apunta desde v0.174.4 los minutos que cuentan; las
  de antes siguen con su cifra de ejercicio.
- **3A · Mes: un día solo con agua lleva el color del agua**, en el tono más suave, como en el Año.
- **4A · Año en el ordenador: la línea de totales del Mes, debajo del año.**
- **5A · Los tres textos nuevos**: el paso que PACE no tiene apuntado en «Antes de empezar», la
  rutina solo con descansos en el constructor y la sesión sin ningún ejercicio, que no cuenta.

Montado en v0.174.4 (rama `claude/beautiful-perlman-2b642c`).

## Dos pestañas a la vez: se acepta como riesgo (Ez, 22 oct. 2026)

Caso 8 de la auditoría de datos del 21 oct. Con PACE abierto en dos ventanas, si las dos apuntan
algo a menos de 10-20 ms la una de la otra, se pierde una de las dos escrituras (medido: a 0-10 ms
sí, a 100 ms nunca). Una persona no llega a eso. Ez eligió **«A · Aceptarlo»**: queda medido en
`tests/pestanas-estado.spec.js` (estado-4). Releer antes de guardar no lo cierra; un solo escritor
en IndexedDB bajo Web Locks sí, pero cambia cómo se guarda todo PACE: si hace falta, después de v1.

## Empezar la jornada en plena comida (Ez, 22 oct. 2026)

Sobre la tabla con horas reales de `docs/traspaso/archivos/plena-comida-21oct/tabla.md`, a la
pregunta de la coordinadora. Ez eligió **«B · Lo que queda de comida»**: la comida es tu hora,
como una reunión. Con la comida de 14:00 a 15:00, si eliges «Jornada entera» a las 14:00 en punto
o a las 14:20, PACE sirve la comida hasta las 15:00 y el foco empieza entonces. A las 13:55 todo
sigue igual (la comida a las 14:00) y a las 15:30 ya no hay comida. Quien ya ha comido apaga
«comes» en la frase y el foco empieza al momento. Montado en v0.174.2.

## El nombre en Google Play (Ez, 20 oct. 2026)

Sobre `docs/launch/google-play/nombre-en-play.html` (https://claude.ai/artifact/6aZgHgZAyUbHzHZo3ePVy2),
hecha con las sugerencias de Google y las búsquedas de Play en España, México, Colombia y EE. UU.:

- **Idioma principal de la ficha: inglés (EE. UU.)**; español de España y de Latinoamérica como traducciones.
- **Español: «PACE: pausas activas, Pomodoro»** · «Pausas activas en el trabajo, a tu ritmo: respira, estira
  y muévete en tu mesa.» «Pausas activas» se busca («app para pausas activas en el trabajo») y apenas tiene
  competencia; «Pomodoro» trae a mucha gente aunque esté saturado.
- **Inglés: «PACE: Pomodoro, Break Reminder»** · «Desk stretches and breathing breaks at your own pace. Focus,
  then move a little.» A Ez le gustaba más «Desk Breaks», pero casi no se busca; «desk» va en el subtítulo.
- El nombre se puede cambiar más adelante si no funciona (Google revisa cada cambio).
- **Recursos de IA: sin etiquetar** (21 oct.). Ni el icono, ni el logo, ni las capturas parecen algo real
  que engañe, que es lo que obliga a etiquetar la Ley de IA; la etiqueta saldría pública en la tienda.
  Razones en `docs/launch/google-play/contenido-de-la-app.md` §7½.
- **«Tus rutinas» se abre hasta v1**, como el resto de PACE completo (v0.173.3). Play pregunta si alguna
  parte está restringida y avisa de que todo tiene que poder revisarse; en Android no había código ni
  compra que abriera el constructor. Ez lo eligió sabiendo que quien cree rutinas sin código las verá
  cerradas en v1. Hasta v1 el cuestionario de acceso va en «No»; en v1 pasa a «Sí».

## Los días diseñados, redefinidos (Ez, 20 oct. 2026)

Sobre la página `docs/traspaso/archivos/dias-disenados/dias.html`
(https://claude.ai/artifact/2Vh1U7gi139648NnYPnQvL), contestado con AskUserQuestion. Sustituye al
punto 3 de «Lo que hace bueno a PACE antes de cobrar» y a lo del «Paseo corto» del punto 5.

1. **Cada día mueve el cuerpo entero**: «Cada día debe de mover el cuerpo COMPLETO». Entre todas las
   pausas de un día laborable, las seis zonas (piernas, caderas, espalda, hombros, cuello, manos), como
   garantía siempre que quepa. Se descartan las formas A, B y C de la página (una zona o un menú por
   día).
2. **Las rutinas cambian de un día a otro**: «van variando dependiendo del día».
3. **Sin paseo**: «OLVIDA lo del paseo ya». «Paseo corto» sale; todo sigue dentro de casa.
4. **Nada nuevo en pantalla** (la opción «2 · Nada»): sin frase de intención del día.
5. **Nada especial después de comer**: no se fuerzan pausas de pie tras comer.
6. **El reparto**: el cuerpo entero cada día, gratis; que las rutinas cambien de un día a otro, de
   PACE completo. Hoy ya hay algo de variedad gratis (el desempate de las series por la rutina que más
   días lleva sin salir), así que sin pagar se repetirá más que hoy; hasta v1 todo está abierto.

Sobre la segunda página (https://claude.ai/artifact/6d7Fdqv2PanjYsnXB3EnTt), el mismo día:

7. **Con lo que ya tenemos**: «el objetivo es mezclar los ejercicios que ya tenemos (y/o hacer más)
   para conseguir trabajar todo el cuerpo cada día de manera equilibrada y diferente». Cada pausa sigue
   siendo una rutina entera (confirmado: no ejercicios sueltos). Que cuenten la pared y «Caderas de
   pie» como piernas vale; «Hombros fuertes» no entra salvo que haga falta para un hueco real.
   **Equilibrada**: ninguna zona se lleva muchas más pausas que otra en el día.
8. **Después de comer, se quita** («B · Se quita»): la primera pausa tras comer deja de ser de pie
   por regla (la del 15 oct.), y su frase «Después de comer, de pie» se va con ella.

Montado en v0.174.0; la semana resultante, para que Ez la apruebe: https://claude.ai/artifact/HjcDYcPgAm4fG13uMvKaVm.
Lo monta la sesión `dias-cuerpo-entero` (rama `claude/nostalgic-dirac-127713`), que retomó el
prototipo; Ez lo aprueba mirando la semana resultante antes de juntarlo.

## Tras la auditoría del 18 oct. 2026 (Ez)

Sobre `docs/audits/auditoria-v0.173.0.md` (página https://claude.ai/artifact/7YxZbjgoK33rtT5C84wnGs):

1. **«Da de pastar a la vaca» sale de la web el día de v1**, como ya pasa en Android; su logro
   secreto sale del catálogo igual que allí. Hasta v1 se queda. Pedir una donación junto a un precio
   confunde.
2. **pacegrass.app publica solo la app**: lo de `www/` (la app compilada, la privacidad, la
   seguridad, el manifiesto, los iconos, las fuentes y los medios de `app/`) más `sw.js`, `_headers`,
   `calendario.html` y `premium/`, con `functions/` desde la raíz. Los documentos, las pruebas y las
   fotos de trabajo dejan de servirse en el dominio del producto (el repo sigue público en GitHub).
   Lo monta una sesión; Ez cambia en Cloudflare Pages el comando de build y la carpeta de salida.
3. **Lo de PACE va a tu calendario como libre** (elegido sobre
   `docs/proposals/calendario-total-18oct.html`, https://claude.ai/artifact/CBVzMw539HF895eM2HJmbw):
   en el calendario principal, como hoy, pero los bloques y las pausas como «disponible» (Google
   `transparency: 'transparent'`, Outlook `showAs: 'free'`, Android `availability` libre y el `.ics`
   con `TRANSP:TRANSPARENT`), para que los compañeros solo te vean ocupado en tus reuniones. Los
   avisos de las pausas siguen saltando. Se descarta por ahora el calendario propio «PACE» (la B del
   8 oct., rama `calendario-reescrita`): en el nuevo Outlook los avisos de un calendario secundario
   pueden no saltar, y Google no publica si su permiso pequeño es sensible. Se puede recuperar si al
   dar de alta PACE en Google ese permiso resulta no sensible.
4. **El calendario total: el llavero entra en v1 y lo total, después.** El llavero es una función de
   Cloudflare (junto a «Avísame») que guarda cifrado el permiso de larga duración de Google o de
   Microsoft y le da a PACE uno nuevo cuando caduca: con PACE abierto, el día se mantiene solo toda
   la jornada sin «Poner al día». No guarda reuniones ni el día; «Desconectar» lo borra; la
   privacidad lo cuenta. Gratis en Cloudflare hasta varios miles de personas. Lo total (con PACE
   cerrado, un Worker con reloj que relee las reuniones y recoloca el día) sale de v1: unos 5 $ al
   mes con miles de personas, guarda el horario y el día en el servidor y cambia las promesas de
   «sin servidor». Todo espera a las altas de Ez en Google y Microsoft.

## Lo que hace bueno a PACE antes de cobrar (Ez, 16 oct. 2026)

Tras la auditoría del 16 oct. Ez fijó la dirección: «aún podemos cerrar el producto todo lo que
queramos; los betatesters son amigos, así que no importaría». Mientras la prueba sea entre amigos,
se puede cambiar lo que haga falta sin cuidar lo que ya usaban. Lo óptimo es que PACE aprenda de
cada persona, ofrezca días con rutinas bien hechas y medidas, y se sincronice del todo con Google
Calendar y Outlook. Elegido con AskUserQuestion:

1. **La venta y el producto, a la vez**, cada uno en su sesión (sin pasar de dos sesiones).
2. **Aprender: el motor de la semana, ya.** El que Ez aceptó en `docs/traspaso/archivos/motor-semana/`
   (mira «¿te ayudó?», lo hecho y lo saltado, «Otra» y las horas a las que paras; cambia dos cosas por
   semana y lo cuenta en la carta del lunes, también cuando no cambia nada; nada sin PACE completo).
   Ya no espera a tener semanas de datos: empieza a aprender con la primera semana de los testers.
3. **Días diseñados:** cada día de la semana con su intención y sus rutinas, todas revisadas con el
   manual (`BASE_MUEVE_ESTIRA.md`) y medidas de verdad, y las rutinas de pie que faltan para la tarde.
   *Cambiado el 20 oct.: cada día, el cuerpo entero y rutinas que cambian entre días (arriba).*
4. **El calendario, total también en la web, con un servidor pequeño solo para eso:** una función de
   Cloudflare guarda el permiso cifrado y mantiene el día al día aunque PACE esté cerrado. Solo para
   quien lo conecta. Cambia la promesa de «sin servidor» en ese punto y `privacy.html` lo cuenta; pide
   la verificación de Google y las altas de Ez en Google Cloud y Microsoft Entra
   (`docs/CALENDARIO_ALTAS.md`). En Android ya era total con el calendario del móvil.
5. **Todo se hace en una habitación o en el escritorio, sin salir de casa** (Ez, 17 oct. 2026). Los
   ejercicios nuevos llegan con los días diseñados, no antes. El «Paseo corto» que propuso la revisión
   (`docs/traspaso/archivos/revision-ejercicios/REVISION.md` §5, con escaleras) se rehace para dentro
   de casa: marcha en el sitio o caminar por la habitación (*el 20 oct. Ez lo quitó: sin paseo*).
   «Hombros fuertes» (botella de agua o nada)
   ya cumple. Hoy ninguna rutina pide salir: todo es con silla, mesa, pared o suelo, y «Colgarse»
   pide una barra, que puede ser la de una puerta.

---

## Cómo se lanza y se da a conocer PACE (Ez, 15 oct. 2026)

Elegido sobre `docs/proposals/lanzar-pace-ideas.html`
(https://claude.ai/artifact/29sEts3yfHnJsKEYyfeN5M): unos cuarenta casos de Starter Story, 29
entrevistas escritas de starterstory.com y 14 vídeos del canal principal (de los más vistos y los más
antiguos, los que tratan de apps). Completa «Cómo se vende» y «Cómo se cobra» (abajo) sin cambiar nada
de lo decidido allí: el precio se queda.

1. **Primero la web, luego Android.** La web abre la venta de PACE completo en cuanto Stripe y
   `/premium` funcionen; Android sale cuando acabe la prueba cerrada de Play (12 testers durante 14
   días seguidos) y haya Play Billing. Son dos lanzamientos, cada uno con su aviso.
2. **Una lista «Avísame» en pacegrass.app:** un campo de correo y nada más, para avisar el día de la
   web y el de Android. Los correos los guarda un servicio europeo de listas con plan gratis o una
   función de Cloudflare (lo propone la sesión que lo monte), y `privacy.html` lo cuenta. En Android,
   además, el registro previo de Google Play, si Play Console lo ofrece a la cuenta antes de la
   producción.
3. **Promoción, en este orden:**
   - la ficha de Google Play también en español de Latinoamérica, además de la de España y la inglesa;
   - el día de la web, en inglés: Product Hunt, Hacker News y Reddit, con algo útil (por ejemplo una
     rutina entera escrita) y PACE dentro, leyendo antes las normas de cada foro.
     `docs/launch/reddit-drafts.md` está caducado (v0.18.0, pace.pages.dev) y se rehace;
   - después del primer día, prensa, blogs de productividad y teletrabajo y creadores en castellano,
     con un código de por vida firmado con k1, sin pagar a nadie ni medir quién trae qué.

   Todo con la voz de PACE, sin contar quién lo hace. Una historia al mes (enero, el 6 y el 28 de
   abril, septiembre) acompaña a todo y no pide código.
4. **No se hacen ahora:** los vídeos cortos (Ez no los eligió), contar en público cómo se hace, los
   anuncios de pago, el muro de pago antes de probar y la venta a empresas. Las páginas de rutinas para
   Google, después de v1.
5. **En la web:**
   - el correo de contacto sigue siendo `hola.ezradesign@gmail.com` por el momento: no se crea
     `hola@pacegrass.app`;
   - la landing dice que, si PACE completo no convence, se devuelve el dinero en 14 días sin preguntas
     (Link, de Stripe, lo permite; en Android la devolución se hace desde Play Console, a comprobar en
     la Fase 6);
   - se cuentan las visitas de `/premium` y de la landing con la analítica sin cookies de Cloudflare
     Pages, para saber de dónde llega la gente. **Nunca dentro de la app:** la promesa «sin rastreo»
     sigue entera, y `privacy.html` lo cuenta.

## Cómo se vende PACE completo: lo que sale de las reseñas (Ez, 15 oct. 2026)

Elegido sobre `docs/proposals/vender-pace-ideas.html`
(https://claude.ai/artifact/BmiBesD83nMCPt4zT7iobJ): el canal hermano de Starter Story (65 vídeos) y
17.532 reseñas de 23 apps parecidas en la App Store y en Google Play. Completa «Cómo se cobra PACE
completo» (abajo) y no cambia nada de lo que se decidió allí.

1. **El día de v1 nadie pierde lo que ya usaba.** Quien usaba PACE antes de v1 recibe su semana de
   prueba con un aviso y, además, las rutinas premium que ya hizo alguna vez se le quedan abiertas
   para siempre; las demás se cierran al acabar la prueba. La lista sale de lo guardado en su equipo
   y se fija una sola vez, al pasar a v1. Lo que más castigan las reseñas es que se quite lo que ya se
   tenía (Forest, Plant Nanny, Tide, Focus To-Do).
2. **Tres promesas en la landing:** lo que hoy es gratis sigue gratis; lo que compras no se quita; si
   un día sube el precio, el tuyo no (Stripe y Play dejan la suscripción de quien ya paga en su
   precio).
3. **Aviso antes del cobro:** dos días antes de que acabe la prueba, la app lo avisa (sabe cuándo
   empezó, sin servidor) y la prueba se cancela en dos toques desde Ajustes: en la web, la página de
   Stripe para gestionar la suscripción; en Android, las suscripciones de Google Play. La landing lo
   cuenta antes de pagar.
4. **«Si ahora no puedes pagarlo, escríbeme»**, en las preguntas de la landing. Ez manda a mano un
   código firmado con k1.
5. **Sin el párrafo de «quién lo hace»** (una persona, en España, sin inversores): Ez no lo marcó.
6. **La valoración en Google Play se pide una sola vez:** con la ventana de Google (In-App Review), al
   terminar la quinta pausa entera. Google no dice si la persona valoró o la cerró, así que no se
   vuelve a lanzar nunca. Nunca en la bienvenida ni en la web. **Desde el 28 oct., también en el iPhone**
   (la 4A de Ez, con la ventana de Apple), montado en la 0.185.0.
7. **La ficha de Play** (`docs/launch/google-play/ficha.md`, ya cambiada): el párrafo de PACE completo
   cuenta los dos planes; fuera «dibujados a mano» y «drawn by hand», porque los dibujos salen de GPT
   Image (del arte de PACE nunca se dice «hecho a mano»; de PACE, «hecha por una persona», sí); el
   orden de las capturas se prueba con un experimento de ficha; Ez contesta todas las reseñas.
8. **La bienvenida, con el precio claro:** en la primera pantalla, «Núcleo gratuito · disponible»
   pasa a «Gratis · lo esencial, siempre» (medido a 360 px); la última, la de PACE completo, enseña los
   dos precios y «Ahora no» igual de grande que «Probar 7 días gratis». Maqueta antes de tocarla.
9. **Lo que no se hace:** creadores pagados ni anuncios medidos (choca con «sin rastreo»), ofertas
   únicas ni descuentos al instalar, precios distintos según quién o cuándo, pedir la compra cada vez
   que se abre la app ni pedir datos antes de enseñar el precio.

## Cómo se cobra PACE completo (Ez, 15 oct. 2026)

Elegido sobre la página `docs/proposals/cobrar-pace-completo.html`
(https://claude.ai/artifact/FKQomZTtG6eqNGHRhLUTuJ). Nada contratado todavía: las altas son de Ez.

1. **Cobra Stripe en su modo «vende por ti»** (Managed Payments, Merchant of Record): Link vende,
   cobra y paga el IVA de cada país, atiende al comprador y las reclamaciones al banco. A Ez le quedan
   unos 15,27 € de cada 19,99 € pagados en España (comisión del 5 % + 0,25 €). Si Stripe no lo admite
   en su revisión, Paddle (unos 15,09 €; pide la landing publicada antes del alta). Lemon Squeezy, no:
   su dueño, Stripe, lo está mudando a este mismo modo.
2. **El código se firma solo.** Stripe devuelve al comprador a una página de gracias; una función de
   Cloudflare Pages comprueba el pago con Stripe y firma el código `PACE1` con una llave nueva, **k2,
   solo para ventas**, guardada en los secretos de Cloudflare. **k1 (testers) no sale del PC de Ez.**
   Cada código de venta lleva su número de pedido o de suscripción, para anularlo solo a él (hoy la
   lista de anulados solo sirve para los testers). Habrá `/recuperar` con el correo y el número del
   recibo. Si k2 se escapara, se cambia por k3 y los compradores recuperan el suyo.
3. **Planes: 2,99 € al mes con 7 días gratis, y 19,99 € de por vida al lado.** Cambia lo cerrado en
   s134 («mensual descartado», «un solo plan»): `MONETIZATION.md` lo recoge. Ez preguntó por 3 días y
   eligió 7 al saber que en tres no se ve una semana de «A tu ritmo». La prueba es la de la
   suscripción (Stripe en la web, Play en Android), así que pide tarjeta. En la web, el código del
   mensual lleva `expiresAt` (el periodo pagado y unos días de margen) y la app pide uno nuevo a la
   función al acercarse el final: es la única conexión de la app, solo para quien paga al mes, y
   `privacy.html` tendrá que contarla. El de por vida no se conecta nunca. Si un día hay anual, a
   9,99 € (s134 sigue valiendo en eso).
4. **La landing vive en `pacegrass.app/premium`**, página suelta en el mismo proyecto de Cloudflare;
   la app no se mueve de la raíz. Lleva qué es PACE, qué es gratis y qué trae PACE completo, los dos
   precios con el IVA incluido, «Probar gratis» y «Comprar», preguntas (web y Android, sin cuentas,
   recuperar el código, devoluciones), lo legal (condiciones, privacidad, devoluciones y aviso legal
   con nombre, NIF y contacto) y castellano e inglés. Sin cuentas atrás ni rastreo.
5. **La bienvenida enseña PACE completo una vez, al final**, con «Probar gratis» y «Ahora no» (idea de
   Starter Story: la venta se decide en la bienvenida). Fuera de eso, solo al tocar algo cerrado.
6. **Lo que se compra en la web abre la web**, no la app de Android (Play): se dice en la landing antes
   de pagar. Pregunta abierta para la Fase 6: si una app que vende con Play puede abrir también lo
   comprado fuera.

Antes de la primera venta, Ez pregunta a un gestor cómo darse de alta para cobrar.

## Decisiones tomadas (2026-07-16, sesión de auditoría)

1. **Apnea — retirar.** Fuera los 3 logros secretos `secret.breath.hold.60/90/120`
   y la cifra-récord del hold (160 px). La retención pasa a guía calmada con
   salida siempre visible. Se sustituyen por 3 secretos de exploración sin
   marca temporal.
2. **Calendario — B1+B2 antes de s107.** El saneamiento y los fundamentos se
   insertan antes de seguir el plan maestro (ROADMAP). La pre-venta se
   retrasa ~3-4 sesiones; After Pomodoro y la taxonomía nacen sobre el
   contrato nuevo.
3. **Stats Free/Premium — dirección fijada** (implementación en la sesión de
   licencia, no antes): Free = resumen de Hoy + tira de 7 días + export y
   borrado siempre gratis. Premium = mes, año, patrones, «qué te ayuda»,
   comparaciones contigo mismo. Premium bloquea interpretación, nunca
   propiedad de los datos. Copy: «Free te ayuda hoy · Premium te ayuda a
   entender tu ritmo».
   **AMPLIADO s129** → el destino completo del panel está especificado en
   [`STATS_DESTINO_PROPUESTA.md`](./STATS_DESTINO_PROPUESTA.md) (diseño, docs-only).
   Decisiones nuevas del usuario: **tipos de jornada DEDUCIDOS** de lo que hubo
   (cualitativos, sin puntuar, aplicables al histórico ya guardado) · la **pestaña
   Caminos se INTEGRA** en Hoy y Semana y su progreso profundo va a premium · la
   **sidebar** se decide al repensarla (§14), con Stats como fuente única. **HECHO en s180/v0.111.0**: la sidebar se repensó entera y no duplica ningún
   cálculo -- todo sale de `weeklyStats`, `water`, `streak` y `achievements` con
   las mismas reglas (índice lunes-primero de s69, «el agua sola no enciende el
   día»), en `app/shell/Sidebar.selectors.js`. Fases:
   **0** marco de altura estable (agnóstico al contenido, ejecutable ya) · **1** Hoy
   + Semana sin eventos · **2** `pace.events.v1` · **3** licencia (re-gating de
   Mes/Año + «Qué te ayuda»). Se retiran `computeDayScore` como criterio de color y
   las rachas de PathStats (§37.3).
4. **Descartado definitivamente:** renombrar `extra.*`→`stretch.*` (IDs
   persistidos, swap s14 blindado) · vídeo/fotografía de ejercicios · IA en
   producto · Travesías (12-21 etapas) por ahora.
5. **Contrato de pasos v1 aprobado** (ver B2) con fallback total al formato
   actual.

---

## Home · claridad UX (s122 · v0.65.0)

Pieza **A (claridad)** de [`HOME_REDISENO_PROPUESTA.md`](./HOME_REDISENO_PROPUESTA.md).
Objetivo: que una persona entienda la home sin explicaciones. Lo APLICADO:

- **§1 jerarquía:** Camino sugerido POR ENCIMA de Actividades (Timer → Camino →
  Actividades); actividades como accesos manuales secundarios.
- **§3 tarjeta de Camino:** eyebrow «CAMINO SUGERIDO/FAVORITO · ~N min» (duración
  aproximada calculada de los pasos) + **línea de texto «Rutina guiada · N pasos»**
  (explica qué es un Camino y su composición sin depender de iconos) + iconos de
  acento + CTA propio «Iniciar camino» en **contorno** (secundario; el único CTA
  primario es el timer). La auditoría de coherencia añadió el texto y bajó el CTA a
  contorno; el usuario había pedido iconos para la secuencia, no eliminar el texto.
- **§4 timer:** rótulo **«FOCO MANUAL»/«MANUAL FOCUS» DENTRO del círculo** (no una
  línea suelta — decisión del usuario, para no encoger el aro); el aro conserva su
  tamaño «sol amaneciendo» (~70-80% visible).
- **§5 actividades:** ya eran botones de ancho completo; quedan al fondo como
  secundarias.
- **§6 a11y:** los 3 iconos superiores ya tenían `aria-label`; `:focus-visible`
  global; áreas táctiles de las tarjetas OK.
- **Sistema verbal** (rompe la colisión «Comenzar»): timer «Empezar foco», Camino
  «Iniciar camino», biblioteca «Ver caminos». EN: «Start focus / Start path /
  Browse paths». Cada verbo = su consecuencia.
- **§0 solapamiento editorial «sol» (s122) — SUPERADO por el modelo «atardecer» de
  s123.** En s122 fue un `transform: translateY(-118px)` con gate binario ≥760px + un
  swap por `order` en ancho+corto. La prueba real destapó que ese swap rompía la
  jerarquía y el `overflow:hidden` recortaba el aro → ver la sección s123.

**PENDIENTE (tras s122):**
- **Prueba real** con una persona sin explicaciones (la hizo el usuario tras s122 → el
  modelo responsive de s123 salió de ahí).
- **§7**: pills Tweaks + estabilidad del contenedor de Estadísticas.

---

## Home · modelo «atardecer» responsive (s123 · v0.66.0)

La prueba real de s122 destapó una **regresión bloqueante** (el swap por `order` ponía
Actividades antes que Camino en ancho+corto; el `overflow:hidden` recortaba la base del
aro). s123 reencuadró la sesión (el timer editorial pasa a s124) y resolvió la parte de
§0 **sensible a la altura**. Decisiones canónicas:

- **Jerarquía INVARIANTE** Timer → Camino → Actividades = orden del DOM. **Prohibido
  `order`** para intercambiar secciones en cualquier viewport (el swap de s122 se eliminó).
- **Aro por altura útil, mínimo GENEROSO** (`min(86vw, 520px, max(300px, 58dvh))`): NO se
  encoge agresivamente para que todo entre por encima del fold — se **prefiere scroll
  vertical**. Nunca reducir aro/tipografía/CTA/objetivos táctiles para evitar scroll.
- **«Atardecer» SIEMPRE presente y PROGRESIVO** (no un gate binario): la tarjeta cruza el
  arco inferior del aro con `margin-top` negativo adaptativo hasta el **19% del diámetro**
  donde hay holgura, **mínimo pero visible** en pantallas bajas, **nunca tapando** CTA /
  bolas / CICLO (≥8px de holgura). El «sol/horizonte» existe en todos los viewports.
- **Barra de scroll OCULTA** en la home conservando el scroll funcional (rueda/trackpad/
  gesto/teclado; el foco de teclado autodesplaza). Ninguna barra vertical antiestética;
  ningún `overflow:hidden` que oculte contenido; un solo contenedor scrollable.

Detalle técnico (variables, fórmulas, el porqué del `margin` negativo ahora sí) en
`DESIGN_SYSTEM.md` → «Modelo atardecer de la home». HOME_REDISENO_PROPUESTA sigue siendo
el canónico del DISEÑO editorial; §0 «sensible a la altura» ya implementado en s123.

**PENDIENTE (tras s123):** ~~**s124** timer editorial~~ (HECHO) · ~~**s125** scrollbar del
runner v1~~ (HECHO) · §7 · ~~trocear `FocusTimer.jsx`~~ (hecho en s124, 449 ln).

> **Vigencia (s126 · v0.69.0):** en **Desktop (≥769px)** las reglas ejecutables de arriba
> quedan **SUPERADAS** por «Home Desktop · composición proporcional y horizonte» (más
> abajo): el aro ya no se dimensiona con `min(86vw,520px,max(300px,58dvh))` sino por altura
> disponible, y el solapamiento deja de ser el `margin-top` negativo adaptativo hasta el
> 19 % para ser un 16 % nominal con recorte del aro. **En móvil/tablet (≤768px) el modelo
> «atardecer» de s123 sigue INTACTO y vigente tal cual está descrito aquí.** La jerarquía
> invariante y la barra de scroll oculta siguen vigentes en todos los viewports.

---

## Home Desktop · composición proporcional y horizonte (s126 · v0.69.0)

Contrato **ejecutable** para la home en Desktop (≥769px). En móvil/tablet manda s123.

- **Jerarquía invariante** (heredada de s123): Timer → Camino → Actividades es el orden del
  DOM. En Desktop la composición de referencia coloca las Actividades bajo el aro y el
  Camino al fondo mediante `order` **visual**, sin alterar el DOM.
- **El Pomodoro es una composición proporcional.** D (diámetro) es la unidad base y el
  interior escala con él. **D lo manda la ALTURA disponible**: arranca en
  `min(0.42·W, 520px)` y encoge hasta que no hay scroll (suelo 205px). Fijarlo por ancho
  confundía causa con efecto — en la referencia v0.64 la proporción 0.255·W era
  CONSECUENCIA de la altura (`flex:1 + 56vh`).
- **Sol amaneciendo, con recorte real.** Las Actividades solapan el arco inferior y el aro
  se **recorta** en esa línea (`clip-path` sobre el marco del aro, no sobre el `<svg>`, que
  va rotado). Es la composición buscada, no el accidente de `overflow:hidden` de v0.64 que
  s123 corrigió.
- **Solapamiento nominal 16 % de D**, aceptación 0.14–0.17, medido como
  `(circleRect.bottom − activitiesRect.top) / circleRect.height`. El CICLO medido actúa solo
  de **techo de seguridad**: el horizonte nunca sube por encima de los puntos de ciclo.
- **Suelo de accesibilidad intocable**: CTA de 44×44 CSS px. Nunca se encoge para ganar
  altura; antes se degrada el solapamiento que tapar el CICLO o achicar el botón.
- **En alturas cortas se recupera AIRE, no contenido.** Por debajo de 700px de alto se
  compacta progresivamente el presupuesto vertical exterior (TopBar, huecos del selector de
  minutos, paddings de Actividades y de la tarjeta) y lo liberado va íntegro al diámetro del
  aro. **Nunca se tocan textos, tamaños de fuente ni glifos.** Por encima de 700px la
  compactación es cero. Esto es lo que hace que una pantalla de 1366×768 —cuyo viewport real
  ronda los 610px por el chrome del navegador— conserve la composición. Límite residual en
  `AUDITORIA_SISTEMA_PACE.md` §32.6.
- **Consecuencia asumida**: con el timer en marcha, el arco de progreso y el punto guía
  quedan ocultos bajo el horizonte (~94° de aro, ~37–63 % de la sesión). Decisión explícita
  del usuario (corte duro, descartado el desvanecido), igual que en la referencia v0.64.
- **El copy NO se revierte**: de la captura v0.64 se toma SOLO la geometría. Siguen vigentes
  las decisiones de s122/s124 («FOCO MANUAL», «Empezar foco», «CICLO 1 / 4», «Ver caminos»,
  eyebrow «CAMINO SUGERIDO»).

Detalle e implementación en [`session-126`](../sessions/session-126-home-desktop-horizonte.md).

---

## Foco · timer editorial (s124 · v0.67.0)

El temporizador de Foco deja de ser un cronómetro mudo con un descriptor fijo y pasa a
tener **voz editorial por duración** y **estados coherentes**, SIN tocar la contabilidad
(delta cero: minutos, `state.cycle`, logros, notificaciones, menú post-Pomodoro,
persistencia y el motor `useCountdown` intactos). Decisiones canónicas:

- **Descriptor de Foco por DURACIÓN** (sustituye al fijo «Concentración profunda»): el
  subtítulo del timer nombra el TIPO de sesión según los minutos elegidos, dando intención
  a cada duración. Mapa editorial (ES / EN), tramos inclusivos:

  | Duración   | ES                     | EN                  |
  |------------|------------------------|---------------------|
  | 1–19 min   | Foco breve             | Quick focus         |
  | 20–29 min  | Concentración profunda | Deep focus          |
  | 30–44 min  | Atención sostenida     | Sustained attention |
  | 45–59 min  | Trabajo en profundidad | Deep work           |
  | 60+ min    | Sesión extendida       | Extended session    |

  La lógica vive en un helper PURO `getFocusDescriptorKey(minutes)` (devuelve solo la key
  i18n; fallback 25 si no es finito) compartido por el timer de la home y el Foco dentro de
  un Camino (que ya lo usa como nombre del paso, según `step.min`). Las PAUSAS conservan su
  copy propio (el descriptor solo aplica a modo foco).
- **CTA sin iconos**: cápsula RELLENA serif itálica, coherente con el tono artesanal (fuera
  los glifos `▶`/`❚❚`). El estado running («Pausar») baja a contorno (menos primario).
- **El ciclo terminado ya no deja un botón muerto**: al completar, «Empezar otro ciclo»
  arranca un bloque nuevo del mismo preset (feedback «Ciclo completado» en el propio slot
  del subtítulo, sin añadir bloques que empujen el layout). Es presentación + recuperación,
  NO contabilidad: iniciar otro ciclo no acredita ni incrementa nada.
- **Reset como acción secundaria discreta**: solo aparece cuando tiene sentido (en pausa),
  como texto («Reiniciar bloque»), nunca como botón que compita con el CTA. El «Reiniciar»
  del Foco dentro de un Camino es independiente y no cambia.
- **Ritmo Pomodoro explícito**: «CICLO N / 4» (y «SIGUIENTE · CICLO N / 4» al terminar)
  hace legible dónde estás en el cuarteto, sin gamificación (solo presentación; N derivado
  de `state.cycle`, sin tocar la lógica).

Detalle de controles/estados/tokens en `DESIGN_SYSTEM.md` → «Timer de Foco · controles y
estados».

**PENDIENTE (tras s124):** **s125** scrollbar del runner v1 · §0 solapamiento responsive
<720px · §7 · ola editorial de las 6 rutinas legacy.

---

## Plan de bloques (antes de s107; después sigue el plan maestro)

### B1 · Saneamiento — CERRADO (B1.1 s107/v0.52.0 · B1.2 s108/v0.53.0)

**B1.1 hecho** (s107, 2026-07-16; diario
[session-107](../sessions/session-107-b1-saneamiento.md)):
`parseLocalDateKey()` + fix `computePathStreaks` + regla #10 CLAUDE.md
(migrar `lastActiveDay` a ISO sigue POSPUESTO) · contador de logros
dinámico (/106) · «acciones» del año retirada → «días con ritmo» real
(+ tooltip «intensidad {n}», coherencia no aprobada en bloque — revisable) ·
sendero del día abstracto · acento de Estira por `kind` en MoveSession ·
BreatheVisual transición = duración de fase (<2 s → 85 % + ease-in-out) ·
7 duraciones recalibradas (2/4/3/4/5/4/2; CONTENT.md alineado) · apnea
retirada (hold = guía calmada; sustitutos `secret.bilingual` /
`secret.backup` / `secret.safety.read` con detector) · claims de Respira
orientativos ES+EN.

**B1.2 hecho** (s108, 2026-07-16; diario
[session-108](../sessions/session-108-b1-2-editorial-seguridad.md)):
editorial de seguridad ES+EN completo con criterio BASE §7-9 + memoria
`feedback-realismo-ejercicios` — «al fallo»/«al límite»/«más bajo si
puedes»/«aguanta» secos/«al máximo» reescritos (reps limpias, respiración
normal, mantener con condición técnica) · «el hombro nace para colgar» y
el «marco» de puerta → «barra firme que soporte tu peso» ·
«indestructibles» fuera (desc ATG + EN `Knees over toes` + logro) · chin
tuck sin «papada» (4 sitios) · tag `PULL`→`PUSH` en fondos · **Dead hang ·
opcional** con alternativa en cue (decisión del usuario: opcional, no
fuera; key de glifo renombrada en sincronía) · 12 descs anuncian
suelo/pared/barra firme/silla estable sin ruedas · **curación
Respira·Energía**: Bhastrika (PRA) → grupo Pranayama y `rounds.express` a
FREE · **defaults opt-out**: `soundOn:true` + `notifyFocusEnd:true`
(instalaciones nuevas; permiso en el primer «Comenzar» de Foco, denegar
apaga el flag). Extras §9 incluidos por decisión del usuario; el «Aguanta
10 segundos, suelta» de Glúteos invisibles se conservó (estructura, no
competición). **Regla viva: el contenido nuevo (B2+) nace ya con este
lenguaje.**

**Feedback s107-cierre pendiente de rutar** (registrado también en STATE):
**salir de un Camino a la home**: el «×» del paso avanza al siguiente
(diseño s99) y en móvil no existe Esc → hace falta vía táctil explícita de
abandono · visual de Respira **«Loto»** (PNG del usuario como estilo NUEVO
de tweak, sin retirar «flor»; falta el PNG en el repo) · **láminas de
Caminos en más resolución** (el usuario las tiene; re-ingesta con
`ingest-lamina.js` — REGLA D-4: re-medir, jamás swap directo del asset).
Los defaults de audio/aviso quedaron HECHOS en B1.2.

### B2 · Fundamentos (2-3 sesiones)

> **Base de conocimiento offline** (usuario, s107-cierre):
> [`BASE_MUEVE_ESTIRA.md`](./BASE_MUEVE_ESTIRA.md) — NHS/ACSM/OMS
> traducidas a reglas de PACE. Gobierna B2 y el editorial: unidad por tipo
> (fuerza=reps · movilidad=ciclos · estático/isometría=tiempo por lado ·
> postural=reps+retención) · duración CALCULADA (setup+activo+lados+
> transiciones+descansos+cierre) · runner por modo (timer nunca arranca
> mientras se lee la colocación; reps terminan en manual) · explicación
> mínima de 6 partes · molestia≠esfuerzo≠dolor · rangos de producto ·
> **auditoría ejercicio-a-ejercicio con ficha ANTES de tocar código**.

**B2.1 auditoría — HECHA** (s109, 2026-07-16; diario
[session-109](../sessions/session-109-b2-1-auditoria-ejercicios.md); tabla
[`audit-b2-ejercicios-v0.53.0.md`](../audits/audit-b2-ejercicios-v0.53.0.md)).
28 rutinas + 66 fichas §11 auditadas SIN tocar código. Hallazgos clave:
**R1-R5 del runner** (prep sin colocación por paso · auto-avance sin
«Terminé» · sin cambio de lado · **stats acreditan `routine.min` declarado,
no el real** · descansos sin tipar) que se arreglan UNA vez en el contrato
v1. Contenido: reps encerradas en timer (100 % de la fuerza de Mueve) ·
estáticos sin tiempo por lado · transiciones invisibles (11 rutinas) ·
declarado ≠ real (19/28) · el **Pigeon de `move.hips.5`** es imposible
(«40s/lado» en `dur:60`) y vive en `path.midday` free. **Decisiones de la
tabla:** 0 retirar · reescribir 4 cues + 2 rutinas (`legs.single`,
`atg.knees`) · **revisar con fisioterapeuta 4** (Nordics, Sissy squat, Fondos
en silla, Couch stretch) · unificar 4 duplicados vía `visualId` · **sustituir
Nordics** en `move.atg.knees` (degustado gratis en `path.weekend`). **Piloto
v1 propuesto (6):** diafragmática + coherente 5·5 + desk.pushups + chair.squats
+ neck.3 + chair.antidote (suplente `move.hips.5`) — cubren biblioteca Y runner
de Caminos. **Pendiente de aprobación antes de B2.2:** la tabla completa, las
4 fichas de fisio, la sustitución de Nordics y si `path.weekend` cambia de
degustación.

**B2.2a — HECHA** (s110, 2026-07-17; v0.54.0; diario
[session-110](../sessions/session-110-b2-2a-contrato-pasos.md)). Decisiones
resueltas antes de código (AskUserQuestion): fichas fisio → B4 · **Nordics
sustituido** por «Puente isquio a una pierna» en `move.atg.knees`,
`path.weekend` **intacto** · 6 pilotos confirmados · corte visualId+contrato
hoy / resto mañana.

- **`visualId` + mapa de alias — HECHO**: `exercise-aliases.js`
  (`resolveVisualId`) unifica 4 duplicados de glifo; `step.name` ES sigue
  resolviendo, NO se toca localStorage. Rib pull NO unificado (caso
  reescribir). El renombrado EN→ES de títulos queda para una ola de contenido.
- **Contrato de pasos v1 — HECHO (pilotado)**: `mode: timed | reps | perSide
  | rest`, fallback `sin mode → legacy`. `MoveSessionV1.jsx` (runner por modo)
  + `MoveSession` dispatcher. **R1-R5** resueltos: placement gate por paso ·
  reps con «Terminé» · cambio de lado real · **minutos reales** (no
  `routine.min`, ambos runners) · rest tipado. Pilotos: `desk.pushups`,
  `chair.squats`, `neck.3`, `chair.antidote` (2 Respira = control `timed`
  conceptual). `transition`/`manual` reservados (ningún piloto los usa; el
  cambio de posición lo absorbe el placement gate). Split `MOVE_ROUTINES` →
  `move.data.js` (MoveModule 451→331 ln).

**B2.2 método — HECHO** (s111, 2026-07-17; v0.55.0; diario
[session-111](../sessions/session-111-b2-metodo-runner.md)). Refina el
**método** del runner v1 (feedback de cierre s110: demasiado gatillado), sin
contenido nuevo. Decisiones (AskUserQuestion): gate «auto + condicional» ·
reps «objetivo suave + Terminé siempre» · corte «solo el método».

- **Gate de colocación**: deja de exigir tap → **cuenta-atrás que fluye sola**
  («Colócate… 5·4·3·2·1» → arranca el reloj al 0) con «Empezar ya» (salta) +
  «Más tiempo» (+5 s). **Condicional derivado del `mode`** (sin metadatos):
  solo `timed`/`perSide` e **idx>0** — `reps`/`rest` fluyen directos y el paso 0
  hereda el prep 3·2·1 (evita la doble cuenta). **R1 intacto** (la cuenta es de
  colocación, no el timer). `step.setup` por paso queda disponible (sin uso) para
  colocaciones largas suelo/pared → refinar en B2.2b con los metadatos.
- **Reps**: el número deja de leerse como cuota (label «reps · a tu ritmo»);
  «Terminé» avanza en cualquier momento, sin botón +/−. **R2 intacto**.
- Solo `MoveSessionV1.jsx` + `strings/sessions.js` (4 keys). Runner legacy y
  `step.name` intactos.

**B2.2a.5 — HECHA** (s112, 2026-07-18; v0.56.0; diario
[session-112](../sessions/session-112-b2-2a5-afinado-ux-runner.md)). Auditoría
runtime con entregable ANTES de código (3×P1: primaria recortada sin scroll en
poca altura · copy funcional oculto en móvil por el hint del shell · lado
destino invisible) + corte aprobado por AskUserQuestion:

- **Setup con tres modos** (aprobado): `setup:'ready'` por paso = «Colócate»
  SIN cuenta + única primaria «Estoy listo» → directo a work (cualquier mode,
  incluso paso 0); `setup:número` = segundos del gate auto; sin `setup` →
  derivación s111. `ready` declarado en Flexor/WGS de `chair.antidote`.
- **Jerarquía visual B** (aprobada): kicker único · copy funcional VISIBLE
  («Empiezas por: {lado}» / «Ahora: Derecha») · gate con identidad propia ·
  glifo escalado por altura · UNA primaria rellena · SessionShell con centro
  scrollable (footer siempre accesible) · toasts aplazados en sesiones.
- **5º piloto**: `move.couch.stretch` (estático pared/suelo, perSide+ready).
- **Welcome auditada: CUMPLE el contrato** («Entiendo → Me sirve → Empiezo»);
  solo micro-fix de espaciado (pregunta 1 en 360×640). Sin más cambios.
- Diseño pendiente: diagramas de dos poses (los itera el usuario, D-4;
  candidatos Flexiones inclinadas + Flexor de cadera).

**GIRO — runner guiado (s113 motor HECHA · s114 capa editorial HECHA →
**GIRO CERRADO** 2026-07-21; decisión del usuario 2026-07-18, post-s112)**. Origen: capturas del usuario + auditoría externa con
navegación (verificó repo=deploy en v0.56.0, commit `2bda34c`). Hallazgos:
scrollbar vertical en pasos de ejercicio (el centro scrollable de s112
desborda en alturas ~600 px) · el runner exige tocar la pantalla continuamente
(gate «Listo» entre lados, «Terminé» como única salida de reps — inviable en
suelo/pared/manos ocupadas) · cues demasiado escuetos para ejecutar con
confianza. **Principio rector nuevo: «el usuario toca para empezar, pausar o
adaptar; NO para empujar la rutina hacia delante»**. B2.2b-1 pasa a DESPUÉS,
alimentado por el comportamiento real.

- **ENMIENDAS registradas** (el usuario es la autoridad; precedente s111
  «matizar BASE por comodidad»):
  - **R2 / BASE §3-A** («las reps nunca auto-avanzan») se matiza: en modo
    guiado, las reps avanzan SOLAS al completar el objetivo con cadencia. Lo
    que se preserva del espíritu: el pacer NO es cuenta atrás competitiva,
    «Terminar antes» siempre visible, y solo se acreditan las reps realmente
    guiadas (nunca el objetivo como resultado).
  - **R3** (gate manual «Cambia de lado» → «Listo», s110): pasa a transición
    AUTOMÁTICA de 8–12 s con señal sonora, pantalla con el cue del lado
    siguiente, y botones opcionales («Empezar ya» / «Más tiempo» / «Pausar»).
  - **«Terminé» (s111)**: deja de ser la única salida; queda como salida
    anticipada dentro del modo guiado.
- **s113 — motor guiado — HECHA** (2026-07-20; v0.57.0; diario
  [session-113](../sessions/session-113-runner-guiado-motor.md)). Decisiones
  de arranque (AskUserQuestion): guiado **SUSTITUYE** al libre · pulso **+
  tick suave** (familia actual, receta `tick`) · transición de lado **10 s**.
  Implementado: reps guiadas (~4 s/rep fuerza; **`step.repSeconds` por paso**
  — chin tucks de neck.3 = 8 s, retención postural; base del `tempo` de
  B2.2b-1; pulso + tick + «n de N» + avance auto; «Terminar antes» + pausa;
  **`repsGuidedRef` acredita solo reps guiadas reales** → lo consume la
  pantalla final de s114) · transición auto de lado 10 s con lado siguiente
  visible (`ready` de s112 sigue siendo el único gate manual) · prep 5 s
  (legacy 3) · rest entre series 30 s + `restKind:'betweenSets'` SOLO pilotos
  (el «Reset respiración» de chair.antidote quedó SIN tipar, con
  comentario-guard) · layout compacto por ALTURA verificado sin scrollbar en
  1280×600 · 1024×512 · 844×390 · 360×640 (tiers 700/560/430 + glifo oculto
  ≤430; scroll solo red de seguridad) · `min` desk.pushups 2→3 (real medido
  3:00-3:25). Extra: fix del warning React «setState durante render»
  (side-effects fuera de los updaters; pre-existía desde s110) + split
  `MoveSessionV1.support.jsx`. Verificado: desk.pushups completo SIN tocar la
  pantalla · cambios de lado automáticos en vivo · reduced-motion · silencio.
- **s114 — capa editorial — HECHA (CIERRA el GIRO)** (2026-07-21; v0.58.0;
  diario [session-114](../sessions/session-114-runner-guiado-editorial.md)). Las
  4 decisiones abiertas se delegaron al criterio profesional (1A meta por
  módulo · 2A aviso también en pasos con reloj · 3A bloque «Sesiones» · 4A
  «Cuídate» siempre visible). Implementado: **instrucciones por capas** en los 5
  pilotos (`placeCue` en colocación · `cue`=shortCue en ejecución · `careCue`
  «Cuídate» siempre visible; `cue` fallback → cero re-indexado EN, solo keys
  nuevas `id.sN.placeCue/careCue`; **colocación AUTO para el 1er set de fuerza**
  —reps con placeCue no tras rest—; lado INTEGRADO en el cue perSide, no kicker)
  · **pantalla final por módulo** (Mueve «Movimiento completado» · Estira
  «Estiramiento completado» → resuelve el P3 `antidoteDone`) con stats honestas
  consumiendo `repsGuidedRef` (tiempo · series · reps guiadas reales; nunca el
  objetivo) · **Tweaks «Sesiones»** `restBetweenSets` 20/30/45 (default 30) SOLO
  en `restKind:'betweenSets'` (cierre respiratorio en 30) + el descanso guía
  («Luego: {serie}» + aviso ~5 s) · **audio SIN voz** (`move.warn` aviso único
  ~5 s en descansos y clocked; `move.side` cambio de lado; familia move 432).
  Verificado dev+standalone: 5 pilotos, delta 0 en los 4 viewports (RE-MEDIDOS),
  legacy intacto, honestidad de reps (Series 3 · Reps 16, no 30).

**B2.2b — DESPUÉS del runner guiado, re-ordenada en cortes** (B2.2b-1
contrato+duración sobre los 5 pilotos — formaliza además `completion.mode`,
`tempo`, `transition`, `restKind`, `instruction.*`, `setup {mode:
none|auto|ready, estimatedSeconds}` con ready≠0 s, y `perSide` sin doble
conteo (dur = POR LADO en los pilotos) → B2.2b-2 feedback → B2.2b-3 eventos
solo diseño; alcance original abajo):

- **B2.2b-1 contrato + duración derivada — HECHA** (s115, 2026-07-21; v0.59.0;
  diario [session-115](../sessions/session-115-b2-2b-1-contrato-duracion.md)).
  Decisiones (AskUserQuestion): migración **atómica** de `instruction.*` (sin
  fallback dual) · duración **solo en la tarjeta** · esquema «ritmo guiado» / «a
  tu ritmo» (manual) aprobado · **5 metadatos** completos. Los 5 pilotos migran
  a `instruction:{setup,action,care}` + `tempo:{down,hold,up}` (suma = seg/rep) +
  `transition:{seconds}` (perSide) + `completion:{mode:'guided'}` + **los dos
  «setup» distintos** `setup:{mode:'ready',estimatedSeconds}` (comportamiento;
  ready nunca countdown) vs `instruction.setup` (copy) + metadatos `position/
  equipment/requiresFloor/intensity/level` (sin `discrete`). `v1StepSetup` es la
  ÚNICA fuente del gate; se retiran placeCue/cue/careCue de los pilotos (`cue`
  legacy intacto). **Fuente única de segundos**: `v1StepWeight` pasa a
  `v1StepDur` (fix: peso de barra ya no diverge con preset 20/45). **Duración
  derivada**: helper PURO `estimateDuration` (perSide dur×2+1 transición; reps
  guided = target×tempo; NO se guarda como dato); la tarjeta muestra el rango en
  rutinas v1, dev-check `min` vs rango de minutos. Retirada `move.repsGuidedHint`.
  Legacy byte-idéntico. **Hallazgo (→ B2.3)**: `couch.stretch` declara min 5 pero
  calcula 6–7 min (único fuera de rango; se conserva `min` como baseline).

- **Metadatos de rutina**: `position / equipment / requiresFloor /
  intensity / level` (base de la taxonomía s108). **SIN `discrete`**
  (decisión s112: semántica ambigua — preferir `execution.mode` +
  `completion`).
- **Duración derivada** de pasos + rangos honestos («3–5 min · a tu ritmo»
  para reps); en dev comparar declarada vs calculada, en prod UNA promesa.
- **Feedback ligero «¿Te ayudó esta pausa?»** (Sí · Un poco · No · Ahora no —
  pregunta y respuestas semánticamente alineadas, s112) — **HECHO s116 (v0.60.0,
  B2.2b-2)**: bloque discreto DENTRO del DONE (fuera de Caminos, solo `stage:
  'done'`), slice `routineFeedback:{[id]:{yes,some,no,lastPromptDay}}` — **conteos
  completos** (NO `{done,helped}`: la decisión s116 supera el shape original para
  conservar la señal «Un poco»; `answered`/`helpScore` se DERIVAN, nunca se
  persisten). «Ahora no» no cuenta pero escribe el día; frecuencia 1×/rutina/día;
  guard de teclado del done. SIN sistema de eventos y **SIN consumidor visible**
  (nada de porcentajes). Alimentará la Pausa PACE y el «qué te ayuda» premium
  cuando lleguen.
- **B2.2b-3 — esquema de eventos (solo DISEÑO) HECHA** (s117, 2026-07-21;
  **solo-docs, sin bump**; diseño canónico [`EVENTOS_SCHEMA.md`](./EVENTOS_SCHEMA.md),
  rev.5, APTO). El P0 de escritura única (single-writer) se resolvió con
  **arquitectura por adaptadores**: modelo canónico backend-independiente
  (envelope/tipos/correlación tipada/orden `{occurredAt,id}`/baseline/retención
  120 d/export = **reemplazo total**) + un **adaptador por runtime** (contrato
  EventStore) — Web/PWA con **Web Locks**, **`file://` no emite** (legacy intacto),
  **Android e iOS (Capacitor)** con **SQLite** nativo + Preferences/UserDefaults.
  **NADA implementado** (cero `state-events.jsx`/EventStore/emisores/adaptadores/
  Capacitor/SQLite): la implementación (Fase 1 web → Fase Android/iOS) va **antes
  de stats premium / licencia**.
- **B2.3 — multi-ola, EN CURSO**. Migrar las rutinas legacy al contrato + las
  reescrituras. Decisión s118 (AskUserQuestion): migración **mecánica** en olas de
  5–6 · **reescrituras aparte** en su propia ola editorial · glifos D-4 sin tocar.
  - **OLA 1 — HECHA** (s118, 2026-07-22; v0.61.0; diario
    [session-118](../sessions/session-118-b2-3-migracion-ola-1.md)): 5 rutinas
    **Mueve** gratuitas sin suelo (`chair.dips`, `calves`, `grip.squeeze`,
    `glutes.stealth`, `posture.set`) migradas — `mode` + `instruction.*` + `tempo`/
    `completion` en reps + `restKind:'betweenSets'` + 5 metadatos; keys EN
    `cue`→`instruction.*`; ningún `name` cambió (glifos intactos). Candidato
    `couch.stretch.min` **5→6** aplicado. Cada `min` DENTRO del rango derivado (sin
    drift). Conteo real: **23** legacy antes de OLA 1 (no 22), **18** tras ella.
  - **OLA 2 — HECHA** (s119, 2026-07-22; v0.62.0; diario
    [session-119](../sessions/session-119-layout-runner-y-b2-3-ola-2.md)): 5 rutinas
    **Estira** gratuitas (`wrists`, `shoulders.5`, `shoulder.circles`, `hips.5`,
    `morning.flow`). Clasificación BASE §3: movilidad/estático central → `timed`,
    estiramiento bilateral → `perSide`+`transition`, fuerza → `reps`, flujo →
    `timed`+`rest` de cierre; **gate `ready`** en pasos de suelo/pared/barra (wall
    slides, dead hang, 90/90, Gato-camello). Migración atómica `instruction.*` +
    keys EN `cue`→`instruction.*`; ningún `name` cambió. Cada `min` dentro de rango
    (dev-check «dentro»). Nota: **precedió FASE A** (pulido de layout del runner v1
    — barra fantasma, anclaje del glifo, warning rep-pulse) para que perSide+copy
    variable de Estira naciera sobre layout estable. **18 → 13** legacy tras OLA 2.
  - **OLA 3 — HECHA** (s120, 2026-07-22; v0.63.0; diario
    [session-120](../sessions/session-120-b2-3-ola-3.md)): 5 rutinas **mixtas**
    (Mueve + Estira): `hang.bar`(P), `core.stealth`(P), `back.desk`(free),
    `spine.waves`(P), `hamstrings`(P). Clasificación BASE §3: aguantes isométricos
    + movilidad → `timed`; estiramiento bilateral (Isquio a una pierna) → `perSide`+
    `transition`; fuerza (Scapular squeeze, **Superman**) → `reps`+`tempo`. Novedad:
    **rests entre holds SUAVES** (sin `restKind`, conservan `dur`, patrón
    glutes.stealth; cue vacío de core.stealth → literal «Suelta.» reutilizado) y
    **Superman `reps`+`ready` sobre suelo — 1ª combinación del catálogo**. Copy
    reutilizado de OLA 1/2 para ejercicios compartidos. Puente torácico
    (`spine.waves`): su escalón de regresión queda a la ola editorial. Cada `min`
    dentro de rango. **13 → 8** legacy tras OLA 3.
    - **Acceso — NO se aplicó intercambio (decisión del usuario, s120).** El corte
      proponía `core.stealth` premium→FREE / `back.desk` FREE→premium para elegir la
      rutina Mueve de entrada, justificándolo con «mantener 1 Mueve free + 6
      premium». Esa cifra describía **solo el subconjunto de 7 Mueve todavía
      legacy**, no el catálogo (real: **8 Mueve free / 6 premium**). El usuario
      decidió **no tocar `access` en s120** (core.stealth sigue premium, back.desk
      free); `canAccessRoutine` intacto; sin cambios en IDs/historial/logros. El
      posible cambio de rutina de entrada se evalúa **aparte** como decisión de
      producto. La distribución del catálogo permanece inalterada.
  - **OLA 4 — HECHA (s121, 2026-07-24; v0.64.0; diario
    [session-121](../sessions/session-121-b2-3-ola-4-cierre-mecanico.md)): CIERRA la
    migración MECÁNICA.** Las **2 ÚNICAS** rutinas legacy que quedaban mecánicamente
    tractables sin tocar copy, dosis, estructura, lateralidad ni escalones:
    `core.plank`(P, min 4) y `wall.sit`(P, 2), ambas **Mueve premium**. Clasificación
    BASE §3: aguantes isométricos (Plancha, Hollow hold, Wall sit) → `timed` con
    `care` de rodillas/altura (adaptación **DERIVADA**, NO cambia dosis); Plancha
    lateral «30 s por lado» en `dur:60` → `perSide` `dur:30` POR LADO (2×30 = 60 =
    **dosis legacy conservada**) + `transition:{seconds:10}`; **rests entre holds
    SUAVES** (sin `restKind`, conservan `dur`; cues legacy «Respira.»/«Suave.»
    preservados **verbatim** — no estaban vacíos); **gate `ready`** en el 1er paso de
    suelo (Plancha) / de pared (Wall sit). **Disciplina de dosis (lección s120):**
    wall.sit conserva **60 s** por tanda; el `care` gradúa la altura, NO la dosis.
    Migración atómica `instruction.*` + keys EN `cue`→`instruction.*`; ningún `name`
    cambió. **Acceso INTACTO** (ambas siguen premium; `canAccessRoutine` sin cambios).
    Cada `min` dentro de rango (dev-check «dentro»: core.plank 250 s [4–5], wall.sit
    175 s [2–3]). **8 → 6** legacy tras OLA 4.
  - **MIGRACIÓN MECÁNICA DE B2.3 CERRADA (s121).** Quedan **6 rutinas legacy
    BLOQUEADAS** por reescritura editorial / progresión técnica / revisión fisio.
    **No son deuda mecánica**; no se abrirá una OLA 5 mecánica salvo que una auditoría
    NUEVA demuestre que alguna puede migrarse sin cambiar copy, dosis, estructura,
    lateralidad ni escalones. Bloqueador concreto por rutina:
    - `push.ladder` → editorial: negativas sin nº de reps + Pica sin escalón.
    - `legs.single` → editorial: reescribir (aritmética imposible + 3/4 avanzados).
    - `desk.quick` → editorial: Seated twist (falta 2º lado).
    - `hips.ground` → editorial: Ground transitions (alternativa «con manos»).
    - `ancestral` → editorial: Ground transitions + Rib pull (identidad).
    - `atg.knees` → editorial + **BLOQUEADA por revisión FISIO de Sissy squat** (B4).
    - \+ pendiente heredado: escalón de regresión de Puente torácico (`spine.waves`).

    **La siguiente sesión (s122) NO es migración**: es CLARIDAD UX de la home
    (HOME_REDISENO_PROPUESTA.md). La ola editorial es s123. **OJO tamaño**:
    `ExtraModule.jsx` a 447 ln → trocear los datos de Estira antes de retomar Estira.

### B3 · s107-109 ampliadas (el plan maestro absorbe)

- **s107**: After Pomodoro / **Pausa PACE** — el BreakMenu recomienda UNA
  rutina concreta con razón explicable + «Otra opción» + «Ahora no» (el menú
  actual queda detrás). Scoring v2 de `getSuggestedPath` (señales aprobadas:
  hora +4 · favorito +3 — `paths.favorite` existe y hoy NO se consulta —
  repetido hoy −4 · ayer −2 · duración compatible +3 · premium bloqueado
  −10/teaser). Home contextual: la SuggestedPathCard se transforma
  temporalmente post-foco (no se añade superficie nueva). Mini-Caminos 2-3
  min. Regla: **una sola recomendación principal a la vez** en la home.
- **s108-109**: taxonomía + primera capa por NECESIDAD (Activarme / Soltar
  cuello y hombros / Sin levantarme…) + segunda por zona · tarjetas
  enriquecidas (beneficio + 3-4 chips legibles: SENTADO/SUELO/SUAVE, fuera
  SIT/SHLD/ATG/ANC) · vista previa de rutina («Necesitarás… / Harás…») ·
  jerarquía instructiva en sesión (capas: prepárate → muévete → nota →
  ajusta; alternativa fácil; el temporizador deja de dominar).

### B4 · Piloto visual dos-poses (tras B3, junto a la revisión de glifos pre-venta)

12 ejercicios prioritarios con diagrama inicio/final + flecha + zona +
apoyo (candidatos: flexiones inclinadas, sentadilla a silla, chin tucks,
flexor de cadera, rotación torácica, apertura de pecho, 90/90, muñecas,
wall slides, cuello y trapecios, calf raises, cadena posterior).
**REGLA s84 intacta**: el usuario dibuja/aprueba, se porta literal. Los
glifos 44×44 actuales se conservan como sellos/miniaturas (identificar ≠
enseñar). SVG animado SOLO si el estático valida.

---

## Pospuesto (no abrir hasta su fase)

- **Eventos** (`schemaVersion`, retención 120 días, agregados permanentes):
  **DISEÑO CERRADO en s117** — [`EVENTOS_SCHEMA.md`](./EVENTOS_SCHEMA.md) (rev.5,
  arquitectura por adaptadores; APTO). Falta **IMPLEMENTAR** (Fase 1 web + Fase
  Android/iOS Capacitor): antes de stats premium / licencia.
- **Re-gating de stats** (decisión 3): sesión de licencia.
- ~~**Sidebar Ahora/Hoy/Repetir/Mis pausas**~~ **HECHO en s180/v0.111.0**, y con
  más de lo que este apunte esperaba: «Hoy» y la racha compacta entraron, pero
  también **«Repetir»**, que sí necesitaba los eventos y ya los tenía -- sale de
  la última `session.completed` de `pace.events.v1`. Lo que **NO** entró es «Mis
  pausas», y la tarjeta **nunca sugiere**: solo puede decir CONTINUAR o REPETIR.
- Rituales personales (extensión del builder F7) · objetivo semanal suave
  («3 de 4 días laborables», va a la sesión de gamificación) · check-in
  «¿cómo llegas?» · portadas de rutina (nivel 2) · migrar `lastActiveDay` a
  ISO · sendero cronológico real (necesita eventos).

## No re-verificar (auditado 2026-07-16 contra v0.51.0)

- Los glifos **NO** se rompen en inglés: los 3 consumidores de
  `ExerciseGlyph` pasan siempre el nombre canónico ES (MoveModule.jsx:414,
  CustomBuilder.jsx:93,139). La hipótesis llegó 2 veces y está refutada.
- Los IDs de rutina son estables; los IDs cruzados módulo↔prefijo (swap
  s14) están blindados en CONTENT.md — **no tocar**.
- `getSuggestedPath` dominado por `lastViewed` es deliberado (s78) y el
  onboarding s106 depende de ello; el scoring v2 lo evoluciona en s107.
- Hallazgos completos con evidencia file:line, tabla de duraciones y
  cobertura de glifos: ver la auditoría enlazada arriba.
