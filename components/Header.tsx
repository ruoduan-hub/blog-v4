import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import { Logo } from '@/components/Logo'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

const Header = () => {
  let headerClass =
    'flex h-16 w-full items-center justify-between border-b border-[#DFDFDA] bg-[#F6F6F4]/95 dark:border-[#23262D] dark:bg-[#0F1012]/95'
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
        <Logo className="size-7 shrink-0 transition-transform duration-150 group-hover:scale-[1.03]" />
        {typeof siteMetadata.headerTitle === 'string' ? (
          <span className="hidden font-mono text-sm leading-none font-semibold tracking-[0.14em] uppercase sm:inline-block">
            {siteMetadata.headerTitle}
          </span>
        ) : (
          siteMetadata.headerTitle
        )}
      </Link>

      <div className="flex items-center gap-3 sm:gap-5">
        <nav aria-label="主导航" className="hidden items-center gap-6 sm:flex">
          {headerNavLinks
            .filter((link) => link.href !== '/')
            .map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="hover:text-primary-700 dark:hover:text-primary-400 relative py-1 text-sm font-medium text-gray-700 transition-colors dark:text-gray-300"
              >
                {link.title}
              </Link>
            ))}
        </nav>

        <span
          aria-hidden="true"
          className="hidden h-4 w-px bg-[#DFDFDA] sm:block dark:bg-[#23262D]"
        />

        <div className="flex items-center gap-1.5">
          <SearchButton />
          <ThemeSwitch />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

export default Header
