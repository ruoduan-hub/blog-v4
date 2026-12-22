import type { Blog } from 'contentlayer/generated'
import type { CoreContent } from '@/lib/content/types'
import NewsletterForm from '@/components/newsletter/NewsletterForm'
import Link from '@/components/Link'
import { LabHero } from '@/components/home/LabHero'
import { PostFeed } from '@/components/home/PostFeed'
import siteMetadata from '@/data/siteMetadata'
import { defaultLocale, localePath, type Locale } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'

const MAX_DISPLAY = 5

export default function Home({
  posts,
  tagCount = 0,
  locale = defaultLocale,
}: {
  posts: CoreContent<Blog>[]
  tagCount?: number
  locale?: Locale
}) {
  const displayPosts = posts.slice(0, MAX_DISPLAY)
  const dict = getDictionarySync(locale)

  return (
    <>
      <LabHero postCount={posts.length} tagCount={tagCount} locale={locale} />
      <section className="border-t border-[#DFDFDA] dark:border-[#23262D]">
        <div className="flex items-baseline justify-between gap-4 border-b border-[#DFDFDA] py-4 dark:border-[#23262D]">
          <div className="flex items-baseline gap-3">
            <h2 className="text-lg font-semibold tracking-tight text-[#141517] dark:text-[#F2F3F5]">
              {dict.home.latestHeading}
            </h2>
            <span className="font-mono text-xs tracking-[0.06em] text-[#5D6169] tabular-nums dark:text-[#8E939E]">
              {dict.home.latestBadge} {String(displayPosts.length).padStart(2, '0')} /{' '}
              {posts.length}
            </span>
          </div>
          {posts.length > MAX_DISPLAY && (
            <Link
              href={localePath('/blog', locale)}
              className="text-primary-700 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300 font-mono text-xs font-semibold tracking-wide transition-colors"
              aria-label={dict.home.allPostsAriaLabel}
            >
              {dict.home.allPosts}
            </Link>
          )}
        </div>
        <PostFeed posts={displayPosts} locale={locale} />
      </section>
      {siteMetadata.newsletter?.provider && (
        <div className="flex items-center justify-center pt-6">
          <NewsletterForm locale={locale} />
        </div>
      )}
    </>
  )
}
