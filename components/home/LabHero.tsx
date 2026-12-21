import { HorizonCommandDial } from '@/components/motion/HorizonCommandDial'
import { profile } from '@/data/profile'

type LabHeroProps = {
  postCount: number
  tagCount: number
}

export function LabHero({ postCount, tagCount }: LabHeroProps) {
  return (
    <section aria-label="CHAD LAB 控制台" className="pt-7 pb-10 md:pt-10 md:pb-12">
      <div className="flex flex-col gap-3 pb-6 md:flex-row md:items-end md:justify-between md:pb-7">
        <div className="min-w-0">
          <p className="text-primary-700 dark:text-primary-400 mb-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase">
            CHAD LAB // HORIZON COMMAND DECK
          </p>
          <h1 className="text-balance text-3xl leading-[1.15] font-semibold tracking-[-0.03em] text-[#141517] sm:text-4xl lg:text-[2.75rem] dark:text-[#F2F3F5]">
            Chad’s AI Agent Lab
          </h1>
        </div>

        <p className="shrink-0 font-mono text-xs tracking-[0.08em] text-[#5D6169] tabular-nums uppercase dark:text-[#8E939E]">
          {`${postCount} POSTS / ${tagCount} TAGS / SPEC 02`}
        </p>
      </div>

      <HorizonCommandDial
        postCount={postCount}
        tagCount={tagCount}
        trackCount={profile.music.length}
      />
    </section>
  )
}
