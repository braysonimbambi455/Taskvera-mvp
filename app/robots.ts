import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  // Use the www version to match Vercel's primary domain
  const baseUrl = 'https://www.taskvera.co.ke'
  
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Don't index private chats/dashboards
      disallow: [
        '/dashboard/',
        '/messages/',
        '/api/',
        '/profile/edit'
      ], 
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}