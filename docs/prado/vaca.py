"""Corta la vaca de app/paisaje/assets/prado-vaca.webp en piezas para el prototipo «El prado».

Saca prado/vaca.webp (la hoja de piezas) y escribe el sitio de cada una, para pegarlo en prado/prado.js (PIEZAS).
El dibujo trae cinco patas (tres delante): aquí se usan cuatro. Uso, desde la raíz: python docs/prado/vaca.py
"""
import json, math
import numpy as np
# Los contornos, en una vista ampliada x4 del recorte (1290,520)-(1672,860).
P = {
 'cabeza': [(66,526),(84,534),(104,546),(134,540),(146,526),(172,522),(196,532),(214,546),(232,552),(262,536),(292,534),(302,552),(300,584),(280,606),(272,622),(290,650),(294,690),(280,716),(258,738),(228,762),(212,786),(196,812),(168,834),(144,832),(116,826),(106,804),(110,784),(120,764),(118,700),(120,672),(106,644),(110,610),(122,586),(100,582),(78,566),(68,546)],
 'cuello': [(214,540),(226,520),(248,474),(288,402),(328,334),(360,284),(390,238),(440,206),(500,184),(500,300),(440,300),(446,350),(440,380),(440,440),(462,484),(470,520),(420,500),(410,520),(412,572),(380,580),(346,606),(318,636),(296,664),(284,640),(260,600)],
 'cuerpo': [(392,234),(440,206),(500,182),(560,174),(640,160),(700,150),(800,152),(870,146),(930,134),(988,120),(1050,122),(1108,114),(1150,130),(1184,164),(1200,206),(1204,270),(1192,290),(1178,270),(1166,330),(1142,420),(1124,470),(1126,500),(1060,540),(1060,574),(1040,590),(1030,606),(1008,604),(1000,590),(980,580),(968,612),(956,606),(950,580),(930,566),(906,540),(880,548),(840,570),(806,588),(780,576),(720,568),(660,562),(610,560),(612,500),(540,500),(540,590),(514,620),(480,618),(462,604),(436,604),(420,578),(412,540),(404,500),(394,440),(386,380),(382,300)],
 'cola': [(1172,230),(1204,230),(1204,300),(1198,360),(1196,430),(1200,486),(1220,540),(1222,600),(1216,660),(1204,676),(1190,664),(1168,606),(1162,560),(1168,510),(1180,470),(1180,400),(1176,330)],
 'pata_del': [(516,470),(560,496),(600,470),(620,470),(626,500),(620,560),(616,620),(612,690),(618,740),(622,790),(614,808),(572,808),(576,770),(584,730),(580,700),(566,690),(558,660),(548,600),(534,540),(520,510)],
 'pata_del2': [(604,548),(648,548),(652,600),(656,650),(650,690),(660,740),(676,790),(664,806),(634,800),(632,770),(630,720),(614,690),(614,620)],
 'pata_tra2': [(1020,560),(1070,560),(1070,620),(1050,670),(1034,710),(1020,760),(1004,790),(960,790),(962,770),(990,720),(1008,670),(1006,630)],
 'pata_tra': [(960,400),(1000,380),(1100,380),(1136,420),(1122,470),(1130,520),(1156,570),(1154,600),(1142,640),(1136,690),(1132,740),(1142,764),(1132,780),(1118,800),(1078,800),(1086,760),(1096,710),(1096,660),(1084,610),(1060,570),(1040,530),(1000,470)],
}
PIVOTE = {'cuello':(440,330),'cabeza':(262,574),'cola':(1188,262),'pata_del':(576,500),'pata_del2':(632,548),'pata_tra2':(1046,566),'pata_tra':(1070,450)}
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import map_coordinates, gaussian_filter
K=3                     # puntos por pixel del dibujo
V=K/4                   # de la vista x4 a la imagen de trabajo
M=40                    # margen por arriba y por los lados, para la cabeza levantada (px del dibujo)
def rec():
    i=Image.open('app/paisaje/assets/prado-vaca.webp').convert('RGBA').getchannel('A').crop((1290-M,520-M,1672,860))
    i=i.resize((i.width*K,i.height*K),Image.LANCZOS)
    return np.asarray(i,dtype=np.float32)/255
TINTA=rec(); H,W=TINTA.shape
def v(p): return np.array([(p[0]/4+M)*K,(p[1]/4+M)*K],dtype=np.float32)
def masc(pts,blur=1.2):
    m=Image.new('L',(W*2,H*2),0)
    ImageDraw.Draw(m).polygon([tuple(v(p)*2) for p in pts],fill=255)
    m=m.resize((W,H),Image.LANCZOS)
    return gaussian_filter(np.asarray(m,dtype=np.float32)/255,blur)
