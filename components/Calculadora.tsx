'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ALTO, LARGO, MODULO_ALTO_M, MODULO_LARGO_M, PLAZOS, USOS,
  estimar, textoEstimacion, type Estimacion, type Plazo, type Uso,
} from '@/lib/calculadora'
import { waLink } from '@/lib/site'
import { MailIcon, WaIcon } from './icons'

// Evento que escucha el formulario de cotización para completarse solo.
export const EVENTO_ESTIMACION = 'framax:estimacion'
export type DetalleEstimacion = { servicio: string; mensaje: string }

type Rango = { min: number; max: number }
const ajustar = (v: number, r: Rango) => Math.min(r.max, Math.max(r.min, Math.round(v * 2) / 2))
const fmt = (n: number) => n.toLocaleString('es-CL', { maximumFractionDigits: 1 })

export default function Calculadora() {
  const [largo, setLargo] = useState(LARGO.inicial)
  const [alto, setAlto] = useState(ALTO.inicial)
  const [uso, setUso] = useState<Uso>(USOS[0])
  const [plazo, setPlazo] = useState<Plazo>(PLAZOS[1])

  const e = useMemo(() => estimar(largo, alto), [largo, alto])
  const cuerpos = useNumeroAnimado(e.cuerpos)
  const texto = textoEstimacion(e, uso, plazo)

  function cotizar() {
    const detalle: DetalleEstimacion = { servicio: 'Arriendo', mensaje: texto }
    window.dispatchEvent(new CustomEvent(EVENTO_ESTIMACION, { detail: detalle }))
    document.getElementById('cotizar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="calc reveal">
      <div className="calc-panel">
        <Medida id="calc-largo" etiqueta="Largo de la fachada" valor={largo} rango={LARGO} onChange={setLargo} />
        <Medida id="calc-alto" etiqueta="Altura a trabajar" valor={alto} rango={ALTO} onChange={setAlto} />

        <div className="calc-field">
          <span className="calc-label" id="calc-uso">Tipo de trabajo</span>
          <div className="seg" role="radiogroup" aria-labelledby="calc-uso">
            {USOS.map((u) => (
              <label key={u}>
                <input type="radio" name="calc-uso" value={u} checked={uso === u} onChange={() => setUso(u)} />
                <span>{u}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="calc-field">
          <label className="calc-label" htmlFor="calc-plazo">Tiempo de arriendo</label>
          <select className="inp" id="calc-plazo" value={plazo} onChange={(ev) => setPlazo(ev.target.value as Plazo)}>
            {PLAZOS.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div className="calc-result">
        <Dibujo e={e} />

        <div className="calc-total" aria-live="polite">
          <div className="calc-big">
            <b>{cuerpos}</b>
            <span>cuerpos de andamio<br />aprox.</span>
          </div>
          <dl className="calc-datos">
            <div><dt>Tramos</dt><dd>{e.tramos}</dd></div>
            <div><dt>Niveles</dt><dd>{e.niveles}</dd></div>
            <div><dt>Superficie</dt><dd>{e.superficie} m²</dd></div>
          </dl>
        </div>

        <div className="calc-sug">
          <small>Sistema sugerido</small>
          <b>{e.sistema.nombre}</b>
          <span>{e.sistema.motivo}</span>
        </div>

        <div className="calc-cta">
          <button className="btn btn-blue" type="button" onClick={cotizar}>
            <MailIcon />Cotizar con estos datos
          </button>
          <a className="btn btn-wa" href={waLink(`Hola Andamios Framax, quiero cotizar.\n\n${texto}`)} target="_blank" rel="noopener noreferrer">
            <WaIcon />Consultar por WhatsApp
          </a>
        </div>
        <p className="calc-nota">
          Estimación referencial con módulos de {fmt(MODULO_LARGO_M)} m de largo y {fmt(MODULO_ALTO_M)} m de alto.
          La cantidad final, los anclajes y los accesorios se definen en la visita técnica.
        </p>
      </div>
    </div>
  )
}

function Medida({
  id, etiqueta, valor, rango, onChange,
}: { id: string; etiqueta: string; valor: number; rango: Rango; onChange: (v: number) => void }) {
  const [borrador, setBorrador] = useState<string | null>(null)
  const pct = ((valor - rango.min) / (rango.max - rango.min)) * 100

  function confirmar() {
    if (borrador === null) return
    const v = parseFloat(borrador.replace(',', '.'))
    if (!Number.isNaN(v)) onChange(ajustar(v, rango))
    setBorrador(null)
  }

  return (
    <div className="calc-field">
      <div className="calc-row">
        <label className="calc-label" htmlFor={id}>{etiqueta}</label>
        <span className="calc-num">
          <input
            type="text"
            inputMode="decimal"
            aria-label={`${etiqueta} en metros`}
            value={borrador ?? fmt(valor)}
            onChange={(ev) => setBorrador(ev.target.value)}
            onBlur={confirmar}
            onKeyDown={(ev) => { if (ev.key === 'Enter') { ev.preventDefault(); confirmar() } }}
          />
          m
        </span>
      </div>
      <input
        id={id}
        className="calc-range"
        type="range"
        min={rango.min}
        max={rango.max}
        step={0.5}
        value={valor}
        aria-valuetext={`${fmt(valor)} metros`}
        style={{ '--pct': `${pct}%` } as React.CSSProperties}
        onChange={(ev) => onChange(Number(ev.target.value))}
      />
      <div className="calc-scale" aria-hidden="true"><span>{rango.min} m</span><span>{rango.max} m</span></div>
    </div>
  )
}

// Dibujo a escala de la fachada con el andamio y una persona como referencia.
function Dibujo({ e }: { e: Estimacion }) {
  const W = 520, H = 330, suelo = 300, x0 = 36
  const anchoAnd = e.tramos * MODULO_LARGO_M
  const altoAnd = e.niveles * MODULO_ALTO_M + 1 // + baranda superior
  const s = Math.min((W - x0 - 70) / anchoAnd, (suelo - 22) / Math.max(altoAnd, e.alto + 1.5))
  const px = (m: number) => m * s
  const cols = Array.from({ length: e.tramos + 1 }, (_, i) => x0 + px(i * MODULO_LARGO_M))
  const nivelesY = Array.from({ length: e.niveles + 1 }, (_, i) => suelo - px(i * MODULO_ALTO_M))
  const topY = suelo - px(e.niveles * MODULO_ALTO_M)
  const xFin = cols[cols.length - 1]
  const persona = 1.75
  const pX = xFin + 26
  const pS = px(persona)
  const grueso = Math.max(1, Math.min(2.4, s / 9))

  return (
    <svg className="calc-svg" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={`Esquema: fachada de ${fmt(e.largo)} por ${fmt(e.alto)} metros con ${e.tramos} tramos y ${e.niveles} niveles de andamio`}>
      {/* edificio */}
      <rect x={x0} y={suelo - px(e.alto + 1)} width={px(e.largo)} height={px(e.alto + 1)} rx={3} className="calc-edif" />
      {/* andamio */}
      <g className="calc-and" strokeWidth={grueso}>
        {cols.map((x, i) => <line key={`v${i}`} x1={x} y1={suelo} x2={x} y2={topY - px(1)} />)}
        {nivelesY.map((y, j) => <line key={`h${j}`} x1={x0} y1={y} x2={xFin} y2={y} />)}
        <line x1={x0} y1={topY - px(1)} x2={xFin} y2={topY - px(1)} />
        {cols.slice(0, -1).map((x, i) =>
          i % 2 === 0
            ? nivelesY.slice(0, -1).map((y, j) => (
                <line key={`d${i}-${j}`} x1={x} y1={y} x2={cols[i + 1]} y2={nivelesY[j + 1]} className="calc-diag" />
              ))
            : null,
        )}
      </g>
      {/* plataformas */}
      {nivelesY.slice(1).map((y, j) => (
        <rect key={`p${j}`} x={x0} y={y - Math.max(2, grueso * 1.6)} width={xFin - x0} height={Math.max(2, grueso * 1.6)} className="calc-plank" />
      ))}
      {/* persona de referencia (1,75 m) */}
      <g className="calc-persona" transform={`translate(${pX} ${suelo - pS})`}>
        <circle cx={pS * 0.13} cy={pS * 0.1} r={pS * 0.1} />
        <rect x={pS * 0.04} y={pS * 0.22} width={pS * 0.18} height={pS * 0.42} rx={pS * 0.05} />
        <rect x={pS * 0.05} y={pS * 0.6} width={pS * 0.07} height={pS * 0.4} />
        <rect x={pS * 0.14} y={pS * 0.6} width={pS * 0.07} height={pS * 0.4} />
      </g>
      {/* suelo y cotas */}
      <line x1={10} y1={suelo} x2={W - 10} y2={suelo} className="calc-suelo" />
      <g className="calc-cota">
        <line x1={x0} y1={suelo + 14} x2={x0 + px(e.largo)} y2={suelo + 14} />
        <text x={x0 + px(e.largo) / 2} y={suelo + 27} textAnchor="middle">{fmt(e.largo)} m</text>
        <line x1={x0 - 14} y1={suelo} x2={x0 - 14} y2={suelo - px(e.alto)} />
        <text x={x0 - 18} y={suelo - px(e.alto) / 2} textAnchor="middle" transform={`rotate(-90 ${x0 - 18} ${suelo - px(e.alto) / 2})`}>{fmt(e.alto)} m</text>
      </g>
    </svg>
  )
}

function useNumeroAnimado(objetivo: number) {
  const [valor, setValor] = useState(objetivo)
  const actual = useRef(objetivo)
  useEffect(() => {
    const desde = actual.current
    if (desde === objetivo) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      actual.current = objetivo
      setValor(objetivo)
      return
    }
    const inicio = performance.now()
    let raf = 0
    const paso = (t: number) => {
      const k = Math.min(1, (t - inicio) / 350)
      const v = Math.round(desde + (objetivo - desde) * (1 - (1 - k) ** 3))
      actual.current = v
      setValor(v)
      if (k < 1) raf = requestAnimationFrame(paso)
    }
    raf = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(raf)
  }, [objetivo])
  return valor
}
