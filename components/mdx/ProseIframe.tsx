import type { ComponentPropsWithoutRef } from 'react'
import { defaultLocale, type Locale } from 'i18n/config'

type ProseIframeProps = ComponentPropsWithoutRef<'iframe'> & {
  locale?: Locale
}

/**
 * Legacy posts include NetEase Cloud Music iframe embeds; wrap to avoid mobile overflow.
 */
export function ProseIframe({
  className,
  title,
  locale = defaultLocale,
  ...props
}: ProseIframeProps) {
  const defaultTitle = locale === 'en' ? 'Embedded content' : '嵌入内容'

  return (
    <span className="my-8 block w-full overflow-hidden rounded-md border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <iframe
        {...props}
        title={title || defaultTitle}
        loading={props.loading || 'lazy'}
        sandbox={props.sandbox ?? 'allow-scripts allow-same-origin allow-popups'}
        className={['block max-w-full', className].filter(Boolean).join(' ')}
      />
    </span>
  )
}
