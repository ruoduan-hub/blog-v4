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
  params: Promise<{ locale: string; tag: string }>
}): Promise<Metadata> {
  const params = await props.params
  if (!isValidLocale(params.locale)) {
    notFound()
  }

  const locale = params.locale
  const dict = getDictionarySync(locale)
  const localizedMeta = getLocalizedSiteMetadata(locale)
  const tag = normalizeTagParam(params.tag)
  const tagFeedUrl = `${localizedMeta.siteUrl}${localePath(`/tags/${tag}/feed.xml`, locale)}`
  const zhTagCounts = getTagCountsByLocale(tagData, 'zh')
  const enTagCounts = getTagCountsByLocale(tagData, 'en')
  const hasBothTagLocales = tag in zhTagCounts && tag in enTagCounts

  return genPageMetadata({
    title: tag,
    description: dict.site.tagPageDescriptionTemplate
      .replace('{siteTitle}', localizedMeta.title)
      .replace('{tag}', tag),
    locale,
    pathname: `/tags/${tag}`,
    includeLanguageAlternates: hasBothTagLocales,
    alternates: {
      canonical: `${localizedMeta.siteUrl}${localePath(`/tags/${tag}`, locale)}`,
      types: {
        'application/rss+xml': tagFeedUrl,
      },
    },
  })
}

export const generateStaticParams = async ({ params }: { params: { locale: string } }) => {
  const locale = isValidLocale(params.locale) ? params.locale : defaultLocale
  const tagCounts = getTagCountsByLocale(tagData, locale)
  const tagKeys = Object.keys(tagCounts)
  return tagKeys.map((tag) => ({
    tag: tagToRouteParam(tag),
  }))
}

export default async function TagPage(props: { params: Promise<{ locale: string; tag: string }> }) {
  const params = await props.params
  if (!isValidLocale(params.locale)) {
    notFound()
  }

  const locale = params.locale
  const tag = normalizeTagParam(params.tag)
  const filteredPosts = getPostsByLocale(allBlogs, locale).filter(
    (post) => post.tags && post.tags.map((t) => slug(t)).includes(tag)
  )

  if (filteredPosts.length === 0) {
    return notFound()
  }

  const title = tag ? tag[0].toUpperCase() + tag.split(' ').join('-').slice(1) : ''
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  const displayPosts = filteredPosts.slice(0, POSTS_PER_PAGE)
  const pagination = {
    currentPage: 1,
    totalPages,
    basePath: `tags/${tagToRouteParam(tag)}`,
  }

  return (
    <ListLayout
      posts={displayPosts}
      currentPath={localePath(`/tags/${tag}`, locale)}
      currentTag={tag}
      pagination={pagination}
      title={title}
      locale={locale}
    />
  )
}
