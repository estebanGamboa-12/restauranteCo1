import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/posts'
import { getTenant } from '@/lib/tenant'

export default function sitemap(): MetadataRoute.Sitemap {
  const tenant = getTenant()
  const now = new Date()

  const fixed = ['', '/menu', '/journal', '/reserve'].map((path) => ({
    url: `${tenant.baseUrl}${path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }))

  const posts = getAllPosts(tenant.market).map((p) => ({
    url: `${tenant.baseUrl}/journal/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }))

  return [...fixed, ...posts]
}
