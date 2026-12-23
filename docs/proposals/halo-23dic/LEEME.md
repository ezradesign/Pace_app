# Halo del pomodoro: prototipos A, B y C (23 dic. 2026)

**Estado:** a Ez le gusta la A («me gusta luz detrás del dibujo», 23 dic.), pero quiere decidirlo con calma: no montar
nada hasta que lo confirme. Nada de esto está en la app: solo se ha probado inyectando CSS sobre la 0.224.0.

Ez: «ahora el halo del pomodoro no funciona nada bien con el nuevo diseño». Con un Foco en marcha parece un neón sobre
el grabado, tapa el dibujo junto al aro, mancha las tarjetas de Estira y Mueve, y usa rosas y violetas ajenos a la paleta.

- **A · Luz detrás del dibujo** (`A.css`): la luz pasa detrás de la tinta, de miel a terracota, y muere antes de las tarjetas.
- **B · Rayos a tinta** (`B.css`): trazos alrededor del aro que se marcan según avanza el bloque.
- **C · Sin halo** (`C.css`): solo el aro, y el paisaje al 72 % durante el Foco en vez de al 50 %.

`A.css` y `B.css` salen de `gen.py`; `C.css` también.

## Ver las capturas otra vez

Las tres láminas `.jpg` están aquí solo para decidir (1,3 MB). **No llevarlas a `main`** (H11A): al montar la elegida, el PR sale
de una rama nueva sin ellas. Para rehacerlas, los guiones escriben en `/tmp/h`:

    mkdir -p /tmp/h && cp docs/proposals/halo-23dic/* /tmp/h/
    python3 -m http.server 4599 &        # desde la raíz del repositorio
    cd /tmp/h
    node shot.js a - ; node shot.js A A.css ; node shot.js B B.css ; node shot.js C C.css
    node lam.js /tmp/h                    # monta las tres láminas comparativas

Hace falta Playwright con Chromium. `ONLY=esc-crema-trigal-m12` limita `shot.js` a una captura.

## Al montar la elegida

- `app/main/_responsive.sol.js`: los dos pseudos de `[data-pace-sun]`, que son el halo de hoy.
- `app/main/_responsive.atmosfera.js`: los degradados y máscaras que usan.
- `app/tokens.css` (`--sun-*`) y `app/main/_responsive.luz.js`: los colores, en claro y en oscuro.
- `app/paisaje/relieve.css.jsx`: el orden de capas (A) y la opacidad del paisaje durante el Foco (C).
- `app/focus/FocusTimer.luz.jsx` ya publica hora, intensidad, pausa y avance: no debería hacer falta tocarlo.
- Convertir los `!important` del prototipo en reglas normales y añadir a la A el grano contra las bandas.
- En la B, `--barrido` está fijo en 296 grados; hay que publicar el que mide `TimerDial.jsx`.

Sin comprobar: Pausa y Larga, el Foco pausado, 360 px, el scroll, el rendimiento y las pruebas `home-luz*.spec.js`,
que describen el halo actual y pueden necesitar cambios.
