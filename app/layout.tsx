import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  // 1. Base URL updated to the WWW primary domain
  metadataBase: new URL('https://www.taskvera.co.ke'),

  // 2. Title Templates
  title: {
    default: 'TaskVera | Hire Skilled Freelancers in Kenya',
    template: '%s | TaskVera'
  },

  // 3. Description
  description: 'Connect with talented university freelancers and professionals in Kenya for web development, design, marketing, writing, and more. Post a job or find work today.',

  // 4. Keywords
  keywords: [
    'freelancers Kenya', 
    'hire freelancers', 
    'Nairobi freelancers', 
    'web developers Kenya', 
    'university students gigs', 
    'remote jobs Kenya',
    'TaskVera'
  ],

  // 5. Author & Creator
  authors: [{ name: 'TaskVera' }],
  creator: 'TaskVera',

  // 6. Open Graph (For WhatsApp, Facebook, LinkedIn link previews)
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: 'https://www.taskvera.co.ke', // Updated to WWW
    siteName: 'TaskVera',
    title: 'TaskVera | Hire Skilled Freelancers in Kenya',
    description: 'Connect with top talent in Kenya. Hire freelancers for web development, design, and more.',
    images: [
      {
        url: '/og-image.jpg', 
        width: 1200,
        height: 630,
        alt: 'TaskVera - Hire Freelancers in Kenya',
      },
    ],
  },

  // 7. Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'TaskVera | Hire Skilled Freelancers in Kenya',
    description: 'Connect with top talent in Kenya.',
    images: ['/og-image.jpg'],
  },

  // 8. Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-[80vh]">{children}</main>
        <Footer />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  )
}