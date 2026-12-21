import Link from '@/components/Link'
import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '标签',
  description: 'AI Agent、LLM 工程、数据科学与个人实验主题索引',
})

export default async function Page() {
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])
  const totalTaggedPosts = sortedTags.reduce((total, tag) => total + tagCounts[tag], 0)
  const topTags = sortedTags.slice(0, 6)

  return (
    <div className="min-w-0 py-8 sm:py-12">
      <section className="border-b border-gray-200 pb-8 dark:border-gray-800">
        <div className="grid min-w-0 gap-8 lg:grid-cols-[1fr_280px] lg:items-end">
          <div className="min-w-0">
            <h1 className="text-balance text-3xl leading-tight font-semibold tracking-[-0.025em] text-gray-950 sm:text-4xl dark:text-gray-50">
              标签
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-7 text-gray-600 dark:text-gray-300">
              按主题归档 AI Agent、LLM
              工程、全栈架构、数据科学与个人技术实验记录，便于快速定位相关文章。
            </p>
          </div>

          <dl className="grid min-w-0 grid-cols-2 divide-x divide-gray-200 overflow-hidden rounded-lg border border-gray-200 bg-white dark:divide-gray-800 dark:border-gray-800 dark:bg-gray-950">
            <div className="p-4">
              <dt className="text-xs text-gray-600 dark:text-gray-400">标签数</dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-gray-950 tabular-nums dark:text-gray-50">
                {sortedTags.length}
              </dd>
            </div>
            <div className="p-4">
              <dt className="text-xs text-gray-600 dark:text-gray-400">文章关联次</dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-gray-950 tabular-nums dark:text-gray-50">
                {totalTaggedPosts}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {topTags.length > 0 && (
        <section className="border-b border-gray-200 py-7 dark:border-gray-800">
          <h2 className="text-sm font-semibold text-gray-950 dark:text-gray-50">高频主题</h2>
          <div className="mt-3.5 flex min-w-0 flex-wrap gap-2">
            {topTags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${slug(tag)}`}
                className="bg-primary-50 text-primary-700 border-primary-200 hover:bg-primary-100 dark:bg-primary-950/70 dark:text-primary-300 dark:border-primary-800 dark:hover:bg-primary-900/70 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs font-medium transition-colors"
              >
                <span>{tag}</span>
                <span className="tabular-nums opacity-75">{tagCounts[tag]}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="min-w-0 py-8">
        <h2 className="text-sm font-semibold text-gray-950 dark:text-gray-50">全部标签</h2>
        <div className="mt-4 flex min-w-0 flex-wrap gap-2.5">
          {tagKeys.length === 0 && (
            <p className="text-sm text-gray-600 dark:text-gray-400">还没有标签。</p>
          )}
          {sortedTags.map((t) => (
            <Link
              key={t}
              href={`/tags/${slug(t)}`}
              className="hover:border-primary-300 hover:bg-primary-50/70 hover:text-primary-700 dark:hover:border-primary-800 dark:hover:bg-primary-950/60 dark:hover:text-primary-300 text-primary-700 dark:text-primary-400 inline-flex max-w-full items-baseline gap-1.5 rounded-full border border-gray-200 bg-gray-50/70 px-3 py-1.5 font-mono text-xs font-medium transition-colors dark:border-gray-800 dark:bg-gray-900/70"
              aria-label={`查看 ${t} 标签下的文章`}
            >
              <span className="min-w-0 break-words">{t.split(' ').join('-')}</span>
              <span className="text-gray-600 tabular-nums dark:text-gray-400">{tagCounts[t]}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
