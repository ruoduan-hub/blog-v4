import Link from 'next/link'
import { slug } from 'github-slugger'
import { defaultLocale, localePath, type Locale } from 'i18n/config'

interface Props {
  text: string
  locale?: Locale
}

const Tag = ({ text, locale = defaultLocale }: Props) => {
  return (
    <Link
      href={localePath(`/tags/${slug(text)}`, locale)}
      className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex items-center rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-2 py-0.5 font-mono text-[11px] font-medium tracking-tight text-gray-700 transition-colors dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-300"
    >
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
