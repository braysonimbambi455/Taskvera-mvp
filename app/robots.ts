import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://taskvera.co.ke'
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard/', '/messages/', '/api/'], // Don't index private chats/dashboards
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}