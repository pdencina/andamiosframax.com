'use client'

import { waLink } from '@/lib/site'
import { WaIcon } from './icons'

const PRODUCTOS = [
  'Andamios tradicionales', 'Andamios multidireccionales', 'Andamios europeos',
  'Escaleras telescópicas / tijera', 'Alzaprimas', 'Accesorios (bases, ruedas, tablones)',
  'No estoy seguro, necesito asesoría',
]

export default function QuickForm() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const msg = `Hola Andamios Framax, quiero cotizar:\n• Servicio: ${d.get('qtipo')}\n• Producto: ${d.get('qprod')}\n• Comuna: ${d.get('qcomuna')}`
    window.open(waLink(msg), '_blank', 'noopener')
  }

  return (
    <form className="quick-card reveal" id="quickForm" onSubmit={onSubmit}>
      <h3>Cotización rápida</h3>
      <p>Completa 3 datos y te respondemos por WhatsApp.</p>
      <div className="seg" role="radiogroup" aria-label="Tipo de servicio">
        {['Arriendo', 'Venta', 'Montaje'].map((t, i) => (
          <label key={t}><input type="radio" name="qtipo" value={t} defaultChecked={i === 0} /><span>{t}</span></label>
        ))}
      </div>
      <div className="field">
        <label htmlFor="qprod">¿Qué necesitas?</label>
        <select className="inp" id="qprod" name="qprod">
          {PRODUCTOS.map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="qcomuna">Comuna de la obra</label>
        <input className="inp" id="qcomuna" name="qcomuna" placeholder="Ej: Ñuñoa" required maxLength={80} />
      </div>
      <button className="btn btn-wa" type="submit"><WaIcon />Enviar por WhatsApp</button>
      <div className="quick-note">Sin compromiso · Respuesta el mismo día hábil</div>
    </form>
  )
}
