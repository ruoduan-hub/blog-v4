import Image from 'next/image'
import { Bad_Script } from 'next/font/google'
import { Code2, ExternalLink, History, Mail, MapPin, Music2 } from 'lucide-react'
import Comments from '@/components/Comments'
import { SupportPanel } from '@/components/SupportPanel'
import ScrollReveal from '@/components/ScrollReveal'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { getProfile, type ProfileData } from '@/data/profile'
import { defaultLocale, type Locale } from 'i18n/config'
import { getDictionarySync, type Dictionary } from 'i18n/get-dictionary'

const quoteFont = Bad_Script({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
})

function SectionTitle({
  icon: Icon,
  code,
  title,
}: {
  icon: typeof Code2
  code: string
  title: string
}) {
  return (
    <div className="mb-6">
      <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
        {code}
      </p>
      <div className="mt-1.5 flex items-center gap-2.5">
        <Icon
          className="text-primary-700 dark:text-primary-400 size-5 shrink-0"
          aria-hidden="true"
          strokeWidth={1.75}
        />
        <h2 className="text-xl font-semibold tracking-tight text-gray-950 dark:text-gray-50">
          {title}
        </h2>
      </div>
    </div>
  )
}

function ProfileHero({ profile, dict }: { profile: ProfileData; dict: Dictionary }) {
  return (
    <section className="pt-8 pb-10 md:pt-12">
      <div className="grid gap-8 md:grid-cols-[1fr_220px] md:items-end">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
            <span
              aria-hidden="true"
              className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
            />
            {dict.about.kicker}
          </p>

          <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
            {profile.interests.map((interest) => (
              <Badge
                key={interest}
                variant="outline"
                className="h-6 rounded-none border-[#C5C6C0] bg-[#FDFDFC] px-2 font-mono text-[11px] font-medium text-gray-700 dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-300"
              >
                {interest}
              </Badge>
            ))}
          </div>

          <h1 className="text-balance text-3xl leading-tight font-semibold tracking-[-0.03em] text-gray-950 sm:text-4xl lg:text-5xl dark:text-gray-50">
            {profile.name}
          </h1>
          <p className="text-primary-700 dark:text-primary-400 mt-2.5 text-base font-medium sm:text-lg">
            {profile.title}
          </p>
          <p className="mt-5 max-w-[62ch] text-base leading-7 text-gray-700 dark:text-gray-300">
            {profile.intro}
          </p>
          <figure className="border-primary-500 dark:border-primary-400 mt-6 max-w-[60ch] border-l-2 py-0.5 pl-5">
            <blockquote
              lang="en"
              className={`${quoteFont.className} text-xl leading-[1.6] tracking-[0.01em] text-gray-900 sm:text-[1.4rem] dark:text-gray-100`}
            >
              “{profile.quoteOriginal}”
            </blockquote>
            <figcaption className="mt-2.5 space-y-0.5 font-mono text-xs text-gray-600 dark:text-gray-400">
              <p>{`—— ${profile.quoteWork}`}</p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">{profile.quoteAuthor}</p>
            </figcaption>
          </figure>
          <div className="mt-7 flex flex-wrap gap-2">
            {profile.socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex h-9 items-center gap-2 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-3 text-sm font-medium text-gray-800 transition-colors active:scale-[0.98] dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-200"
              >
                <ExternalLink className="size-3.5" aria-hidden="true" strokeWidth={1.75} />
                {link.label}
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex h-9 items-center gap-2 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-3 text-sm font-medium text-gray-800 transition-colors active:scale-[0.98] dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-200"
            >
              <Mail className="size-3.5" aria-hidden="true" strokeWidth={1.75} />
              {dict.about.emailLabel}
            </a>
          </div>
        </div>

        <div className="justify-self-start md:justify-self-end">
          <div className="border border-[#C5C6C0] bg-[#FDFDFC] p-2 dark:border-[#343842] dark:bg-[#16181C]">
            <div className="relative size-36 overflow-hidden rounded-none border border-[#DFDFDA] bg-[#ECECE8] dark:border-[#23262D] dark:bg-[#0B0C0E]">
              <Image
                src="/static/images/avatarImg.jpg"
                alt={dict.about.avatarAltTemplate.replace('{name}', profile.name)}
                fill
                priority
                sizes="144px"
                className="object-cover"
              />
            </div>
            <p className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#DFDFDA] pt-2 font-mono text-xs text-gray-600 dark:border-[#23262D] dark:text-gray-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="text-primary-700 dark:text-primary-400 size-3.5 shrink-0"
                  aria-hidden="true"
                  strokeWidth={1.75}
                />
                <span>{profile.location}</span>
              </span>
              <span className="uppercase">{profile.handle}</span>
            </p>
          </div>
        </div>
      </div>

      {/* 4 Focus Areas horizon deck strip */}
      <div className="mt-10 grid grid-cols-2 gap-px border border-[#C5C6C0] bg-[#DFDFDA] lg:grid-cols-4 dark:border-[#343842] dark:bg-[#23262D]">
        {profile.focusAreas.map((area, index) => (
          <div key={area} className="bg-[#FDFDFC] px-4 py-3.5 dark:bg-[#16181C]">
            <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-gray-600 uppercase tabular-nums dark:text-gray-400">
              {`FOCUS-${String(index + 1).padStart(2, '0')}`}
            </p>
            <p className="mt-1 text-sm font-semibold text-gray-950 dark:text-gray-50">{area}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function SkillMatrix({ profile, dict }: { profile: ProfileData; dict: Dictionary }) {
  const skillGroups = [
    { code: 'SYS-01', title: dict.about.skillGroups.aiAgent, items: profile.skills.aiAgent },
    { code: 'SYS-02', title: dict.about.skillGroups.languages, items: profile.skills.languages },
    {
      code: 'SYS-03',
      title: dict.about.skillGroups.engineering,
      items: profile.skills.engineering,
    },
    { code: 'SYS-04', title: dict.about.skillGroups.dataAndMl, items: profile.skills.dataAndMl },
  ]

  return (
    <section className="py-10">
      <SectionTitle icon={Code2} code={dict.about.skillsKicker} title={dict.about.skillsHeading} />
      <div className="grid gap-px overflow-hidden rounded-none border border-[#C5C6C0] bg-[#DFDFDA] md:grid-cols-2 dark:border-[#343842] dark:bg-[#23262D]">
        {skillGroups.map((group) => (
          <div key={group.code} className="bg-[#FDFDFC] p-5 dark:bg-[#16181C]">
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#DFDFDA] pb-3 dark:border-[#23262D]">
              <div className="flex items-center gap-2">
                <span className="text-primary-700 dark:text-primary-400 font-mono text-[11px] font-medium tabular-nums">
                  {group.code}
                </span>
                <h3 className="text-sm font-semibold text-gray-950 dark:text-gray-50">
                  {group.title}
                </h3>
              </div>
              <span className="font-mono text-xs text-gray-600 tabular-nums dark:text-gray-400">
                {String(group.items.length).padStart(2, '0')}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <Badge
                  key={item}
                  variant="secondary"
                  className="h-6 rounded-none border border-[#DFDFDA] bg-[#F6F6F4] px-2 font-mono text-[11px] font-normal text-gray-800 dark:border-[#23262D] dark:bg-[#0B0C0E] dark:text-gray-200"
                >
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function SiteHistory({ profile, dict }: { profile: ProfileData; dict: Dictionary }) {
  return (
    <section className="py-10">
      <SectionTitle
        icon={History}
        code={dict.about.historyKicker}
        title={dict.about.historyHeading}
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        {/* Calibrated ruler ticks timeline */}
        <ol className="space-y-4 border-l border-[#C5C6C0] pl-6 dark:border-[#343842]">
          {profile.siteHistory.map((item, index) => (
            <li
              key={item}
              className="relative text-sm leading-7 text-gray-700 tabular-nums dark:text-gray-300"
            >
              <span
                aria-hidden="true"
                className={`absolute top-[13px] -left-6 block ${
                  index === 0
                    ? 'bg-primary-500 dark:bg-primary-400 h-[2px] w-4'
                    : 'h-px w-3 bg-[#C5C6C0] dark:bg-[#343842]'
                }`}
              />
              {index === 0 && (
                <span
                  aria-hidden="true"
                  className="bg-primary-500 dark:bg-primary-400 absolute top-[11px] -left-[27px] size-1.5"
                />
              )}
              {item}
            </li>
          ))}
        </ol>

        <div className="self-start">
          <div className="grid gap-px border border-[#C5C6C0] bg-[#DFDFDA] dark:border-[#343842] dark:bg-[#23262D]">
            {profile.siteStackNotes.map((note, index) => (
              <div key={note.title} className="bg-[#FDFDFC] p-4 dark:bg-[#16181C]">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-gray-950 dark:text-gray-50">
                    {note.title}
                  </h3>
                  <span className="font-mono text-[10px] text-gray-600 tabular-nums dark:text-gray-400">
                    {`SPEC-0${index + 1}`}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {note.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function MusicLibrary({ profile, dict }: { profile: ProfileData; dict: Dictionary }) {
  const paddedTrackCount = String(profile.music.length).padStart(2, '0')

  return (
    <section className="py-10">
      <Accordion className="rounded-none border border-[#C5C6C0] bg-[#FDFDFC] dark:border-[#343842] dark:bg-[#16181C]">
        <AccordionItem value="music" className="border-none">
          <AccordionTrigger className="cursor-pointer items-center rounded-none px-5 py-4 transition-colors hover:bg-[#ECECE8]/60 hover:no-underline dark:hover:bg-[#1E2026]/60">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-primary-700 dark:text-primary-400 flex size-8 shrink-0 items-center justify-center rounded-none border border-[#DFDFDA] bg-[#ECECE8] dark:border-[#23262D] dark:bg-[#0B0C0E]">
                <Music2 className="size-4" aria-hidden="true" strokeWidth={1.75} />
              </span>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h2 className="text-lg font-semibold tracking-tight text-gray-950 dark:text-gray-50">
                  {dict.about.musicHeading}
                </h2>
                <span className="font-mono text-xs text-gray-600 uppercase tabular-nums dark:text-gray-400">
                  {dict.about.musicBadgeTemplate.replace('{count}', paddedTrackCount)}
                </span>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pb-0">
            <div className="divide-y divide-[#DFDFDA] border-t border-[#DFDFDA] dark:divide-[#23262D] dark:border-[#23262D]">
              {profile.music.map((track, index) => (
                <article
                  key={track.src}
                  className="grid gap-4 px-5 py-4 transition-colors hover:bg-[#ECECE8]/45 md:grid-cols-[auto_1fr_300px] md:items-center dark:hover:bg-[#1E2026]/55"
                >
                  <span className="text-primary-700 dark:text-primary-400 inline-flex w-fit items-center rounded-none border border-[#DFDFDA] bg-[#ECECE8] px-2 py-1 font-mono text-[11px] font-semibold tabular-nums dark:border-[#23262D] dark:bg-[#0B0C0E]">
                    {`TRK-${String(index + 1).padStart(2, '0')}`}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-gray-950 dark:text-gray-50">
                      {track.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
                      {track.description}
                    </p>
                  </div>
                  {/* Personal cover audio tracks do not have separate caption files */}
                  <audio controls preload="none" src={track.src} className="w-full" />
                </article>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  )
}

export function AboutPage({ locale = defaultLocale }: { locale?: Locale }) {
  const dict = getDictionarySync(locale)
  const profile = getProfile(locale)

  return (
    <div className="mx-auto max-w-5xl">
      <ProfileHero profile={profile} dict={dict} />
      <div aria-hidden="true" className="h-px bg-[#DFDFDA] dark:bg-[#23262D]" />
      <ScrollReveal>
        <SkillMatrix profile={profile} dict={dict} />
      </ScrollReveal>
      <div aria-hidden="true" className="h-px bg-[#DFDFDA] dark:bg-[#23262D]" />
      <ScrollReveal>
        <SiteHistory profile={profile} dict={dict} />
      </ScrollReveal>
      <div aria-hidden="true" className="h-px bg-[#DFDFDA] dark:bg-[#23262D]" />
      <ScrollReveal>
        <MusicLibrary profile={profile} dict={dict} />
      </ScrollReveal>
      <div aria-hidden="true" className="h-px bg-[#DFDFDA] dark:bg-[#23262D]" />
      <ScrollReveal>
        <SupportPanel locale={locale} />
      </ScrollReveal>
      <ScrollReveal>
        <section
          id="comment"
          className="border-t border-[#DFDFDA] py-10 text-center dark:border-[#23262D]"
        >
          <Comments slug="about" title={dict.about.title} locale={locale} />
        </section>
      </ScrollReveal>
    </div>
  )
}
