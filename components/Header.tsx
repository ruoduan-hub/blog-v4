import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import { Logo } from '@/components/Logo'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

const Header = () => {
  let headerClass =
    'flex h-16 w-full items-center justify-between border-b border-gray-200/80 bg-white/95 md:h-20 dark:border-gray-800/80 dark:bg-gray-950/95'
  if (siteMetadata.stickyNav) {
    headerClass += ' sticky top-0 z-40 backdrop-blur-sm'
  }

  return (
    <header className={headerClass}>
      <Link
        href="/"
        aria-label={
          typeof siteMetadata.headerTitle === 'string'
            ? siteMetadata.headerTitle
            : siteMetadata.title
        }
        className="group flex items-center gap-2.5 text-gray-950 transition-colors dark:text-gray-50"
      >
        <Logo className="h-8 w-8 shrink-0" />
        {typeof siteMetadata.headerTitle === 'string' ? (
          <span className="hidden text-lg leading-none font-semibold tracking-tight sm:inline-block">
            {siteMetadata.headerTitle}
          </span>
        ) : (
          siteMetadata.headerTitle
        )}
      </Link>

      <div className="flex items-center gap-2 sm:gap-5">
        <nav aria-label="主导航" className="hidden items-center gap-6 sm:flex">
          {headerNavLinks
            .filter((link) => link.href !== '/')
            .map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="hover:text-primary-600 dark:hover:text-primary-400 text-sm font-medium text-gray-700 transition-colors dark:text-gray-300"
              >
                {link.title}
              </Link>
            ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <SearchButton />
          <ThemeSwitch />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

export default Header
