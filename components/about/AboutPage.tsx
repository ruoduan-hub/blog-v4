import Image from 'next/image'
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
import { Separator } from '@/components/ui/separator'
import { profile } from '@/data/profile'

const skillGroups = [
  { title: 'AI Agent 与大模型', items: profile.skills.aiAgent },
  { title: '编程语言与数据', items: profile.skills.languages },
  { title: '全栈与工程基建', items: profile.skills.engineering },
  { title: '机器学习与数据分析', items: profile.skills.dataAndMl },
]

function SectionTitle({ icon: Icon, title }: { icon: typeof Code2; title: string }) {
  return (
    <div className="mb-6 flex items-center gap-2.5">
      <Icon
        className="text-primary-600 dark:text-primary-400 size-5 shrink-0"
        aria-hidden="true"
        strokeWidth={1.75}
      />
      <h2 className="text-xl font-semibold tracking-tight text-gray-950 dark:text-gray-50">
        {title}
      </h2>
    </div>
  )
}

function ProfileHero() {
  return (
    <section className="grid gap-8 pt-8 pb-12 md:grid-cols-[1fr_240px] md:items-end md:pt-12">
      <div className="min-w-0">
        <div className="mb-5 flex flex-wrap gap-2">
          {profile.interests.map((interest) => (
            <Badge
              key={interest}
              variant="outline"
              className="h-6 rounded-full border-gray-200 bg-gray-50/70 px-2.5 text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-gray-900/70 dark:text-gray-300"
            >
              {interest}
            </Badge>
          ))}
        </div>
        <h1 className="text-balance text-3xl leading-tight font-semibold tracking-[-0.025em] text-gray-950 sm:text-4xl lg:text-5xl dark:text-gray-50">
          {profile.name}
        </h1>
        <p className="text-primary-700 dark:text-primary-400 mt-2.5 text-base font-medium sm:text-lg">
          {profile.title}
        </p>
        <p className="mt-5 max-w-[62ch] text-base leading-7 text-gray-700 dark:text-gray-300">
          {profile.intro}
        </p>
        <blockquote className="mt-6 border-l-2 border-gray-300 pl-4 text-sm leading-7 text-gray-600 dark:border-gray-700 dark:text-gray-400">
          {profile.quote}
        </blockquote>
        <div className="mt-7 flex flex-wrap gap-2.5">
          {profile.socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:border-primary-300 hover:text-primary-700 dark:hover:border-primary-800 dark:hover:text-primary-300 inline-flex h-9 items-center gap-2 rounded-md border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors active:scale-[0.98] dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
            >
              <ExternalLink className="size-3.5" aria-hidden="true" strokeWidth={1.75} />
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="hover:border-primary-300 hover:text-primary-700 dark:hover:border-primary-800 dark:hover:text-primary-300 inline-flex h-9 items-center gap-2 rounded-md border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors active:scale-[0.98] dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
          >
            <Mail className="size-3.5" aria-hidden="true" strokeWidth={1.75} />
            邮箱
          </a>
        </div>
      </div>

      <div className="justify-self-start md:justify-self-end">
        <div className="relative size-36 overflow-hidden rounded-lg border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-900">
          <Image
            src="/static/images/avatarImg.jpg"
            alt={`${profile.name} 头像`}
            fill
            priority
            sizes="144px"
            className="object-cover"
          />
        </div>
        <p className="mt-3.5 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <MapPin
            className="text-primary-600 dark:text-primary-400 size-4 shrink-0"
            aria-hidden="true"
            strokeWidth={1.75}
          />
          <span>{profile.location}</span>
        </p>
      </div>
    </section>
  )
}

function SkillMatrix() {
  return (
    <section className="py-10">
      <SectionTitle icon={Code2} title="技术栈" />
      <div className="grid gap-px overflow-hidden rounded-lg border border-gray-200 bg-gray-200 md:grid-cols-2 dark:border-gray-800 dark:bg-gray-800">
        {skillGroups.map((group) => (
          <div key={group.title} className="bg-white p-5 dark:bg-gray-950">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-gray-950 dark:text-gray-50">
                {group.title}
              </h3>
              <span className="font-mono text-xs text-gray-500 tabular-nums dark:text-gray-400">
                {group.items.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Badge
                  key={item}
                  variant="secondary"
                  className="h-6 rounded-md border border-gray-200/80 bg-gray-50 font-mono text-xs font-normal text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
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

function SiteHistory() {
  return (
    <section className="py-10">
      <SectionTitle icon={History} title="关于本站" />
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <ol className="space-y-4 border-l border-gray-200 pl-5 dark:border-gray-800">
          {profile.siteHistory.map((item, index) => (
            <li
              key={item}
              className="relative text-sm leading-7 text-gray-700 tabular-nums dark:text-gray-300"
            >
              <span
                aria-hidden="true"
                className={`absolute top-2.5 -left-[24.5px] size-2 rounded-full ${
                  index === 0 ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-700'
                }`}
              />
              {item}
            </li>
          ))}
        </ol>

        <div className="space-y-3">
          {profile.siteStackNotes.map((note) => (
            <div
              key={note.title}
              className="rounded-lg border border-gray-200 bg-gray-50/50 p-4 dark:border-gray-800 dark:bg-gray-900/40"
            >
              <h3 className="text-sm font-semibold text-gray-950 dark:text-gray-50">
                {note.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                {note.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function MusicLibrary() {
  return (
    <section className="py-10">
      <Accordion className="rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
        <AccordionItem value="music" className="border-none">
          <AccordionTrigger className="px-5 py-4 hover:no-underline">
            <div className="flex items-center gap-2.5">
              <Music2
                className="text-primary-600 dark:text-primary-400 size-5 shrink-0"
                aria-hidden="true"
                strokeWidth={1.75}
              />
              <h2 className="text-xl font-semibold tracking-tight text-gray-950 dark:text-gray-50">
                一些小曲儿
              </h2>
              <span className="font-mono text-xs text-gray-500 tabular-nums dark:text-gray-400">
                {`${profile.music.length} 首`}
              </span>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="divide-y divide-gray-200 border-t border-gray-200 dark:divide-gray-800 dark:border-gray-800">
              {profile.music.map((track) => (
                <article
                  key={track.src}
                  className="grid gap-4 p-5 md:grid-cols-[1fr_320px] md:items-center"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-gray-950 dark:text-gray-50">
                      {track.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-gray-600 dark:text-gray-400">
                      {track.description}
                    </p>
                  </div>
                  {/* 个人翻唱音频，没有独立字幕文件 */}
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

export function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <ProfileHero />
      <Separator />
      <ScrollReveal>
        <SkillMatrix />
      </ScrollReveal>
      <ScrollReveal>
        <SiteHistory />
      </ScrollReveal>
      <ScrollReveal>
        <MusicLibrary />
      </ScrollReveal>
      <ScrollReveal>
        <SupportPanel />
      </ScrollReveal>
      <ScrollReveal>
        <section
          id="comment"
          className="border-t border-gray-200 py-10 text-center dark:border-gray-800"
        >
          <Comments slug="about" title="关于我" />
        </section>
      </ScrollReveal>
    </div>
  )
}
