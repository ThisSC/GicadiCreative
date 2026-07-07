// Vercel Serverless Function — recibe el POST del formulario de /contacto
// y envía el mensaje por correo a GICADI Creative usando la API de Resend
// (https://resend.com). No requiere SMTP ni exponer la contraseña de Gmail.
//
// Configuración requerida en Vercel (Project Settings → Environment Variables):
//   RESEND_API_KEY   -> API key de tu cuenta de Resend (resend.com/api-keys)
//   CONTACT_TO_EMAIL -> correo donde deben llegar los mensajes (gicadicreative@gmail.com)
//
// Mientras no verifiques un dominio propio en Resend, el correo se envía
// desde "onboarding@resend.dev" (dominio compartido de pruebas de Resend) —
// esto SÍ llega a la bandeja de entrada, solo cambia la dirección "de".

export const config = { runtime: 'nodejs' };

function escapeHtml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Método no permitido' });

  try {
    const { name, email, phone, message, website } = req.body || {};

    // Honeypot anti-spam: campo oculto que un bot llenaría y un humano no ve.
    if (website) return res.status(200).json({ ok: true });

    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'Faltan campos requeridos.' });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL || 'gicadicreative@gmail.com';

    if (!apiKey) {
      console.error('RESEND_API_KEY no está configurada en Vercel.');
      return res.status(500).json({ ok: false, error: 'Servicio de correo no configurado.' });
    }

    const html = `
      <h2>Nuevo mensaje desde gicadicreative.com</h2>
      <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
      <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
      <p><strong>Teléfono:</strong> ${escapeHtml(phone || 'No indicado')}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
    `;

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'GICADI Creative <onboarding@resend.dev>',
        to: [to],
        reply_to: email,
        subject: `Nuevo contacto de ${name} — sitio web GICADI`,
        html
      })
    });

    if (!resendResponse.ok) {
      const errText = await resendResponse.text();
      console.error('Error de Resend:', errText);
      return res.status(502).json({ ok: false, error: 'No se pudo enviar el correo.' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Error en /api/contact:', err);
    return res.status(500).json({ ok: false, error: 'Error interno del servidor.' });
  }
}
