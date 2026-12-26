# Qué hacer premium en PACE (auditoría del 26 dic. 2026, v0.230.0)

**El reparto actual está bien; lo que falla es que nadie llega a notar lo de pago antes de decidir.** Quien llega nuevo a la web ve candados y un botón de 9,99 €, sin probar nada. Propuesta: dar 14 días de PACE completo, vender una sola idea («PACE aprende tu semana») y dejar lo gratis como está.

Es una propuesta: nada de esto está montado ni decidido. Se probó la app con la tienda encendida de mentira, a 360 px y en ordenador, y se leyó el código.

## Qué falla hoy

1. **Quien llega nuevo compra a ciegas.** La semana de prueba solo es para quien ya usaba PACE (`app/state-paso-v1.js`, `previo: false`). El de por vida no lleva prueba, solo 14 días para devolverlo.
2. **Lo mejor tarda en llegar.** La carta del lunes pide 3 días de «A tu ritmo» en la semana. «Tu hora de Foco» pide 12 Focos en 5 días. El día de la compra solo se nota que se abren rutinas.
3. **La invitación es una lista.** Cuatro líneas de texto, sin enseñar una carta ni una estadística. Y empieza por las rutinas, que es lo más fácil de encontrar gratis en otro sitio.
4. **El único anuncio de la carta sale roto en el ordenador.** «Los lunes, PACE completo te escribe tu semana» se sale de la tarjeta a 1280 y 1366 px, y queda debajo de «Hoy voy por libre» a 1536 y 1920 px. Solo se ve con la tienda encendida.
5. **Dos nombres para lo mismo.** Los candados dicen «Premium» y la venta, «PACE completo».
6. **Dos maneras de pagar juntas.** «Da de pastar a la vaca» seguiría en la barra al abrir la venta.

## Qué es premium y qué no

| Servicio | Hoy | Propuesta |
|---|---|---|
| Foco, agua, logros, Hoy y Semana | Gratis | Gratis: es la costumbre |
| Repartir la jornada de hoy | Gratis | Gratis: es lo que engancha |
| 35 rutinas | Gratis | Gratis: está prometido |
| Carta del lunes y semana que se adapta | De pago | **De pago, y lo primero que se enseña** |
| Pausas que cambian de un día a otro | De pago | De pago, dentro de esa misma idea |
| Mes, año y «Qué te ayuda» | De pago | De pago, lo segundo |
| Tus rutinas | De pago | De pago, lo tercero |
| 18 rutinas más profundas | De pago | De pago, como extra y no como reclamo |
| Avisos en la bandeja de Windows | No existe | De pago cuando exista: el mejor candidato |

Las 18 rutinas no deben ser el reclamo: varias son de respiración intensa o con retención, y la revisión del fisioterapeuta sigue sin empezar. No conviene pasar a pago nada que hoy sea gratis: la página promete lo contrario.

## Antes de abrir la venta

1. **14 días de PACE completo para todos, sin tarjeta.** Con 7, quien empieza un viernes no llega a ver una carta: su primera semana solo tiene un día laborable. Con 14 siempre cabe una semana entera y su lunes. Después, lo gratis sigue igual.
2. **Enseñar la carta.** Una de ejemplo en la invitación y en /premium, marcada como ejemplo.
3. **Una frase en vez de la lista:** «PACE aprende tu semana y la ajusta cada lunes». Lo demás, debajo.
4. **Al acabar la prueba, un resumen con lo suyo:** las pausas hechas, lo que le ayudó y lo que cambió. Es el momento de pedir los 9,99 €.
5. **Arreglar la línea de los lunes, usar un solo nombre y quitar la vaca** el día que se abra.
6. **Lo legal.** El gestor propone ponerlo tras la primera venta; `docs/launch/legal-web.md` dice que nombre y dirección van antes de cobrar. Hay que aclararlo con él antes de encender nada.

## Lo que puede esperar

- **Windows en la bandeja.** Es la carencia más grande: en la web, PACE solo avisa si está abierta. Es también lo que otros cobran.
- **Planes por objetivo** (cuello y hombros, espalda, soltar el día), con las rutinas que ya hay y tras la revisión del fisioterapeuta.
- **Calendario de Gmail y Outlook**, ya decidido para después del lanzamiento.

## Precio

Los 9,99 € valen como lanzamiento: hoy es solo web y sin reseñas. Con Windows, 19,99 € tendría sentido.

| App | Qué cobra | De por vida |
|---|---|---|
| LookAway, avisos de pausa en Mac | Pausas que respetan reuniones, estadísticas | 19 a 29 $ en su web, 49,99 $ en la App Store |
| Flow, pomodoro | Sincronizar, bloquear apps, rachas | 39,99 $ |
| Wakeout, pausas con ejercicio | Casi todo | No se ve; 59,99 $ al año |
| Stretchly, avisos de pausa | Nada: es libre | Gratis |

**Hace falta gente, no solo funciones.** En apps gratis con parte de pago, paga cerca del 2 % de quien descarga (mediana de RevenueCat). Son apps de suscripción, así que es solo una referencia: 100 ventas pedirían unas 5.000 personas.

## Fuentes (26 dic. 2026)

- [LookAway, análisis](https://makerstack.co/reviews/lookaway-review/) y [App Store](https://apps.apple.com/US/app/id6747192301)
- [Flow](https://apps.apple.com/app/flow-focus-pomodoro-timer/id1423210932) y [Wakeout](https://apps.apple.com/us/app/wakeout-1-min-moves-anywhere/id1242116567), App Store
- [Stretchly](https://github.com/hovancik/stretchly)
- [RevenueCat, State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps/)

## Lo que eligió Ez

- 26 dic., 21:03: «Sí, con maqueta antes» a los 14 días de prueba. Las maquetas (empezar, invitación, final y la línea de los lunes) están en los archivos del proyecto, en `prueba-14-dias-26dic/`. Eligió «A en las dos» (21:23). Cómo montarlo, en `docs/proposals/prueba-14-dias-26dic/LEEME.md`.
