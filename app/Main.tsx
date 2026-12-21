import type { Blog } from 'contentlayer/generated'
import type { CoreContent } from '@/lib/content/types'
import NewsletterForm from '@/components/newsletter/NewsletterForm'
import Link from '@/components/Link'
import { LabHero } from '@/components/home/LabHero'
import { PostFeed } from '@/components/home/PostFeed'
import siteMetadata from '@/data/siteMetadata'

const MAX_DISPLAY = 5

export default function Home({ posts }: { posts: CoreContent<Blog>[] }) {
  const displayPosts = posts.slice(0, MAX_DISPLAY)

  return (
    <>
      <LabHero postCount={posts.length} />
      <section className="border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-baseline justify-between gap-4 pt-8 pb-2">
          <h2 className="text-xl font-semibold tracking-tight text-gray-950 dark:text-gray-50">
            最新文章
          </h2>
          {posts.length > MAX_DISPLAY && (
            <Link
              href="/blog"
              className="text-primary-700 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300 text-sm font-medium transition-colors"
              aria-label="查看所有文章"
            >
              全部文章 →
            </Link>
          )}
        </div>
        <PostFeed posts={displayPosts} />
      </section>
      {siteMetadata.newsletter?.provider && (
        <div className="flex items-center justify-center pt-6">
          <NewsletterForm />
        </div>
      )}
    </>
  )
}
