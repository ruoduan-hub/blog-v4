import { ReactNode } from 'react'
import Image from '@/components/Image'
import Bleed from '@/components/mdx/Bleed'
import { formatDate } from '@/lib/content/format-date.mjs'
import { CoreContent } from '@/lib/content/types'
import type { Blog } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'

interface LayoutProps {
  content: CoreContent<Blog>
  children: ReactNode
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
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

export default function PostBanner({ content, next, prev, children }: LayoutProps) {
  const { slug, date, title, images, readingTime } = content
  const displayImage =
    images && images.length > 0 ? images[0] : 'https://picsum.photos/seed/picsum/800/400'
  const readingMinutes = getReadingMinutes(readingTime)

  return (
    <>
      <ScrollTopAndComment />
      <article className="py-6 md:py-8">
        <header className="space-y-6 border-b border-gray-200 pb-8 dark:border-gray-800">
          <div className="w-full">
            <Bleed>
              <div className="relative aspect-2/1 w-full overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800">
                <Image
                  src={displayImage}
                  alt={title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>
            </Bleed>
          </div>
          <div className="mx-auto max-w-[68ch] space-y-3 pt-2">
            <dl className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-gray-600 tabular-nums dark:text-gray-400">
              <div>
                <dt className="sr-only">发布时间</dt>
                <dd>
                  <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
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

        <div className="mx-auto max-w-[68ch]">
          <div className="prose dark:prose-invert max-w-none pt-8 pb-10">{children}</div>
          {siteMetadata.comments && (
            <div
              className="border-t border-gray-200 pt-8 pb-8 text-center text-gray-700 dark:border-gray-800 dark:text-gray-300"
              id="comment"
            >
              <Comments slug={slug} title={title} />
            </div>
          )}
          {(prev?.path || next?.path) && (
            <footer className="border-t border-gray-200 pt-8 dark:border-gray-800">
              <div className="grid gap-3 sm:grid-cols-2">
                {prev && prev.path && (
                  <Link
                    href={`/${prev.path}`}
                    className="group hover:border-primary-300 dark:hover:border-primary-800 rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:bg-gray-50/70 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-900/60"
                    aria-label={`上一篇：${prev.title}`}
                  >
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                      ← 上一篇
                    </span>
                    <p className="group-hover:text-primary-700 dark:group-hover:text-primary-400 mt-1 line-clamp-2 text-sm font-medium text-gray-800 transition-colors dark:text-gray-200">
                      {prev.title}
                    </p>
                  </Link>
                )}
                {next && next.path && (
                  <Link
                    href={`/${next.path}`}
                    className="group hover:border-primary-300 dark:hover:border-primary-800 rounded-lg border border-gray-200 bg-white p-4 text-left transition-colors hover:bg-gray-50/70 sm:text-right dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-900/60"
                    aria-label={`下一篇：${next.title}`}
                  >
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                      下一篇 →
                    </span>
                    <p className="group-hover:text-primary-700 dark:group-hover:text-primary-400 mt-1 line-clamp-2 text-sm font-medium text-gray-800 transition-colors dark:text-gray-200">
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
