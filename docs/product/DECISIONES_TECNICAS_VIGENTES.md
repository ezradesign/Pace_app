# PACE · Decisiones técnicas vigentes

> **GOBIERNA.** Reglas de ingeniería y de producto que siguen en vigor: existen para que no se
> reintroduzcan regresiones ya resueltas. **No son historia**: se consultan antes de tocar el
> subsistema correspondiente.

Son más de 600 KB, repartidos por temas en `docs/product/decisiones/`. **No abras un archivo entero**: hay filas
de hasta 6 KB. Se busca en todos a la vez, porque una regla puede tocar dos temas, en dos pasos:

```bash
# 1. Qué filas hablan de esto: solo archivo, línea y título
grep -rniE 'palabra|nombreDeFuncion' docs/product/decisiones | cut -c1-260 | head -20
# 2. La fila que toca, entera
sed -n '45p' docs/product/decisiones/ritmo.md
```

| Archivo | De qué va |
|---|---|
| [`cobro.md`](./decisiones/cobro.md) | Cobro, licencias, PACE completo y páginas de venta |
| [`movil.md`](./decisiones/movil.md) | Android, iPhone, Capacitor y Play |
| [`ritmo.md`](./decisiones/ritmo.md) | «A tu ritmo», calendario y avisos de jornada |
| [`foco.md`](./decisiones/foco.md) | Foco, aro, luz y miniventana |
| [`respira.md`](./decisiones/respira.md) | Respira, voz, música y sonido |
| [`cuerpo.md`](./decisiones/cuerpo.md) | Mueve, Estira, sesiones guiadas y rutinas |
| [`stats.md`](./decisiones/stats.md) | Estadísticas, logros, Hidrátate y eventos |
| [`datos.md`](./decisiones/datos.md) | Estado, copia de seguridad y fechas |
| [`pantalla.md`](./decisiones/pantalla.md) | Home, barra lateral, estilos, textos y accesibilidad |
| [`build.md`](./decisiones/build.md) | Build, service worker, pruebas, CI y método |

Una decisión nueva entra como fila arriba del todo de su tema, corta: la regla, el porqué y la prueba que la
vigila. Si solo cambia una parte, se marca `SUPERSEDED` en esa parte. Si deja de valer entera, la fila pasa a
`docs/archive/DECISIONES_TECNICAS_SUSTITUIDAS.md` con lo que la sustituye: aquí solo queda lo que rige (Ez,
D5A del 23 nov. 2026).
