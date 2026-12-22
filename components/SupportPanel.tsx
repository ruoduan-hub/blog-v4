'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { ChevronRight, Coffee } from 'lucide-react'
import type { Locale } from 'i18n/config'
import { useLocale } from 'i18n/locale-context'
import type { SupportDialogCopy } from './SupportDialog'

const LazySupportDialog = dynamic(
  () => import('./SupportDialog').then((mod) => mod.SupportDialog),
  { ssr: false }
)

const SUPPORT_COPY: Record<
  Locale,
  SupportDialogCopy & {
    kicker: string
    heading: string
    description: string
    triggerTitle: string
    triggerSubtitle: string
  }
> = {
  zh: {
    kicker: 'SUPPORT / 赞赏',
    heading: '赞赏支持',
    description: '如果这些实验笔记对你有所帮助，欢迎请作者喝杯咖啡。',
    triggerTitle: '请作者喝杯咖啡',
    triggerSubtitle: '支持持续输出技术笔记',
    dialogTitle: '感谢你的支持',
    dialogDescription: '每一份赞赏都是持续写作与开源实验的动力',
    wechatLabel: '微信赞赏',
    alipayLabel: '支付宝赞赏',
    qrAlt: (label) => `${label}二维码`,
    scanHint: (label) => `打开${label}扫一扫`,
  },
  en: {
    kicker: 'SUPPORT',
    heading: 'Support This Lab',
    description: 'If these engineering notes helped you, feel free to buy me a coffee.',
    triggerTitle: 'Buy me a coffee',
    triggerSubtitle: 'Support ongoing technical writing',
    dialogTitle: 'Thank you for your support',
    dialogDescription: 'Every contribution fuels more writing and open lab experiments.',
    wechatLabel: 'WeChat Pay',
    alipayLabel: 'Alipay',
    qrAlt: (label) => `${label} QR code`,
    scanHint: (label) => `Scan with ${label}`,
  },
}

type SupportPanelProps = {
  locale?: Locale
}

export function SupportPanel({ locale }: SupportPanelProps) {
  const contextLocale = useLocale()
  const activeLocale = locale ?? contextLocale
  const copy = SUPPORT_COPY[activeLocale]

  const [isOpen, setIsOpen] = useState(false)
  const [hasRequestedDialog, setHasRequestedDialog] = useState(false)

  const handleOpen = () => {
    setHasRequestedDialog(true)
    setIsOpen(true)
  }

  return (
    <section className="py-10">
      <div className="mb-6">
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-gray-600 uppercase dark:text-gray-400">
          {copy.kicker}
        </p>
        <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-gray-950 dark:text-gray-50">
          {copy.heading}
        </h2>
        <p className="mt-2 max-w-lg text-sm leading-7 text-gray-600 dark:text-gray-400">
          {copy.description}
        </p>
      </div>

      <button
        type="button"
        onClick={handleOpen}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="group hover:border-primary-600 dark:hover:border-primary-400 inline-flex cursor-pointer items-center gap-3.5 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-5 py-3.5 text-left transition-colors active:scale-[0.98] dark:border-[#343842] dark:bg-[#16181C]"
      >
        <span className="text-primary-700 dark:text-primary-400 flex size-9 shrink-0 items-center justify-center rounded-none border border-[#DFDFDA] bg-[#ECECE8] dark:border-[#23262D] dark:bg-[#0B0C0E]">
          <Coffee aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </span>

        <span className="flex flex-col items-start">
          <span className="text-sm font-semibold text-gray-950 dark:text-gray-50">
            {copy.triggerTitle}
          </span>
          <span className="text-xs text-gray-600 dark:text-gray-400">{copy.triggerSubtitle}</span>
        </span>

        <ChevronRight
          aria-hidden="true"
          className="group-hover:text-primary-700 dark:group-hover:text-primary-400 ml-2 size-4 text-gray-600 transition-transform group-hover:translate-x-0.5 dark:text-gray-400"
          strokeWidth={1.75}
        />
      </button>

      {hasRequestedDialog && (
        <LazySupportDialog open={isOpen} onOpenChange={setIsOpen} copy={copy} />
      )}
    </section>
  )
}
