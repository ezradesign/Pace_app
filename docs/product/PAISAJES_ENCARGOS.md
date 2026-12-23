# Paisajes por dibujar: doce encargos

**Hechos los doce (23 dic. 2026).** Los generó Ez con Codex, los aprobó y están puestos (PR #23, dentro del #22). Lo de abajo queda
por si hace falta otro.

22 dic. 2026. Ez quiere más paisajes como los de la home, «para darle empaque y variedad». Los genera Ez en GPT Image, como
las láminas y los glifos. **Empieza por los tres primeros**: si el estilo casa, siguen los demás.

1. Un chat nuevo por dibujo, con `docs/product/paisajes-referencia.png` adjunta: marca el trazo.
2. Pega el texto tal cual y pide el tamaño más grande en horizontal (16:9).
3. Guarda el PNG con el nombre que pone y dáselo a Claude, que lo enseña puesto antes de publicar nada.

Vale si el centro queda despejado (ahí va el reloj), el cielo está en blanco y no hay sol, luna, camino ni personas. El color
del papel da igual: se quita.

**Al llegar un dibujo (Claude):** pasarlo a tinta como hace `scripts/ingest-paisaje.py` (sin la parte de borrar bolas y sendero, que
es de los Caminos) a `app/paisaje/assets/<nombre>.webp`; su `--lam-*` y su `--escena` en `relieve.css.jsx`; su nombre en
`PACE_ESCENAS` (`paisaje.js`), o en `PACE_ESTACIONES` si es de estación; y su fila en el PRECACHE de `sw.js`, con el censo de `scripts/verify.integridad.js`. El turno por
estación ya está programado: el dibujo se turna con los de día en sus tres meses. Los PNG originales no entran en el repositorio.

## Los tres primeros

### 1. La vaca en el prado · `prado-vaca.png`

Para: mañana, a turnos con los cipreses y el junco. Es el logo hecho paisaje.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: a calm mountain meadow in the morning. At the far right a single cow grazes with its head down, seen from the side, among tall grass and wildflowers. At the far left a broad old oak stands beside a low dry-stone wall. Soft rolling hills far behind.
```

### 2. La nevada · `invierno.png`

Para: diciembre, enero y febrero.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: a quiet snowy valley in winter. At the far left three fir trees carry heavy snow in front of a steep mountain. At the far right a small stone hut with a snow-covered roof, a neat stack of firewood against its wall and thin smoke from the chimney. Snow is left as white paper, with only a few fine contour lines. No falling snowflakes.
```

### 3. El pueblo dormido · `pueblo-noche.png`

Para: noche, a turnos con el farol.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: a sleeping hillside village. At the far left a cluster of old stone houses with tiled roofs climbs a hill around a small bell tower, a few windows left bright and empty. At the far right a large olive tree with a wooden bench under it. Low hills far behind.
```

## El resto de la home

### 4. El trigal · `trigal.png`

Para: mediodía, a turnos con las chumberas.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: open countryside at midday. At the far left tall ripe wheat with a few poppies in the foreground. At the far right a round stone windmill with four still sails on a gentle rise, with two holm oaks beside it. Flat plains far behind.
```

### 5. El viñedo · `vinedo.png`

Para: tarde, a turnos con el banco y la tetera.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: a vineyard in the late afternoon. At the far left rows of low vines with bunches of grapes in the foreground. At the far right an old farmhouse with a stone pine beside it and a wicker basket by the wall. Soft hills far behind.
```

### 6. El lago · `lago.png`

Para: fin de semana, a turnos con la cabaña.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: a still mountain lake. At the far left pine trees and boulders on the shore. At the far right a small wooden rowing boat tied to a short plank jetty, with reeds around it. The water is white paper with a few fine horizontal ripples. Distant mountains, low on the horizon.
```

### 7. La costa · `costa.png`

Para: junio, julio y agosto.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: a quiet rocky coast in summer. At the far left a wind-bent pine on a low cliff with agaves at its foot. At the far right a small whitewashed lighthouse on a headland. Calm sea drawn with a few fine horizontal lines, and one tiny sailboat on the horizon.
```

### 8. Los almendros · `primavera.png`

Para: marzo, abril y mayo.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: early spring. At the far left an almond tree in full blossom, with a few petals on the grass below. At the far right three small wooden beehives among daisies and lavender. Gentle terraced hills far behind.
```

### 9. El castañar · `otono.png`

Para: septiembre, octubre y noviembre.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: a chestnut wood in autumn. At the far left a thick old chestnut tree with half its leaves gone and leaves scattered on the ground. At the far right a mossy fallen log with mushrooms, ferns and a few open chestnut husks. Misty low hills far behind.
```

## Las bibliotecas

### 10. El puente · `puente.png`

Para: cabecera de Mueve, hoy con la cabaña.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: a mountain stream. At the far right an old single-arch stone bridge crosses the water between large boulders. At the far left rough natural stone steps climb beside a slender birch. High peaks far behind on the left.
```

### 11. El sauce · `sauce.png`

Para: cabecera de Estira, hoy con la tetera.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: a gentle riverbank. At the far right a large weeping willow, its long branches swaying softly to one side over the water. At the far left tall grasses all leaning the same way in the breeze, with two smooth stones. Faint low hills far behind.
```

### 12. La fuente · `fuente.png`

Para: Hidrátate, hoy sin paisaje.

```
Wide landscape illustration, 16:9. Fine-line pen-and-ink engraving in exactly the same style as the attached reference: thin hatching, light and airy, dark ink on plain white, no colour, no grey wash. The ground fades out softly into white at the bottom edge and the sky is completely empty white. The main subjects sit at the far left and the far right; the middle third stays low and quiet, with only small distant detail, because a large round clock will cover it. No sun, no moon, no path, no people, no text, no border. Scene: a village spring. At the far right an old stone fountain with a single spout pouring a thin stream into a round basin, a clay water jug standing beside it. At the far left ferns and a small fig tree growing from a mossy wall. Quiet low hills far behind.
```
