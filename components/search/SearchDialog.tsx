'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { formatDate } from '@/lib/content/format-date.mjs'
import { filterSearchDocuments } from '@/lib/search/core.mjs'
import { getIntlLocale, getSearchDocumentsPath, localePath, type Locale } from 'i18n/config'
import { useLocale } from 'i18n/locale-context'
import { AlertCircle, ArrowRight, FileText, Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { ReactNode, useEffect, useMemo, useRef, useState } from 'react'

export type SearchConfig = {
  provider?: string
  kbarConfig?: {
    searchDocumentsPath?: string
  }
}

type SearchDocument = {
  path: string
  title: string
  summary?: string
  date?: string
  tags?: string[]
  isFallback?: boolean
}

type SearchDialogProps = {
  isOpen: boolean
  onClose: () => void
  searchConfig?: SearchConfig
  locale?: Locale
}

const EMPTY_DOCUMENTS: SearchDocument[] = []

const SEARCH_COPY: Record<
  Locale,
  {
    title: string
    description: string
    inputLabel: string
    inputPlaceholder: string
    recentPosts: string
    matchCount: (count: number) => string
    escClose: string
    notConfiguredTitle: string
    notConfiguredDesc: string
    loadErrorTitle: string
    loadErrorDefault: string
    loadErrorStatus: (status: number) => string
    noResultsTitle: string
    noResultsDesc: string
    loadingAriaLabel: string
    footerBadge: string
    indexedCount: (count: number) => string
    loadOnOpen: string
    fallbackTag: string
  }
> = {
  zh: {
    title: '搜索文章',
    description: '按标题、路径、摘要或标签快速检索',
    inputLabel: '搜索文章',
    inputPlaceholder: '搜索文章、标签或关键词',
    recentPosts: '最近文章',
    matchCount: (count) => `共 ${count} 篇匹配`,
    escClose: 'ESC 关闭',
    notConfiguredTitle: '搜索尚未配置',
    notConfiguredDesc: '请添加搜索索引路径以启用本地搜索。',
    loadErrorTitle: '搜索索引加载失败',
    loadErrorDefault: '搜索索引加载失败',
    loadErrorStatus: (status) => `搜索索引请求失败（状态码 ${status}）`,
    noResultsTitle: '未找到匹配文章',
    noResultsDesc: '试试更换关键词或标签。',
    loadingAriaLabel: '正在加载搜索索引',
    footerBadge: 'INDEX / 本地索引',
    indexedCount: (count) => `已索引 ${count} 篇文章`,
    loadOnOpen: '首次打开时加载',
    fallbackTag: '中文原文',
  },
  en: {
    title: 'Search Posts',
    description: 'Filter by title, path, summary, or tags',
    inputLabel: 'Search posts',
    inputPlaceholder: 'Search posts, tags, or keywords',
    recentPosts: 'Recent posts',
    matchCount: (count) => `${count} matching posts`,
    escClose: 'ESC to close',
    notConfiguredTitle: 'Search is not configured',
    notConfiguredDesc: 'Add a search index path to enable local search.',
    loadErrorTitle: 'Failed to load search index',
    loadErrorDefault: 'Failed to load search index',
    loadErrorStatus: (status) => `Search index request failed (HTTP ${status})`,
    noResultsTitle: 'No matching posts found',
    noResultsDesc: 'Try a different keyword or tag.',
    loadingAriaLabel: 'Loading search index',
    footerBadge: 'INDEX',
    indexedCount: (count) => `${count} posts indexed`,
    loadOnOpen: 'Loads on first open',
    fallbackTag: 'ZH',
  },
}

function getSearchUrl(searchDocumentsPath?: string) {
  if (!searchDocumentsPath) return null
  if (searchDocumentsPath.includes('://') || searchDocumentsPath.startsWith('//')) {
    return searchDocumentsPath
  }
  return new URL(searchDocumentsPath, window.location.origin).toString()
}

function resolveSearchDocumentsPath(
  searchConfig: SearchConfig | undefined,
  locale: Locale
): string | undefined {
  const configuredPath = searchConfig?.kbarConfig?.searchDocumentsPath
  if (configuredPath) {
    if (configuredPath.endsWith('/search.json')) {
      return configuredPath.replace(/\/search\.json$/, getSearchDocumentsPath(locale))
    }
    return configuredPath
  }
  if (searchConfig?.provider === 'kbar') {
    return getSearchDocumentsPath(locale)
  }
  return undefined
}

export function SearchDialog({ isOpen, onClose, searchConfig, locale }: SearchDialogProps) {
  const contextLocale = useLocale()
  const activeLocale = locale ?? contextLocale
  const copy = SEARCH_COPY[activeLocale]
  const intlLocale = getIntlLocale(activeLocale)

  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const requestIdRef = useRef(0)
  const [query, setQuery] = useState('')
  const [documents, setDocuments] = useState<SearchDocument[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [loadedPath, setLoadedPath] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const searchDocumentsPath = resolveSearchDocumentsPath(searchConfig, activeLocale)
  const hasLoaded = Boolean(searchDocumentsPath) && loadedPath === searchDocumentsPath
  const activeDocuments = hasLoaded ? documents : EMPTY_DOCUMENTS
  const activeError = hasLoaded ? error : null

  useEffect(() => {
    if (!isOpen) return
    const timerId = window.setTimeout(() => inputRef.current?.focus(), 0)
    return () => window.clearTimeout(timerId)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || !searchDocumentsPath || hasLoaded) return

    const controller = new AbortController()
    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId

    const isCurrentRequest = () => requestIdRef.current === requestId

    async function loadDocuments() {
      setIsLoading(true)
      setError(null)
      try {
        const searchUrl = getSearchUrl(searchDocumentsPath)
        if (!searchUrl) return

        const response = await fetch(searchUrl, { signal: controller.signal })
        if (!response.ok) throw new Error(copy.loadErrorStatus(response.status))
        const json = await response.json()
        if (!isCurrentRequest()) return
        setDocuments(Array.isArray(json) ? json : [])
        setLoadedPath(searchDocumentsPath ?? null)
      } catch (loadError) {
        if (!controller.signal.aborted && isCurrentRequest()) {
          setDocuments([])
          setError(loadError instanceof Error ? loadError.message : copy.loadErrorDefault)
          setLoadedPath(searchDocumentsPath ?? null)
        }
      } finally {
        if (isCurrentRequest()) setIsLoading(false)
      }
    }

    loadDocuments()
    return () => controller.abort()
  }, [copy, hasLoaded, isOpen, searchDocumentsPath])

  const results = useMemo(() => {
    return filterSearchDocuments(activeDocuments, query)
  }, [activeDocuments, query])

  const closeSearch = () => {
    onClose()
    setQuery('')
  }

  const onSelect = (document: SearchDocument) => {
    closeSearch()
    router.push(localePath(`/${document.path}`, activeLocale))
  }

  const resultLabel = query.trim() ? copy.matchCount(results.length) : copy.recentPosts
  const hasSearchConfig = Boolean(searchDocumentsPath)

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeSearch()
      }}
    >
      <DialogContent className="top-6 grid max-h-[calc(100dvh-3rem)] w-[min(calc(100%-1rem),44rem)] translate-y-0 gap-0 overflow-hidden rounded-none border border-[#C5C6C0] bg-[#FDFDFC] p-0 shadow-none sm:top-16 sm:w-[min(calc(100%-2rem),44rem)] dark:border-[#343842] dark:bg-[#16181C]">
        <DialogHeader className="border-b border-[#DFDFDA] bg-[#ECECE8] px-4 py-4 text-left sm:px-5 dark:border-[#23262D] dark:bg-[#0B0C0E]">
          <div className="flex items-center gap-3 pr-8">
            <span className="text-primary-700 dark:text-primary-400 flex size-9 shrink-0 items-center justify-center rounded-none border border-[#C5C6C0] bg-[#FDFDFC] dark:border-[#343842] dark:bg-[#16181C]">
              <Search aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <DialogTitle className="text-base leading-6 font-semibold text-gray-950 dark:text-gray-50">
                {copy.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-gray-600 dark:text-gray-400">
                {copy.description}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="border-b border-[#DFDFDA] p-4 sm:p-5 dark:border-[#23262D]">
          <label className="sr-only" htmlFor="site-search-input">
            {copy.inputLabel}
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-600 dark:text-gray-400"
              strokeWidth={1.75}
            />
            <Input
              ref={inputRef}
              id="site-search-input"
              aria-describedby="site-search-help"
              className="h-11 rounded-none border-[#C5C6C0] bg-[#F6F6F4] pr-3 pl-9 text-base shadow-none placeholder:text-gray-600 focus-visible:bg-[#FDFDFC] dark:border-[#343842] dark:bg-[#0B0C0E] dark:placeholder:text-gray-400 dark:focus-visible:bg-[#16181C]"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.inputPlaceholder}
              type="search"
              value={query}
            />
          </div>
          <div
            className="mt-3 flex flex-col gap-2 text-xs text-gray-600 sm:flex-row sm:items-center sm:justify-between dark:text-gray-400"
            id="site-search-help"
          >
            <span className="font-mono tabular-nums">{resultLabel}</span>
            <span className="hidden font-mono sm:inline">{copy.escClose}</span>
          </div>
        </div>

        <div
          className="max-h-[min(60dvh,30rem)] divide-y divide-[#DFDFDA]/70 overflow-y-auto dark:divide-[#23262D]/80"
          aria-live="polite"
        >
          {!hasSearchConfig && (
            <SearchState
              icon={<AlertCircle aria-hidden="true" className="size-4" />}
              title={copy.notConfiguredTitle}
              description={copy.notConfiguredDesc}
            />
          )}

          {hasSearchConfig && (isLoading || (!hasLoaded && !activeError)) && (
            <SearchLoadingRows ariaLabel={copy.loadingAriaLabel} />
          )}

          {hasSearchConfig && activeError && (
            <SearchState
              icon={<AlertCircle aria-hidden="true" className="size-4" />}
              title={copy.loadErrorTitle}
              description={activeError}
            />
          )}

          {hasSearchConfig && hasLoaded && !isLoading && !activeError && results.length === 0 && (
            <SearchState
              icon={<Search aria-hidden="true" className="size-4" />}
              title={copy.noResultsTitle}
              description={copy.noResultsDesc}
            />
          )}

          {hasSearchConfig &&
            hasLoaded &&
            !isLoading &&
            !activeError &&
            results.map((document) => (
              <SearchResultButton
                document={document}
                fallbackTag={copy.fallbackTag}
                intlLocale={intlLocale}
                key={document.path}
                onSelect={() => onSelect(document)}
              />
            ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#DFDFDA] bg-[#ECECE8] px-4 py-3 text-xs text-gray-600 dark:border-[#23262D] dark:bg-[#0B0C0E] dark:text-gray-400">
          <span className="font-mono tracking-wider uppercase">{copy.footerBadge}</span>
          <span className="font-mono tabular-nums">
            {activeDocuments.length ? copy.indexedCount(activeDocuments.length) : copy.loadOnOpen}
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function SearchLoadingRows({ ariaLabel }: { ariaLabel: string }) {
  return (
    <output
      className="block divide-y divide-[#DFDFDA]/70 dark:divide-[#23262D]/80"
      aria-label={ariaLabel}
    >
      {[0, 1, 2].map((item) => (
        <div className="flex gap-3 px-4 py-3.5" key={item}>
          <div className="mt-0.5 size-8 shrink-0 animate-pulse rounded-none bg-[#ECECE8] dark:bg-[#0B0C0E]" />
          <div className="min-w-0 flex-1 space-y-2.5">
            <div className="h-4 w-2/3 animate-pulse rounded-none bg-[#ECECE8] dark:bg-[#0B0C0E]" />
            <div className="h-3 w-1/3 animate-pulse rounded-none bg-[#ECECE8] dark:bg-[#0B0C0E]" />
            <div className="h-3 w-full animate-pulse rounded-none bg-[#ECECE8] dark:bg-[#0B0C0E]" />
          </div>
        </div>
      ))}
    </output>
  )
}

function SearchState({
  icon,
  title,
  description,
}: {
  icon: ReactNode
  title: string
  description: string
}) {
  return (
    <div className="px-4 py-10 text-center">
      <div className="mx-auto flex size-9 items-center justify-center rounded-none border border-[#C5C6C0] bg-[#ECECE8] text-gray-700 dark:border-[#343842] dark:bg-[#0B0C0E] dark:text-gray-300">
        {icon}
      </div>
      <p className="mt-3 text-sm font-semibold text-gray-950 dark:text-gray-50">{title}</p>
      <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-gray-600 dark:text-gray-400">
        {description}
      </p>
    </div>
  )
}

function SearchResultButton({
  document,
  fallbackTag,
  intlLocale,
  onSelect,
}: {
  document: SearchDocument
  fallbackTag: string
  intlLocale: string
  onSelect: () => void
}) {
  const tags = (document.tags || []).slice(0, 2)

  return (
    <Button
      className="group/result hover:border-l-primary-500 focus-visible:border-l-primary-500 dark:hover:border-l-primary-400 dark:focus-visible:border-l-primary-400 h-auto w-full justify-start rounded-none border-l-2 border-transparent px-4 py-3.5 text-left whitespace-normal hover:bg-[#ECECE8]/60 focus-visible:bg-[#ECECE8]/60 dark:hover:bg-[#1E2026] dark:focus-visible:bg-[#1E2026]"
      onClick={onSelect}
      type="button"
      variant="ghost"
    >
      <span className="flex w-full min-w-0 gap-3">
        <span className="group-hover/result:border-primary-600 group-hover/result:text-primary-700 dark:group-hover/result:border-primary-400 dark:group-hover/result:text-primary-400 mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-none border border-[#C5C6C0] bg-[#F6F6F4] text-gray-600 transition-colors dark:border-[#343842] dark:bg-[#0B0C0E] dark:text-gray-400">
          <FileText aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex min-w-0 items-start justify-between gap-3">
            <span className="flex min-w-0 flex-wrap items-center gap-2">
              <span className="group-hover/result:text-primary-700 dark:group-hover/result:text-primary-400 min-w-0 text-sm leading-6 font-semibold text-gray-950 transition-colors dark:text-gray-50">
                {document.title}
              </span>
              {document.isFallback && (
                <span className="shrink-0 rounded-none border border-[#C5C6C0] bg-[#ECECE8] px-1.5 py-0.5 font-mono text-[10px] leading-none font-medium tracking-wider text-gray-700 uppercase dark:border-[#343842] dark:bg-[#0B0C0E] dark:text-gray-300">
                  {fallbackTag}
                </span>
              )}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="group-hover/result:text-primary-700 dark:group-hover/result:text-primary-400 mt-1 size-4 shrink-0 text-gray-600 opacity-0 transition-opacity group-hover/result:opacity-100 dark:text-gray-400"
              strokeWidth={1.75}
            />
          </span>
          <span className="mt-0.5 block font-mono text-xs leading-5 text-gray-600 tabular-nums dark:text-gray-400">
            {document.date ? formatDate(document.date, intlLocale) : document.path}
          </span>
          {document.summary && (
            <span className="mt-2 line-clamp-2 block text-sm leading-6 text-gray-600 dark:text-gray-300">
              {document.summary}
            </span>
          )}
          {tags.length > 0 && (
            <span className="mt-2 flex min-w-0 flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Badge
                  className="rounded-none border border-[#C5C6C0] bg-[#F6F6F4] px-2 py-0.5 font-mono text-[11px] font-normal text-gray-700 dark:border-[#343842] dark:bg-[#0B0C0E] dark:text-gray-300"
                  key={tag}
                  variant="secondary"
                >
                  {tag}
                </Badge>
              ))}
            </span>
          )}
        </span>
      </span>
    </Button>
  )
}
