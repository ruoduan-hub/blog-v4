'use client'

import { Search } from 'lucide-react'
import { openSearchDialog } from '@/components/search/SearchDialogController'
import siteMetadata from '@/data/siteMetadata'
import type { Locale } from 'i18n/config'
import { useLocale } from 'i18n/locale-context'

const COPY: Record<Locale, { ariaLabel: string; label: string }> = {
  zh: { ariaLabel: '搜索文章', label: '搜索' },
  en: { ariaLabel: 'Search posts', label: 'Search' },
}

type SearchButtonProps = {
  locale?: Locale
}

const SearchButton = ({ locale }: SearchButtonProps) => {
  const contextLocale = useLocale()
  const activeLocale = locale ?? contextLocale
  const copy = COPY[activeLocale]

  if (siteMetadata.search?.provider === 'kbar') {
    return (
      <button
        title={copy.ariaLabel}
        className="group/button hover:border-primary-600 hover:text-gray-950 dark:hover:border-primary-400 dark:hover:text-gray-50 focus-visible:ring-ring/50 inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-2.5 text-sm text-gray-700 transition-colors outline-none select-none active:scale-[0.98] focus-visible:ring-2 dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-300"
        onClick={openSearchDialog}
        type="button"
      >
        <Search
          aria-hidden="true"
          className="group-hover/button:text-primary-700 dark:group-hover/button:text-primary-400 size-3.5 text-gray-600 transition-colors dark:text-gray-400"
          strokeWidth={1.75}
        />
        <span className="sr-only sm:hidden">{copy.ariaLabel}</span>
        <span className="hidden text-xs text-gray-600 sm:inline dark:text-gray-400">
          {copy.label}
        </span>
        <kbd
          aria-hidden="true"
          className="hidden rounded-none border border-[#DFDFDA] bg-[#ECECE8] px-1.5 py-0.5 font-mono text-[11px] leading-none text-gray-700 sm:inline-block dark:border-[#23262D] dark:bg-[#0B0C0E] dark:text-gray-300"
        >
          ⌘K
        </kbd>
      </button>
    )
  }

  return null
}

export default SearchButton
