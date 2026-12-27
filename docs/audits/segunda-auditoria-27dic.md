# Segunda auditoría y qué piden los usuarios (26 y 27 dic. 2026)

La primera parte es `que-hacer-premium-26dic.md`. Aquí, solo lo que no está en otro sitio.

## Qué piden los usuarios

Sin Reddit, que está bloqueado para Claude. Leído en Hacker News, reseñas, las peticiones de Stretchly y las webs de otras apps.

- **Que no les corte a mitad de algo**, lo más repetido ([2026](https://news.ycombinator.com/item?id=48659483), [2025](https://news.ycombinator.com/item?id=43111409)). PACE espera al final del bloque, pero no ofrece «5 minutos más».
- **Que no salte en una reunión** ([2025](https://news.ycombinator.com/item?id=43111409), [2023](https://news.ycombinator.com/item?id=37927174)). [LookAway](https://lookaway.com/blog/2025/04/07/how-i-made-break-reminders-less-annoying/) cuenta que por avisos así hubo quien la desinstaló; [micro.breaks](https://github.com/tangigz/micro.breaks.app/pull/19) añadió Google Calendar en octubre para eso.
- **Quitar ejercicios que no quieren, y nada de suscripción** ([Wakeout](https://justuseapp.com/en/app/1242116567/wakeout-active-breaks/reviews)). El pago único es la mejor baza de PACE.
- **Ver cuánto falta para la próxima pausa** ([Stretchly](https://github.com/hovancik/stretchly/issues/1821)). PACE lo enseña, solo con la web abierta.
- **Precios de pago único** ([comparativa de Desk Gym](https://deskgym.app/blog/best-stretch-reminder-apps/)): Desk Gym, 25 $; LookAway, 19 $.

## Qué funciona, comprobado en la 0.233.0

Una sesión entera de Estira y otra de Mueve, preparar una jornada, el archivo del calendario y abrir sin conexión. axe no encontró fallos en siete pantallas, en claro
y en oscuro. Con una red floja simulada, la portada se ve en medio segundo y todo acaba de cargar en 6,5.

## Propuesto a Ez, sin decidir

1. **«5 minutos más»** y **«No me pongas esta rutina»**, los dos gratis, con las primeras ventas.
2. **La carta del lunes**, antes de vender: a quien lo hace todo le dice «no ha habido nada que cambiar», y es lo que más debería convencer en la prueba. También, una línea durante la prueba: «Te faltan 2 días para tu primera carta».
3. **Windows con icono en la bandeja**, como PACE completo.
4. **`/beta`** sigue con el diseño de noviembre.
5. **Planes por objetivo** (cuello, espalda, soltar el día), después de la revisión de un fisioterapeuta.
