"""Monta «El valle»: un solo lugar, ancho, con piezas de los paisajes de la app (app/paisaje/assets).

Cada pieza se recorta con un borde suave y se posa en la misma línea de suelo. Salen tres hojas en prado/sol/:
lejos.webp (montes), valle.webp (los sitios) y tapa.webp (lo macizo, para que el sol pase por detrás).
Las medidas de las piezas van en la miniatura de 380 x 214 de cada lámina. Uso: python docs/prado/valle.py
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
A='app/paisaje/assets/'; ALTO=760; SUELO=640; U=4.4; cache={}
def lam(n):
    if n not in cache:
        i=Image.open(A+n+'.webp').convert('RGBA').getchannel('A'); cache[n]=i.resize((1672,941),Image.LANCZOS) if i.width!=1672 else i
    return cache[n]
def pieza(n,caja,base,esc,espejo=False,blando=7,corte=110):
    """caja: polígono o (x0,y0,x1,y1) en miniatura. Devuelve la tinta y dónde cae su suelo."""
    p=caja if isinstance(caja[0],tuple) else [(caja[0],caja[1]),(caja[2],caja[1]),(caja[2],caja[3]),(caja[0],caja[3])]
    m=Image.new('L',(1672,941)); d=ImageDraw.Draw(m); d.polygon([(x*U,y*U) for x,y in p],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(blando))
    xs=[x for x,_ in p]; ys=[y for _,y in p]; r=(int(max(0,min(xs)*U-16)),int(max(0,min(ys)*U-16)),int(min(1672,max(xs)*U+16)),int(min(941,max(ys)*U+16)))
    t=np.asarray(lam(n),np.float32)*np.asarray(m,np.float32)/255
    # lo que la lámina corta en seco en su borde, se funde
    f=np.ones(1672,np.float32); f[:corte]=np.linspace(0,1,corte)**1.2; f[-corte:]=np.linspace(1,0,corte)**1.2
    if min(xs)<=2 or max(xs)>=378: t=t*f
    t[:60]*=np.linspace(0,1,60)[:,None]
    i=Image.fromarray(t.clip(0,255).astype(np.uint8)).crop(r)
    if espejo: i=i.transpose(Image.FLIP_LEFT_RIGHT)
    return i.resize((max(1,int(i.width*esc)),max(1,int(i.height*esc))),Image.LANCZOS), (base*U-r[1])*esc
def macizo(a,k=9):
    b=nd.binary_closing(np.pad(a>70,k+2),iterations=k)[k+2:-k-2,k+2:-k-2]; return nd.binary_fill_holes(b)
def ladera(a):                         # un monte tapa todo lo que queda bajo su cresta
    b=nd.binary_opening(a>60,iterations=1); return np.maximum.accumulate(b,0)
class Hoja:
    def __init__(s,w,h): s.t=np.zeros((h,w),np.float32); s.f=np.zeros((h,w),np.float32)
    def pon(s,n,caja,base,esc,cx,suelo=SUELO,alfa=1.,tapa=True,monte=False,**k):
        i,b=pieza(n,caja,base,esc,**k); a=np.asarray(i,np.float32); H,W=s.t.shape; x=int(cx-a.shape[1]/2); y=int(suelo-b)
        x0,y0=max(0,x),max(0,y); x1,y1=min(W,x+a.shape[1]),min(H,y+a.shape[0]); a=a[y0-y:y1-y,x0-x:x1-x]; z=(slice(y0,y1),slice(x0,x1))
        if tapa:                       # lo de delante tapa la tinta de detrás
            m=nd.gaussian_filter((ladera(a) if monte else macizo(a)).astype(np.float32),1.5)
            if monte: q=min(150,m.shape[1]//3); v=np.ones(m.shape[1],np.float32); v[:q]=np.linspace(0,1,q); v[-q:]=np.linspace(1,0,q); m=m*v; a=a*np.clip(v*1.6,0,1)
            s.t[z]*=1-m; s.f[z]=np.maximum(s.f[z],m)
        s.t[z]=np.maximum(s.t[z],a*alfa)
    def guarda(s,n,q=80,esc=1):
        a=Image.fromarray(s.t.clip(0,255).astype(np.uint8)); Z=Image.new('RGBA',a.size,(31,28,23,0)); Z.putalpha(a)
        Z.resize((int(a.width*esc),int(a.height*esc)),Image.LANCZOS).save(n,quality=q,method=4,alpha_quality=q)
ANCHO=12600
if __name__=='__main__':
    # LOS MONTES, al fondo: se mueven la mitad que el valle. Cada uno tapa al de detrás.
    L=Hoja(8200,ALTO); montes=[('weekend',[(0,18),(60,18),(96,66),(96,84),(0,84)],84,1.25),('midday',(74,64,262,112),110,1.5),('dusk',[(0,30),(58,30),(58,92),(0,92)],92,1.2),
      ('midday',(74,64,262,112),110,1.25),('lago',[(34,40),(70,40),(150,92),(52,92)],92,1.3)]
    for paso,sube,al in ((0,34,.42),(1,0,.6)):
        for j in range(15):
            n,c,b,z=montes[(j+paso*2)%5]; L.pon(n,c,b,z*(1.15 if paso==0 else 1),120+j*580+paso*290,suelo=540-sube,alfa=al,monte=True,espejo=(j+paso)%3==2,blando=12,corte=150)
    L.guarda('prado/sol/lejos.webp',60,.6)
    T=Image.fromarray((L.f*255).astype(np.uint8)); Z=Image.new('RGBA',T.size,(0,0,0,0)); Z.putalpha(T); Z.resize((8200//4,ALTO//4),Image.BOX).save('prado/sol/tapa-lejos.webp',quality=60,method=4)
    V=Hoja(ANCHO,ALTO); p=V.pon
    # las lomas lejanas, seguidas
    for j,x in enumerate(range(400,ANCHO,760)):
        n,c,b=[('prado-vaca',(118,128,262,160),152),('primavera',(118,98,262,142),132),('pueblo-noche',(150,122,250,160),152),('fuente',(120,122,262,160),150)][j%4]
        p(n,c,b,1.45,x,suelo=SUELO-52,alfa=.75,tapa=False,espejo=j%2==1,blando=22)
    # LOS SITIOS, de la mañana a la noche
    p('dawn',(92,48,170,132),126,1.25,760); p('dawn',(262,122,378,206),186,1.0,1500,suelo=690)
    p('fuente',(0,18,126,188),170,.98,2330,espejo=True); p('fuente',(258,58,380,190),168,1.05,2780,suelo=672)
    p('trigal',(240,24,380,128),116,1.05,3500,suelo=604)
    p('sauce',(0,72,140,180),158,.85,4010,suelo=700); p('sauce',(212,12,380,190),150,1.12,4560)
    p('dusk',(56,22,112,122),108,1.0,5200,suelo=600); p('weekend',(310,18,380,82),74,1.1,5470,suelo=590)
    p('breath',(208,134,350,196),182,.95,6330,suelo=690); p('breath',(316,104,360,144),136,1.3,6560,suelo=610,tapa=False); p('breath',(8,22,82,196),186,1.05,5980,suelo=700)
    p('puente',[(0,0),(74,0),(74,60),(112,120),(120,190),(0,190)],176,1.0,7300,suelo=672); p('dawn',(24,62,60,134),128,1.15,7060,suelo=640); p('puente',(222,78,380,204),176,1.05,7930,suelo=672)
    p('otono',(0,0,158,192),166,1.02,8800,espejo=True); p('otono',(222,100,380,200),186,.95,9170,suelo=700)
    p('lago',(0,40,116,190),172,.9,9900,suelo=680,espejo=True); p('lago',(246,126,380,200),186,1.1,10420,suelo=700)
    p('pueblo-noche',(0,32,160,178),160,1.1,11330); p('dusk',(312,122,380,206),196,1.05,11770,suelo=700); p('pueblo-noche',(236,32,380,182),164,1.05,12140,suelo=660)
    # la hierba de cerca, para coser unos sitios con otros
    for j,x in enumerate(range(150,ANCHO,430)):
        n,c,b=[('pueblo-noche',(120,150,240,186),176),('primavera',(120,150,262,188),174),('fuente',(110,152,262,190),176),('invierno',(140,148,262,178),170)][j%4]
        p(n,c,b,1.15,x+(j*97)%120,suelo=700,alfa=.85,tapa=False,espejo=j%3==1,blando=20)
    V.t[-60:]*=np.linspace(1,.25,60)[:,None]; V.guarda('prado/sol/valle.webp',72)
    T=Image.fromarray((V.f*255).astype(np.uint8)); Z=Image.new('RGBA',T.size,(0,0,0,0)); Z.putalpha(T); Z.resize((ANCHO//4,ALTO//4),Image.BOX).save('prado/sol/tapa.webp',quality=60,method=4)
