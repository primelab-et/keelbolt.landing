import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { code, headline, text } from '@/brand/fonts'
import { ThemeScript } from '@/components/theme-script'
import { site } from '@/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Keelbolt: open-source error tracking on your own server',
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: site.name, url: '/' },
  twitter: { card: 'summary_large_image' },
  // Keeps previews out of search results. Remove at launch.
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script sets data-theme before React starts, so the attribute can differ from the built page.
    <html lang="en" className={`${headline.variable} ${text.variable} ${code.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  )
}
