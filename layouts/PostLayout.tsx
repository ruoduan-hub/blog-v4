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

export default function PostLayout({ content, authorDetails, next, prev, children }: LayoutProps) {
  const { path, slug, date, title, tags, readingTime } = content
  const basePath = path.split('/')[0]
  const readingMinutes = getReadingMinutes(readingTime)

  return (
    <>
      <ScrollTopAndComment />
      <article className="py-6 md:py-8">
        <header className="border-b border-gray-200 pb-7 dark:border-gray-800">
          <div className="max-w-3xl space-y-3">
            <dl className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-gray-600 tabular-nums dark:text-gray-400">
              <div>
                <dt className="sr-only">发布时间</dt>
                <dd>
                  <time dateTime={date}>
                    {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
                  </time>
                </dd>
              </div>
              {readingMinutes !== null && (
                <>
                  <span aria-hidden="true" className="text-gray-300 dark:text-gray-700">
                    ·
                  </span>
                  <div>
                    <dt className="sr-only">预计阅读时间</dt>
                    <dd>{`约 ${readingMinutes} 分钟阅读`}</dd>
                  </div>
                </>
              )}
            </dl>
            <PageTitle>{title}</PageTitle>
          </div>
        </header>

        <div className="grid-rows-[auto_1fr] divide-y divide-gray-200 pb-8 lg:grid lg:grid-cols-[220px_1fr] lg:gap-x-10 lg:divide-y-0 dark:divide-gray-800">
          {/* Author metadata */}
          <div className="py-6 lg:border-b lg:border-gray-200 lg:pt-10 lg:pb-6 lg:dark:border-gray-800">
            <div className="flex flex-wrap gap-6 lg:block lg:space-y-6">
              {authorDetails.map((author) => (
                <div className="space-y-1" key={author.name}>
                  <p className="text-xs font-medium text-gray-600 dark:text-gray-400">作者</p>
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
          <div className="min-w-0 divide-y divide-gray-200 lg:row-span-2 dark:divide-gray-800">
            <div className="prose dark:prose-invert max-w-[68ch] pt-8 pb-10 lg:pt-10">
              {children}
            </div>
            {siteMetadata.comments && (
              <div className="pt-8 pb-8 text-center text-gray-700 dark:text-gray-300" id="comment">
                <Comments slug={slug} title={title} />
              </div>
            )}
            <SupportPanel />
          </div>

          {/* Sidebar footer: tags, prev/next, back link */}
          <footer className="lg:col-start-1 lg:row-start-2">
            <div className="text-sm leading-5 font-medium">
              {tags && tags.length > 0 && (
                <div className="py-5 lg:py-6">
                  <h2 className="text-xs font-medium text-gray-600 dark:text-gray-400">文章标签</h2>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <Tag key={tag} text={tag} />
                    ))}
                  </div>
                </div>
              )}

              {(next || prev) && (
                <div className="flex flex-col gap-3 py-5 sm:flex-row lg:flex-col lg:py-6">
                  {prev && prev.path && (
                    <Link
                      href={`/${prev.path}`}
                      className="group hover:border-primary-300 dark:hover:border-primary-800 flex-1 rounded-lg border border-gray-200 bg-white p-3.5 transition-colors hover:bg-gray-50/70 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-900/60"
                    >
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        ← 上一篇
                      </span>
                      <p className="group-hover:text-primary-700 dark:group-hover:text-primary-400 mt-1 line-clamp-2 text-sm text-gray-800 transition-colors dark:text-gray-200">
                        {prev.title}
                      </p>
                    </Link>
                  )}
                  {next && next.path && (
                    <Link
                      href={`/${next.path}`}
                      className="group hover:border-primary-300 dark:hover:border-primary-800 flex-1 rounded-lg border border-gray-200 bg-white p-3.5 transition-colors hover:bg-gray-50/70 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-900/60"
                    >
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        下一篇 →
                      </span>
                      <p className="group-hover:text-primary-700 dark:group-hover:text-primary-400 mt-1 line-clamp-2 text-sm text-gray-800 transition-colors dark:text-gray-200">
                        {next.title}
                      </p>
                    </Link>
                  )}
                </div>
              )}
            </div>

            <div className="border-t border-gray-200 pt-5 dark:border-gray-800">
              <Link
                href={`/${basePath}`}
                className="group hover:text-primary-700 dark:hover:text-primary-400 inline-flex items-center gap-1.5 text-sm text-gray-600 transition-colors dark:text-gray-400"
                aria-label="返回文章列表"
              >
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-x-0.5"
                >
                  ←
                </span>
                <span>返回文章列表</span>
              </Link>
            </div>
          </footer>
        </div>
      </article>
    </>
  )
}
