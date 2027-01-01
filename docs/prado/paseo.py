"""«La higuera», el primer paseo: una pausa contada en vez de ordenada. Cada dibujo del valle pide su movimiento.

Sale un solo audio (voz, viento, agua y pasos) y su guion con tiempos, que mueve el dibujo de prado/paseo/.
Voz provisional: Kokoro-82M (Apache 2.0), «ef_dora». El viento, el agua y los pasos son ruido filtrado aquí mismo. En la
respiración suena la música de Respira de la app. Si el formato sigue adelante, se graba con la voz de PACE.
Salen también las pausas de un solo sitio que abre la cita del calendario (prado/ahora/).
Uso: python docs/prado/paseo.py <kokoro.onnx> <voces.npz> [nombre ...]
"""
import hashlib, json, os, subprocess, sys, tempfile
import numpy as np
from scipy import signal as sg
SR = 24000
# (sitio, x en el valle, pilar, figura, segundos andando hasta llegar, [(texto, silencio detrás)])
GUION = [
  ('camino', 1420, 'Mueve', None, 0, [
    ('Levántate. Deja la pantalla donde está. No te va a hacer falta.', 2.6),
    ('Estás en un camino de tierra. Es temprano y huele a hierba.', 1.6),
    ('Echa a andar sin moverte del sitio. Un pie, y luego el otro. Como quien no llega tarde.', 6.5),
    ('Hay una vaca. Levanta la cabeza, te mira, y sigue a lo suyo.', 4)]),
  ('higuera', 2290, 'Estira', None, 3.5, [
    ('Párate. Esto es una higuera, y está llena.', 1.2),
    ('Los higos buenos están arriba, como siempre. Estira un brazo y ve a por uno.', 3.5),
    ('Un poco más. Ese.', 2.6),
    ('Ahora con la otra mano. Hay otro más alto.', 4.5),
    ('Casi. Estírate.', 3.5),
    ('Ya lo tienes. Baja los brazos.', 2.6)]),
  ('fuente', 2780, 'Hidrátate', None, 3.5, [
    ('Aquí al lado hay una fuente.', 2),
    ('Si tienes agua a mano, bebe ahora. Sin prisa.', 6.5),
    ('Y si no, guárdate la sed para la vuelta.', 2)]),
  ('molino', 3520, 'Estira', 'circulos-de-hombro', 4.5, [
    ('Se ha levantado viento, y el molino ha echado a andar.', 1.4),
    ('Ponte como él, con los brazos en cruz. Haz círculos lentos, como las aspas.', 8.5),
    ('El viento cambia. Ahora, hacia el otro lado.', 8.5),
    ('Y se para. Suelta los brazos.', 3)]),
  ('sauce', 4480, 'Estira', 'inclinacion-de-tronco', 5, [
    ('Junto al río hay un sauce. El viento lo tumba hacia un lado.', 1.4),
    ('Sube un brazo y déjate caer hacia el lado contrario, como él. Sin forzar.', 6),
    ('Vuelve. Y ahora, el otro.', 7),
    ('Y al centro.', 2.4)]),
  ('cipreses', 5230, 'Mueve', 'elevacion-de-talones', 4.5, [
    ('Tres cipreses. No hay nada más alto en todo el valle.', 1.2),
    ('Ponte de puntillas y crece. Si te apoyas en la mesa, también vale.', 4),
    ('Baja, despacio.', 3),
    ('Otra vez. Más que el de en medio.', 4.5),
    ('Y baja.', 3)]),
  ('banco', 6440, 'Respira', None, 5.5, [
    ('Has llegado. Hay un banco, y detrás, un loto. Siéntate, si te apetece.', 4),
    ('Coge aire con él, mientras se abre.', 'inhala'), ('Y suéltalo, mientras se cierra.', 'exhala'),
    ('Otra vez.', 'inhala'), ('Despacio.', 'exhala'), ('', 'inhala'), ('', 'exhala'),
    ('Ya está. Has cogido higos, has movido un molino y has visto un río.', 1),
    ('Y tu mesa sigue ahí, a dos pasos.', 2.4),
    ('Mañana, el camino sigue por el puente.', 3)]),
]

