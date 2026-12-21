'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from './Link'
import headerNavLinks from '@/data/headerNavLinks'

const MobileNav = () => {
  const [navShow, setNavShow] = useState(false)
  const titleId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const closeNav = () => {
    setNavShow(false)
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus()
    })
  }

  useEffect(() => {
    if (!navShow) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setNavShow(false)
        window.requestAnimationFrame(() => {
          triggerRef.current?.focus()
        })
        return
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [navShow])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="打开导航菜单"
        aria-expanded={navShow}
        aria-haspopup="dialog"
        onClick={() => setNavShow(true)}
        className="hover:text-primary-600 dark:hover:text-primary-400 inline-flex size-9 items-center justify-center rounded-md text-gray-700 transition-colors hover:bg-gray-100 motion-reduce:transition-none sm:hidden dark:text-gray-300 dark:hover:bg-gray-900"
      >
        <Menu className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </button>

      {navShow && (
        <dialog
          open
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-60 m-0 h-full max-h-none w-full max-w-none border-0 bg-transparent p-0 sm:hidden"
        >
          <div
            aria-hidden="true"
            onClick={closeNav}
            className="fixed inset-0 bg-gray-950/35 dark:bg-black/60"
          />

          <div
            ref={panelRef}
            className="fixed inset-y-0 right-0 z-70 flex w-[min(85vw,20rem)] flex-col border-l border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-950"
          >
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-800">
              <span
                id={titleId}
                className="font-mono text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400"
              >
                导航菜单
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="关闭导航菜单"
                onClick={closeNav}
                className="hover:text-primary-600 dark:hover:text-primary-400 inline-flex size-9 items-center justify-center rounded-md text-gray-700 transition-colors hover:bg-gray-100 motion-reduce:transition-none dark:text-gray-300 dark:hover:bg-gray-900"
              >
                <X className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="移动端主导航"
              className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4"
            >
              {headerNavLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  onClick={() => setNavShow(false)}
                  className="hover:text-primary-600 dark:hover:text-primary-400 rounded-lg px-3 py-2.5 text-base font-medium text-gray-900 transition-colors hover:bg-gray-100 motion-reduce:transition-none dark:text-gray-100 dark:hover:bg-gray-900"
                >
                  {link.title}
                </Link>
              ))}
            </nav>
          </div>
        </dialog>
      )}
    </>
  )
}

export default MobileNav
