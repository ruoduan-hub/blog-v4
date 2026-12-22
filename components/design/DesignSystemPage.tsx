import { Logo } from '@/components/Logo'
import { ColorTokenCopyButton } from '@/components/design/ColorTokenCopyButton'
import { defaultLocale, type Locale } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'

type SwatchItem = {
  role: string
  token: string
  hex: string
}

function SwatchGroup({
  label,
  items,
  copyLabel,
  locale,
}: {
  label: string
  items: SwatchItem[]
  copyLabel: string
  locale: Locale
}) {
  return (
    <div>
      <p className="mb-2 font-mono text-[11px] font-medium tracking-[0.12em] text-gray-600 uppercase dark:text-gray-400">
        {label}
      </p>
      <div className="grid grid-cols-2 gap-px border border-[#C5C6C0] bg-[#DFDFDA] sm:grid-cols-4 dark:border-[#343842] dark:bg-[#23262D]">
        {items.map((item) => (
          <div key={`${label}-${item.hex}`} className="bg-[#FDFDFC] p-3 dark:bg-[#16181C]">
            <div
              aria-hidden="true"
              className="h-8 w-full border border-[#C5C6C0] dark:border-[#343842]"
              style={{ backgroundColor: item.hex }}
            />
            <div className="mt-2.5 flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-gray-950 dark:text-gray-50">
                {item.role}
              </span>
              <span className="font-mono text-[10px] text-gray-600 uppercase dark:text-gray-400">
                {item.token}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#DFDFDA] pt-2 dark:border-[#23262D]">
              <span className="font-mono text-[11px] font-medium text-gray-900 tabular-nums dark:text-gray-100">
                {item.hex}
              </span>
              <ColorTokenCopyButton value={item.hex} label={copyLabel} locale={locale} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function DesignSystemPage({ locale = defaultLocale }: { locale?: Locale }) {
  const dict = getDictionarySync(locale)
  const { design, code } = dict

  return (
    <div className="py-8 md:py-10">
      {/* Compact Header */}
      <header className="border-b border-[#DFDFDA] pb-6 dark:border-[#23262D]">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
          <span
            aria-hidden="true"
            className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
          />
          {design.kicker}
        </p>
        <h1 className="mt-2 text-balance text-3xl leading-tight font-semibold tracking-[-0.03em] text-gray-950 sm:text-4xl dark:text-gray-50">
          {design.title}
        </h1>
        <p className="mt-2.5 text-sm text-gray-600 dark:text-gray-400">{design.subtitle}</p>
      </header>

      {/* 01 Brand Mark */}
      <section className="border-b border-[#DFDFDA] py-8 dark:border-[#23262D]">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-xs font-semibold tracking-[0.12em] text-gray-950 uppercase dark:text-gray-50">
            {design.brandSectionHeading}
          </h2>
          <span className="font-mono text-[11px] text-gray-600 dark:text-gray-400">
            {design.brandSectionMeta}
          </span>
        </div>

        <div className="grid gap-px border border-[#C5C6C0] bg-[#DFDFDA] sm:grid-cols-2 dark:border-[#343842] dark:bg-[#23262D]">
          <div className="flex items-center justify-between bg-[#F6F6F4] px-5 py-4 text-[#141517]">
            <div className="flex items-center gap-3.5">
              <Logo className="size-9 shrink-0" />
              <span className="font-mono text-sm font-semibold tracking-[0.14em] uppercase">
                CHAD LAB
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#5D6169] uppercase">
              LIGHT
            </span>
          </div>

          <div className="flex items-center justify-between bg-[#0F1012] px-5 py-4 text-[#F2F3F5]">
            <div className="flex items-center gap-3.5">
              <Logo className="size-9 shrink-0" />
              <span className="font-mono text-sm font-semibold tracking-[0.14em] uppercase">
                CHAD LAB
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#8E939E] uppercase">
              DARK
            </span>
          </div>
        </div>
      </section>

      {/* 02 Color System */}
      <section className="border-b border-[#DFDFDA] py-8 dark:border-[#23262D]">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-xs font-semibold tracking-[0.12em] text-gray-950 uppercase dark:text-gray-50">
            {design.colorSectionHeading}
          </h2>
          <span className="font-mono text-[11px] text-gray-600 dark:text-gray-400">
            WCAG AA &ge; 4.5:1
          </span>
        </div>

        <div className="space-y-5">
          <SwatchGroup
            label={design.lightPaletteLabel}
            items={design.lightSwatches}
            copyLabel={code.copyTokenLabel}
            locale={locale}
          />
          <SwatchGroup
            label={design.darkPaletteLabel}
            items={design.darkSwatches}
            copyLabel={code.copyTokenLabel}
            locale={locale}
          />
          <SwatchGroup
            label={design.accentPaletteLabel}
            items={design.cinnabarSwatches}
            copyLabel={code.copyTokenLabel}
            locale={locale}
          />
        </div>
      </section>

      {/* 03 Typography & Craft */}
      <section className="pt-8">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-xs font-semibold tracking-[0.12em] text-gray-950 uppercase dark:text-gray-50">
            {design.typographySectionHeading}
          </h2>
          <span className="font-mono text-[11px] text-gray-600 dark:text-gray-400">
            GEIST + GEIST MONO
          </span>
        </div>

        <div className="grid gap-px border border-[#C5C6C0] bg-[#DFDFDA] lg:grid-cols-[1.35fr_1fr] dark:border-[#343842] dark:bg-[#23262D]">
          {/* Left: Compact Reading Specimen */}
          <div className="bg-[#FDFDFC] p-5 dark:bg-[#16181C]">
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-gray-600 uppercase tabular-nums dark:text-gray-400">
              <span>SPECIMEN</span>
              <span>096.0° · 68CH</span>
            </div>
            <div className="prose dark:prose-invert max-w-[68ch]">
              <p className="mt-0!">
                {design.specimenLeadBeforeCode1}
                <code>ToolCallEnvelope</code>
                {design.specimenLeadBetweenCodes}
                <code>maxSteps: 12</code>
                {design.specimenLeadAfterCode2}
              </p>
              <blockquote className="mb-0!">
                <p>{design.specimenQuote}</p>
              </blockquote>
            </div>
          </div>

          {/* Right: 4 Tight Key-Value Craft Rows */}
          <dl className="divide-y divide-[#DFDFDA] bg-[#FDFDFC] dark:divide-[#23262D] dark:bg-[#16181C]">
            {design.craftRows.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-4 px-5 py-4">
                <dt className="font-mono text-xs font-medium text-gray-600 dark:text-gray-400">
                  {row.label}
                </dt>
                <dd className="text-right font-mono text-xs font-semibold text-gray-950 tabular-nums dark:text-gray-50">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  )
}
