'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { MessageCircle } from 'lucide-react'
import siteMetadata from '@/data/siteMetadata'
import type { Locale } from 'i18n/config'
import { useLocale } from 'i18n/locale-context'

function CommentsLoading() {
  const locale = useLocale()
  return (
    <p className="text-sm text-gray-500 dark:text-gray-400">
      {locale === 'en' ? 'Loading comments...' : '正在加载评论区...'}
    </p>
  )
}

const GiscusComments = dynamic(
  () => import('@/components/comments/GiscusComments').then((mod) => mod.GiscusComments),
  {
    ssr: false,
    loading: () => <CommentsLoading />,
  }
)

export default function Comments({
  slug,
  title,
  locale,
}: {
  slug: string
  title?: string
  locale?: Locale
}) {
  const contextLocale = useLocale()
  const activeLocale = locale ?? contextLocale

  const [loadComments, setLoadComments] = useState(false)
  const commentsProvider = (siteMetadata.comments as { provider?: string } | undefined)?.provider

  if (commentsProvider !== 'giscus') {
    return null
  }

  return (
    <div className="not-prose">
      {loadComments ? (
        <GiscusComments slug={slug} title={title} locale={activeLocale} />
      ) : (
        <button
          type="button"
          onClick={() => setLoadComments(true)}
          className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-4 text-sm font-medium text-gray-900 transition-colors active:scale-[0.98] dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-100"
        >
          <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
          {activeLocale === 'en' ? 'Load Comments' : '加载评论'}
        </button>
      )}
    </div>
  )
}
