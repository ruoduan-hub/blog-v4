import { ReactNode } from 'react'
import { CoreContent } from '@/lib/content/types'
import type { Blog, Authors } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import { SupportPanel } from '@/components/SupportPanel'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import { defaultLocale, getIntlLocale, localePath, type Locale } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'

const postDateTemplate: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}

interface LayoutProps {
  content: CoreContent<Blog>
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  locale?: Locale
  isFallback?: boolean
  children: ReactNode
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

export default function PostLayout({
  content,
  authorDetails,
  next,
  prev,
  locale = defaultLocale,
  isFallback = false,
  children,
}: LayoutProps) {
  const { path, slug, date, title, tags, readingTime } = content
  const basePath = path.split('/')[0]
  const readingMinutes = getReadingMinutes(readingTime)
  const dict = getDictionarySync(locale)
  const intlLocale = getIntlLocale(locale)
  const tagLocale: Locale = isFallback ? (content.locale === 'en' ? 'en' : defaultLocale) : locale

  const readTimeLabel =
    readingMinutes !== null
      ? dict.post.readTimeMinutesTemplate.replace('{minutes}', String(readingMinutes))
      : dict.post.readTimeFallback
  const tagsCountLabel =
    tags && tags.length > 0
      ? dict.post.tagsCountTemplate.replace('{count}', String(tags.length).padStart(2, '0'))
      : dict.post.tagsEmptyFallback

  return (
    <>
      <ScrollTopAndComment locale={locale} />
      <article className="py-6 md:py-8">
        <header className="border-b border-[#DFDFDA] pb-8 dark:border-[#23262D]">
          {/* Instrument nameplate metadata header */}
          <dl className="mb-6 grid grid-cols-2 gap-px border border-[#C5C6C0] bg-[#DFDFDA] sm:grid-cols-3 dark:border-[#343842] dark:bg-[#23262D]">
            <div className="bg-[#FDFDFC] px-4 py-3 dark:bg-[#16181C]">
              <dt className="font-mono text-[10px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
                {dict.post.publishedLabel}
              </dt>
              <dd className="mt-1 font-mono text-xs font-medium text-gray-950 tabular-nums dark:text-gray-50">
                <time dateTime={date}>
                  {new Date(date).toLocaleDateString(intlLocale, postDateTemplate)}
                </time>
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
            <div className="col-span-2 bg-[#FDFDFC] px-4 py-3 sm:col-span-1 dark:bg-[#16181C]">
              <dt className="font-mono text-[10px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
                {dict.post.tagsLabel}
              </dt>
              <dd className="mt-1 font-mono text-xs font-medium text-gray-950 tabular-nums dark:text-gray-50">
                {tagsCountLabel}
              </dd>
            </div>
          </dl>

          <div className="max-w-3xl">
            <PageTitle>{title}</PageTitle>
          </div>
        </header>

        <div className="grid-rows-[auto_1fr] divide-y divide-[#DFDFDA] pb-8 lg:grid lg:grid-cols-[220px_1fr] lg:gap-x-10 lg:divide-y-0 dark:divide-[#23262D]">
          {/* Author metadata */}
          <div className="py-6 lg:border-b lg:border-[#DFDFDA] lg:pt-10 lg:pb-6 lg:dark:border-[#23262D]">
            <div className="flex flex-wrap gap-6 lg:block lg:space-y-6">
              {authorDetails.map((author) => (
                <div className="space-y-1.5" key={author.name}>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-gray-600 uppercase dark:text-gray-400">
                    <span
                      aria-hidden="true"
                      className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
                    />
                    {dict.post.authorLabel}
                  </p>
                  <p className="text-base font-semibold text-gray-950 dark:text-gray-50">
                    {author.name}
                  </p>
                  {author.occupation && (
                    <p className="text-xs leading-5 text-gray-600 dark:text-gray-400">
                      {author.occupation}
                    </p>
                  )}
                  {author.twitter && (
                    <Link
                      href={author.twitter}
                      className="text-primary-700 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300 inline-block font-mono text-xs transition-colors"
                    >
                      {author.twitter
                        .replace('https://twitter.com/', '@')
                        .replace('https://x.com/', '@')}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Main prose body */}
          <div className="min-w-0 divide-y divide-[#DFDFDA] lg:row-span-2 dark:divide-[#23262D]">
            <div className="pt-8 pb-10 lg:pt-10">
              {isFallback && (
                <aside
                  role="note"
                  className="mb-8 max-w-[68ch] rounded-none border border-[#C5C6C0] bg-[#FDFDFC] dark:border-[#343842] dark:bg-[#16181C]"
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
              <div className="prose dark:prose-invert max-w-[68ch]">{children}</div>
            </div>
            {siteMetadata.comments && (
              <div className="pt-8 pb-8 text-center text-gray-700 dark:text-gray-300" id="comment">
                <Comments slug={slug} title={title} locale={locale} />
              </div>
            )}
            <SupportPanel locale={locale} />
          </div>

          {/* Sidebar footer: tags, prev/next, back link */}
          <footer className="lg:col-start-1 lg:row-start-2">
            <div className="text-sm leading-5 font-medium">
              {tags && tags.length > 0 && (
                <div className="py-5 lg:py-6">
                  <h2 className="font-mono text-[11px] font-medium tracking-[0.12em] text-gray-600 uppercase dark:text-gray-400">
                    {dict.post.sidebarTagsLabel}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <Tag key={tag} text={tag} locale={tagLocale} />
                    ))}
                  </div>
                </div>
              )}

              {(next || prev) && (
                <div className="flex flex-col gap-3 py-5 sm:flex-row lg:flex-col lg:py-6">
                  {prev && prev.path && (
                    <Link
                      href={localePath(`/${prev.path}`, locale)}
                      className="group hover:border-primary-600 dark:hover:border-primary-400 flex-1 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] p-3.5 transition-colors hover:bg-[#ECECE8]/50 dark:border-[#343842] dark:bg-[#16181C] dark:hover:bg-[#1E2026]"
                      aria-label={`${dict.post.prevPostAriaPrefix}${prev.title}`}
                    >
                      <span className="font-mono text-[11px] font-medium text-gray-600 dark:text-gray-400">
                        {dict.post.prevPost}
                      </span>
                      <p className="group-hover:text-primary-700 dark:group-hover:text-primary-400 mt-1 line-clamp-2 text-sm text-gray-900 transition-colors dark:text-gray-100">
                        {prev.title}
                      </p>
                    </Link>
                  )}
                  {next && next.path && (
                    <Link
                      href={localePath(`/${next.path}`, locale)}
                      className="group hover:border-primary-600 dark:hover:border-primary-400 flex-1 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] p-3.5 transition-colors hover:bg-[#ECECE8]/50 dark:border-[#343842] dark:bg-[#16181C] dark:hover:bg-[#1E2026]"
                      aria-label={`${dict.post.nextPostAriaPrefix}${next.title}`}
                    >
                      <span className="font-mono text-[11px] font-medium text-gray-600 dark:text-gray-400">
                        {dict.post.nextPost}
                      </span>
                      <p className="group-hover:text-primary-700 dark:group-hover:text-primary-400 mt-1 line-clamp-2 text-sm text-gray-900 transition-colors dark:text-gray-100">
                        {next.title}
                      </p>
                    </Link>
                  )}
                </div>
              )}
            </div>

            <div className="border-t border-[#DFDFDA] pt-5 dark:border-[#23262D]">
              <Link
                href={localePath(`/${basePath}`, locale)}
                className="group hover:text-primary-700 dark:hover:text-primary-400 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-gray-700 transition-colors dark:text-gray-300"
                aria-label={dict.post.backToList}
              >
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-x-0.5"
                >
                  ←
                </span>
                <span>{dict.post.backToList}</span>
              </Link>
            </div>
          </footer>
        </div>
      </article>
    </>
  )
}
