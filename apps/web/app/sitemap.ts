import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://hpaesdev.com', priority: 1 },
    { url: 'https://hpaesdev.com/projects', priority: 0.8 },
    { url: 'https://hpaesdev.com/formations', priority: 0.5 },
  ]
}
