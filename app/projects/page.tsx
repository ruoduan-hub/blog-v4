import projectsData from '@/data/projectsData'
import Card from '@/components/Card'
import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '项目',
  description: '若端的个人项目与实验记录，聚焦 AI Agent 系统、工具调用与工程实践。',
})

const WORKBENCH_TRACKS = [
  { code: 'LAB-01', title: 'Agent 编排架构', detail: '多智能体协作、状态机与容错控制流' },
  { code: 'LAB-02', title: 'Tool Use 与 MCP', detail: '协议适配、工具约束与沙箱执行边界' },
  { code: 'LAB-03', title: 'Eval 评估基准', detail: '轨迹回放、回归评测与可观测指标' },
]

export default function Projects() {
  return (
    <section className="py-8 md:py-10">
      <header className="border-b border-[#DFDFDA] pb-8 dark:border-[#23262D]">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
          <span
            aria-hidden="true"
            className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
          />
          LAB / WORKBENCH
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-gray-950 sm:text-4xl dark:text-gray-50">
          项目
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-300">
          只收录长期维护的工程作品与 AI Agent 实验项目，不放一次性演示。
        </p>
      </header>

      <div className="py-10">
        {projectsData.length === 0 ? (
          <div className="rounded-none border border-[#C5C6C0] bg-[#FDFDFC] dark:border-[#343842] dark:bg-[#16181C]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFDFDA] bg-[#ECECE8] px-5 py-3 dark:border-[#23262D] dark:bg-[#0B0C0E]">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.12em] text-gray-800 uppercase dark:text-gray-200">
                <span
                  aria-hidden="true"
                  className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
                />
                STATUS / 实验台筹备中
              </span>
              <span className="font-mono text-xs text-gray-600 tabular-nums dark:text-gray-400">
                03 TRACKS QUEUED
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <h2 className="text-lg font-semibold tracking-tight text-gray-950 dark:text-gray-50">
                AI Agent 实验项目筹备中
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
                近期正在整理 Agent 编排、Tool Use 与 MCP
                以及评估基准相关的工程实践，待代码与文档稳定后再陆续公开。
              </p>

              <div className="mt-6 grid gap-px border border-[#C5C6C0] bg-[#DFDFDA] md:grid-cols-3 dark:border-[#343842] dark:bg-[#23262D]">
                {WORKBENCH_TRACKS.map((track) => (
                  <div key={track.code} className="bg-[#F6F6F4] p-4 dark:bg-[#0F1012]">
                    <p className="text-primary-700 dark:text-primary-400 font-mono text-[11px] font-medium tabular-nums">
                      {track.code}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-gray-950 dark:text-gray-50">
                      {track.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-400">
                      {track.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 text-sm">
                <Link
                  href="/blog"
                  className="bg-primary-600 hover:bg-primary-700 inline-flex h-10 items-center rounded-none px-4 font-medium text-white transition-colors active:scale-[0.98]"
                >
                  阅读实验笔记
                </Link>
                <Link
                  href="/about"
                  className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex h-10 items-center rounded-none border border-[#C5C6C0] bg-[#F6F6F4] px-4 font-medium text-gray-900 transition-colors active:scale-[0.98] dark:border-[#343842] dark:bg-[#0B0C0E] dark:text-gray-100"
                >
                  了解研究方向
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="-m-4 flex flex-wrap">
            {projectsData.map((d) => (
              <Card
                key={d.title}
                title={d.title}
                description={d.description}
                imgSrc={d.imgSrc}
                href={d.href}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
