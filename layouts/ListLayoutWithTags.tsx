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
      className="mt-6 flex items-center justify-between border-t border-[#DFDFDA] pt-6 pb-8 text-sm dark:border-[#23262D]"
    >
      {prevPage ? (
        <Link
          href={prevHref}
          rel="prev"
          className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex h-9 items-center rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-3.5 font-medium text-gray-900 transition-colors active:scale-[0.98] dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-100"
        >
          ← 上一页
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex h-9 items-center rounded-none border border-[#DFDFDA] bg-[#ECECE8]/70 px-3.5 font-medium text-gray-500 select-none dark:border-[#23262D] dark:bg-[#0B0C0E]/70 dark:text-gray-500"
        >
          ← 上一页
        </span>
      )}

      <span className="font-mono text-xs font-medium tracking-wider text-gray-600 uppercase tabular-nums dark:text-gray-400">
        {`PAGE ${String(currentPage).padStart(2, '0')} / ${String(totalPages).padStart(2, '0')}`}
      </span>

      {nextPage ? (
        <Link
          href={nextHref}
          rel="next"
          className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex h-9 items-center rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-3.5 font-medium text-gray-900 transition-colors active:scale-[0.98] dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-100"
        >
          下一页 →
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex h-9 items-center rounded-none border border-[#DFDFDA] bg-[#ECECE8]/70 px-3.5 font-medium text-gray-500 select-none dark:border-[#23262D] dark:bg-[#0B0C0E]/70 dark:text-gray-500"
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
      <header className="flex flex-col justify-between gap-4 border-b border-[#DFDFDA] pb-6 sm:flex-row sm:items-end dark:border-[#23262D]">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
            <span
              aria-hidden="true"
              className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
            />
            {normalizedCurrentTag ? 'TAGS / 主题归档' : 'BLOG / 实验日志'}
          </p>
          <h1 className="mt-2 text-balance text-3xl leading-tight font-semibold tracking-[-0.03em] text-gray-950 sm:text-4xl dark:text-gray-50">
            {title}
          </h1>
        </div>
        <div className="font-mono text-xs text-gray-600 tabular-nums dark:text-gray-400">
          {`本页 ${String(posts.length).padStart(2, '0')} 篇`}
        </div>
      </header>

      {/* Mobile horizontal tag filter bar */}
      <nav
        aria-label="标签筛选"
        className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pt-5 pb-2 sm:hidden"
      >
        <Link
          href="/blog"
          aria-current={isAllPostsActive ? 'page' : undefined}
          className={`shrink-0 rounded-none border px-3 py-1.5 text-xs font-medium transition-colors ${
            isAllPostsActive
              ? 'border-primary-600 bg-primary-600 text-white'
              : 'hover:border-primary-600 dark:hover:border-primary-400 border-[#C5C6C0] bg-[#FDFDFC] text-gray-700 dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-300'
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
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-none border px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                isActive
                  ? 'border-primary-600 bg-primary-600 text-white'
                  : 'hover:border-primary-600 dark:hover:border-primary-400 border-[#C5C6C0] bg-[#FDFDFC] text-gray-700 dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-300'
              }`}
            >
              <span>{t}</span>
              <span className="tabular-nums opacity-80">{tagCounts[t]}</span>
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

      <div className="mt-8 flex items-start gap-8 lg:gap-12">
        {/* Desktop sticky blueprint Tag Index sidebar */}
        <aside
          aria-label="标签索引"
          className="sticky top-6 hidden max-h-[calc(100vh-3rem)] w-[240px] shrink-0 overflow-y-auto rounded-none border border-[#C5C6C0] bg-[#FDFDFC] sm:block lg:w-[260px] dark:border-[#343842] dark:bg-[#16181C]"
        >
          <div className="flex items-center justify-between border-b border-[#DFDFDA] bg-[#ECECE8] px-4 py-2.5 dark:border-[#23262D] dark:bg-[#0B0C0E]">
            <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-gray-700 uppercase dark:text-gray-300">
              TAG INDEX
            </span>
            <span className="font-mono text-[11px] text-gray-600 tabular-nums dark:text-gray-400">
              {String(sortedTags.length).padStart(2, '0')}
            </span>
          </div>

          <div className="border-b border-[#DFDFDA] dark:border-[#23262D]">
            {isAllPostsActive ? (
              <span
                aria-current="page"
                className="border-primary-500 text-primary-700 dark:border-primary-400 dark:text-primary-400 block border-l-2 bg-[#ECECE8]/70 px-4 py-2.5 text-sm font-semibold dark:bg-[#1E2026]"
              >
                全部文章
              </span>
            ) : (
              <Link
                href="/blog"
                className="hover:text-primary-700 dark:hover:text-primary-400 block border-l-2 border-transparent px-4 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-[#ECECE8]/50 dark:text-gray-100 dark:hover:bg-[#1E2026]/70"
              >
                全部文章
              </Link>
            )}
          </div>

          <ul className="divide-y divide-[#DFDFDA]/70 dark:divide-[#23262D]/80">
            {sortedTags.map((t) => {
              const isActive = normalizedCurrentTag === slug(t)
              return (
                <li key={t}>
                  {isActive ? (
                    <span
                      aria-current="page"
                      className="border-primary-500 text-primary-700 dark:border-primary-400 dark:text-primary-400 flex items-center justify-between gap-2 border-l-2 bg-[#ECECE8]/80 px-4 py-2 font-mono text-xs font-semibold dark:bg-[#1E2026]"
                    >
                      <span className="truncate">{t}</span>
                      <span className="shrink-0 tabular-nums">{tagCounts[t]}</span>
                    </span>
                  ) : (
                    <Link
                      href={`/tags/${slug(t)}`}
                      className="hover:border-primary-500 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 flex items-center justify-between gap-2 border-l-2 border-transparent px-4 py-2 font-mono text-xs text-gray-700 transition-colors hover:bg-[#ECECE8]/45 dark:text-gray-300 dark:hover:bg-[#1E2026]/60"
                      aria-label={`查看 ${t} 标签下的文章`}
                    >
                      <span className="truncate">{t}</span>
                      <span className="shrink-0 text-gray-600 tabular-nums dark:text-gray-400">
                        {tagCounts[t]}
                      </span>
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </aside>

        {/* Main article list with zero-jitter stationary hover */}
        <div className="min-w-0 flex-1">
          {posts.length === 0 ? (
            <div className="rounded-none border border-[#C5C6C0] bg-[#FDFDFC] p-8 text-sm text-gray-600 dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-400">
              该分类下暂无文章。
            </div>
          ) : (
            <ul className="divide-y divide-[#DFDFDA] border-t border-b border-[#DFDFDA] dark:divide-[#23262D] dark:border-[#23262D]">
              {posts.map((post) => {
                const { path, date, title: postTitle, summary, tags } = post
                return (
                  <li key={path} className="group">
                    <article className="relative space-y-2.5 py-6 pr-3 pl-4 transition-colors duration-150 hover:bg-[#FDFDFC] dark:hover:bg-[#16181C]">
                      <span
                        aria-hidden="true"
                        className="bg-primary-500 dark:bg-primary-400 pointer-events-none absolute inset-y-0 left-0 w-[2px] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                      />
                      <div className="flex items-center justify-between gap-3">
                        <dl>
                          <dt className="sr-only">发布时间</dt>
                          <dd className="font-mono text-xs leading-5 font-medium text-gray-600 tabular-nums dark:text-gray-400">
                            <time dateTime={date} suppressHydrationWarning>
                              {formatDate(date, siteMetadata.locale)}
                            </time>
                          </dd>
                        </dl>
                        <span
                          aria-hidden="true"
                          className="text-primary-700 dark:text-primary-400 shrink-0 font-mono text-xs opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                        >
                          →
                        </span>
                      </div>
                      <div>
                        <h2 className="text-xl leading-7 font-semibold tracking-[-0.015em]">
                          <Link
                            href={`/${path}`}
                            className="group-hover:text-primary-700 dark:group-hover:text-primary-400 text-gray-950 transition-colors duration-150 dark:text-gray-50"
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
