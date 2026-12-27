# Auditoría y mejoras (27 dic. 2026)

Copia completa del informe que Ez tiene en https://claude.ai/artifact/MzP1mh1drjjpY59kGUDEm6 (privado: otra cuenta puede no abrirlo).
**Estado: Ez no ha elegido todavía.** Se le preguntó qué maquetar primero: la 1 y la 2 juntas (recomendado), la 4, o nada hasta abrir la venta.
No hay ninguna maqueta empezada ni código tocado. Sigue a `segunda-auditoria-27dic.md`.

**La mejora más importante: que la jornada siga sola.** Hoy, si no contestas a un aviso, PACE se queda esperando y no vuelve a avisar.
Probada la 0.235.0 en el navegador, en móvil (360 px) y en escritorio (1280 px).

## Lo que falla hoy

Jornada de 9:05 a 17:00, con ocho pausas, y PACE detrás de otra ventana (reloj simulado, Chromium):

- A las 9:51 llegó el aviso: «Tu pausa: Empuje sencillo · 2 min. Bloque 1 de 9 hecho. El siguiente, a las 9:56».
- A las 9:56 no empezó nada. A las 11:51 seguía en el bloque 1, sin ningún otro aviso.
- Con «Ahora no» o «Ya la hice por mi cuenta» pasa lo mismo: una hora después, PACE espera a que pulses «Empezar bloque 2».

El código lo hace así a propósito: al acabar la pausa vuelve al foco «sin arrancarlo» (`app/focus/FocusTimer.jsx`). Pero el aviso
(`app/ritmo/ritmo.aviso.js`) promete una hora que no se cumple. En la web, el fin de la pausa suena, pero no manda aviso.

## Mejoras, por orden

| | Mejora | Por qué | Esfuerzo |
|---|---|---|---|
| 1 | **La jornada sigue sola** | Un aviso perdido apaga el resto del día | Medio |
| 2 | **«5 minutos más»** en la pausa | Estar ocupado es el motivo n.º 1 para decir que no | Bajo |
| 3 | **Callar en las reuniones** | Es el segundo motivo, y ya está programado | Bajo; falta el alta de Ez en Google |
| 4 | **«Trabajo en oficina»** | La primera pausa que tocó fueron flexiones contra la mesa | Medio |
| 5 | **«No me pongas esta»** | «Otra» la cambia hoy, pero puede volver otro día | Bajo |

1. **La jornada sigue sola.** Al acabar la pausa empieza el bloque siguiente, la hayas hecho o no. Con dos pausas seguidas sin contestar,
   PACE se para y espera. «Hoy voy por libre» sigue igual. No es el PR #21: no salta nada nuevo, solo se cumple la jornada empezada. En la
   web, PACE tiene que seguir abierto. Sin probar en un Android ni en un iPhone de verdad.
2. **«5 minutos más».** Un botón que alarga el bloque una vez y recoloca el día. LookAway, de pago, deja
   [aplazar 1, 5 o 15 minutos](https://makerstack.co/reviews/lookaway-review/). Ya estaba propuesto en la auditoría anterior.
3. **Callar en las reuniones.** El calendario de Google está hecho y apagado: falta el ID de cliente (`docs/CALENDARIO_ALTAS.md`).
   [LookAway, Pausebar y DeskRest](https://pausebar.app/compare/) ya se callan en las reuniones.
4. **«Trabajo en oficina».** Una pregunta junto al horario: oficina, casa o las dos. En oficina, solo pausas que no llamen la atención, y el
   cuerpo entero cada día, como pidió Ez. «¿Dónde trabajas?» ya está escrita (`onboarding.env.*`), pero al empezar no sale.
5. **«No me pongas esta».** Un toque, y esa rutina no vuelve a la jornada hasta recuperarla en Ajustes. Hoy solo descansa un mes si se cambia
   varias veces y hay PACE completo.

## Qué dice la gente y qué dicen los estudios

- **Muchos avisos se pierden.** 25 personas y 1.599 avisos: el 40 % se aceptó, el 34 % se rechazó y el 26 % ni se contestó. Motivos para
  rechazar: ocupado (41 %) y en una reunión o en clase (19 %). [Universidad de Maryland, 2018](https://terpconnect.umd.edu/%7echoe/download/CHI-2018-Luo-TimeforBreak.pdf)
- **Da apuro que te vean.** Oficinistas temían parecer vagos al dejar la mesa y pedían que los avisos respetaran las reuniones.
  [Rise and Recharge, entrevistas](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8467510/)
- **Una pausa cada hora funciona mejor que cada media.** Cada hora, unos 70 minutos menos sentados por jornada a las 12 semanas; cada 30
  minutos, el cambio no fue claro. Solo 56 personas. [Rise and Recharge, resultados](https://pmc.ncbi.nlm.nih.gov/articles/PMC7764765)
- **Las pausas sientan bien.** Con 19.342 participantes, menos cansancio y mejor ánimo sin rendir menos. Eran paseos de cinco minutos y lo
  contaban ellos mismos: no vale como promesa de PACE. [BMJ, junio de 2026](https://bmjgroup.com/hourly-movement-breaks-feasible-and-effective-for-mitigating-sedentary-harms/)
- **Lo que más molesta es el mal momento.** «Las aparto por reflejo, porque salen cuando no toca», sobre las ventanas emergentes.
  [Hacker News, sobre LookAway](https://hn.svelte.dev/item/48659483)
- **En Wakeout se quejan** de no poder quitar ejercicios, de la suscripción y de un sonido imposible de usar con discreción. Reseñas
  antiguas. [Reseñas](https://justuseapp.com/en/app/1242116567/wakeout-active-breaks/reviews)

**Reddit** no se ha podido leer: no salió ningún hilo suyo en el buscador, solo una web que lo resume sin enlaces y vende su propia app (no
usada). Si Ez pega hilos, se añaden.

## Para la venta

- **Los 14 días de prueba, bien.** En apps de suscripción, las pruebas de 17 a 32 días acaban en pago el 42,5 % de las veces y las de 5 a 9
  días, el 37,4 %. PACE es pago único: solo es una pista. [RevenueCat, 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- **Decir en /premium que las mejoras futuras van incluidas.** A LookAway le reprochan que su licencia parece «una suscripción disfrazada de
  pago único» ([Hacker News](https://hn.svelte.dev/item/48659483)). Aquí ya está decidido (`MONETIZATION.md`), pero la página solo dice «un solo
  pago, para siempre».
- **La mejora 1 pesa más con la venta abierta.** Quien pierda el primer aviso puede pasar sus 14 días casi sin ver pausas.

## Lo que no se propone

Pulido visual, más logros, paseos ni avisos cada 50 minutos: Ez ya los descartó o los dejó aparte. Como este mes no habría funciones nuevas
(Ez, 23 dic.), el orden recomendado es: abrir la venta, luego la 1 y la 2 juntas, y el resto según digan los primeros compradores.
