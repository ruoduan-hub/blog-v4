import { notFound } from 'next/navigation'
import { allBlogs } from 'contentlayer/generated'
import { isValidLocale } from 'i18n/config'
import { getPostsByLocale, getTagCountsByLocale } from '@/lib/content/locale-posts'
import tagData from 'app/tag-data.json'
import Main from './Main'

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params
  if (!isValidLocale(rawLocale)) {
    notFound()
  }

  const locale = rawLocale
  const posts = getPostsByLocale(allBlogs, locale)
  const tagCount = Object.keys(getTagCountsByLocale(tagData, locale)).length

  return <Main posts={posts} tagCount={tagCount} locale={locale} />
}
