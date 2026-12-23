# Página de venta: la maqueta del 23 de diciembre

Para seguir sin la carpeta del proyecto ni la maqueta privada de la otra cuenta. **Ez aún no ha dicho si se monta o si quiere
cambios.** No se ha tocado la web.

## Qué hay aquí

| Archivo | Qué es |
|---|---|
| `premium-index.html` | La página ya hecha: es `premium/index.html` de `main` + PR 24 con los cambios aplicados. Montarla es ponerla en su sitio. |
| `pagina.py` | Lo que la genera, para retocarla. Falla si `premium/index.html` ha cambiado en un punto que toca. |
| `fotos.js` | Capturas a 360, 768, 900, 1000 y 1280 px, en claro, oscuro, español e inglés. |

Las capturas no están por la regla de peso de `CLAUDE.md`; salen en un minuto:

1. Un árbol aparte con `main` y el PR 24 dentro (sus fotos son las que usa la página):
   `git worktree add --detach /tmp/w origin/main` y, en él, `git merge --no-commit origin/claude/project-thread-n1l394`.
2. `python3 docs/proposals/venta-web-23dic/pagina.py /tmp/w /tmp/maqueta.html`. El HTML sale suelto, con las imágenes
   dentro: se abre en el navegador o se sube como artefacto privado para enseñárselo a Ez. Lleva la venta encendida.
3. `node docs/proposals/venta-web-23dic/fotos.js /tmp/maqueta.html /tmp`.

## Lo que Ez ha dicho

- La primera vuelta (D), rechazada: «muy recargada y pierde la esencia». Se conserva el diseño que ya había, nada inventado que
  no salga en la app, y sus glifos.
- Le gustan: los paisajes de fondo, la app en grande, la tira de las cuatro pausas con glifos y «Así se ve PACE completo».
- La vuelta F añadió hojas para «Gratis» y «PACE completo», las capturas antes que esos dos, la línea del margen y el inglés.
- La vuelta G quitó la tarjeta «Media jornada», que repetía la captura, y centró la portada entre el trigo y el molino.
- Esta vuelta (H) lleva lo último que pidió: un 25 % menos de aire entre secciones, el titular y su texto un 14 % más pequeños, el
  botón ES·EN a la altura de lo más alto del titular, las tarjetas cortas con la composición de antes (glifo arriba, dibujo
  grande) y los glifos de sección redibujados con el trazo de `ActivityBar.jsx`. La barra que se llena al bajar «me encanta».

## Al montarla

- La página usa cuatro dibujos nuevos, `premium/pausa-*.webp` (unos 200 KB en total). Los crea `pagina.py` y hay que subirlos con ella.
- `premium/index.html` queda con `ENLACE_VIDA = null`: la venta sigue apagada. Falta repasar cómo se ve así, con su nota, y
  los textos de `data-v1`, que no se han tocado en esta vuelta.
- El archivo pasa de 500 líneas (556): ver si `verify` lo mide y trocearlo si hace falta.
- Pruebas que miran esta página: `premium-pagina`, `compra-solo-vida`, `verify.promesas` y `verify.dia-v1`.
- PR a `main`, y no se junta sin el «júntalo» de Ez. Va después del PR 24, o con él dentro.
