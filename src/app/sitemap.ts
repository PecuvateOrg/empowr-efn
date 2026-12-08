import type { MetadataRoute } from 'next'

const SITE_URL = 'https://efn.empowrcic.org'

// One entry per page in app/. Add a line when a page is added.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/guide`, changeFrequency: 'monthly', priority: 0.7 },
  ]
}
