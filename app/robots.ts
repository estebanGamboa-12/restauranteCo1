import type { MetadataRoute } from 'next'
import { getTenant } from '@/lib/tenant'

export default function robots(): MetadataRoute.Robots {
  const tenant = getTenant()

  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${tenant.baseUrl}/sitemap.xml`,
  }
}
