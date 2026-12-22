import { notFound } from 'next/navigation'
import { locale } from 'next/root-params'
import {
  getFeedPath,
  getHtmlLang,
  getIntlLocale,
  getOgLocale,
  getSearchDocumentsPath,
  isValidLocale,
  type Locale,
} from './config'
import { en } from './dictionaries/en'
import { zh, type Dictionary } from './dictionaries/zh'
import siteMetadata from '@/data/siteMetadata'

const dictionaries: Record<Locale, Dictionary> = {
  zh,
  en,
}

export type { Dictionary }

export function getDictionarySync(targetLocale: Locale): Dictionary {
  return dictionaries[targetLocale]
}

export async function getCurrentLocale(): Promise<Locale> {
  const currentLocale: unknown = await locale()
  if (typeof currentLocale !== 'string' || !isValidLocale(currentLocale)) {
    notFound()
  }
  return currentLocale
}

export async function getDictionary(targetLocale?: Locale): Promise<Dictionary> {
  const resolvedLocale = targetLocale ?? (await getCurrentLocale())
  return dictionaries[resolvedLocale]
}

export function getLocalizedSiteMetadata(targetLocale: Locale) {
  const dict = dictionaries[targetLocale]
  const basePath = process.env.BASE_PATH || ''
  return {
    ...siteMetadata,
    title: dict.site.title,
    headerTitle: dict.site.headerTitle,
    description: dict.site.description,
    language: getHtmlLang(targetLocale),
    locale: getIntlLocale(targetLocale),
    ogLocale: getOgLocale(targetLocale),
    feedPath: getFeedPath(targetLocale),
    search: {
      ...siteMetadata.search,
      kbarConfig: {
        ...siteMetadata.search?.kbarConfig,
        searchDocumentsPath: getSearchDocumentsPath(targetLocale, basePath),
      },
    },
  }
}
