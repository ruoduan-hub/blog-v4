import Link from 'next/link'
import { slug } from 'github-slugger'

interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="hover:border-primary-600 hover:text-primary-700 dark:hover:border-primary-400 dark:hover:text-primary-400 inline-flex items-center rounded-none border border-[#C5C6C0] bg-[#FDFDFC] px-2 py-0.5 font-mono text-[11px] font-medium tracking-tight text-gray-700 transition-colors dark:border-[#343842] dark:bg-[#16181C] dark:text-gray-300"
    >
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
