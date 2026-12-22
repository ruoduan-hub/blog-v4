import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { allBlogs } from 'contentlayer/generated'
import { isValidLocale, localePath } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'
import { getPostsByLocale } from '@/lib/content/locale-posts'
import { genPageMetadata } from 'app/seo'
import ListLayout from '@/layouts/ListLayoutWithTags'

const POSTS_PER_PAGE = 5

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: rawLocale } = await params
  if (!isValidLocale(rawLocale)) {
    notFound()
  }

  const locale = rawLocale
  const dict = getDictionarySync(locale)

  return genPageMetadata({
    title: dict.blog.title,
    description: dict.site.blogDescription,
    locale,
    pathname: '/blog',
  })
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params
  if (!isValidLocale(rawLocale)) {
    notFound()
  }

  const locale = rawLocale
  const dict = getDictionarySync(locale)
  const posts = getPostsByLocale(allBlogs, locale)
  const pageNumber = 1
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE)
  const displayPosts = posts.slice(0, POSTS_PER_PAGE * pageNumber)
  const pagination = {
    currentPage: pageNumber,
    totalPages,
    basePath: 'blog',
  }

  return (
    <ListLayout
      posts={displayPosts}
      currentPath={localePath('/blog', locale)}
      pagination={pagination}
      title={dict.blog.title}
      locale={locale}
    />
  )
}
