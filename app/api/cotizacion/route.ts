import { NextResponse, type NextRequest } from 'next/server'
import { cotizacionSchema, erroresPorCampo } from '@/lib/cotizacion'
import { correoConfigurado, enviarAvisoCotizacion, enviarConfirmacionCliente } from '@/lib/correo'
import { dbConfigurada, guardarCotizacion, marcarCorreo } from '@/lib/db'

// Límite simple por IP para frenar abusos (por instancia del servidor).
const VENTANA_MS = 10 * 60 * 1000
const MAX_POR_VENTANA = 5
const intentos = new Map<string, number[]>()

function limitado(ip: string) {
  const ahora = Date.now()
  const lista = (intentos.get(ip) || []).filter((t) => ahora - t < VENTANA_MS)
  lista.push(ahora)
  intentos.set(ip, lista)
  if (intentos.size > 5000) intentos.clear()
  return lista.length > MAX_POR_VENTANA
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null
  if (ip && limitado(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Recibimos varias solicitudes seguidas. Espera unos minutos.' },
      { status: 429 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Solicitud inválida.' }, { status: 400 })
  }

  // Bot que completó el campo trampa: respondemos ok sin hacer nada.
  if (body && typeof body === 'object' && 'website' in body && (body as { website?: unknown }).website) {
    return NextResponse.json({ ok: true })
  }

  const parsed = cotizacionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Revisa los campos marcados.', campos: erroresPorCampo(parsed.error) },
      { status: 400 },
    )
  }
  const c = parsed.data

  if (!correoConfigurado() && !dbConfigurada()) {
    console.error('[cotizacion] Ni RESEND_API_KEY ni Supabase están configurados')
    return NextResponse.json({ ok: false, error: 'El formulario todavía no está activo.' }, { status: 503 })
  }

  let id: string | null = null
  try {
    id = await guardarCotizacion(c, { ip, userAgent: request.headers.get('user-agent') })
  } catch (e) {
    console.error('[cotizacion] No se pudo guardar', e)
  }

  let correoOk = false
  if (correoConfigurado()) {
    try {
      const resendId = await enviarAvisoCotizacion(c, id ?? undefined)
      correoOk = true
      if (id) await marcarCorreo(id, true, resendId ?? undefined)
    } catch (e) {
      console.error('[cotizacion] No se pudo enviar el correo', e)
      if (id) await marcarCorreo(id, false, e instanceof Error ? e.message : String(e)).catch(() => {})
    }
  }

  if (!correoOk && !id) {
    return NextResponse.json({ ok: false, error: 'No pudimos enviar tu solicitud.' }, { status: 502 })
  }

  // La solicitud quedó registrada: le confirmamos al cliente por correo.
  // Si esta confirmación falla, la cotización igual se considera recibida.
  if (correoConfigurado()) {
    try {
      await enviarConfirmacionCliente(c, id ?? undefined)
    } catch (e) {
      console.error('[cotizacion] No se pudo enviar la confirmación al cliente', e)
    }
  }
  return NextResponse.json({ ok: true })
}
