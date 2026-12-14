import type { Metadata, Viewport } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import { SITE } from '@/lib/site'
import { SITE_URL, sitioPublico } from '@/lib/env'
import './globals.css'

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap' })
const montserrat = Montserrat({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-montserrat', display: 'swap' })

const descripcion =
  'Andamios Framax, antes Andamios Caracas. Venta, arriendo, montaje y desmontaje de andamios certificados en Santiago. Desde 1990.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Andamios Framax SpA (antes Andamios Caracas) · Arriendo y venta de andamios en Santiago',
    template: '%s · Andamios Framax',
  },
  description: descripcion,
  keywords: [
    'arriendo de andamios', 'venta de andamios', 'andamios Santiago', 'andamios PYME',
    'montaje de andamios', 'andamios certificados', 'Andamios Caracas', 'Andamios Framax',
  ],
  alternates: { canonical: '/' },
  icons: { icon: '/assets/logos/framax/isotipo-app.svg' },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: SITE.nombre,
    title: 'Andamios Framax SpA · Soluciones de altura desde 1990',
    description: descripcion,
    images: [{ url: '/assets/img/4-Home-Montaje1.jpg', alt: 'Montaje de andamios Andamios Framax' }],
  },
  robots: sitioPublico ? { index: true, follow: true } : { index: false, follow: false },
}

export const viewport: Viewport = { themeColor: '#0e2a47' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE.nombre,
  alternateName: SITE.nombreAnterior,
  description: descripcion,
  url: SITE_URL,
  telephone: SITE.telefono,
  email: SITE.email,
  foundingDate: String(SITE.desde),
  image: `${SITE_URL}/assets/img/4-Home-Montaje1.jpg`,
  logo: `${SITE_URL}/assets/logos/framax/logo-horizontal.svg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Pedro Aguirre Cerda 3878',
    addressLocality: 'Estación Central',
    addressRegion: 'Región Metropolitana',
    addressCountry: 'CL',
  },
  areaServed: 'Santiago, Chile',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={`${inter.variable} ${montserrat.variable}`}>
      <body>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  )
}
