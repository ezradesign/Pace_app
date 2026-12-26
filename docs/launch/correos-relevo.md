# Correos y lista «Avísame»: por dónde va (26 dic. 2026)

Para seguir desde otra cuenta de Claude sin preguntar nada a Ez. Sin claves: las pega siempre Ez en la web.
Las guías: `cobro-web.md` §6 (el correo con el código), `desistir.md` (Resend) y `avisame.md` (la lista).

## Hecho

- **El código de la compra, también por correo** (PR #29, junto el 26 dic.): `cobro/correo.js` y
  `functions/api/stripe.js`. Apagado mientras no esté `RESEND_CLAVE`.
- **El almacén de la lista en Cloudflare** (cuenta Pace-App): KV `pace-avisame`, con los datos en la UE. Conectado como
  `AVISAME` al proyecto `paceweb` **solo en vista previa (Preview)**, no en Producción. Probado: guarda bien.
  Dentro hay una dirección inventada, `prueba@example.com`: se borra antes de abrir la lista, con el sí de Ez (ya preguntado).

## Falta, en este orden

1. **La cuenta de Resend, hecha** (Ez, 26 dic.). Falta que Ez entre en ella desde el navegador interno de Claude.
2. **El dominio `pacegrass.app` en Resend**, región de Irlanda, y sus registros en Cloudflare (`desistir.md`, pasos 2 y 3).
   Dar permiso a Resend en Cloudflare lo hace o lo aprueba Ez. Sin seguimiento de clics ni de aperturas.
3. **Ez: la llave** «PACE web», de solo envío, pegada como secreto `RESEND_CLAVE` en Cloudflare › `paceweb` › Producción.
   Al ponerla se abre también `/desistir`, y su enlace sale en el pie de `/premium`.
4. **Claude:** volver a desplegar Producción, pedir a Stripe (modo de prueba) que reenvíe el
   `checkout.session.completed` de una compra de prueba y mirar que llega el correo. La compra de Ez es del 23 dic. y sirve tres
   días: pasada esa fecha hace falta otra compra de prueba (tarjeta 4242).
5. **Probar `/desistir`** con los datos de Ez: llegan dos correos.

## Antes de abrir la lista al público

- **El gestor:** Ez le pregunta si aplazar los datos legales valía solo para el alta o también para lo que se publica en la web.
  Vale también antes de encender la venta real.
- **La privacidad:** el nombre de quien guarda los correos, en `privacy.html` (comentario `RESPONSABLE`), en los dos idiomas.
- Y entonces, `avisame.md`: conectar `AVISAME` en Producción y volver a desplegar. **Eso abre la lista.**
