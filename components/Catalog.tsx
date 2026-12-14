'use client'

import { useState } from 'react'
import { PRODUCTOS, type CategoriaProducto } from '@/lib/site'
import { ProductIcon, WaIcon } from './icons'

const FILTROS: [CategoriaProducto | 'all', string][] = [
  ['all', 'Todos'],
  ['andamio', 'Andamios'],
  ['acc', 'Accesorios y servicios'],
  ['esc', 'Escaleras y alzaprimas'],
]

export default function Catalog() {
  const [filtro, setFiltro] = useState<CategoriaProducto | 'all'>('all')

  return (
    <>
      <div className="filters reveal" role="group" aria-label="Filtrar catálogo">
        {FILTROS.map(([f, label]) => (
          <button
            key={f}
            type="button"
            className={`chip${filtro === f ? ' active' : ''}`}
            aria-pressed={filtro === f}
            onClick={() => setFiltro(f)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="products" id="products">
        {PRODUCTOS.map((p) => (
          <div key={p.nombre} className={`prod reveal${filtro !== 'all' && p.cat !== filtro ? ' hide' : ''}`}>
            <div className="ico"><ProductIcon name={p.icono} /></div>
            <h4>{p.nombre}</h4>
            <small>{p.detalle}</small>
            <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            <button type="button" data-wa={`Hola Andamios Framax, quiero cotizar: ${p.nombre}.`}>
              <WaIcon />Cotizar este producto
            </button>
          </div>
        ))}
        <div className={`prod prod-cta reveal${filtro !== 'all' ? ' hide' : ''}`}>
          <div>
            <h4>¿No sabes qué andamio necesitas?</h4>
            <small>Cuéntanos la altura, el tipo de trabajo y los días. Te recomendamos la solución más segura y conveniente.</small>
          </div>
          <a className="btn btn-wa" href="#cotizar" data-wa="Hola Andamios Framax, necesito asesoría para elegir el andamio adecuado.">
            <WaIcon />Solicitar asesoría
          </a>
        </div>
      </div>
    </>
  )
}
