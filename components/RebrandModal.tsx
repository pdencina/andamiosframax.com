'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export const AVISO_CERRADO = 'framax:aviso-cerrado'
const CLAVE_VISTO = 'rbSeen'

export function avisoYaVisto() {
  try {
    return sessionStorage.getItem(CLAVE_VISTO) === '1' || location.hash === '#sin-aviso'
  } catch {
    return false
  }
}

// Aviso "Andamios Caracas ahora es Andamios Framax", una vez por visita.
export default function RebrandModal() {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const firstBtn = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (avisoYaVisto()) return
    const t = setTimeout(() => {
      lastFocus.current = document.activeElement as HTMLElement | null
      setOpen(true)
      document.body.style.overflow = 'hidden'
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
    }, 700)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (open) firstBtn.current?.focus({ preventScroll: true })
  }, [open])

  const close = useCallback(() => {
    setVisible(false)
    document.body.style.overflow = ''
    try { sessionStorage.setItem(CLAVE_VISTO, '1') } catch {}
    setTimeout(() => setOpen(false), 350)
    lastFocus.current?.focus?.({ preventScroll: true })
    window.dispatchEvent(new Event(AVISO_CERRADO))
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  return (
    <div
      className={`rb-modal${open ? ' open' : ''}${visible ? ' visible' : ''}`}
      id="rbModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rbTitle"
      aria-describedby="rbText"
      aria-hidden={!open}
      onClick={(e) => { if (e.target === e.currentTarget) close() }}
    >
      <div className="rb-card">
        <button className="rb-close" type="button" aria-label="Cerrar aviso" onClick={close}>&times;</button>
        <div className="rb-top" aria-hidden="true">
          {open && (
            <>
              <img className="rb-logo rb-old" src="/assets/logos/caracas/logo-horizontal-negativo.svg" alt="" />
              <span className="rb-plank" />
              <img className="rb-logo rb-new" src="/assets/logos/framax/logo-horizontal-negativo.svg" alt="" />
            </>
          )}
        </div>
        <div className="rb-body">
          <span className="eyebrow">Nueva marca</span>
          <h2 id="rbTitle">Andamios Caracas ahora es <span>Andamios Framax</span></h2>
          <p id="rbText">
            Cambiamos de nombre, no de compromiso. Somos el mismo equipo, con la misma calidad y experiencia desde 1990,
            ahora mejorando nuestros servicios para tu obra.
          </p>
          <div className="rb-points">
            <div>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" /><path d="m9 12 2 2 4-4" /></svg>
              Misma calidad certificada
            </div>
            <div>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5" /></svg>
              Mismo equipo y contacto
            </div>
            <div>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17 9 11l4 4 8-8" /><path d="M14 7h7v7" /></svg>
              Servicios mejorados
            </div>
          </div>
          <div className="rb-actions">
            <button ref={firstBtn} className="btn btn-blue" type="button" onClick={close}>Entrar al sitio</button>
            <a className="btn btn-line" href="#marca" onClick={close}>Conocer el cambio</a>
          </div>
        </div>
      </div>
    </div>
  )
}
