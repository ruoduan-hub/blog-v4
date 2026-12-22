'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { copyToClipboard } from '@/lib/copy-to-clipboard'
import type { Locale } from 'i18n/config'
import { useLocale } from 'i18n/locale-context'

interface ColorTokenCopyButtonProps {
  value: string
  label: string
  locale?: Locale
}

const COPY: Record<
  Locale,
  {
    copiedLabel: string
    copiedAria: (label: string) => string
    copyAria: (label: string, value: string) => string
    copyTitle: (value: string) => string
  }
> = {
  zh: {
    copiedLabel: 'COPIED',
    copiedAria: (label) => `已复制 ${label}`,
    copyAria: (label, value) => `复制 ${label}: ${value}`,
    copyTitle: (value) => `复制 ${value}`,
  },
  en: {
    copiedLabel: 'COPIED',
    copiedAria: (label) => `Copied ${label}`,
    copyAria: (label, value) => `Copy ${label}: ${value}`,
    copyTitle: (value) => `Copy ${value}`,
  },
}

export function ColorTokenCopyButton({ value, label, locale }: ColorTokenCopyButtonProps) {
  const contextLocale = useLocale()
  const activeLocale = locale ?? contextLocale
  const copy = COPY[activeLocale]

  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleCopy = async () => {
    const success = await copyToClipboard(value)
    if (!success) return

    setCopied(true)
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copy.copiedAria(label) : copy.copyAria(label, value)}
      title={copy.copyTitle(value)}
      className={`inline-flex h-6 cursor-pointer items-center gap-1 rounded-none border px-1.5 font-mono text-[10px] font-medium tracking-wider uppercase transition-colors active:scale-[0.98] ${
        copied
          ? 'border-primary-600 bg-primary-600 text-white'
          : 'hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 border-[#C5C6C0] bg-[#F6F6F4] text-gray-700 dark:border-[#343842] dark:bg-[#0B0C0E] dark:text-gray-300'
      }`}
    >
      {copied ? (
        <Check aria-hidden="true" className="size-3 shrink-0" strokeWidth={1.75} />
      ) : (
        <Copy aria-hidden="true" className="size-3 shrink-0" strokeWidth={1.75} />
      )}
      <span>{copied ? copy.copiedLabel : label}</span>
    </button>
  )
}
