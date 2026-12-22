import { HorizonCommandDial } from '@/components/motion/HorizonCommandDial'
import { getProfile } from '@/data/profile'
import { defaultLocale, type Locale } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'

type LabHeroProps = {
  postCount: number
  tagCount: number
  locale?: Locale
}

export function LabHero({ postCount, tagCount, locale = defaultLocale }: LabHeroProps) {
  const dict = getDictionarySync(locale)
  const profile = getProfile(locale)

  return (
    <section aria-label={dict.home.heroAriaLabel} className="pt-7 pb-10 md:pt-10 md:pb-12">
      <div className="flex flex-col gap-3 pb-6 md:flex-row md:items-end md:justify-between md:pb-7">
        <div className="min-w-0">
          <p className="text-primary-700 dark:text-primary-400 mb-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase">
            {dict.home.heroKicker}
          </p>
          <h1 className="text-balance text-3xl leading-[1.15] font-semibold tracking-[-0.03em] text-[#141517] sm:text-4xl lg:text-[2.75rem] dark:text-[#F2F3F5]">
            {dict.home.heroTitle}
          </h1>
        </div>

        <p className="shrink-0 font-mono text-xs tracking-[0.08em] text-[#5D6169] tabular-nums uppercase dark:text-[#8E939E]">
          {`${postCount} ${dict.home.heroMetaPosts} / ${tagCount} ${dict.home.heroMetaTags} / ${dict.home.heroMetaSpec}`}
        </p>
      </div>

      <HorizonCommandDial
        postCount={postCount}
        tagCount={tagCount}
        trackCount={profile.music.length}
        locale={locale}
      />
    </section>
  )
}
