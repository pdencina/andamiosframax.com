'use client'

import { useEffect, useState } from 'react'
import { AVISO_CERRADO, avisoYaVisto } from './RebrandModal'
import { WaIcon } from './icons'

// Botón flotante de WhatsApp; la burbuja aparece después del aviso de marca.
export default function WaFloat() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    const mostrar = () => {
      timers.push(setTimeout(() => setShow(true), 2500))
      timers.push(setTimeout(() => setShow(false), 11000))
    }
    if (avisoYaVisto()) mostrar()
    window.addEventListener(AVISO_CERRADO, mostrar)
    return () => {
      window.removeEventListener(AVISO_CERRADO, mostrar)
      timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <div className={`wa-float${show ? ' show' : ''}`} id="waFloat">
      <div className="wa-bubble" aria-hidden={!show}><b>Andamios Framax</b>¡Hola! ¿Necesitas cotizar andamios? Escríbenos.</div>
      <a
        className="wa-btn"
        href="#cotizar"
        data-wa="Hola Andamios Framax, vengo desde la página web y quiero cotizar."
        aria-label="Escribir por WhatsApp"
      >
        <WaIcon />
      </a>
    </div>
  )
}
