import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DesignSystemPage } from '@/components/design/DesignSystemPage'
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
    title: dict.design.title,
    description: dict.site.designDescription,
    locale,
    pathname: '/design',
  })
}

export default async function DesignPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params
  if (!isValidLocale(rawLocale)) {
    notFound()
  }

  return <DesignSystemPage locale={rawLocale} />
}
