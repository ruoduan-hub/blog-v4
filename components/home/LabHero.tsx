import Link from '@/components/Link'
import { profile } from '@/data/profile'

type LabHeroProps = {
  postCount: number
}

export function LabHero({ postCount }: LabHeroProps) {
  return (
    <section className="grid gap-8 pt-8 pb-12 md:grid-cols-[1fr_280px] md:items-end md:pt-12 md:pb-16">
      <div className="min-w-0">
        <p className="text-primary-700 dark:text-primary-400 mb-3 font-mono text-xs font-medium tracking-widest uppercase">
          CHAD LAB
        </p>
        <h1 className="text-balance text-3xl leading-tight font-semibold tracking-[-0.025em] text-gray-950 sm:text-4xl lg:text-[2.75rem] dark:text-gray-50">
          AI Agent 工程与实验笔记
        </h1>
        <p className="mt-5 max-w-[62ch] text-base leading-7 text-gray-600 dark:text-gray-300">
          {profile.intro}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            className="bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 focus-visible:ring-ring/50 inline-flex h-9 shrink-0 items-center justify-center rounded-md border border-transparent px-4 text-sm font-medium whitespace-nowrap text-white transition-all outline-none active:scale-[0.98] focus-visible:ring-2 dark:text-gray-950"
            href="/blog"
          >
            浏览文章
          </Link>
          <Link
            className="hover:border-primary-300 hover:text-primary-700 dark:hover:border-primary-800 dark:hover:text-primary-300 focus-visible:ring-ring/50 inline-flex h-9 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-white px-4 text-sm font-medium whitespace-nowrap text-gray-800 transition-all outline-none active:scale-[0.98] focus-visible:ring-2 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
            href="/about"
          >
            关于我
          </Link>
        </div>
      </div>

      <aside
        aria-label="实验室概览"
        className="overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950"
      >
        <dl className="grid grid-cols-2 divide-x divide-gray-200 border-b border-gray-200 dark:divide-gray-800 dark:border-gray-800">
          <div className="p-4">
            <dt className="text-xs text-gray-600 dark:text-gray-400">文章</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-gray-950 tabular-nums dark:text-gray-50">
              {postCount}
            </dd>
          </div>
          <div className="p-4">
            <dt className="text-xs text-gray-600 dark:text-gray-400">曲目</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-gray-950 tabular-nums dark:text-gray-50">
              {profile.music.length}
            </dd>
          </div>
        </dl>

        <div className="bg-gray-50/70 p-4 dark:bg-gray-900/50">
          <p className="text-xs font-medium text-gray-600 dark:text-gray-400">研究方向</p>
          <ul className="mt-2.5 grid grid-cols-1 gap-1.5">
            {profile.focusAreas.map((area) => (
              <li
                key={area}
                className="flex items-center gap-2 font-mono text-xs leading-5 text-gray-700 dark:text-gray-300"
              >
                <span
                  aria-hidden="true"
                  className="bg-primary-500 size-1.5 shrink-0 rounded-full"
                />
                <span className="truncate">{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </section>
  )
}
