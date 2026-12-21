import siteMetadata from '@/data/siteMetadata'
import { Logo } from '@/components/Logo'
import SocialIcon from '@/components/social-icons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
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
            滇ICP备19003866号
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