def pieza(n):                     # (relleno, tinta)
    m=masc(P[n]); return np.stack([m,TINTA*np.clip(m*1.15,0,1)])
Y,X=np.mgrid[0:H,0:W].astype(np.float32)
def rot(dx,dy,a): c,s=np.cos(a),np.sin(a); return c*dx-s*dy, s*dx+c*dy
def coger(p,xx,yy): return np.stack([map_coordinates(c,[yy,xx],order=1,mode='constant') for c in p])
def suave(t,a,b): t=np.clip((t-a)/(b-a),0,1); return t*t*(3-2*t)
def girar(p,piv,a,mueve=(0,0)):   # a en radianes, + = sentido del reloj en pantalla
    c=v(piv); dx,dy=rot(X-c[0]-mueve[0],Y-c[1]-mueve[1],-a); return coger(p,c[0]+dx,c[1]+dy)
def doblar(p,B,E,a,t0,t1):        # gira alrededor de B, mas cuanto mas cerca de E
    b,e=v(B),v(E); ax=e-b; L2=float(ax@ax); dx,dy=X-b[0],Y-b[1]; f=np.zeros_like(X)
    for _ in range(24):
        sx,sy=rot(dx,dy,-a*f); t=(sx*ax[0]+sy*ax[1])/L2; f=.5*f+.5*suave(t,t0,t1)
    sx,sy=rot(dx,dy,-a*f); return coger(p,b[0]+sx,b[1]+sy)
def encima(*capas):               # apila: el relleno de una tapa la tinta de la de abajo
    r=np.zeros((2,H,W),np.float32)
    for c in capas:
        r=np.stack([c[0]+r[0]*(1-c[0]), c[1]+r[1]*(1-c[0])])
    return np.clip(r,0,1)
def rgba(p,papel=(247,243,233),tinta=(31,28,23)):
    a=np.maximum(p[0],p[1]); k=np.clip(p[1],0,1)[...,None]
    rgb=np.array(papel)*(1-k)+np.array(tinta)*k
    return Image.fromarray(np.dstack([rgb,a*255]).clip(0,255).astype(np.uint8),'RGBA')
Z=PIVOTE; pz={n:pieza(n) for n in P}; N=(262,574); B=(452,330)
NUCA=masc([(244,566),(256,506),(290,420),(330,346),(362,290),(392,240)]+P['cuello'][7:])
ARRIBA=np.stack([NUCA,TINTA*np.clip(NUCA*1.15,0,1)])   # con la cabeza alta, el cuello sin la esquina de la nuca
def cuello(k):                    # 0, pastando; 1, la cabeza arriba
    an=math.radians(66)*k; ah=math.radians(44)*k
    n=doblar(pz['cuello'] if k<.2 else ARRIBA,B,N,an,-.15,.9)
    b,e=v(B),v(N); dx,dy=rot(e[0]-b[0],e[1]-b[1],an)
    return encima(n,girar(pz['cabeza'],N,ah,(b[0]+dx-e[0],b[1]+dy-e[1])))
ESC=1.7                           # puntos por px del dibujo en la hoja
def reg(p,x0,y0,x1,y1):
    im=rgba(p).crop((int((x0+M)*K),int((y0+M)*K),int((x1+M)*K),int((y1+M)*K)))
    return im.resize((round((x1-x0)*ESC),round((y1-y0)*ESC)),Image.LANCZOS)
S=[('cuerpo',pz['cuerpo'],(80,20,312,166))]
for i in range(9): S.append((f'cuello{i}',cuello(i/8*.92),(-34,-8,134,214)))
for i,a in enumerate((-26,-13,0,11,22)): S.append((f'cola{i}',doblar(pz['cola'],Z['cola'],(1194,660),math.radians(a),0,1),(246,50,356,176)))
PATAS=('pata_del','pata_del2','pata_tra','pata_tra2')
for n in PATAS:
    xs=[q[0]/4 for q in P[n]]; ys=[q[1]/4 for q in P[n]]
    S.append((n,pz[n],(int(min(xs))-3,int(min(ys))-3,int(max(xs))+4,int(max(ys))+4)))
ANCHO=1560; x=y=h=0; pos={}; ims=[(n,reg(p,*r),r) for n,p,r in S]
for n,im,r in ims:
    if x+im.width>ANCHO: x=0; y+=h+4; h=0
    pos[n]=[x,y,im.width,im.height,r[0],r[1]]; x+=im.width+4; h=max(h,im.height)
hoja=Image.new('RGBA',(ANCHO,y+h),(31,28,23,0))
for n,im,r in ims: hoja.paste(im,(pos[n][0],pos[n][1]))
hoja.save('prado/vaca.webp',quality=86,method=6)
print(json.dumps({'e':ESC,'p':pos,'piv':{n:[Z[n][0]/4,Z[n][1]/4] for n in PATAS}},separators=(',',':')))
