import siteMetadata from '@/data/siteMetadata'
import SocialIcon from '@/components/social-icons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 py-8 dark:border-gray-800">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-gray-600 sm:justify-start dark:text-gray-400">
          <span className="font-mono tabular-nums">{`© ${CURRENT_YEAR}`}</span>
          <span>{siteMetadata.author}</span>
          <span aria-hidden="true" className="text-gray-300 dark:text-gray-700">
            ·
          </span>
          <a
            href="https://beian.miit.gov.cn"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-600 dark:hover:text-primary-400 font-mono tabular-nums transition-colors"
          >
            滇ICP备19003866号
          </a>
          <span aria-hidden="true" className="text-gray-300 dark:text-gray-700">
            ·
          </span>
          <a
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-600 dark:hover:text-primary-400 font-mono transition-colors"
          >
            CC BY-SA 4.0
          </a>
        </div>

        <div className="flex items-center gap-4">
          <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size={5} />
          <SocialIcon kind="github" href={siteMetadata.github} size={5} />
          <SocialIcon kind="rss" href={`${siteMetadata.siteUrl}/feed.xml`} size={5} />
        </div>
      </div>
    </footer>
  )
}
