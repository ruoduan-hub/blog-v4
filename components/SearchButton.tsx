'use client'

import { Search } from 'lucide-react'
import { openSearchDialog } from '@/components/search/SearchDialogController'
import siteMetadata from '@/data/siteMetadata'

const SearchButton = () => {
  if (siteMetadata.search?.provider === 'kbar') {
    return (
      <button
        aria-label="搜索文章"
        className="group/button hover:border-primary-300 hover:bg-gray-50 dark:hover:border-primary-800 dark:hover:bg-gray-900 focus-visible:ring-ring/50 inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border border-transparent px-2 text-sm text-gray-700 transition-colors outline-none select-none active:scale-[0.98] focus-visible:ring-2 sm:border-gray-200 sm:bg-gray-50/70 sm:px-2.5 dark:text-gray-300 sm:dark:border-gray-800 sm:dark:bg-gray-900/70"
        onClick={openSearchDialog}
        type="button"
      >
        <Search
          aria-hidden="true"
          className="group-hover/button:text-primary-600 dark:group-hover/button:text-primary-400 size-4 text-gray-600 transition-colors dark:text-gray-400"
          strokeWidth={1.75}
        />
        <span className="hidden text-xs text-gray-600 sm:inline dark:text-gray-400">搜索</span>
        <kbd className="hidden rounded border border-gray-200 bg-white px-1.5 py-0.5 font-mono text-[11px] leading-none text-gray-600 sm:inline-block dark:border-gray-700 dark:bg-gray-950 dark:text-gray-400">
          ⌘K
        </kbd>
      </button>
    )
  }

  return null
}

export default SearchButton
