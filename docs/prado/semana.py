"""La primera semana de «Cuatro semanas en el valle»: cinco sitios y cinco gestos, uno por ventana del calendario.

Cada sitio del valle pide su movimiento: las flores, las manos; el árbol, crecer; el poste, mirar a los lados; la higuera,
estirarse y agacharse; la fuente, ir a por agua. Misma voz provisional y mismo ambiente que paseo.py.
Uso: python docs/prado/semana.py <kokoro.onnx> <voces.npz> [nombre ...]
"""
import sys
sys.path.insert(0, 'docs/prado')
from paseo import hacer
DE_PIE = ' Sube el volumen y ponte de pie. No hace falta que mires.'
SEMANA = {
  'v1': ('Las flores', 'Dos minutos para las manos.', 340, [
    ('flores', 'Mueve', None, [
      ('Levántate y sacude las manos, como si las tuvieras mojadas.', 5),
      ('Estás al principio de un camino. Al borde hay unas flores pequeñas, todavía cerradas.', 1.6)]),
    ('abrir', 'Mueve', 'abrir-y-cerrar-el-puno', [
      ('Cierra los puños, sin apretar. Así están ahora.', 3),
      ('Y ábrelos despacio, dedo a dedo, hasta que no den más de sí.', 5),
      ('Otra vez. Se cierran.', 3.5), ('Y se abren.', 5), ('Una más. Se cierran.', 3.5), ('Y se abren del todo.', 5)]),
    ('abeja', 'Mueve', 'circulos-de-muneca', [
      ('Pasa una abeja. Síguela con las muñecas, en círculos lentos.', 8),
      ('Se lo piensa mejor, y da la vuelta.', 8)]),
    ('palmas', 'Estira', None, [
      ('Junta las palmas delante del pecho y baja un poco las manos, hasta notar las muñecas.', 10),
      ('Suelta.', 3),
      ('Esas manos trabajan mucho. Déjalas caer un momento.', 6),
      ('Ya está. La próxima vez, un poco más arriba, hay un árbol.', 2.5)])]),
  'v2': ('El árbol', 'Dos minutos para crecer un poco.', 760, [
    ('raices', 'Mueve', None, [
      ('Ponte de pie, con los pies al ancho de las caderas.', 2.5),
      ('Hay un árbol en una loma. Es joven, y todavía no tiene hojas.', 1.6),
      ('Haz como él. Primero, las raíces: reparte el peso entre los dos pies.', 5),
      ('Llévalo a un pie, sin levantar el otro.', 5), ('Y ahora, al otro.', 5), ('Quédate en medio.', 3)]),
    ('ramas', 'Estira', None, [
      ('Ahora, las ramas. Sube los brazos por los lados, despacio, hasta donde lleguen.', 5),
      ('Ábrelos un poco más. Que quepa un pájaro.', 6), ('Baja igual de despacio.', 5),
      ('Otra vez, hacia arriba. Coge aire.', 5), ('Y baja, soltándolo.', 5), ('La última. Arriba.', 5)]),
    ('viento', 'Estira', 'inclinacion-de-tronco', [
      ('Viene algo de viento. Mécete un poco, a un lado y a otro, sin mover los pies.', 9),
      ('Se para. Baja los brazos.', 4),
      ('Un árbol no hace nada más en todo el día, y ahí lo tienes.', 2.5),
      ('Ya está. La próxima vez, el camino se parte en dos.', 2.5)])]),
  'v3': ('El poste', 'Dos minutos para el cuello, la espalda y los ojos.', 1550, [
    ('mirar', 'Estira', None, [
      ('Levántate y deja la silla atrás.', 3),
      ('El camino se parte en dos. En medio hay un poste, y el letrero ya no se lee.', 1.6),
      ('Mira primero hacia un lado. Gira la cabeza despacio, hasta donde vaya sola.', 5), ('Vuelve.', 2.5),
      ('Y ahora, hacia el otro lado.', 5), ('Vuelve.', 2.5)]),
    ('girar', 'Estira', 'rotacion-toracica-de-pie', [
      ('No se ve bien. Cruza las manos sobre el pecho y gira el tronco, con la cadera al frente.', 6), ('Al centro.', 3),
      ('Y al otro lado.', 6), ('Al centro. Otra vez, un poco más lejos.', 6), ('Y al otro.', 6)]),
    ('lejos', 'Respira', None, [
      ('Por un lado se llega al río. Por el otro, también, pero hay una higuera.', 2.5),
      ('Ponte la mano de visera y busca lo más lejano que veas de verdad, ahí donde estás.', 9),
      ('Parpadea despacio, unas cuantas veces.', 6),
      ('Decidido. Ya está. La próxima vez, vamos por la higuera.', 2.5)])]),
  'v4': ('La higuera', 'Dos minutos para los hombros y las piernas.', 2330, [
    ('andar', 'Mueve', None, [
      ('Levántate. Deja la pantalla donde está. No te va a hacer falta.', 2.6),
      ('Echa a andar sin moverte del sitio. Un pie, y luego el otro. Como quien no llega tarde.', 8)]),
    ('higos', 'Estira', None, [
      ('Párate. Esto es una higuera, y está llena.', 1.2),
      ('Los higos buenos están arriba, como siempre. Estira un brazo y ve a por uno.', 3.5), ('Un poco más. Ese.', 2.6),
      ('Ahora con la otra mano. Hay otro más alto.', 4.5), ('Casi. Estírate.', 3.5), ('Ya lo tienes. Baja los brazos.', 2.6)]),
    ('recoger', 'Mueve', 'bisagra-de-cadera', [
      ('Se te ha caído uno. Dobla las rodillas y recógelo, con la espalda larga.', 5), ('Y arriba.', 3),
      ('Otro, un poco más allá.', 5), ('Y arriba, sin prisa.', 3.5)]),
    ('puntillas', 'Mueve', 'elevacion-de-talones', [
      ('El último está en lo más alto. Ponte de puntillas y estira los dos brazos.', 5), ('Más.', 3),
      ('Baja despacio y suelta los hombros.', 4),
      ('Ya está. Tienes higos de sobra. La próxima vez, paramos a beber.', 2.5)])]),
  'v5': ('La fuente', 'Dos minutos para ir a por agua.', 2780, [
    ('ir', 'Hidrátate', None, [
      ('Hoy se anda de verdad. Levántate y ve a por un vaso de agua.', 1.2),
      ('Yo te espero aquí, con la fuente.', 32)]),
    ('beber', 'Hidrátate', None, [
      ('Si ya tienes el agua, bebe un poco. De pie, sin prisa.', 12),
      ('La fuente lleva aquí más años que el camino. Nunca ha tenido prisa.', 4)]),
    ('lejos', 'Hidrátate', None, [
      ('Busca una ventana, si la hay, y mira lo más lejos que puedas.', 14), ('Bebe otro poco.', 10), ('Suelta los hombros.', 5),
      ('Ya está. Aquí acaba la primera semana de camino. La próxima vez, hay un molino.', 3)])]),
}
for n in sys.argv[3:] or SEMANA:
    titulo, frase, x, g = SEMANA[n]; print(n, titulo)
    hacer(n, [(s, x, pilar, figura, 0, d) for s, pilar, figura, d in g], titulo, frase + (' Sube el volumen: la voz te espera.' if n == 'v5' else DE_PIE), x - 60, 120)
