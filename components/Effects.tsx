'use client'

import { useEffect } from 'react'
import { waLink } from '@/lib/site'

// Comportamientos globales: enlaces de WhatsApp con mensaje, animaciones de
// entrada y contadores de las cifras.
export default function Effects() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-wa]')
      if (!el) return
      e.preventDefault()
      window.open(waLink(el.dataset.wa || ''), '_blank', 'noopener')
    }
    document.addEventListener('click', onClick)

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in')
            io.unobserve(en.target)
          }
        }),
      { threshold: 0.12 },
    )
    document.querySelectorAll<HTMLElement>('.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`
      io.observe(el)
    })

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const co = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return
          co.unobserve(en.target)
          const el = en.target as HTMLElement
          const end = Number(el.dataset.count)
          if (reduce) return
          const start = el.hasAttribute('data-plain') ? 1950 : 0
          const t0 = performance.now()
          const step = (now: number) => {
            const p = Math.min((now - t0) / 1400, 1)
            el.textContent = String(Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3))))
            if (p < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }),
      { threshold: 0.6 },
    )
    document.querySelectorAll('[data-count]').forEach((el) => co.observe(el))

    return () => {
      document.removeEventListener('click', onClick)
      io.disconnect()
      co.disconnect()
    }
  }, [])

  return null
}
