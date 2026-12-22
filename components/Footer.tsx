import siteMetadata from '@/data/siteMetadata'
import { Logo } from '@/components/Logo'
import SocialIcon from '@/components/social-icons'
import { defaultLocale, getFeedPath, type Locale } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'

const CURRENT_YEAR = new Date().getFullYear()

type FooterProps = {
  locale?: Locale
}

export default function Footer({ locale = defaultLocale }: FooterProps) {
  const dict = getDictionarySync(locale)
  const feedUrl = `${siteMetadata.siteUrl}${getFeedPath(locale)}`

  return (
    <footer className="mt-16 border-t border-[#DFDFDA] py-8 dark:border-[#23262D]">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-gray-600 sm:justify-start dark:text-gray-400">
          <span className="inline-flex items-center gap-2 font-mono font-medium text-gray-950 tabular-nums dark:text-gray-50">
            <Logo className="size-4 shrink-0" />
            {`© ${CURRENT_YEAR}`}
          </span>
          <span className="font-mono tracking-wider uppercase">{siteMetadata.author}</span>
          <span aria-hidden="true" className="font-mono text-[#C5C6C0] dark:text-[#343842]">
            /
          </span>
          <a
            href="https://beian.miit.gov.cn"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-700 dark:hover:text-primary-400 font-mono tabular-nums transition-colors"
          >
            {dict.footer.icpLabel}
          </a>
          <span aria-hidden="true" className="font-mono text-[#C5C6C0] dark:text-[#343842]">
            /
          </span>
          <a
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-700 dark:hover:text-primary-400 font-mono transition-colors"
          >
            {dict.footer.licenseLabel}
          </a>
        </div>

        <div className="flex items-center gap-4">
          <SocialIcon
            kind="mail"
            href={`mailto:${siteMetadata.email}`}
            size={5}
            label={dict.footer.mailLabel}
          />
          <SocialIcon
            kind="github"
            href={siteMetadata.github}
            size={5}
            label={dict.footer.githubLabel}
          />
          <SocialIcon kind="rss" href={feedUrl} size={5} label={dict.footer.rssLabel} />
        </div>
      </div>
    </footer>
  )
}
