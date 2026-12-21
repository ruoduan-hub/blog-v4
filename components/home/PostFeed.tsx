import type { Blog } from 'contentlayer/generated'
import { formatDate } from '@/lib/content/format-date.mjs'
import type { CoreContent } from '@/lib/content/types'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'

type PostFeedProps = {
  posts: CoreContent<Blog>[]
}

function PostFeedItem({ post }: { post: CoreContent<Blog> }) {
  const { slug, date, title, summary, tags } = post

  return (
    <li className="py-7">
      <article className="grid gap-3 md:grid-cols-[132px_1fr] md:items-baseline md:gap-6">
        <time
          dateTime={date}
          className="font-mono text-xs leading-6 font-medium text-gray-600 tabular-nums dark:text-gray-400"
          suppressHydrationWarning
        >
          {formatDate(date, siteMetadata.locale)}
        </time>
        <div className="min-w-0">
          <h3 className="text-xl leading-7 font-semibold tracking-[-0.015em]">
            <Link
              href={`/blog/${slug}`}
              className="hover:text-primary-600 dark:hover:text-primary-400 text-gray-950 transition-colors dark:text-gray-50"
            >
              {title}
            </Link>
          </h3>
          {tags.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Tag key={tag} text={tag} />
              ))}
            </div>
          )}
          {summary && (
            <p className="mt-3 line-clamp-2 max-w-[65ch] text-sm leading-7 text-gray-600 dark:text-gray-400">
              {summary}
            </p>
          )}
        </div>
      </article>
    </li>
  )
}

export function PostFeed({ posts }: PostFeedProps) {
  if (!posts.length) {
    return <p className="py-10 text-sm text-gray-600 dark:text-gray-400">还没有文章。</p>
  }

  return (
    <ul className="divide-y divide-gray-200 dark:divide-gray-800">
      {posts.map((post) => (
        <PostFeedItem key={post.slug} post={post} />
      ))}
    </ul>
  )
}
