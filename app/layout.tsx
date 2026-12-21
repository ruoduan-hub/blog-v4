import 'css/tailwind.css'
import 'remark-github-blockquote-alert/alert.css'

import { Geist, Geist_Mono } from 'next/font/google'
import { Suspense } from 'react'
import type { Metadata, Viewport } from 'next'
import { Analytics, AnalyticsConfig } from '@/components/analytics/Analytics'
import { SearchDialogController } from '@/components/search/SearchDialogController'
import type { SearchConfig } from '@/components/search/SearchDialog'
import Header from '@/components/Header'
import SectionContainer from '@/components/SectionContainer'
import Footer from '@/components/Footer'
import ProgressBar from '@/components/ProgressBar'
import siteMetadata from '@/data/siteMetadata'
import { ThemeProviders } from './theme-providers'

const geist = Geist({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-geist',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-geist-mono',
})

const basePath = process.env.BASE_PATH || ''

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F6F6F4' },
    { media: '(prefers-color-scheme: dark)', color: '#0F1012' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  icons: {
    icon: [
      { url: `${basePath}/static/favicons/favicon-32x32.png`, sizes: '32x32', type: 'image/png' },
      { url: `${basePath}/static/favicons/favicon-16x16.png`, sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: `${basePath}/static/favicons/apple-touch-icon.png`, sizes: '76x76' }],
    other: [
      {
        rel: 'mask-icon',
        url: `${basePath}/static/favicons/safari-pinned-tab.svg`,
        color: '#C84632',
      },
    ],
  },
  manifest: `${basePath}/static/favicons/site.webmanifest`,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: './',
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'zh_CN',
    type: 'website',
  },
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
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
  twitter: {
    title: siteMetadata.title,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={siteMetadata.language}
      className={`${geist.variable} ${geistMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="bg-[#F6F6F4] pl-[calc(100vw-100%)] text-[#141517] antialiased dark:bg-[#0F1012] dark:text-[#F2F3F5]">
        <ThemeProviders>
          <Analytics analyticsConfig={siteMetadata.analytics as AnalyticsConfig} />
          <SectionContainer>
            <Suspense fallback={null}>
              <ProgressBar />
            </Suspense>
            <SearchDialogController searchConfig={siteMetadata.search as SearchConfig} />
            <Header />
            <main className="mb-auto">{children}</main>
            <Footer />
          </SectionContainer>
        </ThemeProviders>
      </body>
    </html>
  )
}
