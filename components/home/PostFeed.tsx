import type { Blog } from 'contentlayer/generated'
import { formatDate } from '@/lib/content/format-date.mjs'
import type { CoreContent } from '@/lib/content/types'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import { defaultLocale, getIntlLocale, localePath, type Locale } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'

type PostFeedProps = {
  posts: CoreContent<Blog>[]
  locale?: Locale
}

function PostFeedItem({ post, locale }: { post: CoreContent<Blog>; locale: Locale }) {
  const { slug, date, title, summary, tags } = post
  const intlLocale = getIntlLocale(locale)

  return (
    <li className="group relative px-4 py-6 transition-colors duration-150 hover:bg-[#FDFDFC] dark:hover:bg-[#16181C]">
      <span
        aria-hidden="true"
        className="bg-primary-500 dark:bg-primary-400 pointer-events-none absolute inset-y-0 left-0 w-[2px] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
      />
      <article className="grid gap-2.5 md:grid-cols-[124px_1fr] md:items-baseline md:gap-6">
        <time
          dateTime={date}
          className="font-mono text-xs leading-6 font-medium text-[#5D6169] tabular-nums dark:text-[#8E939E]"
          suppressHydrationWarning
        >
          {formatDate(date, intlLocale)}
        </time>
        <div className="min-w-0">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="min-w-0 text-lg leading-7 font-semibold tracking-[-0.015em] sm:text-xl">
              <Link
                href={localePath(`/blog/${slug}`, locale)}
                className="group-hover:text-primary-700 dark:group-hover:text-primary-400 text-[#141517] transition-colors duration-150 dark:text-[#F2F3F5]"
              >
                {title}
              </Link>
            </h3>
            <span
              aria-hidden="true"
              className="text-primary-600 dark:text-primary-400 hidden shrink-0 font-mono text-xs opacity-0 transition-opacity duration-150 group-hover:opacity-100 sm:inline"
            >
              →
            </span>
          </div>
          {tags.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Tag key={tag} text={tag} locale={locale} />
              ))}
            </div>
          )}
          {summary && (
            <p className="mt-3 line-clamp-2 max-w-[66ch] text-sm leading-7 text-[#5D6169] dark:text-[#8E939E]">
              {summary}
            </p>
          )}
        </div>
      </article>
    </li>
  )
}

export function PostFeed({ posts, locale = defaultLocale }: PostFeedProps) {
  const dict = getDictionarySync(locale)

  if (!posts.length) {
    return (
      <p className="py-10 text-sm text-[#5D6169] dark:text-[#8E939E]">{dict.home.emptyPosts}</p>
    )
  }

  return (
    <ul className="divide-y divide-[#DFDFDA] dark:divide-[#23262D]">
      {posts.map((post) => (
        <PostFeedItem key={post.slug} post={post} locale={locale} />
      ))}
    </ul>
  )
}
