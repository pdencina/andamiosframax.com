'use client'

import { useEffect, useState } from 'react'

const LINKS = [
  ['#servicios', 'Servicios'],
  ['#catalogo', 'Catálogo'],
  ['#calculadora', 'Calculadora'],
  ['#nosotros', 'Nosotros'],
  ['#proyectos', 'Proyectos'],
  ['#cobertura', 'Cobertura'],
  ['#cotizar', 'Contacto'],
] as const

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header id="top" className={scrolled ? 'scrolled' : undefined}>
      <div className="wrap nav">
        <a href="#top" className="logo" aria-label="Andamios Framax - Inicio">
          <img src="/assets/logos/framax/logo-horizontal.svg" alt="Andamios Framax SpA · Soluciones de altura" width={206} height={54} />
          <span className="was">Antes<b>Andamios Caracas</b></span>
        </a>
        <nav aria-label="Principal">
          <ul className={`menu${open ? ' open' : ''}`} id="menu">
            {LINKS.map(([href, label]) => (
              <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="nav-cta">
          <a className="btn btn-blue" href="#cotizar">Solicitar cotización</a>
          <button
            className="burger"
            type="button"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
