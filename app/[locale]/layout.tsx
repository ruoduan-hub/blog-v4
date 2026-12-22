import 'css/tailwind.css'
import 'remark-github-blockquote-alert/alert.css'

import { Geist, Geist_Mono } from 'next/font/google'
import { Suspense } from 'react'
import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { Analytics, AnalyticsConfig } from '@/components/analytics/Analytics'
import { SearchDialogController } from '@/components/search/SearchDialogController'
import type { SearchConfig } from '@/components/search/SearchDialog'
import Header from '@/components/Header'
import SectionContainer from '@/components/SectionContainer'
import Footer from '@/components/Footer'
import ProgressBar from '@/components/ProgressBar'
import siteMetadata from '@/data/siteMetadata'
import {
  getFeedPath,
  getHtmlLang,
  getOgLocale,
  getSearchDocumentsPath,
  isValidLocale,
  localePath,
  locales,
} from 'i18n/config'
import { getLocalizedSiteMetadata } from 'i18n/get-dictionary'
import { LocaleProvider } from 'i18n/locale-context'
import { ThemeProviders } from '../theme-providers'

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

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: rawLocale } = await params
  if (!isValidLocale(rawLocale)) {
    notFound()
  }

  const locale = rawLocale
  const localizedMeta = getLocalizedSiteMetadata(locale)
  const siteUrl = localizedMeta.siteUrl

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: localizedMeta.title,
      template: `%s | ${localizedMeta.title}`,
    },
    description: localizedMeta.description,
    icons: {
      icon: [
        {
          url: `${basePath}/static/favicons/favicon-32x32.png`,
          sizes: '32x32',
          type: 'image/png',
        },
        {
          url: `${basePath}/static/favicons/favicon-16x16.png`,
          sizes: '16x16',
          type: 'image/png',
        },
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
      title: localizedMeta.title,
      description: localizedMeta.description,
      url: `${siteUrl}${localePath('/', locale)}`,
      siteName: localizedMeta.title,
      images: [localizedMeta.socialBanner],
      locale: getOgLocale(locale),
      type: 'website',
    },
    alternates: {
      canonical: `${siteUrl}${localePath('/', locale)}`,
      languages: {
        'zh-CN': `${siteUrl}${localePath('/', 'zh')}`,
        en: `${siteUrl}${localePath('/', 'en')}`,
        'x-default': `${siteUrl}${localePath('/', 'zh')}`,
      },
      types: {
        'application/rss+xml': `${siteUrl}${getFeedPath(locale)}`,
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
      title: localizedMeta.title,
      card: 'summary_large_image',
      images: [localizedMeta.socialBanner],
    },
  }
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale: rawLocale } = await params
  if (!isValidLocale(rawLocale)) {
    notFound()
  }

  const locale = rawLocale
  const searchConfig: SearchConfig = {
    ...(siteMetadata.search as SearchConfig),
    kbarConfig: {
      ...(siteMetadata.search?.kbarConfig ?? {}),
      searchDocumentsPath: getSearchDocumentsPath(locale, basePath),
    },
  }

  return (
    <html
      lang={getHtmlLang(locale)}
      className={`${geist.variable} ${geistMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="bg-[#F6F6F4] pl-[calc(100vw-100%)] text-[#141517] antialiased dark:bg-[#0F1012] dark:text-[#F2F3F5]">
        <ThemeProviders>
          <LocaleProvider locale={locale}>
            <Analytics analyticsConfig={siteMetadata.analytics as AnalyticsConfig} />
            <SectionContainer>
              <Suspense fallback={null}>
                <ProgressBar />
              </Suspense>
              <SearchDialogController locale={locale} searchConfig={searchConfig} />
              <Header locale={locale} />
              <main className="mb-auto">{children}</main>
              <Footer locale={locale} />
            </SectionContainer>
          </LocaleProvider>
        </ThemeProviders>
      </body>
    </html>
  )
}
