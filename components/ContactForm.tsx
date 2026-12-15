'use client'

import { useEffect, useRef, useState } from 'react'
import { MARCA_ESTIMACION } from '@/lib/calculadora'
import { EVENTO_ESTIMACION, type DetalleEstimacion } from './Calculadora'
import { cotizacionSchema, erroresPorCampo } from '@/lib/cotizacion'
import { SERVICIOS_FORM, SITE, waLink } from '@/lib/site'
import { MailIcon, WaIcon } from './icons'

type Estado = { tipo: 'idle' } | { tipo: 'enviando' } | { tipo: 'ok' } | { tipo: 'error'; mensaje: string }

function textoWhatsApp(d: Record<string, FormDataEntryValue>) {
  return (
    'Hola Andamios Framax, solicito cotización:\n\n' +
    `Nombre: ${d.nombre}\nEmpresa: ${d.empresa || '-'}\nTeléfono: ${d.telefono}\nEmail: ${d.email}\n` +
    `Servicio: ${d.servicio}\nComuna: ${d.comuna || '-'}\n\nDetalle:\n${d.mensaje || '-'}`
  )
}

export default function ContactForm() {
  const [estado, setEstado] = useState<Estado>({ tipo: 'idle' })
  const [errores, setErrores] = useState<Record<string, string>>({})
  const formRef = useRef<HTMLFormElement>(null)

  // La calculadora completa el servicio y el detalle del proyecto.
  useEffect(() => {
    function alRecibir(ev: Event) {
      const { servicio, mensaje } = (ev as CustomEvent<DetalleEstimacion>).detail
      const form = formRef.current
      if (!form) return
      const sel = form.elements.namedItem('servicio') as HTMLSelectElement | null
      const area = form.elements.namedItem('mensaje') as HTMLTextAreaElement | null
      if (sel) sel.value = servicio
      if (area) {
        const previo = area.value.trim()
        const propio = previo.startsWith(MARCA_ESTIMACION) ? previo.split('\n\n').slice(1).join('\n\n').trim() : previo
        area.value = propio ? `${mensaje}\n\n${propio}` : mensaje
      }
      setEstado({ tipo: 'idle' })
      form.classList.remove('prefill')
      void form.offsetWidth
      form.classList.add('prefill')
      const nombre = form.elements.namedItem('nombre') as HTMLInputElement | null
      window.setTimeout(() => nombre?.focus({ preventScroll: true }), 600)
    }
    window.addEventListener(EVENTO_ESTIMACION, alRecibir)
    return () => window.removeEventListener(EVENTO_ESTIMACION, alRecibir)
  }, [])

  function validar(form: HTMLFormElement) {
    const datos = Object.fromEntries(new FormData(form))
    const r = cotizacionSchema.safeParse(datos)
    if (!r.success) {
      const errs = erroresPorCampo(r.error)
      setErrores(errs)
      const primero = Object.keys(errs)[0]
      form.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus()
      return null
    }
    setErrores({})
    return { datos, valido: r.data }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const v = validar(form)
    if (!v) return
    setEstado({ tipo: 'enviando' })
    try {
      const res = await fetch('/api/cotizacion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(v.datos),
      })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; campos?: Record<string, string> }
      if (res.ok && json.ok) {
        setEstado({ tipo: 'ok' })
        form.reset()
        return
      }
      if (json.campos) setErrores(json.campos)
      setEstado({ tipo: 'error', mensaje: json.error || 'No pudimos enviar tu solicitud.' })
    } catch {
      setEstado({ tipo: 'error', mensaje: 'No pudimos conectarnos. Revisa tu internet e inténtalo otra vez.' })
    }
  }

  function enviarWhatsApp(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form
    if (!form) return
    const v = validar(form)
    if (!v) return
    window.open(waLink(textoWhatsApp(v.datos)), '_blank', 'noopener')
  }

  const err = (k: string) =>
    errores[k] ? { 'aria-invalid': true as const, 'aria-describedby': `err-${k}` } : {}
  const msg = (k: string) =>
    errores[k] ? <span className="field-err" id={`err-${k}`}>{errores[k]}</span> : null
  const enviando = estado.tipo === 'enviando'

  return (
    <form className="big reveal" id="bigForm" ref={formRef} onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">No completar</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="row">
        <div className="lf">
          <label htmlFor="nombre">Nombre <span className="req">*</span></label>
          <input className="inp" id="nombre" name="nombre" required placeholder="Tu nombre" autoComplete="name" maxLength={80} {...err('nombre')} />
          {msg('nombre')}
        </div>
        <div className="lf">
          <label htmlFor="empresa">Empresa</label>
          <input className="inp" id="empresa" name="empresa" placeholder="Opcional" autoComplete="organization" maxLength={120} {...err('empresa')} />
          {msg('empresa')}
        </div>
      </div>
      <div className="row">
        <div className="lf">
          <label htmlFor="telefono">Teléfono <span className="req">*</span></label>
          <input className="inp" id="telefono" name="telefono" type="tel" required placeholder="+56 9 ..." autoComplete="tel" maxLength={25} {...err('telefono')} />
          {msg('telefono')}
        </div>
        <div className="lf">
          <label htmlFor="email">Email <span className="req">*</span></label>
          <input className="inp" id="email" name="email" type="email" required placeholder="tu@correo.cl" autoComplete="email" maxLength={120} {...err('email')} />
          {msg('email')}
        </div>
      </div>
      <div className="row">
        <div className="lf">
          <label htmlFor="servicio">Servicio</label>
          <select className="inp" id="servicio" name="servicio" {...err('servicio')}>
            {SERVICIOS_FORM.map((s) => <option key={s}>{s}</option>)}
          </select>
          {msg('servicio')}
        </div>
        <div className="lf">
          <label htmlFor="comuna">Comuna de la obra</label>
          <input className="inp" id="comuna" name="comuna" placeholder="Ej: Macul" maxLength={80} {...err('comuna')} />
          {msg('comuna')}
        </div>
      </div>
      <div className="lf">
        <label htmlFor="mensaje">Detalle del proyecto</label>
        <textarea className="inp" id="mensaje" name="mensaje" maxLength={2000} placeholder="Ej: necesito andamios para pintar una fachada de 3 pisos, por 2 semanas..." {...err('mensaje')} />
        {msg('mensaje')}
      </div>
      <div className="send">
        <button className="btn btn-blue" type="submit" disabled={enviando}>
          {enviando ? <span className="spinner" aria-hidden="true" /> : <MailIcon />}
          {enviando ? 'Enviando…' : 'Enviar cotización'}
        </button>
        <button className="btn btn-wa" type="button" onClick={enviarWhatsApp} disabled={enviando}>
          <WaIcon />Enviar por WhatsApp
        </button>
      </div>
      <div aria-live="polite">
        {estado.tipo === 'ok' && (
          <p className="form-status ok" role="status">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            ¡Listo! Recibimos tu solicitud y te responderemos a la brevedad.
          </p>
        )}
        {estado.tipo === 'error' && (
          <p className="form-status err" role="alert">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16.5v.5" /></svg>
            <span>
              {estado.mensaje} También puedes escribirnos por <a href={waLink('Hola Andamios Framax, quiero cotizar.')} target="_blank" rel="noopener noreferrer">WhatsApp</a> o a{' '}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </span>
          </p>
        )}
      </div>
      <p className="form-legal">Usamos tus datos solo para responder esta cotización.</p>
    </form>
  )
}
