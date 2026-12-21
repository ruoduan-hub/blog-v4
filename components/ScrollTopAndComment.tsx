'use client'

import { ArrowUp, MessageSquare } from 'lucide-react'
import siteMetadata from '@/data/siteMetadata'
import { useEffect, useState, useRef } from 'react'

const ScrollTopAndComment = () => {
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
      className="fixed right-6 bottom-6 z-30 hidden flex-col gap-2.5 md:flex"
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
          aria-label="跳转至评论"
          onClick={handleScrollToComment}
          className="hover:border-primary-300 hover:text-primary-600 dark:hover:border-primary-800 dark:hover:text-primary-400 flex size-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-600 transition-colors active:scale-[0.98] dark:border-gray-800 dark:bg-gray-900/95 dark:text-gray-400"
        >
          <MessageSquare aria-hidden="true" className="size-4" strokeWidth={1.75} />
        </button>
      )}
      <button
        type="button"
        aria-label="返回顶部"
        onClick={handleScrollTop}
        className="hover:border-primary-300 hover:text-primary-600 dark:hover:border-primary-800 dark:hover:text-primary-400 flex size-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-600 transition-colors active:scale-[0.98] dark:border-gray-800 dark:bg-gray-900/95 dark:text-gray-400"
      >
        <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.75} />
      </button>
    </div>
  )
}

export default ScrollTopAndComment
