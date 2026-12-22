import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { allBlogs } from 'contentlayer/generated'
import { defaultLocale, isValidLocale, localePath } from 'i18n/config'
import { getDictionarySync } from 'i18n/get-dictionary'
import { getPostsByLocale } from '@/lib/content/locale-posts'
import ListLayout from '@/layouts/ListLayoutWithTags'
import { genPageMetadata } from 'app/seo'

const POSTS_PER_PAGE = 5

export async function generateMetadata(props: {
  params: Promise<{ locale: string; page: string }>
}): Promise<Metadata> {
  const params = await props.params
  if (!isValidLocale(params.locale)) {
    notFound()
  }

  const locale = params.locale
  const dict = getDictionarySync(locale)
  const pageNumber = parseInt(params.page, 10)
  const zhTotalPages = Math.ceil(getPostsByLocale(allBlogs, 'zh').length / POSTS_PER_PAGE)
  const enTotalPages = Math.ceil(getPostsByLocale(allBlogs, 'en').length / POSTS_PER_PAGE)
  const hasBothPageLocales =
    !Number.isNaN(pageNumber) &&
    pageNumber >= 1 &&
    pageNumber <= zhTotalPages &&
    pageNumber <= enTotalPages
  const title = Number.isNaN(pageNumber)
    ? dict.blog.title
    : dict.site.blogPageTitleTemplate.replace('{page}', String(pageNumber))

  return genPageMetadata({
    title,
    description: dict.site.blogDescription,
    locale,
    pathname: Number.isNaN(pageNumber) ? '/blog' : `/blog/page/${pageNumber}`,
    includeLanguageAlternates: hasBothPageLocales,
  })
}

export const generateStaticParams = async ({ params }: { params: { locale: string } }) => {
  const locale = isValidLocale(params.locale) ? params.locale : defaultLocale
  const posts = getPostsByLocale(allBlogs, locale)
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))
  return Array.from({ length: totalPages }, (_, i) => ({ page: (i + 1).toString() }))
}

export default async function Page(props: { params: Promise<{ locale: string; page: string }> }) {
  const params = await props.params
  if (!isValidLocale(params.locale)) {
    notFound()
  }

  const locale = params.locale
  const dict = getDictionarySync(locale)
  const posts = getPostsByLocale(allBlogs, locale)
  const pageNumber = parseInt(params.page, 10)
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE)

  // Return 404 for invalid page numbers or empty pages
  if (pageNumber <= 0 || pageNumber > totalPages || Number.isNaN(pageNumber)) {
    return notFound()
  }

  const displayPosts = posts.slice(POSTS_PER_PAGE * (pageNumber - 1), POSTS_PER_PAGE * pageNumber)
  const pagination = {
    currentPage: pageNumber,
    totalPages,
    basePath: 'blog',
  }

  return (
    <ListLayout
      posts={displayPosts}
      currentPath={localePath(`/blog/page/${pageNumber}`, locale)}
      pagination={pagination}
      title={dict.blog.title}
      locale={locale}
    />
  )
}
