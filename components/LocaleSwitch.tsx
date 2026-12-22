'use client'

import { usePathname } from 'next/navigation'
import { LOCALE_COOKIE_NAME, getAlternateLocale, localePath, type Locale } from 'i18n/config'

export interface LocaleSwitchProps {
  locale: Locale
  label?: string
  ariaLabel?: string
}

const DEFAULT_LABELS: Record<Locale, { label: string; ariaLabel: string }> = {
  zh: { label: 'EN', ariaLabel: 'EN (切换语言至英文)' },
  en: { label: '中文', ariaLabel: '中文 (Switch language to Chinese)' },
}

export default function LocaleSwitch({ locale, label, ariaLabel }: LocaleSwitchProps) {
  const pathname = usePathname()

  const nextLocale = getAlternateLocale(locale)
  const displayLabel = label ?? DEFAULT_LABELS[locale].label
  const accessibleLabel = ariaLabel ?? DEFAULT_LABELS[locale].ariaLabel

  const handleSwitch = () => {
    const currentPath = pathname || '/'
    const search = typeof window !== 'undefined' ? window.location.search : ''
    const hash = typeof window !== 'undefined' ? window.location.hash : ''
    const targetUrl = localePath(`${currentPath}${search}${hash}`, nextLocale)

    document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`
    // Cross-locale navigation switches the [locale] root layout (<html lang> & next-themes).
    // A full document navigation avoids remounting next-themes's inline <script> on the client in React 19.
    window.location.assign(targetUrl)
  }

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={accessibleLabel}
      title={accessibleLabel}
      className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-2.5 font-mono text-xs font-medium tracking-wider text-gray-700 transition-colors active:scale-[0.98] motion-reduce:transition-none dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-300"
    >
      {displayLabel}
    </button>
  )
}
