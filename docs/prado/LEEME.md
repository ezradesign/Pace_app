# «El prado»: prototipo (1 ene. 2027)

Dirección A del informe «El rumbo de PACE» (https://claude.ai/artifact/CoYmZ2yFASh7x9Jjn7fQ6n). Ez, 1 ene. 2027: «podemos probarlo,
si realmente lo de la vaca te convence». Es una prueba: **no se junta en main** y la app no cambia.

- **Dónde**: rama `claude/prado-prueba`, página `/prado/`. Deprisa, para ver el ciclo entero: `/prado/?prisa=60`.
- **Qué hace**: una franja que flota sobre las demás ventanas. La vaca se come la hierba en 45 minutos, levanta la cabeza 5 y se va al
  prado siguiente. Al levantarte (3 minutos sin tocar el ordenador, o la pausa con voz) vuelves a un paisaje nuevo y a una amapola más.
- **Qué no hace, a propósito**: avisos, sonidos sin pedirlos, rachas, castigos, ajustes.
- **Qué guarda**: `pace.prado.v1`, solo en ese navegador. No toca `pace.state.v2`.

| Archivo | Qué es |
|---|---|
| `prado/prado.js` | Pinta: paisaje, hierba, vaca |
| `prado/jornada.js` | Cuenta el rato y decide la fase |
| `prado/escritorio.js` | La franja, el permiso, la voz y la página |
| `docs/prado/vaca.py` | Corta la vaca de `prado-vaca.webp` en piezas (el dibujo trae cinco patas; aquí usa cuatro) |
| `docs/prado/voz.py` | Los textos de las cuatro pausas y cómo se graban (voz provisional, Kokoro, Apache 2.0) |

## Cuándo seguir y cuándo parar

1. Ez la usa unos días de trabajo. ¿Sigue puesta al tercero? ¿Se levanta más sin que le canse?
2. Diez personas, cinco días laborables. Sigue si al quinto día la tienen puesta cinco o más, se levantan tres o más veces al día y
   tres o más la comprarían. «Copiar», al pie de la página, da los datos de cada una.

## Límites del prototipo

- Edge y Chrome de ordenador, con la pestaña abierta. De verdad iría como app de escritorio, sin el marco del navegador.
- Leer o escuchar una llamada tres minutos sin tocar nada cuenta como levantarse.
