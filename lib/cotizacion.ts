import { z } from 'zod'
import { SERVICIOS_FORM } from './site'

// Validación compartida entre el formulario (navegador) y la API (servidor).
export const cotizacionSchema = z.object({
  nombre: z.string().trim().min(2, 'Escribe tu nombre.').max(80, 'Máximo 80 caracteres.'),
  empresa: z.string().trim().max(120, 'Máximo 120 caracteres.').optional().default(''),
  telefono: z
    .string()
    .trim()
    .min(8, 'Escribe un teléfono válido.')
    .max(25, 'Escribe un teléfono válido.')
    .regex(/^[+\d][\d\s().-]+$/, 'Escribe un teléfono válido.'),
  email: z.string().trim().max(120, 'Máximo 120 caracteres.').pipe(z.email('Escribe un correo válido.')),
  servicio: z.enum(SERVICIOS_FORM, 'Elige un servicio.'),
  comuna: z.string().trim().max(80, 'Máximo 80 caracteres.').optional().default(''),
  mensaje: z.string().trim().max(2000, 'Máximo 2000 caracteres.').optional().default(''),
  // Campo trampa para bots: las personas no lo ven y debe llegar vacío.
  website: z.string().max(0).optional().default(''),
})

export type Cotizacion = z.infer<typeof cotizacionSchema>

export function erroresPorCampo(error: z.ZodError) {
  const out: Record<string, string> = {}
  for (const issue of error.issues) {
    const k = String(issue.path[0] ?? '')
    if (k && !out[k]) out[k] = issue.message
  }
  return out
}
