import type { Locale } from 'i18n/config'
import NewsletterForm from './NewsletterForm'

export default function BlogNewsletterForm({
  title,
  apiUrl,
  locale,
}: {
  title?: string
  apiUrl?: string
  locale?: Locale
}) {
  return (
    <div className="flex items-center justify-center">
      <div className="bg-gray-100 p-6 sm:px-14 sm:py-8 dark:bg-gray-800">
        <NewsletterForm title={title} apiUrl={apiUrl} locale={locale} />
      </div>
    </div>
  )
}
