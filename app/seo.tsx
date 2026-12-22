import { Metadata } from 'next'
import { defaultLocale, getFeedPath, getOgLocale, localePath, type Locale } from 'i18n/config'
import { getLocalizedSiteMetadata } from 'i18n/get-dictionary'

interface PageSEOProps extends Partial<Metadata> {
  title: string
  description?: string
  image?: string
  locale?: Locale
  pathname?: string
  includeLanguageAlternates?: boolean
}

export function genPageMetadata({
  title,
  description,
  image,
  locale = defaultLocale,
  pathname,
  includeLanguageAlternates = true,
  alternates,
  openGraph,
  twitter,
  ...rest
}: PageSEOProps): Metadata {
  const localizedMeta = getLocalizedSiteMetadata(locale)
  const resolvedDescription = description || localizedMeta.description
  const siteUrl = localizedMeta.siteUrl
  const canonicalUrl = pathname ? `${siteUrl}${localePath(pathname, locale)}` : './'
  const languages =
    pathname && includeLanguageAlternates
      ? {
          'zh-CN': `${siteUrl}${localePath(pathname, 'zh')}`,
          en: `${siteUrl}${localePath(pathname, 'en')}`,
          'x-default': `${siteUrl}${localePath(pathname, 'zh')}`,
        }
      : undefined

  return {
    title,
    description: resolvedDescription,
    alternates: {
      canonical: canonicalUrl,
      ...(languages ? { languages } : {}),
      types: {
        'application/rss+xml': `${siteUrl}${getFeedPath(locale)}`,
      },
      ...alternates,
    },
    openGraph: {
      title: `${title} | ${localizedMeta.title}`,
      description: resolvedDescription,
      url: canonicalUrl,
      siteName: localizedMeta.title,
      images: image ? [image] : [localizedMeta.socialBanner],
      locale: getOgLocale(locale),
      type: 'website',
      ...openGraph,
    },
    twitter: {
      title: `${title} | ${localizedMeta.title}`,
      card: 'summary_large_image',
      images: image ? [image] : [localizedMeta.socialBanner],
      ...twitter,
    },
    ...rest,
  }
}
