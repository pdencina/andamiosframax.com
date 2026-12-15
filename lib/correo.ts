import 'server-only'
import { Resend } from 'resend'
import type { Cotizacion } from './cotizacion'
import { SITE } from './site'
import { SITE_URL } from './env'

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export function correoConfigurado() {
  return Boolean(process.env.RESEND_API_KEY)
}

const remitente = () => process.env.RESEND_FROM_EMAIL || 'Andamios Framax <onboarding@resend.dev>'
const correosFrancisco = () =>
  (process.env.CONTACT_TO_EMAIL || SITE.email).split(',').map((s) => s.trim()).filter(Boolean)

// Envía el aviso de una cotización nueva al correo de Francisco.
// Responder ese correo le contesta directamente al cliente (reply-to).
export async function enviarAvisoCotizacion(c: Cotizacion, id?: string) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) throw new Error('Falta RESEND_API_KEY')

  const from = remitente()
  const to = correosFrancisco()
  const telLimpio = c.telefono.replace(/[^\d+]/g, '').replace(/^\+/, '')

  const filas: [string, string][] = [
    ['Nombre', c.nombre],
    ['Empresa', c.empresa || '—'],
    ['Teléfono', c.telefono],
    ['Email', c.email],
    ['Servicio', c.servicio],
    ['Comuna de la obra', c.comuna || '—'],
  ]

  const html = `<!DOCTYPE html><html lang="es"><body style="margin:0;background:#f4f8fc;font-family:Arial,Helvetica,sans-serif;color:#14213d">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f8fc;padding:24px 0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f1">
<tr><td style="background:#0e2a47;padding:22px 28px;border-bottom:5px solid #f2b705">
<div style="color:#8ec0f0;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase">Andamios Framax · Sitio web</div>
<div style="color:#ffffff;font-size:22px;font-weight:bold;margin-top:6px">Nueva solicitud de cotización</div>
</td></tr>
<tr><td style="padding:24px 28px">
<p style="margin:0 0 16px;font-size:15px"><b>${esc(c.nombre)}</b> pidió una cotización de <b>${esc(c.servicio)}</b> desde la página web.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px">
${filas.map(([k, v]) => `<tr><td style="padding:9px 0;border-bottom:1px solid #e2e8f1;color:#5b6b82;width:38%">${k}</td><td style="padding:9px 0;border-bottom:1px solid #e2e8f1;font-weight:bold">${esc(v)}</td></tr>`).join('')}
</table>
<div style="margin-top:18px;font-size:13px;color:#5b6b82;text-transform:uppercase;letter-spacing:1px;font-weight:bold">Detalle del proyecto</div>
<div style="margin-top:6px;background:#f4f8fc;border:1px solid #e2e8f1;border-radius:10px;padding:14px;font-size:14px;line-height:1.55;white-space:pre-wrap">${esc(c.mensaje || 'Sin detalle.')}</div>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:22px"><tr>
<td style="padding-right:10px"><a href="mailto:${esc(c.email)}?subject=${encodeURIComponent('Cotización Andamios Framax')}" style="display:inline-block;background:#1f6fc5;color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:12px 18px;border-radius:8px">Responder por correo</a></td>
<td><a href="https://wa.me/${esc(telLimpio)}" style="display:inline-block;background:#25d366;color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:12px 18px;border-radius:8px">Escribir por WhatsApp</a></td>
</tr></table>
</td></tr>
<tr><td style="padding:16px 28px;background:#f4f8fc;font-size:12px;color:#5b6b82">También puedes responder este correo directamente: le llega a ${esc(c.email)}.${id ? ` Ref. ${esc(id.slice(0, 8))}` : ''}</td></tr>
</table></td></tr></table></body></html>`

  const text =
    `Nueva solicitud de cotización desde el sitio web\n\n` +
    filas.map(([k, v]) => `${k}: ${v}`).join('\n') +
    `\n\nDetalle del proyecto:\n${c.mensaje || 'Sin detalle.'}\n\nResponde este correo para contestarle a ${c.email}.`

  const { data, error } = await new Resend(apiKey).emails.send({
    from,
    to,
    replyTo: c.email,
    subject: `Nueva cotización web · ${c.servicio} · ${c.nombre}`,
    html,
    text,
    headers: { 'X-Entity-Ref-ID': id || crypto.randomUUID() },
  })
  if (error) throw new Error(`Resend: ${error.name} ${error.message}`)
  return data?.id
}

