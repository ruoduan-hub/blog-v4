import { localePath, type Locale } from 'i18n/config'

export type HeaderNavLink = {
  key: 'home' | 'blog' | 'tags' | 'design' | 'about'
  href: string
  title: string
}

const NAV_ITEMS: Array<{
  key: HeaderNavLink['key']
  path: string
  titles: Record<Locale, string>
}> = [
  { key: 'home', path: '/', titles: { zh: '首页', en: 'Home' } },
  { key: 'blog', path: '/blog', titles: { zh: '文章', en: 'Blog' } },
  { key: 'tags', path: '/tags', titles: { zh: '标签', en: 'Tags' } },
  { key: 'design', path: '/design', titles: { zh: '设计', en: 'Design' } },
  { key: 'about', path: '/about', titles: { zh: '关于', en: 'About' } },
]

export function getHeaderNavLinks(locale: Locale = 'zh'): HeaderNavLink[] {
  return NAV_ITEMS.map((item) => ({
    key: item.key,
    href: localePath(item.path, locale),
    title: item.titles[locale],
  }))
}

const headerNavLinks = getHeaderNavLinks('zh')

export default headerNavLinks
