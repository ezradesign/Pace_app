# Correos y lista «Avísame»: por dónde va (26 dic. 2026)

Para seguir desde otra cuenta de Claude sin preguntar nada a Ez. Sin claves: las pega siempre Ez en la web.
Las guías: `cobro-web.md` §6 (el correo con el código), `desistir.md` (Resend) y `avisame.md` (la lista).

## Hecho

- **El código de la compra, también por correo** (PR #29, junto el 26 dic.): `cobro/correo.js` y
  `functions/api/stripe.js`. **Funciona en Producción desde el 26 dic.:** compra de prueba, correo entregado según Resend, y a Ez
  le llegó el código.
- **Resend**: cuenta de Ez, dominio `pacegrass.app` verificado (Irlanda, sin seguimiento de clics ni de aperturas) y llave
  «PACE web», de solo envío, guardada como secreto `RESEND_CLAVE` en Cloudflare › `paceweb` › Producción. En el DNS de Cloudflare
  hay cuatro registros suyos, sin proxy, que no se borran: CNAME `rsend` y `send`, y TXT `resend._domainkey` y `_dmarc`.
- **`/desistir`, abierto** con esa misma llave, y enlazado desde el pie de `/premium`. Falta probar que manda sus dos correos.
- **El almacén de la lista en Cloudflare** (cuenta Pace-App): KV `pace-avisame`, con los datos en la UE. Conectado como
  `AVISAME` al proyecto `paceweb` **solo en vista previa (Preview)**, no en Producción. Probado: guarda bien.
  Dentro hay una dirección inventada, `prueba@example.com`: se borra antes de abrir la lista, con el sí de Ez (ya preguntado).

## Falta

1. **Probar `/desistir`** con los datos de Ez: llegan dos correos, uno a Ez y otro a quien desiste.

Para otra compra de prueba (tarjeta 4242), poner **un correo propio**: la del 23 dic. llevaba uno inventado de un dominio que
existe, y el código le habría llegado a un desconocido.

## Antes de abrir la lista al público

- **Lo que dijo el gestor (Ez, 26 dic.):** los datos legales se ponen todos cuando haya una primera venta efectiva; antes no compensa
  comprometer su dirección ni alquilar otra. Es lo que Ez ya había decidido el 5 nov. (`DECISIONES_PRODUCTO.md`). Ojo:
  `legal-web.md` dice que la ley pide el nombre y la dirección de quien vende **antes** de la compra. Ez aún no ha dicho que se
  abra ni la lista ni la venta.
- **La privacidad:** el nombre de quien guarda los correos, en `privacy.html` (comentario `RESPONSABLE`), en los dos idiomas.
- Y entonces, `avisame.md`: conectar `AVISAME` en Producción y volver a desplegar. **Eso abre la lista.**
