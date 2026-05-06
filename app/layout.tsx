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

export function generateMetadata(): Metadata {
  const tenant = getTenant()
  const title = `${tenant.name} - Restaurante en ${tenant.city}`
  const description = `${tenant.name} es una demo multi-sede para restaurantes en ${tenant.country}, con nombre, contacto y SEO adaptados por subdominio.`

  return {
    metadataBase: new URL(tenant.baseUrl),
    title: {
      default: title,
      template: `%s / ${tenant.name}`,
    },
    description,
    keywords: [
      `restaurante ${tenant.city.toLowerCase()}`,
      `restaurante ${tenant.country.toLowerCase()}`,
      tenant.cuisine.toLowerCase(),
      `${tenant.name.toLowerCase()} restaurante`,
      `subdominios ${tenant.market}`,
      'web para restaurantes',
    ],
    authors: [{ name: 'Esteban Dev' }],
    openGraph: {
      type: 'website',
      locale: tenant.locale,
      siteName: tenant.name,
      title,
      description,
      url: tenant.baseUrl,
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
      title,
      description,
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    alternates: { canonical: '/' },
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const tenant = getTenant()
  const locale = tenant.locale.replace('_', '-')
  const restaurantLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: tenant.name,
    description: `${tenant.cuisine} con reservas online y experiencia adaptada por subdominio.`,
    url: tenant.baseUrl,
    telephone: tenant.phone,
    email: tenant.email,
    priceRange: '$$',
    servesCuisine: tenant.cuisine,
    address: {
      '@type': 'PostalAddress',
      streetAddress: tenant.address,
      addressLocality: tenant.city,
      addressCountry: tenant.country,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        description: tenant.hours,
      },
    ],
    acceptsReservations: 'True',
    image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1200&q=80',
  }

  return (
    <html lang={locale} className={`${interTight.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantLd) }}
        />
      </head>
      <body className="bg-bone text-ink antialiased">
        <Loader market={tenant.market} />
        <Cursor />
        <Header brandName={tenant.name} />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
