# Roadmap

> **Manda en el ORDEN de trabajo** (sección «Camino a v1.0»). El presente, en [`STATE.md`](./STATE.md); las
> decisiones de producto, en [`DECISIONES_PRODUCTO.md`](./docs/product/DECISIONES_PRODUCTO.md). Lo ya hecho, las fases
> y los «puntos N del ROADMAP» que citan las pruebas están en
> [`docs/archive/ROADMAP_HASTA_22DIC.md`](./docs/archive/ROADMAP_HASTA_22DIC.md): solo se abre si hace falta.

## 🧭 Camino a v1.0

### La dirección desde el 22 dic. 2026 (Ez): escritorio y web

Ez ve más sentido en el escritorio que en Android y en iPhone, y quiere la web tan útil y atractiva que se pueda vender.

- **La web**: muy atractiva y útil. Es donde se descubre, se prueba y se compra.
- **El escritorio**: un icono en la bandeja que solo avisa cuando hace falta. Al pulsarlo sale un panel pequeño, como el de
  una extensión del navegador (el formato, no una extensión), y desde él se abren las estadísticas y lo demás si se quiere.
  El diseño, en la rama `feat/desktop` (`docs/desktop/`).
- **Aparte por ahora (Ez, 23 dic.: «no me convence»), los avisos que saltan solos** (PR #21): un motor para la web y el escritorio, probado antes en la web.
- **Android e iPhone**: qué se hace con ellos está por decidir. Lo de abajo es el plan anterior, con las
  tres tiendas a la vez, y vale en lo que no choque con esto.

### Lo que queda hasta v1.0 (24 nov. 2026, `main` en la 0.220.0)

**La dirección.** v1.0 es la primera versión de pago, a la vez en la web, en Android y en iPhone: 2,99 € al mes con siete días
de prueba o 19,99 € de por vida, sin cuentas y con los datos en el aparato. Lo ya hecho sigue abierto para quien lo usaba. Antes
de v1 solo entra lo que hace falta para lanzar y que PACE sea útil el primer día; lo demás llega después como actualizaciones.
**El código ya no marca la fecha:** la marcan los testers (12 personas, 14 días seguidos) y las altas de Ez para cobrar. Desde
que la prueba cerrada empiece a contar, v1 puede salir en unas tres semanas.

El tramo 1 está hecho. Lo que queda es de Ez (las altas y los testers) y, al final, el día de v1.

| Tramo | Paso | Quién | Estado (23 nov.) |
|---|---|---|---|
| **1 · Cerrar la versión de prueba** | La 0.198.0, lo contestado (aro, V1 B, V2 B, D-10 B, D-8 A), la cola de las auditorías «antes de v1» (valoración, aviso de fin de pausa, nota del fin de la semana de prueba, `robots.txt`, `sitemap.xml` y el título, el tope de la red, los cambios de lado), las dos pasadas de Fable y la sexta | Claude | **Hecho**, de la 0.198.0 a la 0.212.0 (11-19 nov.) |
| | `guardar()` de una pieza en el cobro mensual (`claude/guardar-atomico-166e3f`) | Claude | **Juntado** en la rama de la 0.218.0 (D7 A de Ez, 23 nov.) |
| | El pulido de antes de publicar (auditoría del 23 nov.: 1A a 10A) | Claude | **Juntado**: 0.218.0, y la auditoría a fondo del 24 nov. en la 0.219.0 y la 0.219.1, y la experiencia en la 0.220.0 |
| | La revisión de un fisioterapeuta que `CONTENT.md` pide antes de v1 (Fondos en silla y los ejercicios aparcados) | Ez | Sin empezar |
| **2 · La prueba con testers** | Subir la versión de prueba a la prueba cerrada de Play y a TestFlight. Tienen la 0.205.0 (en revisión desde el 15 nov.); la siguiente, la 0.220.0 o la que lleve las V (lo elige Ez), con las notas de la 0.218.0 (T A de Ez, 23 nov.) | Ez, con el archivo que le prepara Claude | Espera a Ez |
| | Reunir 12 testers durante 14 días seguidos (hay 5 o 6) y pedir el acceso a producción | Ez | La cuenta no ha empezado |
| **3 · Cobrar: las altas de Ez** | Perfil de pagos de Play → la compra de Android, restaurar y los códigos de los testers | Ez el alta | **El código está** (0.211.0, apagado hasta el alta); falta el alta y probarlo con un tester con licencia |
| | Acuerdo de apps de pago de Apple → la compra de Apple, «Restaurar compras», la ficha y la revisión | Ez el alta | **El código está** (0.211.0, apagado hasta el alta); falta el alta y una cuenta de prueba en TestFlight |
| | Los datos de Ez (nombre, NIF y un contacto), la revisión de un profesional y el alta en Resend → lo legal de /premium, `/desistir` y «Escríbenos» en la app (9A); con eso se puede encender la venta de por vida en la web antes de v1 | Ez | Borradores en `main` (0.189.0) |
| | Altas en Google y Microsoft → el llavero del calendario | Ez | Espera las altas. **Decidido (Ez, 16 nov.): v1 sale con el calendario de la web «en pruebas»**, sin esperar a que Google verifique la app |
| **4 · El día de v1.0** | Apagar `PREMIUM_ABIERTO_HASTA_V1`, quitar «Da de pastar a la vaca» de la web y probar comprar, restaurar y cancelar en las tres tiendas | Claude y Ez | Al final |

### Marco de decisión (Ez, 5 de octubre de 2026 · s200)

- **Pace se quiere vender pronto.** v1.0 sigue siendo la primera versión PAGADA: que se pueda
  comprar, en la web, en Android y, desde el 22 oct. de 2026, también en iPhone (TestFlight en cuanto
  haya cuenta de Apple; la App Store el mismo día que Android; `DECISIONES_PRODUCTO.md`, «El iPhone
  entra en v1»).
- **Android entra en v1**, y la prueba cerrada de Play Console se abre **cuanto antes**, con la app
  tal como esté: el plazo de Google corre mientras se trabaja en lo demás.
- **El producto ha girado al método guiado día a día («A tu ritmo»).** Por eso **Travesías (antigua
  Fase 7) y la reescritura de Caminos (antigua Fase 6) SALEN de v1.** Los 7 Caminos se quedan como
  están y, desde v0.139.0, ocultos hasta después de v1 (`SHOW_CAMINOS` en `app/flags.js`): no se
  borró nada y un Camino ya empezado se puede terminar.
- **Quitar los Caminos de la home**: el 5 oct. quedó para una maqueta; se hizo al ocultarlos
  (v0.139.0).
- **Sin fecha**, pero con la regla nueva de abajo: el alcance ya no puede crecer.

### El reparto gratis / pago (Ez, s200)

| Gratis | De pago — 2,99 € al mes con 7 días gratis, o 19,99 € de por vida (Ez, 15 oct. 2026) |
|---|---|
| Pomodoro completo | «A tu ritmo» **a lo largo de la semana**: variación por día, aprende de «¿te ayudó?», lecturas A y C de s194 |
| «A tu ritmo» **del día** | Las **18 rutinas premium** |
| Las **35 rutinas gratuitas** | El **constructor** de rutinas propias |
| Hidrátate | Stats de **mes y año** y «qué te ayuda» |
| Logros y Stats **«Hoy»** y **«Semana»** | |

**Afinado el 8 de octubre de 2026** (opción B de `docs/proposals/premium-pace-completo.html`): las
estadísticas de la semana quedan gratis, porque la barra lateral ya enseña la semana a todos y «el
premium cierra la interpretación, nunca tus datos». Lo de pago se llama **PACE completo**. Lo
cerrado lleva un candado de línea fina y, al tocarlo, una invitación; nada propone algo cerrado.

Se afina **al final de la prueba cerrada de Android**, preguntando a los testers «¿qué echarías de
menos?».

### Reglas del plan

- **NINGUNA FASE ENTRA EN v1 SIN SACAR OTRA** (s200). Si algo nuevo tiene que estar en v1, se dice
  qué sale a cambio.
- **Un solo frente por sesión.** Se cierra con verificación y documentación antes de abrir otro.
- **Auditoría antes de código** en cualquier subsistema con reglas propias: leer su fila en
  [`DECISIONES_TECNICAS_VIGENTES.md`](./docs/product/DECISIONES_TECNICAS_VIGENTES.md).
- **Web y Capacitor son los objetivos canónicos** (s134). El standalone es **export bajo demanda**.
- **local-first ≠ cero servicios**: infraestructura de compra y licencias sí; backend de producto y
  tracking no. Excepción decidida en s192: estadísticas **anónimas y con permiso explícito**
  (apagadas por defecto, totales semanales), junto al servidor de licencias — exige tocar
  `privacy.html` y el gate del `verify` que prohíbe canales de salida en `app/events/`.

### Fuera de v1 (explícito)

**El calendario total en la web con PACE cerrado** (Ez, 18 oct. 2026; el llavero sí entra) ·
**Travesías** (antigua Fase 7) · **reescritura de Caminos** (antigua Fase 6; los 7 actuales se quedan
como están, ocultos desde v0.139.0) · **Fase 8 Descubrimiento** (onboarding contextual, filtros, reorganización de
bibliotecas) · **Viajes de respiración y CTB** (la voz sí está dentro desde s175) ·
**extensión de Chrome** · **Vite/ESM** (Etapa B del build) · Path Builder público · Modo Retiro ·
temporadas · versión para empresas · Wrapped. El iPhone salió de esta lista el 22 oct. de 2026: entra en
v1 (`DECISIONES_PRODUCTO.md`, «El iPhone entra en v1»).

**Quitar los Caminos de la home**: hecho en v0.139.0, al ocultarlos hasta después de v1.

## 🌱 Medio plazo — tras el bloque

### CTB · Respiración en Trance Consciente (premium) · fuera de v1
Sesiones largas (20-45 min): música ambiental sin voz, respiración
guiada prolongada, retenciones conscientes, timer silencioso con hitos
visuales. 4-6 sesiones cuando llegue: ya no van en el lanzamiento, porque
CTB salió de v1 en s200 («Fuera de v1», arriba). Entregable mínimo
antes de código: guion de 1 sesión + pista musical + mockup inmersivo.
(F4/s90 dejó la precursora `breathe.rounds.long` 5×35 en el catálogo;
converge con el modo "Retiro".)

### Retos semanales (opcional)
Reto que aparece el lunes (ej: "3 sesiones de Respira"). Sin penalización.
Al completarlo, sello de colección. Sin presión.

### Notificaciones inteligentes (opt-in)
El state ya conserva `reminders: []`. Reintroducir UI como modal opt-in:
hidratación, pausa activa tras X horas, sugerencia contextual. Nunca por
defecto, sin spam.

### Feedback literario en Ritmos
Texto breve al cerrar semana/mes que contextualiza sin juzgar
("semana de foco profundo, menos movilidad — mañana suave"). Literario,
no numérico.

### Extensión Chrome
Popup 340×480 (resumen + acciones rápidas) + nueva pestaña (newtab
pantalla completa). Manifest V3, permisos mínimos (`storage`, `alarms`),
persistencia vía `chrome.storage`.

---

## 🌲 Largo plazo — v1.0+

### Modo "Retiro"
Sesión larga combinando respiración + movilidad con música opcional.
Cercano a CTB — podrían converger en una sección "sesiones largas".

---

## 💭 Ideas sueltas (explorar / descartar)

- Reloj de escritorio (Electron ligero).
- ~~Exportar `.ics` del plan del día~~: hecho en v0.140.0, dentro de «Al calendario».
- Plugin Notion / Obsidian ("espacio de respiración" entre bloques).

---

## 🚫 Fuera de alcance (nunca)

- Gamificación agresiva (rachas rojas, push abrumador).
- Emojis en la UI.
- Tracking / analytics sin opt-in explícito.
- Publicidad o monetización intrusiva.
- Cobrar sin avisar o poner difícil cancelar: la app avisa dos días antes de que acabe la prueba y se
  cancela en dos toques (Ez, 15 oct. 2026). La suscripción mensual salió de esta lista ese día, cuando
  Ez eligió 2,99 € al mes con 7 días gratis junto a los 19,99 € de por vida (Fase 6).
- Consejos médicos sin disclaimer en técnicas de riesgo.
- Copia literal de listas de rutinas de terceros.
- Biometría / wearables (decisión s21 — no encaja con el tono artesanal).
- Muro de pago a mitad de una sesión (el candado vive en la puerta, nunca dentro).
- Modo oscuro OLED #000 — los negros de PACE son cálidos.
- IA generativa como feature visible.
- Backend de cuentas (infra de compra/licencias externa sí; cuentas no).
