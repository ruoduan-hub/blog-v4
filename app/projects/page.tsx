import projectsData from '@/data/projectsData'
import Card from '@/components/Card'
import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '项目',
  description: '若端的个人项目与实验记录，聚焦 AI Agent 系统、工具调用与工程实践。',
})

export default function Projects() {
  return (
    <section className="divide-y divide-border">
      <header className="space-y-3 pt-6 pb-8 md:space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">项目</h1>
        <p className="max-w-2xl text-base leading-7 text-muted-foreground">
          只收录长期维护的工程作品与 AI Agent 实验项目，不放一次性演示。
        </p>
      </header>
      <div className="py-10">
        {projectsData.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
            <p className="text-base font-medium text-foreground">AI Agent 实验项目筹备中</p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              近期正在整理 Agent 编排、Tool Use 与 MCP
              以及评估基准相关的工程实践，待代码与文档稳定后再陆续公开。
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
              <Link
                href="/blog"
                className="inline-flex items-center rounded-md bg-primary px-3.5 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                阅读实验笔记
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center rounded-md border border-border px-3.5 py-2 font-medium text-foreground transition-colors hover:bg-muted"
              >
                了解研究方向
              </Link>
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
