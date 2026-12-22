'use client'

import { ArrowUp, MessageSquare } from 'lucide-react'
import siteMetadata from '@/data/siteMetadata'
import { useEffect, useState, useRef } from 'react'
import type { Locale } from 'i18n/config'
import { useLocale } from 'i18n/locale-context'

const COPY: Record<Locale, { toComment: string; toTop: string }> = {
  zh: { toComment: '跳转至评论', toTop: '返回顶部' },
  en: { toComment: 'Scroll to comments', toTop: 'Scroll to top' },
}

type ScrollTopAndCommentProps = {
  locale?: Locale
}

const ScrollTopAndComment = ({ locale }: ScrollTopAndCommentProps) => {
  const contextLocale = useLocale()
  const activeLocale = locale ?? contextLocale
  const copy = COPY[activeLocale]

  const [show, setShow] = useState(false)
  const [exiting, setExiting] = useState(false)
  const exitTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    const handleWindowScroll = () => {
      if (window.scrollY > 50) {
        if (exitTimer.current) {
          clearTimeout(exitTimer.current)
          setExiting(false)
        }
        setShow(true)
      } else if (show) {
        setExiting(true)
        exitTimer.current = setTimeout(() => {
          setShow(false)
          setExiting(false)
        }, 200)
      }
    }

    window.addEventListener('scroll', handleWindowScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleWindowScroll)
      if (exitTimer.current) clearTimeout(exitTimer.current)
    }
  }, [show])

  const getScrollBehavior = (): ScrollBehavior =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() })
  }

  const handleScrollToComment = () => {
    document.getElementById('comment')?.scrollIntoView({ behavior: getScrollBehavior() })
  }

  if (!show && !exiting) return null

  return (
    <div
      className="fixed right-6 bottom-6 z-30 hidden flex-col gap-px border border-[#C5C6C0] bg-[#DFDFDA] md:flex dark:border-[#343842] dark:bg-[#23262D]"
      style={{
        opacity: exiting ? 0 : show ? 1 : 0,
        transform: exiting ? 'translateY(8px)' : show ? 'translateY(0)' : 'translateY(8px)',
        transition:
          'opacity 0.2s cubic-bezier(0.25, 0.1, 0.25, 1), transform 0.2s cubic-bezier(0.25, 0.1, 0.25, 1)',
      }}
    >
      {siteMetadata.comments?.provider && (
        <button
          type="button"
          aria-label={copy.toComment}
          onClick={handleScrollToComment}
          className="hover:text-primary-700 dark:hover:text-primary-400 flex size-10 cursor-pointer items-center justify-center rounded-none bg-[#FDFDFC] text-gray-700 transition-colors hover:bg-[#ECECE8] active:scale-[0.98] dark:bg-[#16181C] dark:text-gray-300 dark:hover:bg-[#1E2026]"
        >
          <MessageSquare aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </button>
      )}
      <button
        type="button"
        aria-label={copy.toTop}
        onClick={handleScrollTop}
        className="hover:text-primary-700 dark:hover:text-primary-400 flex size-10 cursor-pointer items-center justify-center rounded-none bg-[#FDFDFC] text-gray-700 transition-colors hover:bg-[#ECECE8] active:scale-[0.98] dark:bg-[#16181C] dark:text-gray-300 dark:hover:bg-[#1E2026]"
      >
        <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.75} />
      </button>
    </div>
  )
}

export default ScrollTopAndComment
