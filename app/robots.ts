import type { MetadataRoute } from 'next'
import { SITE_URL, sitioPublico } from '@/lib/env'

export default function robots(): MetadataRoute.Robots {
  if (!sitioPublico) return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${SITE_URL}/sitemap.xml` }
}
