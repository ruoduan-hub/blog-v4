'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { getHeaderNavLinks } from '@/data/headerNavLinks'
import type { Locale } from 'i18n/config'
import { useLocale } from 'i18n/locale-context'
import Link from './Link'
import LocaleSwitch from './LocaleSwitch'

const COPY: Record<
  Locale,
  {
    openMenu: string
    closeMenu: string
    badge: string
    mobileNavAriaLabel: string
  }
> = {
  zh: {
    openMenu: '打开导航菜单',
    closeMenu: '关闭导航菜单',
    badge: 'NAV / 导航菜单',
    mobileNavAriaLabel: '移动端主导航',
  },
  en: {
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    badge: 'NAV',
    mobileNavAriaLabel: 'Mobile navigation',
  },
}

type MobileNavProps = {
  locale?: Locale
}

const MobileNav = ({ locale }: MobileNavProps) => {
  const contextLocale = useLocale()
  const activeLocale = locale ?? contextLocale
  const copy = COPY[activeLocale]
  const navLinks = getHeaderNavLinks(activeLocale)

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
        aria-label={copy.openMenu}
        aria-expanded={navShow}
        aria-haspopup="dialog"
        onClick={() => setNavShow(true)}
        className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex size-9 cursor-pointer items-center justify-center rounded-none border border-[#C5C6C0] bg-[#FDFDFC] text-gray-700 transition-colors active:scale-[0.98] motion-reduce:transition-none sm:hidden dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-300"
      >
        <Menu className="size-4" strokeWidth={1.75} aria-hidden="true" />
      </button>

      {navShow && (
        <dialog
          open
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-60 m-0 h-full max-h-none w-full max-w-none border-0 bg-transparent p-0 sm:hidden"
        >
          <div aria-hidden="true" onClick={closeNav} className="fixed inset-0 bg-black/55" />

          <div
            ref={panelRef}
            className="fixed inset-y-0 right-0 z-70 flex w-[min(85vw,20rem)] flex-col rounded-none border-l border-[#C5C6C0] bg-[#F6F6F4] dark:border-[#343842] dark:bg-[#0F1012]"
          >
            <div className="flex items-center justify-between border-b border-[#DFDFDA] bg-[#ECECE8] px-5 py-3.5 dark:border-[#23262D] dark:bg-[#0B0C0E]">
              <span
                id={titleId}
                className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.12em] text-gray-700 uppercase dark:text-gray-300"
              >
                <span
                  aria-hidden="true"
                  className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
                />
                {copy.badge}
              </span>
              <div className="flex items-center gap-1.5">
                <LocaleSwitch locale={activeLocale} />
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label={copy.closeMenu}
                  onClick={closeNav}
                  className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex size-9 cursor-pointer items-center justify-center rounded-none border border-[#C5C6C0] bg-[#FDFDFC] text-gray-700 transition-colors active:scale-[0.98] motion-reduce:transition-none dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-300"
                >
                  <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            <nav
              aria-label={copy.mobileNavAriaLabel}
              className="flex flex-1 flex-col divide-y divide-[#DFDFDA] overflow-y-auto dark:divide-[#23262D]"
            >
              {navLinks.map((link, index) => (
                <Link
                  key={link.key}
                  href={link.href}
                  onClick={() => setNavShow(false)}
                  className="hover:text-primary-700 dark:hover:text-primary-400 flex items-center justify-between rounded-none px-5 py-3.5 text-base font-medium text-gray-950 transition-colors hover:bg-[#FDFDFC] motion-reduce:transition-none dark:text-gray-50 dark:hover:bg-[#16181C]"
                >
                  <span>{link.title}</span>
                  <span className="font-mono text-xs text-gray-600 tabular-nums dark:text-gray-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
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
