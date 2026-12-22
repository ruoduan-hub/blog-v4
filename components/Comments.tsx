'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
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
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => setLoadComments(true)}
          className="gap-2"
        >
          <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
          {activeLocale === 'en' ? 'Load Comments' : '加载评论'}
        </Button>
      )}
    </div>
  )
}
