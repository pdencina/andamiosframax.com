// Configuración que cambia entre la vista previa y el sitio publicado.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.andamiosframax.com'
).replace(/\/$/, '')

// Mientras SITIO_PUBLICO no sea "1", el sitio pide clave y no se indexa en Google.
// Al lanzar, poner SITIO_PUBLICO=1 en Vercel.
export const sitioPublico = process.env.SITIO_PUBLICO === '1'
