/* PACE · cobro/correo.js — EL CÓDIGO, TAMBIÉN POR CORREO
   ============================================================
   Quien paga ve su código en /gracias; si cierra la página antes de guardarlo, le queda este
   correo. Lo manda /api/stripe con Resend al firmar una compra, a la dirección con la que se
   pagó, que viene en el aviso de Stripe. Esa dirección se usa y se olvida: en `VENTAS` queda
   solo la marca de que salió, con el número de la compra.

   · correoComprador: del aviso, a quién y en qué idioma. Stripe dice el idioma solo si el enlace
     de pago lo llevaba (`?locale=es`); sin él, el correo va en los dos.
   · correoDelCodigo: el asunto, el texto y el HTML. Sin imágenes ni nada de fuera: muchos correos
     las bloquean, y una imagen diría cuándo se abre.
   · mandarCodigo: 'enviado' | 'repetido' | 'rechazado' (esta dirección no va a valer nunca) | 'luego' (Resend no
     contesta, está lleno o su llave o su dominio aún no valen: Stripe volverá a mandar el aviso).

   REPETIDO NO LLEGA DOS VECES: la llave `Idempotency-Key` de Resend es la compra. Un 409 es otro
   envío de la misma compra, ya hecho o en marcha: no se marca como enviado, porque si el que está
   en marcha falla, su aviso se repite y tiene que poder mandarlo.

   No se encienden en Resend los seguimientos de aperturas ni de clics: el de clics cambiaría el
   enlace, que lleva el código, por uno suyo. */

const RESEND = 'https://api.resend.com/emails';
const REMITENTE = 'PACE <codigo@pacegrass.app>';
/* El de privacy.html y /recuperar: a él se contesta. */
const CORREO_DE_EZ = 'hola.ezradesign@gmail.com';
const WEB = 'https://pacegrass.app';
/* Stripe espera la respuesta del aviso para llevar al comprador a /gracias: no se le hace esperar más. */
const ESPERA_MS = 5000;

const CORREO = /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;

const TX = {
  es: {
    asunto: 'Tu código de PACE completo',
    titulo: 'Gracias. PACE completo ya está listo.',
    abrir: 'Abrir PACE con tu código',
    guardalo: 'Guarda este correo: con ese enlace también se abre en otro navegador o en otro ordenador. Si lo prefieres, pega el código en PACE, en Ajustes › PACE completo:',
    prueba: 'Es una compra de prueba: el código vale tres días.',
    pies: [
      ['Si pierdes el código, lo recuperas con el correo de la compra y el número del recibo de Stripe:', '/recuperar/'],
      ['Si cambias de idea, tienes 14 días para desistir, sin dar motivos:', '/desistir/'],
    ],
    fin: 'Si algo no cuadra, contesta a este correo.',
  },
  en: {
    asunto: 'Your PACE Complete code',
    titulo: 'Thank you. PACE Complete is ready.',
    abrir: 'Open PACE with your code',
    guardalo: 'Keep this email: the same link also opens it in another browser or on another computer. If you prefer, paste the code in PACE, in Settings › PACE Complete:',
    prueba: 'This is a test purchase: the code lasts three days.',
    pies: [
      ['If you lose the code, get it back with your purchase email and the receipt number from Stripe:', '/recuperar/'],
      ['If you change your mind, you have 14 days to withdraw, without giving a reason:', '/desistir/'],
    ],
    fin: 'If something does not add up, reply to this email.',
  },
};

/* evento -> { correo, idiomas } | null si el aviso no trae una dirección que valga. */
export function correoComprador(evento) {
  const o = evento && evento.data && evento.data.object;
  const correo = String((o && o.customer_details && o.customer_details.email) || '').trim();
  if (correo.length > 254 || !CORREO.test(correo)) return null;
  const local = String(o.locale || '').slice(0, 2).toLowerCase();
  return { correo, idiomas: local === 'es' || local === 'en' ? [local] : ['es', 'en'] };
}

