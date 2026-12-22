import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { slug } from 'github-slugger'
import { allBlogs } from 'contentlayer/generated'
import { defaultLocale, isValidLocale, localePath } from 'i18n/config'
import { getDictionarySync, getLocalizedSiteMetadata } from 'i18n/get-dictionary'
import { getPostsByLocale, getTagCountsByLocale } from '@/lib/content/locale-posts'
import { normalizeTagParam, tagToRouteParam } from '@/lib/content/tag-routes.mjs'
import ListLayout from '@/layouts/ListLayoutWithTags'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'

const POSTS_PER_PAGE = 5

export async function generateMetadata(props: {
  params: Promise<{ locale: string; tag: string; page: string }>
}): Promise<Metadata> {
  const params = await props.params
  if (!isValidLocale(params.locale)) {
    notFound()
  }

  const locale = params.locale
  const dict = getDictionarySync(locale)
  const localizedMeta = getLocalizedSiteMetadata(locale)
  const tag = normalizeTagParam(params.tag)
  const pageNumber = parseInt(params.page, 10)
  const zhTagPages = Math.ceil((getTagCountsByLocale(tagData, 'zh')[tag] ?? 0) / POSTS_PER_PAGE)
  const enTagPages = Math.ceil((getTagCountsByLocale(tagData, 'en')[tag] ?? 0) / POSTS_PER_PAGE)
  const hasBothTagPageLocales =
    !Number.isNaN(pageNumber) &&
    pageNumber >= 1 &&
    pageNumber <= zhTagPages &&
    pageNumber <= enTagPages
  const title = Number.isNaN(pageNumber)
    ? tag
    : locale === 'en'
      ? `${tag} - Page ${pageNumber}`
      : `${tag} - 第 ${pageNumber} 页`

  return genPageMetadata({
    title,
    description: dict.site.tagPageDescriptionTemplate
      .replace('{siteTitle}', localizedMeta.title)
      .replace('{tag}', tag),
    locale,
    pathname: Number.isNaN(pageNumber) ? `/tags/${tag}` : `/tags/${tag}/page/${pageNumber}`,
    includeLanguageAlternates: hasBothTagPageLocales,
  })
}

export const generateStaticParams = async ({ params }: { params: { locale: string } }) => {
  const locale = isValidLocale(params.locale) ? params.locale : defaultLocale
  const tagCounts = getTagCountsByLocale(tagData, locale)
  return Object.keys(tagCounts).flatMap((tag) => {
    const postCount = tagCounts[tag]
    const totalPages = Math.max(1, Math.ceil(postCount / POSTS_PER_PAGE))
    return Array.from({ length: totalPages }, (_, i) => ({
      tag: tagToRouteParam(tag),
      page: (i + 1).toString(),
    }))
  })
}

export default async function TagPage(props: {
  params: Promise<{ locale: string; tag: string; page: string }>
}) {
  const params = await props.params
  if (!isValidLocale(params.locale)) {
    notFound()
  }

  const locale = params.locale
  const tag = normalizeTagParam(params.tag)
  const pageNumber = parseInt(params.page, 10)
  const filteredPosts = getPostsByLocale(allBlogs, locale).filter(
    (post) => post.tags && post.tags.map((t) => slug(t)).includes(tag)
  )
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)

  // Return 404 for invalid page numbers or empty pages
  if (pageNumber <= 0 || pageNumber > totalPages || Number.isNaN(pageNumber)) {
    return notFound()
  }

  const title = tag ? tag[0].toUpperCase() + tag.split(' ').join('-').slice(1) : ''
  const displayPosts = filteredPosts.slice(
    POSTS_PER_PAGE * (pageNumber - 1),
    POSTS_PER_PAGE * pageNumber
  )
  const pagination = {
    currentPage: pageNumber,
    totalPages,
    basePath: `tags/${tagToRouteParam(tag)}`,
  }

  return (
    <ListLayout
      posts={displayPosts}
      currentPath={localePath(`/tags/${tag}/page/${pageNumber}`, locale)}
      currentTag={tag}
      pagination={pagination}
      title={title}
      locale={locale}
    />
  )
}
