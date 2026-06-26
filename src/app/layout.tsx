import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Armory — AI Workflow Infrastructure',
  description: 'Build, deploy, and monitor AI workflows at scale. The command center for teams shipping production AI.',
  keywords: ['AI workflow', 'automation', 'infrastructure', 'machine learning', 'deployment'],
  authors: [{ name: 'Armory' }],
  openGraph: {
    title: 'Armory — AI Workflow Infrastructure',
    description: 'Build, deploy, and monitor AI workflows at scale.',
    type: 'website',
    url: 'https://armory.ai',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Armory' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Armory — AI Workflow Infrastructure',
    description: 'Build, deploy, and monitor AI workflows at scale.',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="bg-oceanic-noir text-arctic-powder font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
