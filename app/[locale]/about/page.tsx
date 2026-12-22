import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AboutPage } from '@/components/about/AboutPage'
import { isValidLocale } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'
import { genPageMetadata } from 'app/seo'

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
  const dict = getDictionarySync(locale)

  return genPageMetadata({
    title: dict.about.title,
    description: dict.site.aboutDescription,
    locale,
    pathname: '/about',
  })
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params
  if (!isValidLocale(rawLocale)) {
    notFound()
  }

  return <AboutPage locale={rawLocale} />
}
