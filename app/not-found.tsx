import Link from '@/components/Link'

export default function NotFound() {
  return (
    <section className="flex flex-col items-start justify-start gap-6 py-16 md:mt-16 md:flex-row md:items-center md:justify-center md:gap-10">
      <div className="md:border-r md:border-border md:pr-10">
        <h1 className="font-mono text-6xl font-semibold tracking-tight text-foreground tabular-nums md:text-7xl">
          404
        </h1>
      </div>
      <div className="max-w-md space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          页面未找到
        </h2>
        <p className="text-sm leading-6 text-muted-foreground md:text-base">
          你访问的链接可能已调整或不再存在，可以从首页或文章列表继续浏览。
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            返回首页
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            浏览文章
          </Link>
        </div>
      </div>
    </section>
  )
}
