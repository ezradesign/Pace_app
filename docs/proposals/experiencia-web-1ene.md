# La web de siempre, más fácil de usar (1 ene. 2027)

Rama `claude/experiencia-web`, sobre la 0.235.0. Es una PRUEBA para que Ez la use: sin PR, sin versión nueva y
sin «júntalo». Ez, 1 ene. 2027, 17:08: «pienso que debemos mantener lo que tenemos pero mejorando mucho la
experiencia de usuario».

- Normal: https://claude-experiencia-web.paceweb.pages.dev/?go=inicio
- El día acelerado: la misma con `&prisa=1` (`app/prueba-prisa.js`, no va a main).

## Qué cambia

| | 0.235.0 | Aquí |
|---|---|---|
| Hasta la primera pausa | 6 toques y 45 min | 3 toques, menos de un minuto (40 s de ejercicio) |
| Hacer una pausa y volver al trabajo | 3 o 4 toques | 1 toque |
| No contestar a una pausa | la jornada se para | sigue sola; a los 3 bloques sin un toque, «¿Sigues ahí?» |

1. La jornada sigue sola al acabar la pausa (`FocusTimer.sigue.jsx`). Tras la comida espera.
2. «Hacer la pausa» entra directa al ejercicio; lo que pide y «Ver los pasos» van en la ventana.
3. «5 minutos más» (`state-ritmo.aplazar.jsx`) y el vaso de agua de un toque.
4. El cierre de una pausa de la jornada se va solo a los 15 s (45 s con la tarjeta de PACE completo).
5. Una primera pausa de 40 s al acabar la bienvenida (`PrimeraPausa.jsx`).
6. A los 5 s sin tocar nada con el Foco en marcha se esconde todo menos el paisaje, el aro y la columna tenue.

## Decisiones de Ez que esto cambia (confirmarlas antes de juntar)

- 2A·3A del 14 oct.: al acabar la pausa, el aro esperaba el bloque sin arrancarlo.
- 1C del 27 oct. y 26 nov.: la visita guiada salía sola; aquí queda en Ajustes.
- 3B del 26 nov.: lo demás se atenuaba sin esconderse.
- 4A del 8 nov.: «Ya la hice por mi cuenta» iba junto a «Ahora no», que aquí sale (la × hace lo mismo).

## Antes de un PR

- Quitar `app/prueba-prisa.js` y su `<script>`.
- Adaptar las pruebas que tocan «Ahora no», la ficha previa, la visita al entrar y el aro que esperaba:
  aro-jornada, cierre-sigue, comida-pausa-saltada, ritmo-pausa, ritmo-pausa-entera, ritmo-por-tu-cuenta,
  pausa-la-de-antes, bienvenida-visita y onboarding-semana. Y escribir las de lo nuevo.
- Mirar el aviso del fin de la pausa en las apps (FocusTimer.avisos.jsx): en el fondo no arranca nada.
- Con bloques cortos pegados (15 y 25 min) el siguiente aún pide un toque.
