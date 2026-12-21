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
        <header className="space-y-6 border-b border-[#DFDFDA] pb-8 dark:border-[#23262D]">
          <div className="w-full">
            <Bleed>
              <div className="relative aspect-2/1 w-full overflow-hidden rounded-none border border-[#C5C6C0] bg-[#ECECE8] dark:border-[#343842] dark:bg-[#0B0C0E]">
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
          <div className="mx-auto max-w-[68ch] space-y-5 pt-2">
            <dl className="grid grid-cols-2 gap-px border border-[#C5C6C0] bg-[#DFDFDA] dark:border-[#343842] dark:bg-[#23262D]">
              <div className="bg-[#FDFDFC] px-4 py-3 dark:bg-[#16181C]">
                <dt className="font-mono text-[10px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
                  PUBLISHED / 发布日期
                </dt>
                <dd className="mt-1 font-mono text-xs font-medium text-gray-950 tabular-nums dark:text-gray-50">
                  <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
                </dd>
              </div>
              <div className="bg-[#FDFDFC] px-4 py-3 dark:bg-[#16181C]">
                <dt className="font-mono text-[10px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
                  READ TIME / 预计阅读
                </dt>
                <dd className="mt-1 font-mono text-xs font-medium text-gray-950 tabular-nums dark:text-gray-50">
                  {readingMinutes !== null ? `约 ${readingMinutes} 分钟` : '技术笔记'}
                </dd>
              </div>
            </dl>
            <PageTitle>{title}</PageTitle>
          </div>
        </header>

        <div className="mx-auto max-w-[68ch]">
          <div className="prose dark:prose-invert max-w-none pt-8 pb-10">{children}</div>
          {siteMetadata.comments && (
            <div
              className="border-t border-[#DFDFDA] pt-8 pb-8 text-center text-gray-700 dark:border-[#23262D] dark:text-gray-300"
              id="comment"
            >
              <Comments slug={slug} title={title} />
            </div>
          )}
          {(prev?.path || next?.path) && (
            <footer className="border-t border-[#DFDFDA] pt-8 dark:border-[#23262D]">
              <div className="grid gap-3 sm:grid-cols-2">
                {prev && prev.path && (
                  <Link
                    href={`/${prev.path}`}
                    className="group hover:border-primary-600 dark:hover:border-primary-400 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] p-4 transition-colors hover:bg-[#ECECE8]/50 dark:border-[#343842] dark:bg-[#16181C] dark:hover:bg-[#1E2026]"
                    aria-label={`上一篇：${prev.title}`}
                  >
                    <span className="font-mono text-[11px] font-medium text-gray-600 dark:text-gray-400">
                      ← 上一篇
                    </span>
                    <p className="group-hover:text-primary-700 dark:group-hover:text-primary-400 mt-1 line-clamp-2 text-sm font-medium text-gray-900 transition-colors dark:text-gray-100">
                      {prev.title}
                    </p>
                  </Link>
                )}
                {next && next.path && (
                  <Link
                    href={`/${next.path}`}
                    className="group hover:border-primary-600 dark:hover:border-primary-400 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] p-4 text-left transition-colors hover:bg-[#ECECE8]/50 sm:text-right dark:border-[#343842] dark:bg-[#16181C] dark:hover:bg-[#1E2026]"
                    aria-label={`下一篇：${next.title}`}
                  >
                    <span className="font-mono text-[11px] font-medium text-gray-600 dark:text-gray-400">
                      下一篇 →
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
