import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Post a Job | TaskVera',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export default function PostJobLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}