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
      <section className="border-b border-[#DFDFDA] pb-8 dark:border-[#23262D]">
        <div className="grid min-w-0 gap-8 lg:grid-cols-[1fr_280px] lg:items-end">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
              <span
                aria-hidden="true"
                className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
              />
              TAGS / 主题索引
            </p>
            <h1 className="mt-2 text-balance text-3xl leading-tight font-semibold tracking-[-0.03em] text-gray-950 sm:text-4xl dark:text-gray-50">
              标签
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-7 text-gray-600 dark:text-gray-300">
              按主题归档 AI Agent、LLM
              工程、全栈架构、数据科学与个人技术实验记录，便于快速定位相关文章。
            </p>
          </div>

          <dl className="grid min-w-0 grid-cols-2 gap-px border border-[#C5C6C0] bg-[#DFDFDA] dark:border-[#343842] dark:bg-[#23262D]">
            <div className="bg-[#FDFDFC] p-4 dark:bg-[#16181C]">
              <dt className="font-mono text-[11px] text-gray-600 uppercase dark:text-gray-400">
                标签数
              </dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-gray-950 tabular-nums dark:text-gray-50">
                {String(sortedTags.length).padStart(2, '0')}
              </dd>
            </div>
            <div className="bg-[#FDFDFC] p-4 dark:bg-[#16181C]">
              <dt className="font-mono text-[11px] text-gray-600 uppercase dark:text-gray-400">
                文章关联次
              </dt>
              <dd className="mt-1 font-mono text-2xl font-semibold text-gray-950 tabular-nums dark:text-gray-50">
                {String(totalTaggedPosts).padStart(2, '0')}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {topTags.length > 0 && (
        <section className="border-b border-[#DFDFDA] py-7 dark:border-[#23262D]">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-mono text-xs font-semibold tracking-[0.12em] text-gray-950 uppercase dark:text-gray-50">
              TOP / 高频主题
            </h2>
            <span className="font-mono text-[11px] text-gray-600 tabular-nums dark:text-gray-400">
              {`TOP ${String(topTags.length).padStart(2, '0')}`}
            </span>
          </div>
          <div className="mt-4 flex min-w-0 flex-wrap gap-2">
            {topTags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${slug(tag)}`}
                className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex items-center gap-2 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-3 py-1.5 font-mono text-xs font-medium text-gray-900 transition-colors active:scale-[0.98] dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-100"
              >
                <span
                  aria-hidden="true"
                  className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
                />
                <span>{tag}</span>
                <span className="text-primary-700 dark:text-primary-400 tabular-nums">
                  {String(tagCounts[tag]).padStart(2, '0')}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="min-w-0 py-8">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="font-mono text-xs font-semibold tracking-[0.12em] text-gray-950 uppercase dark:text-gray-50">
            MATRIX / 全部标签
          </h2>
          <span className="font-mono text-[11px] text-gray-600 tabular-nums dark:text-gray-400">
            {`${sortedTags.length} ITEMS`}
          </span>
        </div>

        {tagKeys.length === 0 ? (
          <p className="text-sm text-gray-600 dark:text-gray-400">还没有标签。</p>
        ) : (
          <div className="grid min-w-0 grid-cols-1 gap-px border border-[#C5C6C0] bg-[#DFDFDA] sm:grid-cols-2 lg:grid-cols-3 dark:border-[#343842] dark:bg-[#23262D]">
            {sortedTags.map((t) => (
              <Link
                key={t}
                href={`/tags/${slug(t)}`}
                className="group flex min-w-0 items-center justify-between gap-3 rounded-none bg-[#FDFDFC] px-4 py-3 font-mono text-xs transition-colors hover:bg-[#ECECE8]/70 dark:bg-[#16181C] dark:hover:bg-[#1E2026]"
                aria-label={`查看 ${t} 标签下的文章`}
              >
                <span className="group-hover:text-primary-700 dark:group-hover:text-primary-400 min-w-0 truncate font-medium text-gray-900 transition-colors dark:text-gray-100">
                  {t.split(' ').join('-')}
                </span>
                <span className="shrink-0 border border-[#DFDFDA] bg-[#F6F6F4] px-1.5 py-0.5 text-[11px] text-gray-700 tabular-nums dark:border-[#23262D] dark:bg-[#0B0C0E] dark:text-gray-300">
                  {String(tagCounts[t]).padStart(2, '0')}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
