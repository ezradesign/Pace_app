import math,random,urllib.parse
random.seed(7)
def rays():
    N=180;L=[]
    for i in range(N):
        a=2*math.pi*(i+random.uniform(-.16,.16))/N
        k=i%5
        largo=[.056,.026,.040,.022,.034][k]*random.uniform(.86,1.1)
        r0=.520+random.uniform(0,.004);r1=r0+largo
        w=[.0042,.0026,.0032,.0024,.0030][k]*random.uniform(.85,1.15)
        # trazo de buril: ancho en la base, muere en punta
        c,s=math.cos(a),math.sin(a);X=lambda r,t:f"{(.66+r*c-t*s)*1000:.1f} {(.66+r*s+t*c)*1000:.1f}"
        L.append(f"M{X(r0,-w*.35)}L{X(r0+largo*.3,-w*.5)}L{X(r1,0)}L{X(r0+largo*.3,w*.5)}L{X(r0,w*.35)}Z")
    return "url(\"data:image/svg+xml,"+urllib.parse.quote(f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1320 1320'><path d='{''.join(L)}'/></svg>")+"\")"
R=rays()
off="[data-pace-sun]::before,[data-pace-sun]::after{content:none!important}\n"
D="var(--pace-dial-d)"
# baño de luz: detrás de la tinta, muere sobre el horizonte
def bano(f):return f"""
[data-pace-home-body] [data-pace-main-content]{{isolation:isolate}}
[data-pace-sun]{{z-index:-1!important}}
:root{{--l1:#E9BC62;--l2:#D08C58}}
[data-palette="oscuro"]{{--l1:#C08A3E;--l2:#A2603A}}
[data-pace-sun]::after{{content:''!important;position:absolute;left:50%;top:calc({D} * -.42);transform:translateX(-50%);
 width:calc({D} * 2.3);height:calc({D} * 1.42 - var(--pace-corte,0px));
 --c:color-mix(in oklab,var(--l1),var(--l2) calc(var(--pace-k,0) * 100%));
 background:radial-gradient(circle calc({D} * 1.12) at 50% calc({D} * .92),
  color-mix(in srgb,var(--c) {f}%,transparent) 40%,color-mix(in srgb,var(--c) {f*.72:.0f}%,transparent) 54%,color-mix(in srgb,var(--c) {f*.36:.0f}%,transparent) 70%,color-mix(in srgb,var(--c) {f*.11:.0f}%,transparent) 86%,transparent 100%)!important;
 -webkit-mask-image:linear-gradient(to top,transparent 0,#000 calc({D} * .34)),linear-gradient(transparent calc({D} * .20),rgb(0 0 0/.12) calc({D} * .27),rgb(0 0 0/.45) calc({D} * .36),rgb(0 0 0/.82) calc({D} * .47),#000 calc({D} * .60))!important;mask-image:linear-gradient(to top,transparent 0,#000 calc({D} * .34)),linear-gradient(transparent calc({D} * .20),rgb(0 0 0/.12) calc({D} * .27),rgb(0 0 0/.45) calc({D} * .36),rgb(0 0 0/.82) calc({D} * .47),#000 calc({D} * .60))!important;mask-composite:intersect!important}}
"""
rayos=f"""
[data-pace-sun]::before{{content:''!important;border-radius:0!important;
 width:calc({D} * 1.32)!important;height:calc({D} * 1.32)!important;opacity:calc(var(--pace-on,0) * (1 - .45 * var(--pace-pausado,0)))!important;
 --g:calc(var(--pace-bloque,0) * var(--barrido,296deg));
 background:conic-gradient(from calc(var(--barrido,296deg) * -.5),var(--tinta-r) 0 var(--g),var(--tinta-t) calc(var(--g) + 7deg))!important;
 -webkit-mask-image:{R},linear-gradient(to top,transparent calc({D} * .16 + var(--pace-corte,0px)),#000 calc({D} * .34 + var(--pace-corte,0px)))!important;
 mask-image:{R},linear-gradient(to top,transparent calc({D} * .16 + var(--pace-corte,0px)),#000 calc({D} * .34 + var(--pace-corte,0px)))!important;
 -webkit-mask-size:100% 100%!important;mask-size:100% 100%!important;mask-composite:intersect!important}}
:root{{--tinta-r:color-mix(in srgb,#263121 78%,transparent);--tinta-t:color-mix(in srgb,#263121 17%,transparent)}}
[data-palette="oscuro"]{{--tinta-r:color-mix(in srgb,#D9CDB2 62%,transparent);--tinta-t:color-mix(in srgb,#D9CDB2 13%,transparent)}}
"""
open('A.css','w').write(off+bano(40))
open('B.css','w').write(off+rayos)
open('C.css','w').write(off+"[data-pace-escena] [data-pace-home-body] [data-pace-main-content]:has([data-pace-dial-running])::before{opacity:.72!important}")
open('AB.css','w').write(off+bano(26)+rayos)
