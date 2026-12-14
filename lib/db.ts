import 'server-only'
import { createClient } from '@supabase/supabase-js'
import type { Cotizacion } from './cotizacion'

// Respaldo de cada cotización en Supabase. Solo se usa en el servidor con la
// service role key; la tabla tiene RLS activo y ninguna política pública.
function cliente() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

export function dbConfigurada() {
  return cliente() !== null
}

export async function guardarCotizacion(c: Cotizacion, meta: { ip: string | null; userAgent: string | null }) {
  const db = cliente()
  if (!db) return null
  const { data, error } = await db
    .from('cotizaciones')
    .insert({
      nombre: c.nombre,
      empresa: c.empresa || null,
      telefono: c.telefono,
      email: c.email,
      servicio: c.servicio,
      comuna: c.comuna || null,
      mensaje: c.mensaje || null,
      ip: meta.ip,
      user_agent: meta.userAgent?.slice(0, 300) ?? null,
    })
    .select('id')
    .single()
  if (error) throw new Error(`Supabase: ${error.message}`)
  return data.id as string
}

export async function marcarCorreo(id: string, enviado: boolean, detalle?: string) {
  const db = cliente()
  if (!db) return
  await db
    .from('cotizaciones')
    .update({ correo_enviado: enviado, correo_detalle: detalle?.slice(0, 300) ?? null })
    .eq('id', id)
}
