import { slug } from 'github-slugger'
import { formatDate } from '@/lib/content/format-date.mjs'
import { normalizeTagParam } from '@/lib/content/tag-routes.mjs'
import { CoreContent } from '@/lib/content/types'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import tagData from 'app/tag-data.json'

export interface PaginationProps {
  totalPages: number
  currentPage: number
  basePath: string
}

export interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  currentPath: string
  currentTag?: string
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage, basePath }: PaginationProps) {
  const cleanBasePath = basePath.replace(/^\/+|\/+$/g, '')
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  const prevHref =
    currentPage - 1 === 1 ? `/${cleanBasePath}` : `/${cleanBasePath}/page/${currentPage - 1}`
  const nextHref = `/${cleanBasePath}/page/${currentPage + 1}`

  return (
    <nav
      aria-label="分页导航"
      className="mt-4 flex items-center justify-between border-t border-gray-200 pt-6 pb-8 text-sm dark:border-gray-800"
    >
      {prevPage ? (
        <Link
          href={prevHref}
          rel="prev"
          className="hover:border-primary-300 hover:text-primary-700 dark:hover:border-primary-800 dark:hover:text-primary-300 inline-flex h-9 items-center rounded-md border border-gray-200 bg-white px-3.5 font-medium text-gray-800 transition-colors active:scale-[0.98] dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
        >
          ← 上一页
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex h-9 items-center rounded-md border border-gray-200/70 bg-gray-50 px-3.5 font-medium text-gray-400 select-none dark:border-gray-800/70 dark:bg-gray-900/50 dark:text-gray-600"
        >
          ← 上一页
        </span>
      )}

      <span className="font-mono text-xs font-medium text-gray-600 tabular-nums dark:text-gray-400">
        {currentPage} / {totalPages}
      </span>

      {nextPage ? (
        <Link
          href={nextHref}
          rel="next"
          className="hover:border-primary-300 hover:text-primary-700 dark:hover:border-primary-800 dark:hover:text-primary-300 inline-flex h-9 items-center rounded-md border border-gray-200 bg-white px-3.5 font-medium text-gray-800 transition-colors active:scale-[0.98] dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
        >
          下一页 →
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex h-9 items-center rounded-md border border-gray-200/70 bg-gray-50 px-3.5 font-medium text-gray-400 select-none dark:border-gray-800/70 dark:bg-gray-900/50 dark:text-gray-600"
        >
          下一页 →
        </span>
      )}
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  currentPath,
  currentTag,
  pagination,
}: ListLayoutProps) {
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])
  const normalizedCurrentTag = normalizeTagParam(currentTag ?? '')
  const isAllPostsActive = currentPath.startsWith('/blog') && !normalizedCurrentTag

  const mobileTopTags = sortedTags.slice(0, 10)
  if (normalizedCurrentTag && !mobileTopTags.some((t) => slug(t) === normalizedCurrentTag)) {
    const activeMatch = sortedTags.find((t) => slug(t) === normalizedCurrentTag)
    if (activeMatch) {
      mobileTopTags.unshift(activeMatch)
    }
  }

  return (
    <div className="py-8 md:py-10">
      <header className="border-b border-gray-200 pb-6 dark:border-gray-800">
        <h1 className="text-balance text-3xl leading-tight font-semibold tracking-[-0.025em] text-gray-950 sm:text-4xl dark:text-gray-50">
          {title}
        </h1>
      </header>

      {/* Mobile horizontal tag filter bar */}
      <nav
        aria-label="标签筛选"
        className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 pt-5 pb-2 sm:hidden"
      >
        <Link
          href="/blog"
          aria-current={isAllPostsActive ? 'page' : undefined}
          className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
            isAllPostsActive
              ? 'border-primary-600 bg-primary-600 text-white dark:border-primary-500 dark:bg-primary-500 dark:text-gray-950'
              : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-primary-300 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300'
          }`}
        >
          全部文章
        </Link>
        {mobileTopTags.map((t) => {
          const isActive = normalizedCurrentTag === slug(t)
          return (
            <Link
              key={t}
              href={`/tags/${slug(t)}`}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1 font-mono text-xs font-medium transition-colors ${
                isActive
                  ? 'border-primary-600 bg-primary-600 text-white dark:border-primary-500 dark:bg-primary-500 dark:text-gray-950'
                  : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-primary-300 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300'
              }`}
            >
              <span>{t}</span>
              <span className="tabular-nums opacity-75">{tagCounts[t]}</span>
            </Link>
          )
        })}
        <Link
          href="/tags"
          className="text-primary-700 dark:text-primary-400 shrink-0 px-2 py-1 text-xs font-medium"
        >
          更多标签 →
        </Link>
      </nav>

      <div className="mt-6 flex items-start gap-10 lg:gap-14">
        {/* Desktop sticky Lab Tag Index sidebar */}
        <aside
          aria-label="标签索引"
          className="sticky top-6 hidden max-h-[calc(100vh-3rem)] w-[240px] shrink-0 overflow-y-auto rounded-lg border border-gray-200 bg-gray-50/60 p-5 sm:block lg:w-[260px] dark:border-gray-800 dark:bg-gray-900/50"
        >
          <div className="mb-3 border-b border-gray-200 pb-3 dark:border-gray-800">
            {isAllPostsActive ? (
              <span
                aria-current="page"
                className="text-primary-700 dark:text-primary-400 block text-sm font-semibold"
              >
                全部文章
              </span>
            ) : (
              <Link
                href="/blog"
                className="hover:text-primary-700 dark:hover:text-primary-400 block text-sm font-semibold text-gray-800 transition-colors dark:text-gray-200"
              >
                全部文章
              </Link>
            )}
          </div>

          <ul className="space-y-1">
            {sortedTags.map((t) => {
              const isActive = normalizedCurrentTag === slug(t)
              return (
                <li key={t}>
                  {isActive ? (
                    <span
                      aria-current="page"
                      className="bg-primary-50 text-primary-700 dark:bg-primary-950/70 dark:text-primary-300 flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 font-mono text-xs font-semibold"
                    >
                      <span className="truncate">{t}</span>
                      <span className="shrink-0 tabular-nums">{tagCounts[t]}</span>
                    </span>
                  ) : (
                    <Link
                      href={`/tags/${slug(t)}`}
                      className="hover:bg-white hover:text-primary-700 dark:hover:bg-gray-950 dark:hover:text-primary-400 flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 font-mono text-xs text-gray-700 transition-colors dark:text-gray-300"
                      aria-label={`查看 ${t} 标签下的文章`}
                    >
                      <span className="truncate">{t}</span>
                      <span className="shrink-0 text-gray-500 tabular-nums dark:text-gray-400">
                        {tagCounts[t]}
                      </span>
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </aside>

        {/* Main article list */}
        <div className="min-w-0 flex-1">
          {posts.length === 0 ? (
            <p className="py-10 text-sm text-gray-600 dark:text-gray-400">该分类下暂无文章。</p>
          ) : (
            <ul className="divide-y divide-gray-200 dark:divide-gray-800">
              {posts.map((post) => {
                const { path, date, title: postTitle, summary, tags } = post
                return (
                  <li key={path} className="py-6 first:pt-0">
                    <article className="space-y-2.5">
                      <dl>
                        <dt className="sr-only">发布时间</dt>
                        <dd className="font-mono text-xs leading-5 font-medium text-gray-600 tabular-nums dark:text-gray-400">
                          <time dateTime={date} suppressHydrationWarning>
                            {formatDate(date, siteMetadata.locale)}
                          </time>
                        </dd>
                      </dl>
                      <div>
                        <h2 className="text-xl leading-7 font-semibold tracking-[-0.015em]">
                          <Link
                            href={`/${path}`}
                            className="hover:text-primary-600 dark:hover:text-primary-400 text-gray-950 transition-colors dark:text-gray-50"
                          >
                            {postTitle}
                          </Link>
                        </h2>
                        {tags && tags.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {tags.map((tag) => (
                              <Tag key={tag} text={tag} />
                            ))}
                          </div>
                        )}
                      </div>
                      {summary && (
                        <p className="line-clamp-2 max-w-[65ch] text-sm leading-7 text-gray-600 dark:text-gray-400">
                          {summary}
                        </p>
                      )}
                    </article>
                  </li>
                )
              })}
            </ul>
          )}

          {pagination && pagination.totalPages > 1 && (
            <Pagination
              basePath={pagination.basePath}
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
            />
          )}
        </div>
      </div>
    </div>
  )
}
