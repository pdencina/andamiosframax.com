// Cálculo referencial de andamios para la calculadora del sitio.
// Las medidas del módulo son supuestos generales: ajustarlas con Francisco
// si sus equipos tienen otras dimensiones. La cantidad final siempre se
// confirma en la visita técnica.

export const MODULO_LARGO_M = 1.5 // largo de un tramo (cuerpo) de andamio
export const MODULO_ALTO_M = 2 // alto de un nivel de andamio

export const LARGO = { min: 2, max: 60, inicial: 12 }
export const ALTO = { min: 2, max: 30, inicial: 8 }

export const USOS = ['Pintura', 'Fachada y reparaciones', 'Construcción'] as const
export type Uso = (typeof USOS)[number]

export const PLAZOS = ['1 semana', '2 semanas', '1 mes', '2 a 3 meses', 'Más de 3 meses'] as const
export type Plazo = (typeof PLAZOS)[number]

export type Sistema = { nombre: string; motivo: string }

export type Estimacion = {
  largo: number
  alto: number
  tramos: number
  niveles: number
  cuerpos: number
  superficie: number
  sistema: Sistema
}

export function estimar(largo: number, alto: number): Estimacion {
  const tramos = Math.max(1, Math.ceil(largo / MODULO_LARGO_M - 1e-9))
  const niveles = Math.max(1, Math.ceil(alto / MODULO_ALTO_M - 1e-9))
  return {
    largo,
    alto,
    tramos,
    niveles,
    cuerpos: tramos * niveles,
    superficie: Math.round(largo * alto),
    sistema: sugerirSistema(largo, alto),
  }
}

// Sugerencia según lo que describe el catálogo de cada producto.
function sugerirSistema(largo: number, alto: number): Sistema {
  if (alto > 12) {
    return { nombre: 'Andamio multidireccional', motivo: 'Sistema modular pensado para grandes alturas.' }
  }
  if (largo >= 30) {
    return { nombre: 'Andamio europeo', motivo: 'Montaje rápido, ideal para fachadas extensas.' }
  }
  return { nombre: 'Andamio tradicional', motivo: 'El clásico para fachadas, pintura y obras menores.' }
}

const m = (n: number) => n.toLocaleString('es-CL', { maximumFractionDigits: 1 })

export function textoEstimacion(e: Estimacion, uso: Uso, plazo: Plazo) {
  return (
    'Estimación hecha con la calculadora del sitio:\n' +
    `- Fachada: ${m(e.largo)} m de largo × ${m(e.alto)} m de alto (${e.superficie} m²)\n` +
    `- Aprox. ${e.cuerpos} cuerpos de andamio (${e.tramos} tramos × ${e.niveles} niveles)\n` +
    `- Sistema sugerido: ${e.sistema.nombre}\n` +
    `- Uso: ${uso}\n` +
    `- Tiempo de arriendo: ${plazo}`
  )
}

export const MARCA_ESTIMACION = 'Estimación hecha con la calculadora del sitio:'
