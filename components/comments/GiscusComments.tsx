'use client'

import { useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import { getHtmlLang, type Locale } from 'i18n/config'
import { useLocale } from 'i18n/locale-context'

type GiscusCommentsProps = {
  slug: string
  title?: string
  locale?: Locale
}

const MISSING_COPY: Record<Locale, { prefix: string; middle: string; suffix: string }> = {
  zh: {
    prefix: 'Giscus 评论未配置：缺少 ',
    middle: '。 请访问 ',
    suffix: ' 获取配置。',
  },
  en: {
    prefix: 'Giscus comments not configured: missing ',
    middle: '. Visit ',
    suffix: ' to configure.',
  },
}

function getGiscusConfig() {
  const repo = process.env.NEXT_PUBLIC_GISCUS_REPO
  const repoId = process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID
  const category = process.env.NEXT_PUBLIC_GISCUS_CATEGORY
  const categoryId = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID

  const missing: string[] = []
  if (!repo) missing.push('NEXT_PUBLIC_GISCUS_REPO')
  if (!repoId) missing.push('NEXT_PUBLIC_GISCUS_REPOSITORY_ID')
  if (!category) missing.push('NEXT_PUBLIC_GISCUS_CATEGORY')
  if (!categoryId) missing.push('NEXT_PUBLIC_GISCUS_CATEGORY_ID')

  return { repo, repoId, category, categoryId, missing }
}

function getGiscusTheme(resolvedTheme?: string): string {
  if (resolvedTheme === 'dark') return 'dark_dimmed'
  return 'light'
}

function sendGiscusTheme(theme: string) {
  const iframe = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame')
  if (!iframe?.contentWindow) return

  iframe.contentWindow.postMessage({ giscus: { setConfig: { theme } } }, 'https://giscus.app')
}

export function GiscusComments({ slug, locale }: GiscusCommentsProps) {
  const contextLocale = useLocale()
  const activeLocale = locale ?? contextLocale
  const giscusLang = getHtmlLang(activeLocale)
  const copy = MISSING_COPY[activeLocale]

  // Share the same GitHub Discussion thread across zh and en routes and preserve legacy pathname threads
  const discussionTerm =
    slug === 'about' ? 'about' : slug.startsWith('blog/') ? slug : `blog/${slug}`

  const containerRef = useRef<HTMLDivElement>(null)
  const { repo, repoId, category, categoryId, missing } = getGiscusConfig()
  const { resolvedTheme } = useTheme()
  const theme = getGiscusTheme(resolvedTheme)
  const initialThemeRef = useRef(theme)

  // Keep latest theme ref in sync for script reloads on locale/slug change
  useEffect(() => {
    initialThemeRef.current = theme
    sendGiscusTheme(theme)
  }, [theme])

  // Load Giscus script
  useEffect(() => {
    if (missing.length > 0 || !containerRef.current) return

    const container = containerRef.current
    container.innerHTML = ''

    const script = document.createElement('script')
    script.src = 'https://giscus.app/client.js'
    script.setAttribute('data-repo', repo!)
    script.setAttribute('data-repo-id', repoId!)
    script.setAttribute('data-category', category!)
    script.setAttribute('data-category-id', categoryId!)
    script.setAttribute('data-mapping', 'specific')
    script.setAttribute('data-term', discussionTerm)
    script.setAttribute('data-strict', '0')
    script.setAttribute('data-reactions-enabled', '1')
    script.setAttribute('data-emit-metadata', '0')
    script.setAttribute('data-input-position', 'bottom')
    script.setAttribute('data-theme', initialThemeRef.current)
    script.setAttribute('data-lang', giscusLang)
    script.setAttribute('crossorigin', 'anonymous')
    script.async = true

    container.appendChild(script)
  }, [category, categoryId, discussionTerm, giscusLang, missing.length, repo, repoId])

  if (missing.length > 0) {
    return (
      <p className="rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-4 py-3 text-sm text-gray-600 dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-400">
        {copy.prefix}
        {missing.join(', ')}
        {copy.middle}
        <a
          href="https://giscus.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-700 dark:text-primary-400 underline"
        >
          giscus.app
        </a>
        {copy.suffix}
      </p>
    )
  }

  return <div ref={containerRef} className="mt-8" />
}
