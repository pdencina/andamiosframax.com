import Calculadora from '@/components/Calculadora'
import Catalog from '@/components/Catalog'
import ContactForm from '@/components/ContactForm'
import Effects from '@/components/Effects'
import Gallery from '@/components/Gallery'
import Header from '@/components/Header'
import QuickForm from '@/components/QuickForm'
import RebrandModal from '@/components/RebrandModal'
import WaFloat from '@/components/WaFloat'
import { CheckIcon, FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, WaIcon, WaSprite } from '@/components/icons'
import { COMUNAS, SITE } from '@/lib/site'

const HERO_LINES: [number, number, number, number, number, number, string?][] = [
  [22, 94, 22, 18, 8.5, 0.2], [78, 94, 78, 18, 8.5, 0.35], [22, 86, 78, 86, 8.5, 0.6],
  [22, 55, 78, 55, 8.5, 0.75], [22, 22, 78, 22, 8.5, 0.9], [22, 86, 78, 55, 5.3, 1.05],
  [22, 22, 78, 55, 5.3, 1.2], [12, 96, 32, 96, 6, 0.1], [68, 96, 88, 96, 6, 0.1],
  [10, 8, 90, 8, 9.8, 1.5, 'plank'],
]

export default function Home() {
  const anio = new Date().getFullYear()
  return (
    <>
      <WaSprite />
      <div className="topbar" aria-label="Datos de contacto">
        <div className="wrap">
          <a className="tb-item tb-tel" href={SITE.telefonoHref}>
            <span className="tb-ico"><PhoneIcon /></span>
            <span><small>Llámanos</small><b>{SITE.telefono}</b></span>
          </a>
          <a className="tb-item tb-mail" href={`mailto:${SITE.email}`}>
            <span className="tb-ico"><MailIcon /></span>
            <span><small>Escríbenos</small><b>{SITE.email}</b></span>
          </a>
          <a className="tb-item tb-dir" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapaQuery)}`} target="_blank" rel="noopener noreferrer">
            <span className="tb-ico"><PinIcon /></span>
            <span><small>Nueva dirección</small><b>{SITE.direccion}</b></span>
          </a>
        </div>
      </div>

      <Header />

      <main id="contenido">
        {/* ================= HERO ================= */}
        <section className="hero">
          <div className="hero-bg" />
          <div className="grid-lines" />
          <svg className="hero-mark" viewBox="0 0 100 100" aria-hidden="true" fill="none" strokeLinecap="round">
            {HERO_LINES.map(([x1, y1, x2, y2, w, d, cls], i) => (
              <line key={i} pathLength={1} className={cls} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={w} style={{ animationDelay: `${d}s` }} />
            ))}
          </svg>
          <div className="wrap">
            <div>
              <div className="badge-pill reveal"><b>NUEVA MARCA</b> Andamios Caracas ahora es Andamios Framax</div>
              <h1 className="reveal">Soluciones de altura con la <em>seguridad</em> que tu obra necesita</h1>
              <p className="lead reveal">
                Andamios certificados, montaje profesional y despacho a domicilio. Más de 35 años acompañando a
                constructoras, empresas y particulares en sus proyectos.
              </p>
              <div className="hero-ctas reveal">
                <a className="btn btn-wa" href="#cotizar" data-wa="Hola Andamios Framax, quiero cotizar andamios."><WaIcon />Cotizar por WhatsApp</a>
                <a className="btn btn-ghost" href="#catalogo">Ver catálogo</a>
              </div>
              <div className="hero-trust reveal">
                {['Desde 1990', 'Certificación ISO 9001', 'Manual de Andamios CChS', 'Despacho a domicilio'].map((t) => (
                  <span key={t}><CheckIcon />{t}</span>
                ))}
              </div>
            </div>
            <QuickForm />
          </div>
        </section>

        {/* ================= CIFRAS ================= */}
        <section className="stats" aria-label="Andamios Framax en cifras">
          <div className="wrap">
            <div className="box reveal">
              <div className="stat"><div className="num" data-count="1990" data-plain="">1990</div><div className="lbl">Año de fundación</div></div>
              <div className="stat"><div className="num"><span data-count="35">35</span>+</div><div className="lbl">Años de experiencia</div></div>
              <div className="stat"><div className="num"><span data-count="13">13</span></div><div className="lbl">Líneas de productos</div></div>
              <div className="stat"><div className="num"><span data-count="9">9</span></div><div className="lbl">Comunas con despacho</div></div>
            </div>
          </div>
        </section>

        {/* ================= NUEVA MARCA ================= */}
        <section className="block rebrand" id="marca">
          <div className="wrap">
            <div className="reveal">
              <span className="eyebrow">Nueva marca</span>
              <h2>Andamios Caracas ahora es <span>Andamios Framax</span></h2>
              <p className="intro">
                Renovamos nuestra imagen para seguir creciendo junto a ti. Cambia el nombre, pero no lo importante: el
                mismo equipo, la misma experiencia desde 1990 y el mismo compromiso con la seguridad en cada obra.
              </p>
              <div className="same">
                {['Mismo equipo técnico', 'Mismo WhatsApp y teléfono', 'Misma dirección en Est. Central', 'Mismos equipos certificados'].map((t) => (
                  <div key={t}><CheckIcon />{t}</div>
                ))}
              </div>
            </div>
            <div className="evo reveal" role="img" aria-label="Evolución de marca: de Andamios Caracas a Andamios Framax">
              <div className="evo-old">
                <span className="evo-tag">Antes · desde 1990</span>
                <img src="/assets/logos/caracas/logo-horizontal.svg" alt="Logo anterior: Andamios Caracas" />
              </div>
              <div className="evo-arrow" aria-hidden="true"><i /><b /></div>
              <div className="evo-new">
                <span className="evo-tag">Hoy</span>
                <img src="/assets/logos/framax/logo-vertical.svg" alt="Nuevo logo: Andamios Framax SpA" />
              </div>
              <div className="palette" aria-hidden="true">
                <span style={{ ['--c' as string]: '#0e2a47' }}>Azul noche</span>
                <span style={{ ['--c' as string]: '#1f6fc5' }}>Azul Framax</span>
                <span style={{ ['--c' as string]: '#f2b705' }}>Amarillo tablón</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SERVICIOS ================= */}
        <section className="block" id="servicios">
          <div className="wrap">
            <div className="head reveal">
              <div><span className="eyebrow">Servicios</span><h2>Todo lo que tu obra necesita para trabajar en altura</h2></div>
              <p>Desde un andamio para pintar una fachada hasta grandes estructuras para obras y eventos. Compra, arrienda o deja el montaje en nuestras manos.</p>
            </div>
            <div className="services">
              <article className="svc reveal">
                <div className="svc-img" style={{ backgroundImage: "url('/assets/img/1-Nosotros.jpg')" }}>
                  <div className="svc-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4M16 2v4" /></svg></div>
                </div>
                <div className="svc-body">
                  <h3>Arriendo</h3>
                  <p>Arrienda por días, semanas o meses. Equipos revisados y listos para usar.</p>
                  <ul><li>Plazos flexibles</li><li>Despacho y retiro</li><li>Equipos certificados</li></ul>
                  <a className="link-arrow" href="#cotizar" data-wa="Hola, quiero cotizar ARRIENDO de andamios.">Cotizar arriendo →</a>
                </div>
              </article>
              <article className="svc reveal">
                <div className="svc-img" style={{ backgroundImage: "url('/assets/img/montajes-5.jpg')" }}>
                  <div className="svc-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18l-2 13H5z" /><path d="M8 7a4 4 0 0 1 8 0" /></svg></div>
                </div>
                <div className="svc-body">
                  <h3>Venta</h3>
                  <p>Andamios y accesorios de última generación con certificado de calidad.</p>
                  <ul><li>Tradicionales, multidireccionales y europeos</li><li>Accesorios y repuestos</li><li>Asesoría técnica</li></ul>
                  <a className="link-arrow" href="#cotizar" data-wa="Hola, quiero cotizar la COMPRA de andamios.">Cotizar compra →</a>
                </div>
              </article>
              <article className="svc reveal">
                <div className="svc-img" style={{ backgroundImage: "url('/assets/img/montajes-1.jpg')" }}>
                  <div className="svc-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" /></svg></div>
                </div>
                <div className="svc-body">
                  <h3>Montaje y desmontaje</h3>
                  <p>Nuestro equipo técnico instala y retira la estructura cumpliendo toda la normativa vigente.</p>
                  <ul><li>Personal especializado</li><li>Protocolos de seguridad</li><li>Obras, fachadas y eventos</li></ul>
                  <a className="link-arrow" href="#cotizar" data-wa="Hola, necesito MONTAJE de andamios para mi obra.">Agendar montaje →</a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ================= CATÁLOGO ================= */}
        <section className="block catalog" id="catalogo">
          <div className="wrap">
            <div className="head reveal">
              <div><span className="eyebrow">Catálogo</span><h2>Equipos disponibles</h2></div>
              <p>Presiona “Cotizar” en cualquier producto y se abrirá WhatsApp con un mensaje listo para enviar.</p>
            </div>
            <Catalog />
          </div>
        </section>

        {/* ================= CALCULADORA ================= */}
        <section className="block calc-sec" id="calculadora">
          <div className="wrap">
            <div className="head reveal">
              <div><span className="eyebrow">Calculadora</span><h2>¿Cuánto andamio necesitas?</h2></div>
              <p>Mueve las medidas de tu fachada y te mostramos al instante una estimación de cuerpos de andamio y el sistema que te conviene.</p>
            </div>
            <Calculadora />
          </div>
        </section>

        {/* ================= NOSOTROS ================= */}
        <section className="block why" id="nosotros">
          <div className="wrap">
            <div className="why-img reveal">
              <div className="float">
                <div className="seal">ISO<br />9001</div>
                <div><b>Calidad certificada</b><span>Todos nuestros productos cuentan con certificado de calidad.</span></div>
              </div>
            </div>
            <div className="reveal">
              <span className="eyebrow">Nosotros</span>
              <h2>Más de 35 años entregando soluciones de altura</h2>
              <p className="intro">
                Desde 1990 nos especializamos en dar las soluciones de altura que requieren nuestros clientes. Nuestro
                equipo de profesionales y técnicos cuenta con la experiencia para que tu proyecto cumpla con la normativa exigida.
              </p>
              <div className="feat">
                <div><h4>Seguridad ante todo</h4><p>Respetamos los protocolos y el Manual de Andamios de la CChS.</p></div>
                <div><h4>Equipos de última generación</h4><p>Productos modernos con altos estándares de seguridad.</p></div>
                <div><h4>Atención a domicilio</h4><p>Llevamos y retiramos los equipos en tu obra.</p></div>
                <div><h4>Atención directa</h4><p>Cotización rápida por WhatsApp, teléfono o correo.</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROYECTOS ================= */}
        <section className="block gallery" id="proyectos">
          <div className="wrap">
            <div className="head reveal">
              <div><span className="eyebrow">Proyectos</span><h2>Montajes realizados</h2></div>
              <p>Obras, torres, fachadas, eventos y estructuras especiales. Una muestra de nuestro trabajo.</p>
            </div>
            <Gallery />
          </div>
        </section>

        {/* ================= COBERTURA ================= */}
        <section className="block coverage" id="cobertura">
          <div className="wrap">
            <div className="reveal">
              <span className="eyebrow">Cobertura</span>
              <h2>Llegamos hasta tu obra</h2>
              <p>Atención y despacho a domicilio en las siguientes comunas de Santiago. ¿Tu comuna no aparece? Escríbenos y lo coordinamos.</p>
              <div className="comunas">{COMUNAS.map((c) => <span key={c}>{c}</span>)}</div>
              <p style={{ color: '#fff' }}><b>Dirección:</b> {SITE.direccion}</p>
            </div>
            <div className="map reveal">
              <iframe
                loading="lazy"
                title="Ubicación Andamios Framax"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapaQuery)}&z=15&output=embed`}
              />
            </div>
          </div>
        </section>

        {/* ================= COTIZAR ================= */}
        <section className="block quote" id="cotizar">
          <div className="wrap">
            <div className="side reveal">
              <span className="eyebrow">Contacto</span>
              <h2>Solicita tu cotización</h2>
              <p>Completa el formulario y tu solicitud llega directo a nuestro correo. Si prefieres, envíala por WhatsApp. Te responderemos a la brevedad.</p>
              <div className="contact-list">
                <a className="contact-item" href="#cotizar" data-wa="Hola Andamios Framax, quiero hacer una consulta.">
                  <div className="ci" style={{ background: '#e7f9ee' }}><WaIcon fill="#25d366" /></div>
                  <div><small>WhatsApp</small><b>{SITE.telefono}</b></div>
                </a>
                <a className="contact-item" href={SITE.telefonoHref}>
                  <div className="ci"><PhoneIcon fill="#1f6fc5" /></div>
                  <div><small>Teléfono</small><b>{SITE.telefono}</b></div>
                </a>
                <a className="contact-item" href={`mailto:${SITE.email}`}>
                  <div className="ci"><MailIcon fill="#1f6fc5" /></div>
                  <div><small>Correo</small><b>{SITE.email}</b></div>
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <a href="#top" className="foot-logo"><img src="/assets/logos/framax/logo-horizontal-negativo.svg" alt="Andamios Framax SpA" /></a>
              <p>Soluciones de altura desde 1990. Venta, arriendo, montaje y desmontaje de andamios certificados en Santiago.</p>
              <div className="foot-was"><img src="/assets/logos/caracas/isotipo-app.svg" alt="" />Antes Andamios Caracas</div>
              {(SITE.facebook || SITE.instagram) && (
                <div className="socials">
                  {SITE.facebook && <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook de Andamios Framax"><FacebookIcon /></a>}
                  {SITE.instagram && <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Andamios Framax"><InstagramIcon /></a>}
                </div>
              )}
            </div>
            <div><h5>Servicios</h5><ul><li><a href="#servicios">Arriendo</a></li><li><a href="#servicios">Venta</a></li><li><a href="#servicios">Montaje</a></li><li><a href="#catalogo">Catálogo</a></li></ul></div>
            <div><h5>Empresa</h5><ul><li><a href="#nosotros">Nosotros</a></li><li><a href="#proyectos">Proyectos</a></li><li><a href="#nosotros">Certificación</a></li><li><a href="#cobertura">Cobertura</a></li></ul></div>
            <div>
              <h5>Contacto</h5>
              <ul>
                <li><a href={SITE.telefonoHref}>{SITE.telefono}</a></li>
                <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                <li>Pedro Aguirre Cerda 3878,<br />Estación Central</li>
              </ul>
            </div>
          </div>
          <div className="copy">
            <span>© {anio} Andamios Framax SpA (antes Andamios Caracas). Todos los derechos reservados.</span>
            <span>Soluciones de altura desde 1990</span>
          </div>
        </div>
      </footer>

      <RebrandModal />
      <WaFloat />
      <Effects />
    </>
  )
}