function bloqueTexto(t, codigo, enlace, prueba) {
  return [t.titulo, '', t.abrir + ':', enlace, '', t.guardalo, '', codigo, '']
    .concat(prueba ? [t.prueba, ''] : [])
    .concat(...t.pies.map(([frase, ruta]) => [frase, WEB + ruta, '']))
    .concat([t.fin]).join('\n');
}

/* El código es base64url y puntos: no hay nada que escapar. Colores fijos, los de la web en claro. */
function bloqueHtml(t, idioma, codigo, enlace, prueba) {
  const p = (texto, estilo) => '<p style="margin:0 0 16px;' + (estilo || '') + '">' + texto + '</p>';
  return '<div lang="' + idioma + '" style="padding:28px 24px;background:#F2EDE0;color:#1F1C17;font:16px/1.6 -apple-system,\'Segoe UI\',Roboto,Arial,sans-serif">' +
    '<h1 style="margin:0 0 20px;font:italic 400 28px/1.2 Georgia,serif;color:#1F1C17">' + t.titulo + '</h1>' +
    p('<a href="' + enlace + '" style="display:inline-block;padding:12px 26px;border-radius:999px;background:#50624D;color:#F2EDE0;font:italic 400 18px/1.2 Georgia,serif;text-decoration:none">' + t.abrir + '</a>') +
    p(t.guardalo) +
    p(codigo, 'padding:14px 16px;border:1px dashed #B8AD8E;border-radius:12px;background:#EAE4D4;font:13px/1.5 Consolas,Menlo,monospace;word-break:break-all') +
    (prueba ? p(t.prueba) : '') +
    t.pies.map(([frase, ruta]) => p(frase + ' <a href="' + WEB + ruta + '" style="color:#3E5A3A">pacegrass.app' + ruta.replace(/\/$/, '') + '</a>', 'font-size:14px;color:#4A453C')).join('') +
    p(t.fin, 'margin:0;font-size:14px;color:#4A453C') + '</div>';
}

/* -> { asunto, texto, html }. `prueba`: una compra del modo de prueba de Stripe. */
export function correoDelCodigo(codigo, idiomas, prueba) {
  const enlace = WEB + '/#codigo=' + encodeURIComponent(codigo);
  return {
    asunto: idiomas.map((i) => TX[i].asunto).join(' · '),
    texto: idiomas.map((i) => bloqueTexto(TX[i], codigo, enlace, prueba)).join('\n\n———\n\n') + '\n\nPACE · pacegrass.app\n',
    html: '<!doctype html><html lang="' + idiomas[0] + '"><head><meta charset="utf-8"></head><body style="margin:0;background:#F2EDE0">' +
      '<div style="max-width:560px;margin:0 auto">' +
      idiomas.map((i) => bloqueHtml(TX[i], i, codigo, enlace, prueba)).join('<hr style="margin:0 24px;border:0;border-top:1px solid #C9C0A8">') +
      '<p style="margin:0;padding:0 24px 28px;font:13px/1.6 Arial,sans-serif;color:#6F6858">PACE · pacegrass.app</p></div></body></html>',
  };
}

export async function mandarCodigo(clave, sesion, comprador, codigo, prueba) {
  const c = correoDelCodigo(codigo, comprador.idiomas, prueba);
  let estado = 0;
  try {
    const r = await fetch(RESEND, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + clave, 'Content-Type': 'application/json', 'Idempotency-Key': 'codigo-' + sesion },
      body: JSON.stringify({ from: REMITENTE, to: [comprador.correo], reply_to: CORREO_DE_EZ, subject: c.asunto, text: c.texto, html: c.html }),
      signal: AbortSignal.timeout(ESPERA_MS),
    });
    estado = r.status;
    if (r.ok) return 'enviado';
    if (estado === 409) return 'repetido';
  } catch (e) { /* sin red o sin respuesta a tiempo: luego */ }
  /* En el registro de Cloudflare, el número de la respuesta y nunca la dirección. */
  console.error('correo del código: Resend contestó ' + (estado || 'nada'));
  return estado === 400 || estado === 422 ? 'rechazado' : 'luego';
}
