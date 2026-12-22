'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { copyToClipboard } from '@/lib/copy-to-clipboard'
import type { Locale } from 'i18n/config'
import { useLocale } from 'i18n/locale-context'

const COPY: Record<
  Locale,
  {
    copy: string
    copied: string
    copyAriaLabel: string
    copiedAriaLabel: string
  }
> = {
  zh: {
    copy: '复制',
    copied: '已复制',
    copyAriaLabel: '复制代码',
    copiedAriaLabel: '已复制代码',
  },
  en: {
    copy: 'Copy',
    copied: 'Copied',
    copyAriaLabel: 'Copy code',
    copiedAriaLabel: 'Code copied',
  },
}

export default function Pre({ children }: { children: React.ReactNode }) {
  const locale = useLocale()
  const copy = COPY[locale]

  const preRef = useRef<HTMLPreElement>(null)
  const timerRef = useRef<number | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const onCopy = async () => {
    const code = preRef.current?.textContent
    if (!code) return

    const success = await copyToClipboard(code)
    if (!success) return

    setCopied(true)
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="group relative my-6 overflow-hidden rounded-none border border-[#C5C6C0] bg-[#E4E4DF] dark:border-[#343842] dark:bg-[#0B0C0E]">
      <div className="flex items-center justify-between border-b border-[#DFDFDA] bg-[#ECECE8] px-3 py-1.5 dark:border-[#23262D] dark:bg-[#16181C]">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-gray-600 uppercase dark:text-gray-400">
          <span
            aria-hidden="true"
            className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
          />
          CODE
        </span>
        <button
          aria-label={copied ? copy.copiedAriaLabel : copy.copyAriaLabel}
          title={copied ? copy.copiedAriaLabel : copy.copyAriaLabel}
          className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-none border px-2.5 font-mono text-[11px] font-medium transition-colors active:scale-[0.98] ${
            copied
              ? 'border-primary-600 bg-primary-600 text-white'
              : 'hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 border-[#C5C6C0] bg-[#FDFDFC] text-gray-700 dark:border-[#343842] dark:bg-[#0B0C0E] dark:text-gray-300'
          }`}
          onClick={onCopy}
          type="button"
        >
          {copied ? (
            <Check aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
          ) : (
            <Copy aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
          )}
          <span>{copied ? copy.copied : copy.copy}</span>
        </button>
      </div>
      <pre ref={preRef} className="my-0! rounded-none! border-0! bg-transparent!">
        {children}
      </pre>
    </div>
  )
}