def hacer(nombre_sal, GUION, titulo, frase, x0=700, deriva=0):
    k = []
    def decir(texto):                                             # cada frase se guarda: cambiar una no obliga a repetir las demás
        f = os.path.join(tempfile.gettempdir(), 'paseo-' + hashlib.md5(texto.encode()).hexdigest() + '.npy')
        if not os.path.exists(f):
            from kokoro_onnx import Kokoro
            if not k: k.append(Kokoro(sys.argv[1], sys.argv[2]))
            a, sr = k[0].create(texto, voice='ef_dora', speed=.9, lang='es'); assert sr == SR; np.save(f, a)
        return np.load(f)
    voz, t, lineas, sitios, aire, anda = [], 1.5, [], [], [], [(0, x0)]
    for nombre, x, pilar, figura, camino, dichos in GUION:
        t += camino; sitios.append(dict(t=round(t - .6, 2), n=nombre, x=x, pilar=pilar, figura=figura))
        if camino: anda += [(round(t - camino, 2), anda[-1][1]), (round(t, 2), x)]
        for texto, hueco in dichos:
            d = 0.
            if texto:
                a = decir(texto)
                vivo = np.flatnonzero(np.abs(a) > .01); a = a[max(0, vivo[0] - 900):vivo[-1] + 2000]; a = a * (.62 / np.abs(a).max()); d = len(a) / SR
                voz.append((t, a)); lineas.append(dict(t=round(t, 2), texto=texto))
            if isinstance(hueco, str): aire.append(dict(t=round(t, 2), d=5.2, q=hueco)); t += 5.2
            else: t += d + hueco
        if nombre == 'camino': anda.append((round(t, 2), x))      # este sitio se cruza andando
        if deriva and nombre == GUION[-1][0]: anda.append((round(t, 2), x0 + deriva))
    dura = t + 1.5; n = int(dura * SR); T = np.arange(n) / SR; rng = np.random.default_rng(7)
    xs = np.interp(T, [a for a, _ in anda], [b for _, b in anda])
    # el ambiente: ruido filtrado, muy bajo
    def ruido(a, b, orden=2): r = sg.sosfilt(sg.butter(orden, [a, b], 'band', fs=SR, output='sos'), rng.standard_normal(n)); return (r / r.std()).astype(np.float32)
    def lento(c): r = np.interp(T, np.arange(0, dura + c, c), rng.random(int(dura / c) + 2)); return r
    def cerca(x, ancho): return np.exp(-((xs - x) / ancho) ** 2)
    viento = .010 + .010 * lento(2.3) + .030 * cerca(3520, 420) * (.5 + .5 * lento(1.4)) + .018 * cerca(4480, 420)
    for c in aire:                                                # en la respiración, el viento sube y baja con ella
        i = slice(int(c['t'] * SR), int((c['t'] + c['d']) * SR)); u = np.linspace(0, 1, i.stop - i.start); viento[i] += .020 * (u if c['q'] == 'inhala' else 1 - u)
    agua = .036 * cerca(2780, 330) + .020 * cerca(4430, 380)
    pan = np.clip((2780 - xs) / 700, -1, 1) * (xs < 3500)
    izq = ruido(160, 700) * viento + ruido(700, 5200) * agua * (.72 + .28 * lento(.07)) * (1 - .6 * np.clip(pan, 0, 1))
    der = ruido(160, 700) * viento + ruido(700, 5200) * agua * (.72 + .28 * lento(.07)) * (1 + .6 * np.clip(pan, -1, 0))
    vel = np.abs(np.gradient(xs, 1 / SR)); i = 0; lado = 1; P = int(.085 * SR); env = np.exp(-np.arange(P) / (.018 * SR)) * np.minimum(1, np.arange(P) / 60)
    while i < n - P:                                              # los pasos, solo mientras se anda
        if vel[i] > 8:
            g = sg.sosfilt(sg.butter(2, [110, 1500], 'band', fs=SR, output='sos'), rng.standard_normal(P)) * env; g = g / np.abs(g).max() * (.060 + .02 * rng.random())
            izq[i:i + P] += g * (1 + .3 * lado); der[i:i + P] += g * (1 - .3 * lado); lado = -lado
        i += int((.66 + .03 * rng.random()) * SR)
    m = subprocess.run(['ffmpeg', '-loglevel', 'error', '-stream_loop', '-1', '-i', 'app/breathe/musica/sol-calido.mp3', '-t', '200', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-'], capture_output=True, check=True).stdout
    m = np.frombuffer(m, np.float32).reshape(-1, 2); a = int(max(0, (aire[0]['t'] - 12 if aire else dura)) * SR); m = m[:max(0, n - a)]; e = np.minimum(1, np.minimum(np.arange(len(m)) / (6 * SR), (len(m) - np.arange(len(m))) / (4 * SR)))
    if len(m): m = m * (e * .11 / max(.05, np.abs(m).max()))[:, None]; izq[a:a + len(m)] += m[:, 0]; der[a:a + len(m)] += m[:, 1]
    fin = np.minimum(1, np.minimum(T / 2, (dura - T) / 2)); izq *= fin; der *= fin
    for t0, a in voz: i = int(t0 * SR); izq[i:i + len(a)] += a; der[i:i + len(a)] += a
    s = np.stack([izq, der], 1); print('pico', round(float(np.abs(s).max()), 2), 'dura', round(dura, 1), 'hablado', round(sum(len(a) for _, a in voz) / SR, 1))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '80k', 'prado/paseo/' + nombre_sal + '.mp3'], input=np.clip(s, -1, 1).astype('<f4').tobytes(), check=True)
    json.dump(dict(titulo=titulo, frase=frase, dura=round(dura, 1), anda=anda, sitios=sitios, lineas=lineas, aire=aire), open('prado/paseo/' + nombre_sal + '.json', 'w'), ensure_ascii=False, indent=0)

