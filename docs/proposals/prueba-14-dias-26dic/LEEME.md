# Los 14 días de prueba (26 dic. 2026)

**Ez eligió el 26 dic.: sí a los 14 días («con maqueta antes») y, vista la maqueta, «A en las dos».** El porqué, en
`docs/audits/que-hacer-premium-26dic.md`. **Montado en la 0.231.0** (rama `claude/prueba-14-dias`); lo de abajo es lo que se pidió.

Las maquetas se vuelven a sacar así (la app de verdad con las hojas cambiadas; salen en `/tmp/m/`):
`python3 -m http.server 8130` en la raíz del repo y, en otra terminal, `node docs/proposals/prueba-14-dias-26dic/maqueta.js`.
Los textos y el diseño exactos están en `maqueta.js` (`HOJAS` y `TARJ`; las elegidas son `invita-A`, `fin`, `fin-poco` y `TARJ.A`).

## Lo elegido

- **Empezar (A):** los 14 días empiezan solos tras la primera pausa entera. Tarjeta «Tienes PACE completo 14 días», con «Entendido» y «Ver qué incluye».
- **Invitación (A):** «PACE aprende tu semana», la carta de ejemplo (y dice que lo es), una línea con lo demás y los dos botones.
- **Final:** resumen con lo suyo, «Comprar, 9,99 €» y «Seguir gratis»; con pocas pausas, la versión corta. Sin objeción de Ez.
- **Línea de los lunes:** bajo «Jornada entera», a la izquierda. Hoy se sale de la tarjeta a 1280 y 1366 px y se pisa con «Hoy voy por libre» a 1536 y 1920. Sin objeción de Ez.

## Cómo montarlo (leído en el código, sin probar)

1. `app/state-paso-v1.js`: `PACE_PASO_V1_DIAS` a 14, y **el mismo 7 está escrito a mano en `app/state-core.sanea.js`**. Quien llega nuevo
   en la web: `pasoV1 = { at, previo: false, prueba: 'espera' }`. Mientras espera, todo abierto; al empezar, `at` = ahora y `hasta` = ahora + 14 días.
   Un `{ previo: false }` sin `prueba` sigue sin prueba (así siembran las pruebas de hoy). En las apps, no: allí la prueba es la de la tienda.
2. `pacePruebaV1Vigente`, `pacePruebaV1Hasta` y `pacePasoV1Acabada` piden hoy `previo`: que miren `hasta`. `pacePasoV1Conservar`, también con una
   prueba empezada de alguien nuevo, para que importar una copia no la alargue.
3. `app/ui/PremiumTrasPausa.jsx` empieza la prueba y lo dice a la vez. «Ver qué incluye» abre la invitación nueva.
4. `app/ui/PremiumInvitacion.jsx` tiene 447 líneas (tope, 500): la carta, en un archivo nuevo, y en `PACE.html` antes que él.
5. `app/ui/PremiumFinPrueba.jsx`: el resumen sale del registro (`paceEventsSnapshot`, tras `paceEventsInitialize`), de `statsAyuda` y de
   `ritmoAprendidoLista`; lo que no llegue a su umbral no se pinta. Quien ya usaba PACE conserva sus rutinas: una frase, para que quepa a 360 px.
6. La línea de los lunes: sacar `RitmoLunes` de `RitmoSobre` y ponerla bajo el título en `RitmoEscritorio` (`app/ritmo/RitmoPanel.jsx`).
7. Un solo nombre: `premium.seal` y `lib.premium` pasan de «Premium» a «PACE completo». Mirar que quepa en «Tus rutinas» de la biblioteca.
8. `paceApoyoVisible()` (`app/support/SupportModule.jsx`): sin «Da de pastar a la vaca» cuando la tienda de la web vende.
9. Textos de «semana de prueba» y «siete días» en `app/i18n/strings/premium.js`, es y en; `i18nClaves` en `scripts/verify.integridad.js`.
10. Pruebas que cambian: `paso-v1`, `paso-v1-tope`, `fin-prueba`, `compra-tienda`, `lunes`, `caza-v1-compra`, `premium-codigo`, `premium-abierto` y
    `ajustes-prueba-comprar`. La de los lunes mide que la línea esté en la tarjeta y aun así pasaba: que mida también el texto (`scrollWidth`).

Versión: la 0.231.0. Quedan fuera, sin decidir: la carta de ejemplo en /premium y decir allí que hay 14 días de prueba.
