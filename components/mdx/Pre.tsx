'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function Pre({ children }: { children: React.ReactNode }) {
  const preRef = useRef<HTMLPreElement>(null)
  const timerRef = useRef<number | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const onCopy = async () => {
    const code = preRef.current?.textContent
    if (!code) return

    await navigator.clipboard.writeText(code)
    setCopied(true)
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="group relative">
      <button
        aria-label={copied ? '已复制' : '复制代码'}
        title={copied ? '已复制' : '复制代码'}
        className={`absolute top-2.5 right-2.5 z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-md border transition-all focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 ${
          copied
            ? 'border-primary-400 bg-primary-50 text-primary-700 opacity-100 dark:border-primary-600 dark:bg-primary-950 dark:text-primary-300'
            : 'hover:border-primary-300 hover:text-primary-700 dark:hover:border-primary-700 dark:hover:text-primary-300 border-gray-200 bg-white/95 text-gray-600 dark:border-gray-700 dark:bg-gray-900/95 dark:text-gray-300'
        }`}
        onClick={onCopy}
        type="button"
      >
        {copied ? (
          <Check aria-hidden="true" className="size-4" strokeWidth={1.75} />
        ) : (
          <Copy aria-hidden="true" className="size-4" strokeWidth={1.75} />
        )}
      </button>
      <pre ref={preRef}>{children}</pre>
    </div>
  )
}
