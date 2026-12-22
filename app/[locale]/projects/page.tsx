import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import projectsData from '@/data/projectsData'
import Card from '@/components/Card'
import Link from '@/components/Link'
import { isValidLocale, localePath } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'
import { genPageMetadata } from 'app/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: rawLocale } = await params
  if (!isValidLocale(rawLocale)) {
    notFound()
  }

  const locale = rawLocale
  const dict = getDictionarySync(locale)

  return genPageMetadata({
    title: dict.projects.title,
    description: dict.site.projectsDescription,
    locale,
    pathname: '/projects',
  })
}

export default async function Projects({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params
  if (!isValidLocale(rawLocale)) {
    notFound()
  }

  const locale = rawLocale
  const dict = getDictionarySync(locale)

  return (
    <section className="py-8 md:py-10">
      <header className="border-b border-[#DFDFDA] pb-8 dark:border-[#23262D]">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
          <span
            aria-hidden="true"
            className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
          />
          {dict.projects.kicker}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-gray-950 sm:text-4xl dark:text-gray-50">
          {dict.projects.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-300">
          {dict.projects.subtitle}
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
                {dict.projects.statusKicker}
              </span>
              <span className="font-mono text-xs text-gray-600 tabular-nums dark:text-gray-400">
                {dict.projects.tracksQueued}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <h2 className="text-lg font-semibold tracking-tight text-gray-950 dark:text-gray-50">
                {dict.projects.emptyHeading}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
                {dict.projects.emptyBody}
              </p>

              <div className="mt-6 grid gap-px border border-[#C5C6C0] bg-[#DFDFDA] md:grid-cols-3 dark:border-[#343842] dark:bg-[#23262D]">
                {dict.projects.tracks.map((track) => (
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
                  href={localePath('/blog', locale)}
                  className="bg-primary-600 hover:bg-primary-700 inline-flex h-10 items-center rounded-none px-4 font-medium text-white transition-colors active:scale-[0.98]"
                >
                  {dict.projects.readNotesCta}
                </Link>
                <Link
                  href={localePath('/about', locale)}
                  className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex h-10 items-center rounded-none border border-[#C5C6C0] bg-[#F6F6F4] px-4 font-medium text-gray-900 transition-colors active:scale-[0.98] dark:border-[#343842] dark:bg-[#0B0C0E] dark:text-gray-100"
                >
                  {dict.projects.aboutDirectionCta}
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
                locale={locale}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
