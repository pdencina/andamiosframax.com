// Configuración que cambia entre la etapa de propuesta y el sitio en producción.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://propuesta-andamios-framax.vercel.app'
).replace(/\/$/, '')

// Mientras SITIO_PUBLICO no sea "1", el sitio pide clave, muestra la cinta de
// "propuesta" y no se indexa en Google. Al lanzar, poner SITIO_PUBLICO=1 en Vercel.
export const sitioPublico = process.env.SITIO_PUBLICO === '1'
