import Link from 'next/link'
import { slug } from 'github-slugger'

interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="text-primary-700 hover:bg-primary-50 hover:border-primary-200 dark:text-primary-400 dark:hover:bg-primary-950/60 dark:hover:border-primary-800 inline-flex items-center rounded-full border border-gray-200 bg-gray-50/70 px-2.5 py-0.5 font-mono text-xs font-medium transition-colors dark:border-gray-800 dark:bg-gray-900/70"
    >
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
