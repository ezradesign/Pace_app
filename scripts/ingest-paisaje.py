"""PACE - ingest-paisaje.py: de las laminas de los Caminos al paisaje de la home.

Cada lamina (app/paths/illustrations/assets) pasa a TINTA SOLA en app/paisaje/assets: un webp cuyo alfa
es la cantidad de tinta, sin papel, para usarla como mascara y pintarla con el color de cada paleta.
Por el camino se borran las bolas y la linea del sendero (son de los Caminos) y los soles dibujados,
porque en la home el sol es el aro. Se corre a mano, solo si cambia el arte:

    pip install numpy pillow && python3 scripts/ingest-paisaje.py

D: centro y radio de cada bola (de paths.index.js). E: extremos del tramo de sendero que se sigue.
X: trazos sueltos que se borran a mano. SOL: centro y radio del sol dibujado."""
import numpy as np,os
from PIL import Image,ImageFilter,ImageDraw
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
S=R+'app/paths/illustrations/assets/';O=R+'app/paisaje/assets/';os.makedirs(O,exist_ok=True)
D={'dawn':[(303,511,14),(617,506,14),(892,489,13)],'midday':[(347,587,9),(707,543,9),(943,525,9)],'afternoon':[(390,533,13),(644,513,12),(866,512,12)],'tea':[(344,515,11),(648,450,11),(897,501,11)],'dusk':[(289,471,14),(611,516,14),(839,566,14)],'weekend':[(275,473,13),(621,510,13),(989,489,13)],'breath':[(458,452,16),(751,452,16)]}
E={'dawn':[(115,455),(1340,418)],'midday':[(270,590),(1050,505)],'afternoon':[(3,560),(1205,522)],'tea':[(3,560),(1190,452)],'dusk':[(200,430),(1190,622)],'weekend':[(262,473),(740,560)],'breath':[(205,500),(1210,455)]}
SOL={'dawn':(1200,380,110),'midday':(1209,186,155),'afternoon':(1230,462,52)}
X={'midday':[(1058,512),(1055,494),(1052,476),(1068,465),(1100,456),(1140,446),(1172,433)],'weekend':[(242,400),(225,406),(201,413),(202,417),(215,421),(232,427),(240,433),(235,441),(215,447),(206,455),(207,462),(220,469),(245,472),(262,473)],'dawn':[(1095,463),(1160,447),(1220,431),(1280,423),(1325,421)],'afternoon':[(962,497),(1024,500),(1092,510),(1160,524),(1218,522)],'tea':[(0,565),(68,568),(120,546),(170,516)],'dusk':[(1074,615),(1156,622)]}
for n in D:
    im=Image.open(S+n+'.webp').convert('L');w,h=im.size;L=np.asarray(im,np.float32)
    g=np.asarray(im.filter(ImageFilter.GaussianBlur(1)),np.float32)
    pts=[E[n][0]]+[(x,y) for x,y,r in D[n] if x<E[n][1][0]]+[E[n][1]]
    mi=Image.new('L',(w,h));dr=ImageDraw.Draw(mi)
    for (xa,ya),(xb,yb) in zip(pts,pts[1:]):
        N=xb-xa+1;lo=max(0,min(ya,yb)-45);hi=min(h,max(ya,yb)+45);H=hi-lo
        C=(g[lo:hi,xa:xb+1]/40.)**1.5;A=np.full(H,1e9,np.float32);A[ya-lo]=0;P=np.zeros((H,N),np.int32)
        for i in range(1,N):
            c=np.full((5,H),1e9,np.float32)
            for k,d in enumerate((-2,-1,0,1,2)):
                if d>0:c[k,d:]=A[:-d]+d*.35
                elif d<0:c[k,:d]=A[-d:]-d*.35
                else:c[k]=A
            b=c.argmin(0);P[:,i]=b-2;A=c[b,np.arange(H)]+C[:,i]
        y=yb-lo;poly=[]
        for i in range(N-1,-1,-1):
            poly.append((xa+i,y+lo));y=int(np.clip(y-P[y,i],0,H-1))
        dr.line(poly,fill=255,width=7,joint='curve')
    for x,y,r in D[n]: dr.ellipse((x-r-10,y-r-10,x+r+10,y+r+10),fill=255)
    if n in X: dr.line(X[n],fill=255,width=17,joint='curve')
    if n=='weekend': dr.line([(688,496),(750,513),(768,528)],fill=255,width=13)
    m=np.asarray(mi)>0
    # relleno vertical: textura de encima y de debajo, espejada
    F=L.copy()
    for x in np.where(m.any(0))[0]:
        ys=np.where(m[:,x])[0]
        for s in np.split(ys,np.where(np.diff(ys)>1)[0]+1):
            a,b=s[0],s[-1];k=np.arange(a,b+1);t=(k-a+1)/(b-a+2)
            up=L[np.clip(2*a-k-1,0,h-1),x];dn=L[np.clip(2*b-k+1,0,h-1),x];F[k,x]=up*(1-t)+dn*t
    fi=Image.fromarray(F.astype(np.uint8))
    sm=fi.resize((w//4,h//4),Image.BOX).filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.GaussianBlur(14))
    pap=np.asarray(sm.resize((w,h),Image.BICUBIC),np.float32)
    a=np.clip((pap-F-15)/118,0,1)**.82
    if n in SOL:
        x,y,r=SOL[n];yy,xx=np.mgrid[:h,:w];k=np.clip((np.hypot(xx-x,yy-y)-r)/10,0,1)
        if n!='midday': k=np.where(yy>y+(10 if n=='dawn' else 48),1,k)
        a=a*k
    if n=='afternoon': a[:330,820:]=0;a[330:470,1050:]*=.0
    a[:60]*=np.linspace(0,1,60)[:,None]
    yy,xx=np.mgrid[:h,:w]
    for x,y,r in D[n]: a=a*np.clip((np.hypot(xx-x,yy-y)-r-3)/16,0,1)
    A=(a*255).astype(np.uint8);A[A<10]=0
    Image.fromarray(np.dstack([np.zeros((h,w,3),np.uint8),A]),'RGBA').save(O+n+'.webp',quality=1,alpha_quality=40,method=6)
    print(n,os.path.getsize(O+n+'.webp')//1024,'KB',flush=True)
