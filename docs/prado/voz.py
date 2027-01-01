"""Las pausas habladas del prototipo «El prado»: voz que lo dice todo, para hacerlas lejos de la pantalla.

Voz provisional: Kokoro-82M (Apache 2.0), «ef_dora», en la máquina y sin claves. Si el prado sigue adelante,
se graban con la voz de PACE. Cada línea es (texto, segundos de silencio detrás, rótulo o None).
Uso: python docs/prado/voz.py <kokoro.onnx> <voces.npz> <carpeta de salida>   (y ffmpeg para el mp3)
"""
import json, subprocess, sys, os
import numpy as np

FIN = ('Ya está. Tu vaca ha encontrado otro prado. Vuelve cuando quieras.', 1, 'Ya está')
PAUSAS = {
  'hombros': [
    ('Levántate y aléjate de la pantalla. No hace falta que mires nada: yo te voy contando.', 4, 'En pie'),
    ('Pies al ancho de las caderas y brazos sueltos.', 3, None),
    ('Sube los hombros hacia las orejas, despacio. Aguanta ahí.', 3, 'Hombros'),
    ('Y suéltalos.', 3, None), ('Otra vez. Arriba.', 3, None), ('Y suelta.', 3, None),
    ('La última. Arriba.', 3, None), ('Y suelta, del todo.', 4, None),
    ('Ahora, un brazo. Estíralo y haz círculos lentos hacia delante. Empieza pequeño.', 11, 'Círculos con un brazo'),
    ('Lo mismo, hacia atrás.', 12, None),
    ('Cambia de brazo. Hacia delante.', 12, 'El otro brazo'), ('Y hacia atrás.', 12, None),
    ('Dobla los codos, pegados al cuerpo, con las palmas hacia arriba.', 2, 'Abrir las manos'),
    ('Lleva las manos hacia fuera, sin despegar los codos, y vuelve. Cinco o seis veces, a tu ritmo.', 18, None),
    ('Deja caer los brazos. Suelta el aire, largo.', 7, 'Suelta'),
    FIN],
  'piernas': [
    ('Deja lo que tienes entre manos y ponte de pie. Yo te voy contando.', 4, 'En pie'),
    ('Busca una mesa o una pared, por si quieres apoyarte.', 5, None),
    ('Sube los talones despacio, hasta quedarte de puntillas. Y baja igual de lento.', 4, 'De puntillas'),
    ('Sube.', 2, None), ('Y baja.', 2, None), ('Sube.', 2, None), ('Y baja.', 2, None), ('Sube.', 2, None), ('Y baja.', 2, None),
    ('Dos más, a tu ritmo.', 9, None),
    ('Ahora camina sin moverte del sitio. Una rodilla y luego la otra, sin correr.', 15, 'Marcha en el sitio'),
    ('Vas por la mitad.', 15, None), ('Y para.', 3, None),
    ('Da un paso atrás con una pierna. El talón de atrás, en el suelo, y esa rodilla estirada. Notarás el gemelo. Quédate ahí.', 20, 'Gemelo'),
    ('Cambia de pierna.', 22, 'La otra pierna'),
    ('Vuelve al centro y sacude las piernas.', 6, 'Suelta'),
    FIN],
  'espalda': [
    ('Levántate. Deja la silla atrás y busca un poco de sitio. Yo te voy contando.', 5, 'En pie'),
    ('Pies al ancho de las caderas. Cruza las manos sobre el pecho.', 3, 'Giro del tronco'),
    ('Gira el tronco despacio hacia un lado, y vuelve al centro. Después, hacia el otro. La cadera mira siempre al frente.', 8, None),
    ('Sigue así, despacio.', 16, None),
    ('Manos en la cintura. Levanta un poco el pecho, sin echar la cabeza atrás. Respira ahí.', 11, 'Abre el pecho'),
    ('Y vuelve.', 3, None),
    ('Dobla un poco las rodillas y lleva la cadera hacia atrás, con la espalda larga, como si cerraras un cajón con la cadera. Y sube.', 4, 'La cadera atrás'),
    ('Cinco veces, sin prisa.', 22, None),
    ('Estira un brazo hacia el techo e inclínate un poco hacia el otro lado. Respira.', 13, 'De lado'),
    ('Cambia de lado.', 15, 'El otro lado'),
    ('Baja los brazos. Suelta el aire, largo.', 6, 'Suelta'),
    FIN],
  'paseo': [
    ('Esta pausa es un paseo. Levántate y camina por donde puedas: el pasillo, la cocina, la habitación.', 16, 'Un paseo'),
    ('Suelta los hombros. Deja que los brazos se muevan solos.', 18, None),
    ('Si hay una ventana, acércate.', 10, 'La ventana'),
    ('Busca lo más lejano que alcances a ver. Quédate mirándolo un rato.', 24, 'Mira lejos'),
    ('Parpadea despacio, unas cuantas veces.', 8, None),
    ('Ahora, un vaso de agua. Bébelo de pie, sin prisa.', 28, 'Agua'),
    FIN],
}

if __name__ == '__main__':
    from kokoro_onnx import Kokoro
    k = Kokoro(sys.argv[1], sys.argv[2]); sal = sys.argv[3]; SR = 24000; indice = {}
    for nombre, lineas in PAUSAS.items():
        trozos, rotulos, t = [np.zeros(int(.4 * SR), np.float32)], [], .4
        for texto, hueco, rotulo in lineas:
            a, sr = k.create(texto, voice='ef_dora', speed=.88, lang='es'); assert sr == SR
            vivo = np.flatnonzero(np.abs(a) > .01); a = a[max(0, vivo[0] - 1200):vivo[-1] + 2400]
            if rotulo: rotulos.append([round(t, 1), rotulo])
            trozos += [a * (.6 / np.abs(a).max()), np.zeros(int(hueco * SR), np.float32)]
            t += len(a) / SR + hueco
        wav = os.path.join(sal, nombre + '.f32'); np.concatenate(trozos).astype('<f4').tofile(wav)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', wav,
                        '-b:a', '40k', os.path.join(sal, nombre + '.mp3')], check=True)
        os.remove(wav); indice[nombre] = {'dura': round(t, 1), 'rotulos': rotulos}
    json.dump(indice, open(os.path.join(sal, 'indice.json'), 'w'), ensure_ascii=False, indent=1)
    print({n: i['dura'] for n, i in indice.items()})
