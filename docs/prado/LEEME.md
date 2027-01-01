# Prototipos de la franja del escritorio (1 ene. 2027)

**El bueno es el segundo, «El sol» (`/prado/sol/`).** El primero, la vaca, queda para comparar.

## 2. «El sol»

Ez, al ver la vaca: «no está mal pero sigue pensando, creo que le falta mucho del corazón de PACE, quizás la vaca sea demasiado». El
aro de PACE siempre fue un sol: aquí cruza el paisaje de la hora en 45 minutos, y cuando toca parar se acerca, trae la pausa dentro
(figura, gota o loto) y respira a 5·5. La pausa empieza sin tocar nada; con un toque, la guía la voz. A los 5 minutos el día sigue.

- Va por el reloj: no mira si estás delante (decisión 3 de docs/desktop/PRODUCT.md, rama feat/desktop) y no pide permisos.
- Todo lo que se ve es de la app. La vaca queda al fondo, pequeña, como firma.
- `prado/sol/sol.js` pinta y lleva el día; `prado/sol/franja.js` es la ventana, la voz y la página. Usa `prado/prado.js`.
- **El valle** (14:44, Ez: «para eso habría que hacer paisajes acordes»): un solo lugar de 12.600 puntos de ancho, montado con piezas de los
  19 paisajes por `docs/prado/valle.py`. El día sale de la señal del camino y llega al pueblo de noche, y cada pausa tiene su sitio. El
  sol pasa por detrás de los montes. Siete sitios, unas seis horas; luego vuelve a empezar. Lo que faltaría dibujar: `ENCARGOS_VALLE.md`.
- Guarda `pace.sol.v1`, solo en ese navegador.
- Las mismas condiciones para seguir o parar que abajo.

## 1. «El prado»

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

## El paseo y los tres formatos (1 ene., tarde)

Ez, 15:01, al ver el valle: «nada, sigue investigando, aun no has encontrado el formato adecuado para PACE». Las tres pruebas anteriores
eran la misma: una ventanita que flota y se mira. Se cambia la pregunta: no cómo avisar mejor, sino qué pausa apetece.

- `prado/paseo/`: **«La higuera»**, una pausa contada de cuatro minutos. Cada dibujo del valle pide su movimiento: la higuera, alcanzar; el
  molino, círculos; el sauce, inclinarse; los cipreses, puntillas; la fuente, agua; el loto, respirar a cinco y cinco. Manda el audio; el
  dibujo lo sigue. Guion, voz provisional y ambiente: `docs/prado/paseo.py` (deja `la-higuera.mp3` y sus tiempos en `la-higuera.json`).
- `prado/formatos/`: la hoja que compara el paseo con el almanaque (una hoja al día) y el calendario (PACE sin pantalla). Los dos son dibujos.
- Por qué: las apps de respirar se quedan en un 0 % de uso a los 15 días (Baumel, JMIR 2019); en un ensayo con 16 personas, una charla con los
  movimientos dentro se siguió mucho más que un recordatorio (0,68 frente a 0,07; CHI 2026, arXiv 2602.16323); y dos minutos diarios con una
  goma elástica redujeron el dolor de cuello y hombros igual que doce (198 oficinistas, 10 semanas; Andersen 2011). Ninguno prueba el paseo.

## La cita del calendario (1 ene., 15:40)

Ez: «Lo que más me encaja de estas ideas es el calendario pero sigue investigando». `prado/cita/` pone una sola cita que se repite de lunes a
viernes; `prado/ahora/` es el enlace de dentro, siempre el mismo, y abre una pausa distinta cada día (`paseo.js`, `SEMANA`).

- **Sin permisos ni altas**: Google, con un enlace que rellena la cita (`recur` y `crm` no están en la ayuda oficial de Google: los documenta
  la comunidad); Outlook y Apple, con un `.ics`. PACE no lee el calendario, así que no esquiva reuniones: la cita se mueve a mano.
- **Lo que ya había** (`app/ritmo/ritmo.calendario.*`) escribe el día entero y esquiva reuniones, pero pide permiso, necesita las altas de Ez y el
  Outlook de empresa lo bloquea. Las dos cosas pueden convivir: la cita para empezar, lo otro para quien quiera más.
- Por qué: una hora fija hace que se cumpla más (49 % frente a 26 %) pero se disfrute menos (Tonietto y Malkoc 2016): de ahí «sin prisa». En
  200 sanitarias, con compañeras hacían 2,2 sesiones por semana y solas en casa, 1,0 (Jakobsen 2015): de ahí poder invitar.

## 6. El calendario de ventanas (`/prado/calendario/`), 1 ene., tarde

Ez, tras la cita: «Pues entonces sigue investigando hasta que encontremos el producto perfecto». Junta los tres formatos: el
calendario (una ventana al día), el almanaque (cada día algo nuevo) y el paseo (la voz cuenta el sitio, y el sitio pide el gesto).

- **Cómo va:** veinte ventanas en el valle, cuatro semanas de lunes a viernes. Se abre una al día y dura unos dos minutos. No va
  por fechas: la siguiente espera, así que no hay huecos ni rachas. Al acabar, ese trozo del valle se enciende.
- **Grabadas:** las cinco primeras (`prado/paseo/v1` a `v5`), con `docs/prado/semana.py`. Faltan quince.
- **Para probar:** `?libre=1` deja abrirlas seguidas (se queda guardado); `?en=12` enseña el valle con doce hechas, sin guardar.
- **Las tiras:** `docs/prado/calendario.py` las saca de `valle.py`.
- **En el calendario de verdad:** `/prado/cita/?a=calendario` rellena la misma cita, pero lleva a las ventanas.
- **Los veinte sitios y su gesto:** flores, manos · árbol, crecer · poste, mirar a los lados · higuera, estirarse y agacharse ·
  fuente, ir a por agua · molino, brazos · juncos, mecerse · sauce, de lado · cipreses, puntillas · espiga, equilibrio a una pierna ·
  loto, respirar · escalera, subir rodillas · puente, arquear la espalda · castaño, agarrar y soltar · setas, sentadillas · lago, respirar largo ·
  barca, remar · pueblo, paseo y agua · farol, descansar la vista · olivo, sentarse sin hacer nada.
- **Sin comprobar:** la voz la he leído con un transcriptor, no la he oído; no se ha probado en un Windows de verdad ni con personas.
