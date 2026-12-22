export const locales = ['zh', 'en'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'zh'

export const LOCALE_COOKIE_NAME = 'NEXT_LOCALE'

const EXTERNAL_OR_ANCHOR_RE = /^(?:[a-z][a-z\d+\-.]*:|\/\/|#)/i

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

function splitPathAndSuffix(input: string): { pathname: string; suffix: string } {
  const queryIndex = input.indexOf('?')
  const hashIndex = input.indexOf('#')

  let cutIndex = -1
  if (queryIndex !== -1 && hashIndex !== -1) {
    cutIndex = Math.min(queryIndex, hashIndex)
  } else if (queryIndex !== -1) {
    cutIndex = queryIndex
  } else if (hashIndex !== -1) {
    cutIndex = hashIndex
  }

  if (cutIndex === -1) {
    return { pathname: input, suffix: '' }
  }

  return {
    pathname: input.slice(0, cutIndex),
    suffix: input.slice(cutIndex),
  }
}

export function stripLocalePrefix(pathname: string): string {
  if (!pathname) return '/'

  const { pathname: rawPath, suffix } = splitPathAndSuffix(pathname)
  const normalized = rawPath.startsWith('/') ? rawPath : `/${rawPath}`
  const stripped = normalized.replace(/^\/(?:zh|en)(?=\/|$)/, '')
  const cleanPath = stripped === '' ? '/' : stripped

  return `${cleanPath}${suffix}`
}

export function localePath(path: string, locale: Locale): string {
  if (!path) {
    return locale === defaultLocale ? '/' : `/${locale}`
  }

  if (EXTERNAL_OR_ANCHOR_RE.test(path)) {
    return path
  }

  const { pathname: rawPath, suffix } = splitPathAndSuffix(path)
  const cleanPath = stripLocalePrefix(rawPath || '/')

  if (locale === defaultLocale) {
    return `${cleanPath}${suffix}`
  }

  if (cleanPath === '/') {
    return `/${locale}${suffix}`
  }

  return `/${locale}${cleanPath}${suffix}`
}

export function getHtmlLang(locale: Locale): 'zh-CN' | 'en' {
  return locale === 'en' ? 'en' : 'zh-CN'
}

export function getIntlLocale(locale: Locale): 'zh-CN' | 'en-US' {
  return locale === 'en' ? 'en-US' : 'zh-CN'
}

export function getOgLocale(locale: Locale): 'zh_CN' | 'en_US' {
  return locale === 'en' ? 'en_US' : 'zh_CN'
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'en' ? 'zh' : 'en'
}

export function getFeedPath(locale: Locale): string {
  return locale === 'en' ? '/en/feed.xml' : '/feed.xml'
}

export function getSearchDocumentsPath(locale: Locale, basePath = ''): string {
  return `${basePath}/search-${locale}.json`
}
