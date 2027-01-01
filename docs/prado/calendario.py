"""Las cuatro tiras de prado/calendario/: el valle partido en cuatro semanas, con sus montes detrás. Solo tinta, sin fondo.
Uso: python docs/prado/calendario.py   (después de valle.py)"""
import numpy as np
from PIL import Image
S = 'prado/sol/'; a = lambda n: Image.open(S + n + '.webp').convert('RGBA').getchannel('A')
valle, lejos, tapa = a('valle'), a('lejos'), a('tapa')
for r in range(4):
    W, H = 1890, 456
    v = np.asarray(valle.crop((r * 3150, 0, (r + 1) * 3150, 760)).resize((W, H), Image.LANCZOS), np.float32)
    x = min(r * 945, lejos.width - W); l = np.asarray(lejos.crop((x, 0, x + W, H)), np.float32) * .5
    q = tapa.width / 4; t = np.asarray(tapa.crop((int(r * q), 0, int((r + 1) * q), tapa.height)).resize((W, H), Image.BICUBIC), np.float32) / 255
    s = np.maximum(v, l * (1 - t)); b = 26; s[:, :b] *= np.linspace(0, 1, b); s[:, -b:] *= np.linspace(1, 0, b)
    Z = Image.new('RGBA', (W, H), (31, 28, 23, 0)); Z.putalpha(Image.fromarray(s.clip(0, 255).astype(np.uint8))); Z.save('prado/calendario/s%d.webp' % (r + 1), quality=74, method=4, alpha_quality=74)
