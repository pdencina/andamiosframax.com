// Datos de contacto y contenido de Andamios Framax en un solo lugar.

export const SITE = {
  nombre: 'Andamios Framax SpA',
  nombreAnterior: 'Andamios Caracas',
  desde: 1990,
  whatsapp: '56994543613',
  telefono: '+56 9 9454 3613',
  telefonoHref: 'tel:+56994543613',
  email: 'f.munoz1606@gmail.com',
  direccion: 'Pedro Aguirre Cerda 3878, Estación Central',
  mapaQuery: 'Pedro Aguirre Cerda 3878, Estación Central, Santiago',
  // Completar cuando Francisco entregue los enlaces; si quedan vacíos no se muestran.
  facebook: '',
  instagram: '',
} as const

export const waLink = (texto: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`

export const SERVICIOS_FORM = ['Arriendo', 'Venta', 'Montaje y desmontaje', 'Asesoría'] as const

export const COMUNAS = [
  'Estación Central', 'Macul', 'Ñuñoa', 'San Miguel', 'San Joaquín',
  'Lo Prado', 'Pudahuel', 'Quinta Normal', 'Cerrillos',
]

export type CategoriaProducto = 'andamio' | 'acc' | 'esc'

export const PRODUCTOS: {
  nombre: string
  detalle: string
  cat: CategoriaProducto
  icono: string
  tags: string[]
}[] = [
  { nombre: 'Andamios tradicionales', detalle: 'El clásico para fachadas, pintura y obras menores.', cat: 'andamio', icono: 'frame', tags: ['Venta', 'Arriendo'] },
  { nombre: 'Andamios multidireccionales', detalle: 'Sistema modular para estructuras complejas y grandes alturas.', cat: 'andamio', icono: 'multi', tags: ['Venta', 'Arriendo'] },
  { nombre: 'Andamios europeos', detalle: 'Montaje rápido, ideal para fachadas extensas.', cat: 'andamio', icono: 'euro', tags: ['Venta', 'Arriendo'] },
  { nombre: 'Andamios con barandas intermedias', detalle: 'Mayor protección perimetral para el trabajador.', cat: 'andamio', icono: 'rail', tags: ['Venta', 'Arriendo'] },
  { nombre: 'Andamios de 93 cm de ancho', detalle: 'Formato compacto para espacios reducidos.', cat: 'andamio', icono: 'width', tags: ['Venta', 'Arriendo'] },
  { nombre: 'Abrazaderas giratorias', detalle: 'Uniones firmes en cualquier ángulo.', cat: 'acc', icono: 'clamp', tags: ['Venta'] },
  { nombre: 'Montaje y desmontaje', detalle: 'Instalación profesional en tu obra.', cat: 'acc', icono: 'tools', tags: ['Servicio'] },
  { nombre: 'Bases niveladoras', detalle: 'Nivelan la estructura en terrenos irregulares.', cat: 'acc', icono: 'base', tags: ['Venta', 'Arriendo'] },
  { nombre: 'Tablones metálicos y de madera', detalle: 'Plataformas de trabajo seguras.', cat: 'acc', icono: 'plank', tags: ['Venta', 'Arriendo'] },
  { nombre: 'Alzaprimas (extensión 3,5 m)', detalle: 'Puntales de extensión para losas y moldajes.', cat: 'esc', icono: 'prop', tags: ['Venta', 'Arriendo'] },
  { nombre: 'Ruedas giratorias con freno', detalle: 'Convierten tu andamio en una torre móvil.', cat: 'acc', icono: 'wheel', tags: ['Venta', 'Arriendo'] },
  { nombre: 'Escaleras telescópicas (8 m)', detalle: 'Alcance extendido y fácil traslado.', cat: 'esc', icono: 'ladder', tags: ['Venta', 'Arriendo'] },
  { nombre: 'Escaleras tijera', detalle: 'Estables y prácticas para trabajos interiores.', cat: 'esc', icono: 'scissor', tags: ['Venta', 'Arriendo'] },
]

export const GALERIA = [
  'montajes-5', 'montajes-1', 'montajes-2', 'montajes-3', 'montajes-4',
  'montajes-6', 'montajes-7', 'montajes-8', 'montajes-9', 'montajes-10',
]
