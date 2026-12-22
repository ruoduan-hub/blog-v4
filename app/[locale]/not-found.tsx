import { locale as getRootLocale } from 'next/root-params'
import Link from '@/components/Link'
import { defaultLocale, isValidLocale, localePath, type Locale } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'

async function resolveNotFoundLocale(): Promise<Locale> {
  try {
    const rawLocale: unknown = await getRootLocale()
    if (typeof rawLocale === 'string' && isValidLocale(rawLocale)) {
      return rawLocale
    }
  } catch {
    // Fallback to default locale when rendered outside a valid [locale] segment
  }
  return defaultLocale
}

export default async function NotFound() {
  const locale = await resolveNotFoundLocale()
  const dict = getDictionarySync(locale)

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-2xl rounded-none border border-[#C5C6C0] bg-[#FDFDFC] dark:border-[#343842] dark:bg-[#16181C]">
        <div className="flex items-center justify-between border-b border-[#DFDFDA] bg-[#ECECE8] px-5 py-3 dark:border-[#23262D] dark:bg-[#0B0C0E]">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-gray-800 uppercase dark:text-gray-200">
            <span
              aria-hidden="true"
              className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
            />
            {dict.notFound.kicker}
          </span>
          <span className="font-mono text-xs text-gray-600 tabular-nums dark:text-gray-400">
            {dict.notFound.status}
          </span>
        </div>

        <div className="flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center md:gap-10">
          <div className="md:border-r md:border-[#DFDFDA] md:pr-10 md:dark:border-[#23262D]">
            <h1 className="font-mono text-6xl leading-none font-semibold tracking-tight text-gray-950 tabular-nums md:text-7xl dark:text-gray-50">
              404
            </h1>
          </div>

          <div className="min-w-0 flex-1 space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-gray-950 md:text-2xl dark:text-gray-50">
              {dict.notFound.heading}
            </h2>
            <p className="text-sm leading-6 text-gray-600 md:text-base dark:text-gray-400">
              {dict.notFound.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={localePath('/', locale)}
                className="bg-primary-600 hover:bg-primary-700 focus-visible:outline-ring inline-flex h-10 items-center rounded-none px-4 text-sm font-medium text-white transition-colors active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {dict.notFound.backHome}
              </Link>
              <Link
                href={localePath('/blog', locale)}
                className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 focus-visible:outline-ring inline-flex h-10 items-center rounded-none border border-[#C5C6C0] bg-[#F6F6F4] px-4 text-sm font-medium text-gray-900 transition-colors active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-[#343842] dark:bg-[#0B0C0E] dark:text-gray-100"
              >
                {dict.notFound.browseBlog}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
