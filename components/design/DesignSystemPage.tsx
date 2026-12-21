import { Logo } from '@/components/Logo'
import { ColorTokenCopyButton } from '@/components/design/ColorTokenCopyButton'

type SwatchItem = {
  role: string
  token: string
  hex: string
}

const LIGHT_SWATCHES: SwatchItem[] = [
  { role: '底面', token: 'CANVAS', hex: '#F6F6F4' },
  { role: '浮起', token: 'ELEVATED', hex: '#FDFDFC' },
  { role: '主墨', token: 'INK', hex: '#141517' },
  { role: '辅助', token: 'MUTED', hex: '#5D6169' },
]

const DARK_SWATCHES: SwatchItem[] = [
  { role: '底面', token: 'CANVAS', hex: '#0F1012' },
  { role: '甲板', token: 'DECK', hex: '#16181C' },
  { role: '主墨', token: 'INK', hex: '#F2F3F5' },
  { role: '辅助', token: 'MUTED', hex: '#8E939E' },
]

const CINNABAR_SWATCHES: SwatchItem[] = [
  { role: '暗色高亮', token: '400', hex: '#DF6B57' },
  { role: '基准朱砂', token: '500', hex: '#C84632' },
  { role: '主按钮', token: '600', hex: '#B53B28' },
  { role: '亮色链接', token: '700', hex: '#9B3020' },
]

const CRAFT_ROWS = [
  { label: '圆角', value: '0px 工业直边 · 零阴影' },
  { label: '行宽', value: '68ch · 17px / 1.78–1.82' },
  { label: '表盘', value: '4 层 GPU Spin-Blur' },
  { label: '体积', value: 'LazyMotion · 内页 0 KB' },
]

function SwatchGroup({ label, items }: { label: string; items: SwatchItem[] }) {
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
              <ColorTokenCopyButton value={item.hex} label="COPY" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function DesignSystemPage() {
  return (
    <div className="py-8 md:py-10">
      {/* Compact Header */}
      <header className="border-b border-[#DFDFDA] pb-6 dark:border-[#23262D]">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
          <span
            aria-hidden="true"
            className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
          />
          SPEC 02 // DESIGN SYSTEM
        </p>
        <h1 className="mt-2 text-balance text-3xl leading-tight font-semibold tracking-[-0.03em] text-gray-950 sm:text-4xl dark:text-gray-50">
          设计体系
        </h1>
        <p className="mt-2.5 text-sm text-gray-600 dark:text-gray-400">
          轻机械精密仪表美学 · 0px 工业直边 · 徕卡朱砂单强调色
        </p>
      </header>

      {/* 01 Brand Mark */}
      <section className="border-b border-[#DFDFDA] py-8 dark:border-[#23262D]">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-xs font-semibold tracking-[0.12em] text-gray-950 uppercase dark:text-gray-50">
            01 / 标识 BRAND MARK
          </h2>
          <span className="font-mono text-[11px] text-gray-600 dark:text-gray-400">
            32×32 几何校准框 · 朱砂基准核心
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
            02 / 色彩 COLOR SYSTEM
          </h2>
          <span className="font-mono text-[11px] text-gray-600 dark:text-gray-400">
            WCAG AA &ge; 4.5:1
          </span>
        </div>

        <div className="space-y-5">
          <SwatchGroup label="LIGHT / 建筑矿物白" items={LIGHT_SWATCHES} />
          <SwatchGroup label="DARK / 阳极黑曜石" items={DARK_SWATCHES} />
          <SwatchGroup label="ACCENT / 徕卡朱砂漆" items={CINNABAR_SWATCHES} />
        </div>
      </section>

      {/* 03 Typography & Craft */}
      <section className="pt-8">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-xs font-semibold tracking-[0.12em] text-gray-950 uppercase dark:text-gray-50">
            03 / 排印与工艺 TYPOGRAPHY & CRAFT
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
                多步 Agent 回路的稳定性来自明确边界：将工具输出封装为 <code>ToolCallEnvelope</code>{' '}
                并约束 <code>maxSteps: 12</code>，让轨迹可复现、可评测。
              </p>
              <blockquote className="mb-0!">
                <p>不靠装饰证明存在感，靠清晰刻度与零迟疑响应建立信任。</p>
              </blockquote>
            </div>
          </div>

          {/* Right: 4 Tight Key-Value Craft Rows */}
          <dl className="divide-y divide-[#DFDFDA] bg-[#FDFDFC] dark:divide-[#23262D] dark:bg-[#16181C]">
            {CRAFT_ROWS.map((row) => (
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
