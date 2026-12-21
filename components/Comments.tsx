'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import siteMetadata from '@/data/siteMetadata'

const GiscusComments = dynamic(
  () => import('@/components/comments/GiscusComments').then((mod) => mod.GiscusComments),
  {
    ssr: false,
    loading: () => <p className="text-sm text-gray-500 dark:text-gray-400">正在加载评论区...</p>,
  }
)

export default function Comments({ slug, title }: { slug: string; title?: string }) {
  const [loadComments, setLoadComments] = useState(false)
  const commentsProvider = (siteMetadata.comments as { provider?: string } | undefined)?.provider

  if (commentsProvider !== 'giscus') {
    return null
  }

  return (
    <div className="not-prose">
      {loadComments ? (
        <GiscusComments slug={slug} title={title} />
      ) : (
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => setLoadComments(true)}
          className="gap-2"
        >
          <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
          加载评论
        </Button>
      )}
    </div>
  )
}
