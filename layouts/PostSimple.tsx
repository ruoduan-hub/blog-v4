import { ReactNode } from 'react'
import { formatDate } from '@/lib/content/format-date.mjs'
import { CoreContent } from '@/lib/content/types'
import type { Blog } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import { SupportPanel } from '@/components/SupportPanel'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import { defaultLocale, getIntlLocale, localePath, type Locale } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'

interface LayoutProps {
  content: CoreContent<Blog>
  children: ReactNode
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  locale?: Locale
  isFallback?: boolean
}

function getReadingMinutes(readingTime: unknown): number | null {
  if (
    readingTime &&
    typeof readingTime === 'object' &&
    'minutes' in readingTime &&
    typeof (readingTime as { minutes?: unknown }).minutes === 'number'
  ) {
    return Math.max(1, Math.ceil((readingTime as { minutes: number }).minutes))
  }
  return null
}

export default function PostSimple({
  content,
  next,
  prev,
  locale = defaultLocale,
  isFallback = false,
  children,
}: LayoutProps) {
  const { slug, date, title, readingTime } = content
  const readingMinutes = getReadingMinutes(readingTime)
  const dict = getDictionarySync(locale)
  const intlLocale = getIntlLocale(locale)
  const readTimeLabel =
    readingMinutes !== null
      ? dict.post.readTimeMinutesTemplate.replace('{minutes}', String(readingMinutes))
      : dict.post.readTimeFallback

  return (
    <>
      <ScrollTopAndComment locale={locale} />
      <article className="mx-auto max-w-[68ch] py-6 md:py-8">
        <header className="space-y-5 border-b border-[#DFDFDA] pb-8 dark:border-[#23262D]">
          <dl className="grid grid-cols-2 gap-px border border-[#C5C6C0] bg-[#DFDFDA] dark:border-[#343842] dark:bg-[#23262D]">
            <div className="bg-[#FDFDFC] px-4 py-3 dark:bg-[#16181C]">
              <dt className="font-mono text-[10px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
                {dict.post.publishedLabel}
              </dt>
              <dd className="mt-1 font-mono text-xs font-medium text-gray-950 tabular-nums dark:text-gray-50">
                <time dateTime={date}>{formatDate(date, intlLocale)}</time>
              </dd>
            </div>
            <div className="bg-[#FDFDFC] px-4 py-3 dark:bg-[#16181C]">
              <dt className="font-mono text-[10px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
                {dict.post.readTimeLabel}
              </dt>
              <dd className="mt-1 font-mono text-xs font-medium text-gray-950 tabular-nums dark:text-gray-50">
                {readTimeLabel}
              </dd>
            </div>
          </dl>
          <PageTitle>{title}</PageTitle>
        </header>

        <div className="divide-y divide-[#DFDFDA] pb-8 dark:divide-[#23262D]">
          <div className="pt-8 pb-10">
            {isFallback && (
              <aside
                role="note"
                className="mb-8 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] dark:border-[#343842] dark:bg-[#16181C]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFDFDA] bg-[#ECECE8] px-4 py-2 dark:border-[#23262D] dark:bg-[#0B0C0E]">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-gray-800 uppercase dark:text-gray-200">
                    <span
                      aria-hidden="true"
                      className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
                    />
                    {dict.post.fallbackBannerBadge}
                  </span>
                  <a
                    href={localePath(`/blog/${slug}`, 'zh')}
                    className="text-primary-700 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300 font-mono text-xs font-medium transition-colors"
                  >
                    {dict.post.fallbackBannerViewOriginal}
                  </a>
                </div>
                <p className="px-4 py-3 text-sm leading-6 text-gray-700 dark:text-gray-300">
                  {dict.post.fallbackBannerMessage}
                </p>
              </aside>
            )}
            <div className="prose dark:prose-invert max-w-none">{children}</div>
          </div>

          {siteMetadata.comments && (
            <div className="pt-8 pb-8 text-center text-gray-700 dark:text-gray-300" id="comment">
              <Comments slug={slug} title={title} locale={locale} />
            </div>
          )}

          <SupportPanel locale={locale} />

          {(prev?.path || next?.path) && (
            <footer className="pt-8">
              <div className="grid gap-3 sm:grid-cols-2">
                {prev && prev.path && (
                  <Link
                    href={localePath(`/${prev.path}`, locale)}
                    className="group hover:border-primary-600 dark:hover:border-primary-400 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] p-4 transition-colors hover:bg-[#ECECE8]/50 dark:border-[#343842] dark:bg-[#16181C] dark:hover:bg-[#1E2026]"
                    aria-label={`${dict.post.prevPostAriaPrefix}${prev.title}`}
                  >
                    <span className="font-mono text-[11px] font-medium text-gray-600 dark:text-gray-400">
                      {dict.post.prevPost}
                    </span>
                    <p className="group-hover:text-primary-700 dark:group-hover:text-primary-400 mt-1 line-clamp-2 text-sm font-medium text-gray-900 transition-colors dark:text-gray-100">
                      {prev.title}
                    </p>
                  </Link>
                )}
                {next && next.path && (
                  <Link
                    href={localePath(`/${next.path}`, locale)}
                    className="group hover:border-primary-600 dark:hover:border-primary-400 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] p-4 text-left transition-colors hover:bg-[#ECECE8]/50 sm:text-right dark:border-[#343842] dark:bg-[#16181C] dark:hover:bg-[#1E2026]"
                    aria-label={`${dict.post.nextPostAriaPrefix}${next.title}`}
                  >
                    <span className="font-mono text-[11px] font-medium text-gray-600 dark:text-gray-400">
                      {dict.post.nextPost}
                    </span>
                    <p className="group-hover:text-primary-700 dark:group-hover:text-primary-400 mt-1 line-clamp-2 text-sm font-medium text-gray-900 transition-colors dark:text-gray-100">
                      {next.title}
                    </p>
                  </Link>
                )}
              </div>
            </footer>
          )}
        </div>
      </article>
    </>
  )
}
