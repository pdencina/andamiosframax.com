// Configuración que cambia entre la vista previa y el sitio publicado.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.andamiosframax.com'
).replace(/\/$/, '')

// El sitio está publicado: sin clave y visible para Google.
// Para volver a cerrarlo con clave (por ejemplo, durante una mantención),
// poner SITIO_PUBLICO=0 en Vercel y volver a publicar.
export const sitioPublico = process.env.SITIO_PUBLICO !== '0'
