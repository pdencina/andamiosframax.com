'use client'

import { useEffect, useState } from 'react'
import { GALERIA } from '@/lib/site'

export default function Gallery() {
  const [foto, setFoto] = useState<string | null>(null)

  useEffect(() => {
    if (!foto) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFoto(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [foto])

  return (
    <>
      <div className="masonry reveal" id="masonry">
        {GALERIA.map((p, i) => {
          const src = `/assets/img/${p}.jpg`
          return (
            <a
              key={p}
              href={src}
              aria-label={`Ampliar foto ${i + 1} de montajes realizados`}
              onClick={(e) => { e.preventDefault(); setFoto(src) }}
            >
              <img loading="lazy" src={src} alt="Montaje de andamios realizado por Andamios Framax" />
            </a>
          )
        })}
      </div>
      <div
        className={`lightbox${foto ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Foto ampliada"
        onClick={() => setFoto(null)}
      >
        {foto && <img src={foto} alt="Montaje de andamios ampliado" />}
      </div>
    </>
  )
}