# Las pausas de un solo sitio: las del primer prototipo (docs/prado/voz.py), con la cámara casi quieta.
FIGURA = {'Hombros': 'encogimiento-de-hombros', 'Círculos con un brazo': 'circulos-de-hombro', 'El otro brazo': 'circulos-de-hombro', 'Abrir las manos': 'rotacion-externa',
  'De puntillas': 'elevacion-de-talones', 'Gemelo': 'gemelo-en-pared', 'La otra pierna': 'gemelo-en-pared', 'Giro del tronco': 'rotacion-toracica-de-pie',
  'La cadera atrás': 'bisagra-de-cadera', 'De lado': 'inclinacion-de-tronco', 'El otro lado': 'inclinacion-de-tronco'}
def de_voz(clave, pilar, x):
    from voz import PAUSAS
    g = []
    for texto, hueco, rotulo in PAUSAS[clave][:-1] + [('Ya está. Vuelve cuando quieras.', 2.5, 'Ya está')]:
        if rotulo or not g: g.append((rotulo or clave, x, pilar, FIGURA.get(rotulo), 0, []))
        g[-1][5].append((texto, hueco))
    return g
RESPIRA = [('banco', 6440, 'Respira', None, 0, [
    ('Hoy toca respirar. Siéntate como estés cómodo y suelta los hombros.', 4),
    ('Coge aire con el loto, mientras se abre.', 'inhala'), ('Y suéltalo, mientras se cierra.', 'exhala'),
    ('Coge aire.', 'inhala'), ('Suelta.', 'exhala'), ('', 'inhala'), ('', 'exhala'), ('', 'inhala'), ('', 'exhala'),
    ('Si te has ido a otra cosa, vuelve aquí.', 'inhala'), ('', 'exhala'), ('', 'inhala'), ('', 'exhala'), ('', 'inhala'), ('', 'exhala'),
    ('Ya casi.', 'inhala'), ('', 'exhala'), ('La última.', 'inhala'), ('Suelta, del todo.', 'exhala'),
    ('Ya está. Vuelve cuando quieras.', 2.5)])]
TODO = {
  'la-higuera': lambda: (GUION, 'La higuera', 'Un paseo de cuatro minutos. Sube el volumen, pulsa y levántate. No hace falta que mires.'),
  'hombros': lambda: (de_voz('hombros', 'Estira', 4480), 'Hombros', 'Dos minutos y medio, de pie. Sube el volumen y aléjate de la pantalla.', 4400, 160),
  'piernas': lambda: (de_voz('piernas', 'Mueve', 7900), 'Piernas', 'Dos minutos y medio, de pie. Sube el volumen y aléjate de la pantalla.', 7820, 160),
  'espalda': lambda: (de_voz('espalda', 'Estira', 8800), 'Espalda', 'Dos minutos y medio, de pie. Sube el volumen y aléjate de la pantalla.', 8760, 160),
  'agua': lambda: (de_voz('paseo', 'Hidrátate', 2780), 'Agua', 'Dos minutos. Ve a por un vaso de agua y llévate la voz contigo.', 2700, 160),
  'respira': lambda: (RESPIRA, 'Respira', 'Dos minutos. Sube el volumen y, si quieres, cierra los ojos.', 6400, 80),
}
if __name__ == '__main__':
    sys.path.insert(0, 'docs/prado')
    for n in sys.argv[3:] or TODO: hacer(n, *TODO[n]())
