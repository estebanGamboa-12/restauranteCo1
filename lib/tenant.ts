import { headers } from 'next/headers'

export type TenantMarket = 'co' | 'esp' | 'mxn'

export type Tenant = {
  slug: string
  name: string
  city: string
  area: string
  phone: string
  phoneHref: string
  email: string
  address: string
  hours: string
  cuisine: string
  established: string
  market: TenantMarket
  country: string
  locale: string
  baseUrl: string
  domainLabel: string
}

type TenantProfile = Omit<
  Tenant,
  'slug' | 'name' | 'baseUrl' | 'domainLabel'
>

const BASE_DOMAIN = 'esteban-dev.com'
const DEFAULT_SLUG = 'casa-arepa'
const DEFAULT_MARKET: TenantMarket = 'co'

const MARKET_PROFILES: Record<TenantMarket, TenantProfile> = {
  co: {
    city: 'Bogota',
    area: 'Chapinero',
    phone: '+57 601 234 5678',
    phoneHref: '+576012345678',
    email: 'reservas@demo-co.esteban-dev.com',
    address: 'Calle 69a #5-34, Chapinero, Bogota',
    hours: 'Mar - Dom / 12:00 - 23:30',
    cuisine: 'Cocina colombiana contemporanea',
    established: 'Est. 2021',
    market: 'co',
    country: 'Colombia',
    locale: 'es_CO',
  },
  esp: {
    city: 'Madrid',
    area: 'Lavapies',
    phone: '+34 910 123 456',
    phoneHref: '+34910123456',
    email: 'reservas@demo-esp.esteban-dev.com',
    address: 'Calle de Argumosa 43, Lavapies, Madrid',
    hours: 'Mar - Dom / 13:00 - 00:00',
    cuisine: 'Cocina espanola contemporanea',
    established: 'Est. 2020',
    market: 'esp',
    country: 'Espana',
    locale: 'es_ES',
  },
  mxn: {
    city: 'Ciudad de Mexico',
    area: 'Roma Norte',
    phone: '+52 55 1234 5678',
    phoneHref: '+525512345678',
    email: 'reservas@demo-mxn.esteban-dev.com',
    address: 'Colima 194, Roma Norte, Ciudad de Mexico',
    hours: 'Mar - Dom / 13:00 - 23:45',
    cuisine: 'Cocina mexicana contemporanea',
    established: 'Est. 2022',
    market: 'mxn',
    country: 'Mexico',
    locale: 'es_MX',
  },
}

function titleFromSlug(slug: string) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function parseHostParts(host?: string | null) {
  const cleanHost = (host ?? '').split(':')[0].toLowerCase().trim()

  for (const market of Object.keys(MARKET_PROFILES) as TenantMarket[]) {
    const suffix = `.${market}.${BASE_DOMAIN}`
    if (cleanHost.endsWith(suffix)) {
      const slug = cleanHost.slice(0, -suffix.length).replace(/\./g, '-')
      return {
        slug: slug || DEFAULT_SLUG,
        market,
      }
    }
  }

  if (cleanHost.endsWith(`.${BASE_DOMAIN}`)) {
    const slug = cleanHost.replace(`.${BASE_DOMAIN}`, '')
    return {
      slug: slug || DEFAULT_SLUG,
      market: DEFAULT_MARKET,
    }
  }

  return {
    slug: DEFAULT_SLUG,
    market: DEFAULT_MARKET,
  }
}

export function getTenantFromHost(host?: string | null): Tenant {
  const { slug, market } = parseHostParts(host)
  const profile = MARKET_PROFILES[market]
  const domainLabel = `${slug}.${market}.${BASE_DOMAIN}`

  return {
    slug,
    name: titleFromSlug(slug) || DEFAULT_SLUG,
    baseUrl: `https://${domainLabel}`,
    domainLabel,
    ...profile,
  }
}

export function getTenant() {
  return getTenantFromHost(headers().get('host'))
}
