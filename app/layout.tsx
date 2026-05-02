import type { Metadata } from 'next'
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import Cursor from '@/components/Cursor'
import Loader from '@/components/Loader'
import Header from '@/components/Header'
import { getTenant } from '@/lib/tenant'

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://esteban-dev.com'),
  title: {
    default: 'Casa Arepa - Restaurante en Bogota',
    template: '%s / Casa Arepa',
  },
  description:
    'Demo multi-cliente para restaurantes en Colombia con reservas, carta, ambiente y datos adaptados por subdominio.',
  keywords: [
    'restaurante bogota',
    'restaurante colombia',
    'reservas restaurante',
    'web para restaurantes',
    'cocina colombiana',
    'restaurante chapinero',
  ],
  authors: [{ name: 'Esteban Dev' }],
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    siteName: 'Casa Arepa',
    title: 'Casa Arepa - Restaurante en Bogota',
    description:
      'Una demo elegante para restaurantes en Colombia, lista para subdominios por cliente.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1200&q=80',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Casa Arepa - Restaurante en Bogota',
    description: 'Demo multi-cliente para restaurantes en Colombia.',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: '/' },
}

const restaurantLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Casa Arepa',
  description: 'Cocina colombiana contemporanea con reservas online.',
  url: 'https://casa-arepa.esteban-dev.com',
  telephone: '+57 601 234 5678',
  email: 'reservas@casaarepa.co',
  priceRange: '$$',
  servesCuisine: 'Colombian',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Calle 69a #5-34',
    addressLocality: 'Bogota',
    postalCode: '110231',
    addressCountry: 'CO',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '12:00',
      closes: '23:30',
    },
  ],
  acceptsReservations: 'True',
  image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1200&q=80',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const tenant = getTenant()

  return (
    <html lang="es-CO" className={`${interTight.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantLd) }}
        />
      </head>
      <body className="bg-bone text-ink antialiased">
        <Loader />
        <Cursor />
        <Header brandName={tenant.name} />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
