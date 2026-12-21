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
}

type SearchDialogProps = {
  isOpen: boolean
  onClose: () => void
  searchConfig?: SearchConfig
}

const EMPTY_DOCUMENTS: SearchDocument[] = []

function getSearchUrl(searchDocumentsPath?: string) {
  if (!searchDocumentsPath) return null
  if (searchDocumentsPath.includes('://') || searchDocumentsPath.startsWith('//')) {
    return searchDocumentsPath
  }
  return new URL(searchDocumentsPath, window.location.origin).toString()
}

export function SearchDialog({ isOpen, onClose, searchConfig }: SearchDialogProps) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const requestIdRef = useRef(0)
  const [query, setQuery] = useState('')
  const [documents, setDocuments] = useState<SearchDocument[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [loadedPath, setLoadedPath] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const searchDocumentsPath = searchConfig?.kbarConfig?.searchDocumentsPath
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
        if (!response.ok) throw new Error(`搜索索引请求失败（状态码 ${response.status}）`)
        const json = await response.json()
        if (!isCurrentRequest()) return
        setDocuments(Array.isArray(json) ? json : [])
        setLoadedPath(searchDocumentsPath ?? null)
      } catch (loadError) {
        if (!controller.signal.aborted && isCurrentRequest()) {
          setDocuments([])
          setError(loadError instanceof Error ? loadError.message : '搜索索引加载失败')
          setLoadedPath(searchDocumentsPath ?? null)
        }
      } finally {
        if (isCurrentRequest()) setIsLoading(false)
      }
    }

    loadDocuments()
    return () => controller.abort()
  }, [hasLoaded, isOpen, searchDocumentsPath])

  const results = useMemo(() => {
    return filterSearchDocuments(activeDocuments, query)
  }, [activeDocuments, query])

  const closeSearch = () => {
    onClose()
    setQuery('')
  }

  const onSelect = (document: SearchDocument) => {
    closeSearch()
    router.push(`/${document.path}`)
  }

  const resultLabel = query.trim() ? `共 ${results.length} 篇匹配` : '最近文章'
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
                搜索文章
              </DialogTitle>
              <DialogDescription className="text-xs text-gray-600 dark:text-gray-400">
                按标题、路径、摘要或标签快速检索
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="border-b border-[#DFDFDA] p-4 sm:p-5 dark:border-[#23262D]">
          <label className="sr-only" htmlFor="site-search-input">
            搜索文章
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
              placeholder="搜索文章、标签或关键词"
              type="search"
              value={query}
            />
          </div>
          <div
            className="mt-3 flex flex-col gap-2 text-xs text-gray-600 sm:flex-row sm:items-center sm:justify-between dark:text-gray-400"
            id="site-search-help"
          >
            <span className="font-mono tabular-nums">{resultLabel}</span>
            <span className="hidden font-mono sm:inline">ESC 关闭</span>
          </div>
        </div>

        <div
          className="max-h-[min(60dvh,30rem)] divide-y divide-[#DFDFDA]/70 overflow-y-auto dark:divide-[#23262D]/80"
          aria-live="polite"
        >
          {!hasSearchConfig && (
            <SearchState
              icon={<AlertCircle aria-hidden="true" className="size-4" />}
              title="搜索尚未配置"
              description="请添加搜索索引路径以启用本地搜索。"
            />
          )}

          {hasSearchConfig && (isLoading || (!hasLoaded && !activeError)) && <SearchLoadingRows />}

          {hasSearchConfig && activeError && (
            <SearchState
              icon={<AlertCircle aria-hidden="true" className="size-4" />}
              title="搜索索引加载失败"
              description={activeError}
            />
          )}

          {hasSearchConfig && hasLoaded && !isLoading && !activeError && results.length === 0 && (
            <SearchState
              icon={<Search aria-hidden="true" className="size-4" />}
              title="未找到匹配文章"
              description="试试更换关键词或标签。"
            />
          )}

          {hasSearchConfig &&
            hasLoaded &&
            !isLoading &&
            !activeError &&
            results.map((document) => (
              <SearchResultButton
                document={document}
                key={document.path}
                onSelect={() => onSelect(document)}
              />
            ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#DFDFDA] bg-[#ECECE8] px-4 py-3 text-xs text-gray-600 dark:border-[#23262D] dark:bg-[#0B0C0E] dark:text-gray-400">
          <span className="font-mono tracking-wider uppercase">INDEX / 本地索引</span>
          <span className="font-mono tabular-nums">
            {activeDocuments.length ? `已索引 ${activeDocuments.length} 篇文章` : '首次打开时加载'}
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function SearchLoadingRows() {
  return (
    <output
      className="block divide-y divide-[#DFDFDA]/70 dark:divide-[#23262D]/80"
      aria-label="正在加载搜索索引"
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
  onSelect,
}: {
  document: SearchDocument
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
            <span className="group-hover/result:text-primary-700 dark:group-hover/result:text-primary-400 min-w-0 text-sm leading-6 font-semibold text-gray-950 transition-colors dark:text-gray-50">
              {document.title}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="group-hover/result:text-primary-700 dark:group-hover/result:text-primary-400 mt-1 size-4 shrink-0 text-gray-600 opacity-0 transition-opacity group-hover/result:opacity-100 dark:text-gray-400"
              strokeWidth={1.75}
            />
          </span>
          <span className="mt-0.5 block font-mono text-xs leading-5 text-gray-600 tabular-nums dark:text-gray-400">
            {document.date ? formatDate(document.date, 'zh-CN') : document.path}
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
