# Relevo del 22 de diciembre de 2026

> **Superado el 23 dic.:** el PR #22 ya está en `main` (0.223.0) y el #18 es la 0.224.0. Manda el primer relevo de
> `docs/traspaso/LEEME.md`. Esto queda como contexto.

Para el Claude que sigue desde la otra cuenta. Va en la rama del PR #22 porque nada de esto está aún en `main`. Lo de aquí
manda sobre `STATE.md` y `docs/traspaso/LEEME.md` de `main`, que son del 9 de diciembre. La versión buena de esos dos está en la
rama del PR #21. Estados comprobados en GitHub el 22 dic. a las 19:55 (Madrid); antes de actuar, míralos otra vez.

## Cómo trabaja Ez

- En español, frases cortas. A «¿qué toca?», **una sola cosa**.
- **Gastar pocos tokens**: leer solo lo que haga falta, sin subagentes, pocos hilos y respuestas cortas.
- Lo visual se le enseña para que lo pruebe. **Nada se junta en `main` sin su «júntalo»**, ni con el CI en rojo.

## El rumbo (Ez, 22 dic.)

- **Escritorio y web, por delante de Android e iPhone.** Cambia el plan del 9 dic. Dejar el móvil en pausa sin borrar nada es una
  propuesta de Claude: Ez no la ha confirmado. Tampoco ha contestado a «Windows antes que Mac».
- **La web**, muy atractiva y útil, para venderla.
- **El escritorio**, un icono en la bandeja que solo avisa cuando hace falta. Un panel pequeño, como el de una extensión del
  navegador, y las estadísticas para quien las abra. Se empezó por los avisos, probados antes en la web (PR #21).

## Lo que está abierto

`main` = 0.222.1 (`a23f661`).

| PR | Qué | Estado | Qué falta |
|---|---|---|---|
| [#21](https://github.com/ezradesign/pace_app/pull/21) · `claude/project-thread-l36wmm` | 0.224.0: recordatorio cada 50 min en la web, y los documentos partidos por temas para gastar menos | Aparte: a Ez no le convence (23 dic.) | Nada por ahora. No juntar ni cerrar |
| [#22](https://github.com/ezradesign/pace_app/pull/22) · `claude/project-thread-v3sekz` | La apariencia: paisajes a tinta y tarjetas con relieve. 0.223.0 | Listo sobre `main`, con los doce dibujos de Ez (23 dic.) | Su «júntalo», con el CI en verde |
| [#18](https://github.com/ezradesign/pace_app/pull/18) · `claude/web-cobra-9dic` | 0.223.0: la web cobra, 9,99 € de por vida, con la venta apagada hasta que haya enlace de Stripe | CI en verde, sin conflictos con `main` | Su «júntalo». Para vender: datos legales, Resend y Stripe, de Ez (`docs/launch/cobro-web.md`) |

Los #16, #19 y #20 son de Dependabot y están sin revisar (el #16 ya lo cubre el #18).

**Orden (23 dic.): #22 y luego #18.** El #18 choca en la versión, `index.html`, `sw.js`, `STATE.md` y otros: al ir detrás, se le junta
`main` y toma un número nuevo.

## El PR #22: la apariencia

- **Por qué:** Ez, 22 dic.: «se le ve muy plano, como una app hecha por alguien que no sabe»; mejorarla «sin perder nuestra esencia».
- **Decidido:** lo vio y dijo «mucho mejor»; se queda **con paisaje** y quiere **más imágenes de este tipo, para darle empaque y
  variedad**. El 23 dic., con los doce dibujos puestos: «Así está bien». Aún no ha dicho «júntalo».
- **Qué hay:** `app/paisaje/` (`paisaje.js` elige la escena por hora y las turna por días; `relieve.css.jsx` pinta y no cambia tamaños) y
  «El paisaje y el relieve» en `DESIGN_SYSTEM.md`. Las tintas salen de las láminas de los Caminos con `scripts/ingest-paisaje.py`.
- **Para verlo:** https://claude-project-thread-v3sekz.paceweb.pages.dev. Para cambiar de escena, en la consola:
  `document.documentElement.setAttribute('data-pace-escena', 'te')` (manana, mediodia, tarde, noche, finde, junco, te,
  prado-vaca, trigal, vinedo, pueblo-noche, lago, invierno, primavera, costa, otono).
- **Pruebas:** `npm run verify` pasa. El CI tumbó tres pruebas del diseño nuevo, ya arregladas sin tocarlas. Dos por lo que costaba de
  pintar, que retrasaba los cambios de color: `oscuro-2` (el desenfoque de detrás de los diálogos) y los colores de
  `tests/ajustes.spec.js` (las cuatro máscaras del paisaje, ahora una). La otra, `runner-circulo`, confundía el icono de las
  tarjetas con el círculo de la sesión. En local, `home-luz-curva` falló una vez entre 81 pruebas y luego pasó 16 de 16: sin causa
  encontrada. **Mira el CI de la última subida.** Si se añade un efecto a pantalla completa, medir antes el cambio de paleta:
  tiene que acabar en 640 ms.
- **Lo que falta:**
  1. El «júntalo» de Ez. Los doce dibujos los hizo con Codex (PR #23, ya dentro de esta rama) y están aprobados: no tocarlos.
     Suman 1,8 MB a lo que se descarga para funcionar sin conexión.
  2. **La página de entrada (la landing) sigue sin tocar.** Sería lo siguiente.

## El escritorio

- `feat/desktop` tiene solo documentos y maquetas: `AGENTS.md`, `docs/desktop/` y `docs/traspaso/desktop-28nov.md`.
- **Hay un prototipo de bandeja solo en el PC de Ez**, según esas notas, en la rama local `feat/desktop-d1-bandeja`. No está en GitHub.
  Ez tiene que subirlo: `git push -u origin feat/desktop-d1-bandeja`.
- Valores de partida que Ez aprobó: aviso cada 50 minutos, posponer 10, aviso visible 30 segundos.
- Lo siguiente: llevar `app/ritmo/ritmo.recordar.js` (del PR #21) a la bandeja.

## Ojo

- El lunes 21 dic. el CI de `main` salió en rojo cuatro veces por las mismas dos pruebas, `tests/sello-espera.spec.js` y
  `tests/sellos-juntos.spec.js`, sin cambiar el código. Está sin mirar; puede que solo fallen en lunes.
- No está en el repositorio: el prototipo de bandeja y las llaves y contraseñas, que tiene Ez. La página privada de comparación «Antes /
  Después» tampoco, pero la sustituye la vista previa del PR #22.

## Qué toca

**Que Ez diga «júntalo» al PR #22.**
