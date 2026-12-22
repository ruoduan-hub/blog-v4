import { defaultLocale, localePath, type Locale } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'
import Image from './Image'
import Link from './Link'

interface CardProps {
  title: string
  description: string
  imgSrc?: string
  href?: string
  locale?: Locale
}

const Card = ({ title, description, imgSrc, href, locale = defaultLocale }: CardProps) => {
  const dict = getDictionarySync(locale)
  const resolvedHref = href ? localePath(href, locale) : undefined
  const linkAriaLabel = `${dict.projects.linkToPrefix}${title}`

  return (
    <div className="md max-w-[544px] p-4 md:w-1/2">
      <div
        className={`${
          imgSrc && 'h-full'
        } hover:border-primary-200 dark:hover:border-primary-800 overflow-hidden rounded-md border-2 border-gray-200/60 transition-all duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:-translate-y-1 hover:scale-[1.01] dark:border-gray-700/60`}
      >
        {imgSrc &&
          (resolvedHref ? (
            <Link href={resolvedHref} aria-label={linkAriaLabel}>
              <Image
                alt={title}
                src={imgSrc}
                className="object-cover object-center md:h-36 lg:h-48"
                width={544}
                height={306}
              />
            </Link>
          ) : (
            <Image
              alt={title}
              src={imgSrc}
              className="object-cover object-center md:h-36 lg:h-48"
              width={544}
              height={306}
            />
          ))}
        <div className="p-6">
          <h2 className="mb-3 text-2xl leading-8 font-bold tracking-tight">
            {resolvedHref ? (
              <Link href={resolvedHref} aria-label={linkAriaLabel}>
                {title}
              </Link>
            ) : (
              title
            )}
          </h2>
          <p className="prose mb-3 max-w-none text-gray-500 dark:text-gray-400">{description}</p>
          {resolvedHref && (
            <Link
              href={resolvedHref}
              className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 text-base leading-6 font-medium"
              aria-label={linkAriaLabel}
            >
              {dict.projects.learnMore}
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default Card
