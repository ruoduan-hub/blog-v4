'use client'

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'
import { Check, Monitor, Moon, Sun } from 'lucide-react'

const emptySubscribe = () => () => {}

const THEME_OPTIONS = [
  { value: 'light', label: '浅色', icon: Sun },
  { value: 'dark', label: '深色', icon: Moon },
  { value: 'system', label: '跟随系统', icon: Monitor },
] as const

const ThemeSwitch = () => {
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
        aria-label="切换外观主题"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        className="hover:text-primary-600 dark:hover:text-primary-400 inline-flex size-9 items-center justify-center rounded-md text-gray-700 transition-colors hover:bg-gray-100 motion-reduce:transition-none dark:text-gray-300 dark:hover:bg-gray-900"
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
          aria-label="外观主题选项"
          onKeyDown={handleMenuKeyDown}
          className="absolute top-full right-0 z-50 mt-2 w-36 origin-top-right rounded-lg border border-gray-200 bg-white p-1 shadow-md dark:border-gray-800 dark:bg-gray-950"
        >
          {THEME_OPTIONS.map((option, index) => {
            const Icon = option.icon
            const isActive = currentTheme === option.value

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
                className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-sm transition-colors motion-reduce:transition-none ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-950/60 dark:text-primary-300 font-medium'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-900'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{option.label}</span>
                </span>
                {isActive && (
                  <Check
                    className="text-primary-600 dark:text-primary-400 size-3.5 shrink-0"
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
