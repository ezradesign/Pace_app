# Halo del pomodoro: prototipos A, B y C (23 dic. 2026)

**Estado:** Ez pidió montar la A y está en la 0.226.0. B y C quedan aquí por si cambia de idea. Las capturas de la
propuesta: https://github.com/ezradesign/Pace_app/tree/c6e878992fed1a409ece9845044e95955e8bbcba/docs/proposals/halo-23dic

Ez: «ahora el halo del pomodoro no funciona nada bien con el nuevo diseño». Con un Foco en marcha parece un neón sobre
el grabado, tapa el dibujo junto al aro, mancha las tarjetas de Estira y Mueve, y usa rosas y violetas ajenos a la paleta.

- **A · Luz detrás del dibujo** (`A.css`): la luz pasa detrás de la tinta, de miel a terracota, y muere antes de las tarjetas.
- **B · Rayos a tinta** (`B.css`): trazos alrededor del aro que se marcan según avanza el bloque.
- **C · Sin halo** (`C.css`): solo el aro, y el paisaje al 72 % durante el Foco en vez de al 50 %.

`A.css` y `B.css` salen de `gen.py`; `C.css` también.

## Ver las capturas otra vez

Para rehacerlas sobre la 0.224.0, los guiones escriben en `/tmp/h`:

    mkdir -p /tmp/h && cp docs/proposals/halo-23dic/* /tmp/h/
    python3 -m http.server 4599 &        # desde la raíz del repositorio
    cd /tmp/h
    node shot.js a - ; node shot.js A A.css ; node shot.js B B.css ; node shot.js C C.css
    node lam.js /tmp/h                    # monta las tres láminas comparativas

Hace falta Playwright con Chromium. `ONLY=esc-crema-trigal-m12` limita `shot.js` a una captura.
