import type { MetadataRoute } from 'next'
import { pagesOf, readSystem } from '@/system'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.SITE_URL ?? 'http://localhost:3001'
  return pagesOf(await readSystem(), '').map(({ href }) => ({ url: new URL(href, site).href }))
}
