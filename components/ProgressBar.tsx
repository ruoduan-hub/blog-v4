'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, useRef } from 'react'

export default function ProgressBar() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const barRef = useRef<HTMLDivElement>(null)
  const routeKey = `${pathname}?${searchParams.toString()}`
  const prevRouteRef = useRef(routeKey)

  useEffect(() => {
    if (prevRouteRef.current === routeKey) return
    prevRouteRef.current = routeKey

    const bar = barRef.current
    if (!bar) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let cancelled = false

    const cancelActiveAnimations = () => {
      bar.getAnimations().forEach((animation) => animation.cancel())
    }

    const run = async () => {
      cancelActiveAnimations()
      bar.style.transform = 'scaleX(0)'
      bar.style.opacity = '1'

      const steps = [
        { scaleX: 0.25, opacity: 1, duration: 80 },
        { scaleX: 0.55, duration: 120 },
        { scaleX: 0.82, duration: 150 },
        { scaleX: 0.96, duration: 250 },
        { scaleX: 1, duration: 50 },
      ]

      try {
        for (const step of steps) {
          if (cancelled) return
          const animation = bar.animate(
            {
              transform: `scaleX(${step.scaleX})`,
              opacity: step.opacity ?? 1,
            },
            { duration: step.duration, fill: 'forwards', easing: 'ease-out' }
          )
          await animation.finished
        }

        if (!cancelled) {
          const fadeOut = bar.animate(
            { opacity: 0 },
            { duration: 150, fill: 'forwards', easing: 'ease-out' }
          )
          await fadeOut.finished
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return
        }
      }
    }

    run()
    return () => {
      cancelled = true
      cancelActiveAnimations()
    }
  }, [routeKey])

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="bg-primary-500 dark:bg-primary-400 pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left rounded-none"
      style={{ transform: 'scaleX(0)', opacity: '0' }}
    />
  )
}
