'use client'

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'
import { Check, Monitor, Moon, Sun } from 'lucide-react'
import type { Locale } from 'i18n/config'
import { useLocale } from 'i18n/locale-context'

const emptySubscribe = () => () => {}

const THEME_COPY: Record<
  Locale,
  {
    ariaLabel: string
    menuAriaLabel: string
    light: string
    dark: string
    system: string
  }
> = {
  zh: {
    ariaLabel: '切换外观主题',
    menuAriaLabel: '外观主题选项',
    light: '浅色',
    dark: '深色',
    system: '跟随系统',
  },
  en: {
    ariaLabel: 'Toggle color theme',
    menuAriaLabel: 'Theme options',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },
}

const THEME_ITEMS = [
  { value: 'light', icon: Sun },
  { value: 'dark', icon: Moon },
  { value: 'system', icon: Monitor },
] as const

type ThemeSwitchProps = {
  locale?: Locale
}

const ThemeSwitch = ({ locale }: ThemeSwitchProps) => {
  const contextLocale = useLocale()
  const activeLocale = locale ?? contextLocale
  const copy = THEME_COPY[activeLocale]

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const [open, setOpen] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()
  const menuId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('touchstart', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('touchstart', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const items = itemRefs.current.filter((item): item is HTMLButtonElement => item !== null)
    if (items.length === 0) return

    const currentIndex = items.findIndex((item) => item === document.activeElement)

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % items.length
      items[nextIndex]?.focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      const prevIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1
      items[prevIndex]?.focus()
    } else if (event.key === 'Home') {
      event.preventDefault()
      items[0]?.focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      items[items.length - 1]?.focus()
    }
  }

  const handleSelect = (nextTheme: string) => {
    setTheme(nextTheme)
    setOpen(false)
    buttonRef.current?.focus()
  }

  const currentTheme = mounted ? (theme ?? 'system') : 'system'

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        ref={buttonRef}
        type="button"
        aria-label={copy.ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex size-9 cursor-pointer items-center justify-center rounded-none border border-[#C5C6C0] bg-[#FDFDFC] text-gray-700 transition-colors active:scale-[0.98] motion-reduce:transition-none dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-300"
      >
        {mounted ? (
          resolvedTheme === 'dark' ? (
            <Moon className="size-4" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Sun className="size-4" strokeWidth={1.75} aria-hidden="true" />
          )
        ) : (
          <span className="size-4" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          tabIndex={-1}
          aria-label={copy.menuAriaLabel}
          onKeyDown={handleMenuKeyDown}
          className="absolute top-full right-0 z-50 mt-2 w-40 origin-top-right divide-y divide-[#DFDFDA] rounded-none border border-[#C5C6C0] bg-[#FDFDFC] dark:divide-[#23262D] dark:border-[#343842] dark:bg-[#16181C]"
        >
          {THEME_ITEMS.map((option, index) => {
            const Icon = option.icon
            const isActive = currentTheme === option.value
            const label = copy[option.value]

            return (
              <button
                key={option.value}
                ref={(el) => {
                  itemRefs.current[index] = el
                }}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                onClick={() => handleSelect(option.value)}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-none px-3 py-2 text-sm transition-colors motion-reduce:transition-none ${
                  isActive
                    ? 'border-primary-500 text-primary-700 dark:border-primary-400 dark:text-primary-400 border-l-2 bg-[#ECECE8] font-medium dark:bg-[#1E2026]'
                    : 'border-l-2 border-transparent text-gray-700 hover:bg-[#ECECE8]/60 dark:text-gray-300 dark:hover:bg-[#1E2026]/60'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{label}</span>
                </span>
                {isActive && (
                  <Check
                    className="text-primary-700 dark:text-primary-400 size-3.5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ThemeSwitch
