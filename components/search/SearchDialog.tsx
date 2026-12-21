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
    window.setTimeout(() => inputRef.current?.focus(), 0)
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
      <DialogContent className="top-6 grid max-h-[calc(100dvh-3rem)] w-[min(calc(100%-1rem),44rem)] translate-y-0 gap-0 overflow-hidden rounded-lg border border-gray-200 bg-white p-0 shadow-lg sm:top-16 sm:w-[min(calc(100%-2rem),44rem)] dark:border-gray-800 dark:bg-gray-950">
        <DialogHeader className="border-b border-gray-200 px-4 pt-5 pb-4 text-left sm:px-5 dark:border-gray-800">
          <div className="flex items-center gap-3 pr-8">
            <span className="bg-primary-50 text-primary-700 border-primary-200 dark:bg-primary-950 dark:text-primary-300 dark:border-primary-800 flex size-9 shrink-0 items-center justify-center rounded-md border">
              <Search aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <DialogTitle className="text-base leading-6 font-semibold text-gray-950 dark:text-gray-50">
                搜索文章
              </DialogTitle>
              <DialogDescription className="text-sm text-gray-600 dark:text-gray-400">
                按标题、路径、摘要或标签快速检索
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="border-b border-gray-200 p-4 sm:p-5 dark:border-gray-800">
          <label className="sr-only" htmlFor="site-search-input">
            搜索文章
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-500 dark:text-gray-400"
              strokeWidth={1.75}
            />
            <Input
              ref={inputRef}
              id="site-search-input"
              aria-describedby="site-search-help"
              className="h-11 rounded-md border-gray-300 bg-gray-50 pr-3 pl-9 text-base shadow-none placeholder:text-gray-500 focus-visible:bg-white dark:border-gray-800 dark:bg-gray-900/80 dark:placeholder:text-gray-400 dark:focus-visible:bg-gray-950"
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
            <span className="tabular-nums">{resultLabel}</span>
            <span className="hidden font-mono sm:inline">按 Esc 关闭</span>
          </div>
        </div>

        <div className="max-h-[min(60dvh,30rem)] overflow-y-auto p-2" aria-live="polite">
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

        <div className="flex items-center justify-between border-t border-gray-200 bg-gray-50 px-4 py-3 text-xs text-gray-600 dark:border-gray-800 dark:bg-gray-900/70 dark:text-gray-400">
          <span>本地索引</span>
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
    <output className="block space-y-1 p-1" aria-label="正在加载搜索索引">
      {[0, 1, 2].map((item) => (
        <div className="flex gap-3 rounded-lg px-3 py-3" key={item}>
          <div className="mt-0.5 size-8 shrink-0 animate-pulse rounded-md bg-gray-100 dark:bg-gray-900" />
          <div className="min-w-0 flex-1 space-y-2.5">
            <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100 dark:bg-gray-900" />
            <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100 dark:bg-gray-900" />
            <div className="h-3 w-full animate-pulse rounded bg-gray-100 dark:bg-gray-900" />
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
      <div className="mx-auto flex size-9 items-center justify-center rounded-md border border-gray-200 bg-gray-50 text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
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
      className="group/result hover:bg-primary-50/70 focus-visible:bg-primary-50/70 h-auto w-full justify-start rounded-lg px-3 py-3 text-left whitespace-normal dark:hover:bg-gray-900 dark:focus-visible:bg-gray-900"
      onClick={onSelect}
      type="button"
      variant="ghost"
    >
      <span className="flex w-full min-w-0 gap-3">
        <span className="group-hover/result:text-primary-700 dark:group-hover/result:text-primary-300 mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-600 transition-colors group-hover/result:bg-white dark:bg-gray-900 dark:text-gray-300 dark:group-hover/result:bg-gray-800">
          <FileText aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex min-w-0 items-start justify-between gap-3">
            <span className="min-w-0 text-sm leading-6 font-semibold text-gray-950 dark:text-gray-50">
              {document.title}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="group-hover/result:text-primary-600 dark:group-hover/result:text-primary-400 mt-1 size-4 shrink-0 text-gray-400 opacity-0 transition group-hover/result:translate-x-0.5 group-hover/result:opacity-100 dark:text-gray-500"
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
                  className="rounded-full border border-gray-200 bg-gray-50 font-mono text-xs font-normal text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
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