// Confirmación automática para el cliente que pidió la cotización.
// Si el cliente responde este correo, la respuesta le llega a Francisco (reply-to).
// Para no servir de vía de spam hacia terceros, no repite el mensaje libre del formulario.
export async function enviarConfirmacionCliente(c: Cotizacion, id?: string) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) throw new Error('Falta RESEND_API_KEY')

  const primerNombre = c.nombre.trim().split(/\s+/)[0]
  const sitio = SITE_URL.replace(/^https?:\/\//, '')
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    `Hola, soy ${c.nombre}. Envié una solicitud de cotización de ${c.servicio} por la página web.`,
  )}`

  const filas: [string, string][] = [
    ['Servicio', c.servicio],
    ['Comuna de la obra', c.comuna || '—'],
    ['Teléfono de contacto', c.telefono],
  ]

  const html = `<!DOCTYPE html><html lang="es"><body style="margin:0;background:#f4f8fc;font-family:Arial,Helvetica,sans-serif;color:#14213d">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f8fc;padding:24px 0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f1">
<tr><td style="background:#0e2a47;padding:22px 28px;border-bottom:5px solid #f2b705">
<div style="color:#8ec0f0;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase">Andamios Framax</div>
<div style="color:#ffffff;font-size:22px;font-weight:bold;margin-top:6px">Recibimos tu solicitud de cotización</div>
</td></tr>
<tr><td style="padding:24px 28px;font-size:15px;line-height:1.6">
<p style="margin:0 0 12px">Hola <b>${esc(primerNombre)}</b>,</p>
<p style="margin:0 0 12px">Gracias por escribirnos. Tu solicitud ya está en manos del equipo de <b>Andamios Framax</b> y te contactaremos a la brevedad para preparar tu presupuesto.</p>
<p style="margin:0 0 16px">Este es el resumen de lo que nos enviaste:</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px">
${filas.map(([k, v]) => `<tr><td style="padding:9px 0;border-bottom:1px solid #e2e8f1;color:#5b6b82;width:42%">${k}</td><td style="padding:9px 0;border-bottom:1px solid #e2e8f1;font-weight:bold">${esc(v)}</td></tr>`).join('')}
</table>
<p style="margin:20px 0 12px">¿Tienes algo urgente o quieres agregar detalles? Escríbenos por WhatsApp o simplemente responde este correo.</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="padding-right:10px"><a href="${esc(wa)}" style="display:inline-block;background:#25d366;color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:12px 18px;border-radius:8px">Escribir por WhatsApp</a></td>
<td><a href="${esc(SITE.telefonoHref)}" style="display:inline-block;background:#1f6fc5;color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:12px 18px;border-radius:8px">Llamar ${esc(SITE.telefono)}</a></td>
</tr></table>
<p style="margin:22px 0 0">Saludos,<br><b>Equipo Andamios Framax</b></p>
</td></tr>
<tr><td style="padding:16px 28px;background:#f4f8fc;font-size:12px;line-height:1.5;color:#5b6b82">
${esc(SITE.nombre)} (antes ${esc(SITE.nombreAnterior)}) · ${esc(SITE.direccion)} · <a href="${esc(SITE_URL)}" style="color:#1f6fc5">${esc(sitio)}</a><br>
Recibiste este correo porque pediste una cotización en nuestro sitio web. Si no fuiste tú, puedes ignorarlo.${id ? ` Ref. ${esc(id.slice(0, 8))}` : ''}
</td></tr>
</table></td></tr></table></body></html>`

  const text =
    `Hola ${primerNombre},\n\n` +
    `Gracias por escribirnos. Tu solicitud ya está en manos del equipo de Andamios Framax y te contactaremos a la brevedad para preparar tu presupuesto.\n\n` +
    filas.map(([k, v]) => `${k}: ${v}`).join('\n') +
    `\n\n¿Algo urgente? WhatsApp: https://wa.me/${SITE.whatsapp} · Teléfono: ${SITE.telefono}\n` +
    `También puedes responder este correo.\n\nSaludos,\nEquipo Andamios Framax\n${SITE_URL}`

  const { data, error } = await new Resend(apiKey).emails.send({
    from: remitente(),
    to: [c.email],
    replyTo: correosFrancisco(),
    subject: 'Recibimos tu solicitud de cotización · Andamios Framax',
    html,
    text,
    headers: { 'X-Entity-Ref-ID': `${id || crypto.randomUUID()}-cliente` },
  })
  if (error) throw new Error(`Resend: ${error.name} ${error.message}`)
  return data?.id
}
