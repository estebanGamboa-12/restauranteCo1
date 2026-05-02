import { headers } from 'next/headers'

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
}

const DEMO_TENANTS: Record<string, Partial<Tenant>> = {
  'casa-arepa': {
    name: 'Casa Arepa',
    area: 'Chapinero',
    city: 'Bogota',
    phone: '+57 601 234 5678',
    phoneHref: '+576012345678',
    email: 'reservas@casaarepa.co',
    address: 'Calle 69a #5-34, Chapinero, Bogota',
  },
  'mesa-caribe': {
    name: 'Mesa Caribe',
    area: 'Getsemani',
    city: 'Cartagena',
    phone: '+57 605 678 9012',
    phoneHref: '+576056789012',
    email: 'hola@mesacaribe.co',
    address: 'Calle del Espiritu Santo 29-80, Cartagena',
  },
}

const DEFAULT_TENANT: Tenant = {
  slug: 'casa-arepa',
  name: 'Casa Arepa',
  city: 'Bogota',
  area: 'Chapinero',
  phone: '+57 601 234 5678',
  phoneHref: '+576012345678',
  email: 'reservas@casaarepa.co',
  address: 'Calle 69a #5-34, Chapinero, Bogota',
  hours: 'Mar - Dom / 12:00 - 23:30',
  cuisine: 'Cocina colombiana contemporanea',
  established: 'Est. 2021',
}

function titleFromSlug(slug: string) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function getTenantFromHost(host?: string | null): Tenant {
  const cleanHost = (host ?? '').split(':')[0].toLowerCase()
  const slug =
    cleanHost.endsWith('.esteban-dev.com')
      ? cleanHost.replace('.esteban-dev.com', '')
      : DEFAULT_TENANT.slug

  const overrides = DEMO_TENANTS[slug] ?? {}

  return {
    ...DEFAULT_TENANT,
    slug,
    name: overrides.name ?? titleFromSlug(slug) ?? DEFAULT_TENANT.name,
    ...overrides,
  }
}

export function getTenant() {
  return getTenantFromHost(headers().get('host'))
}
