import { slug } from 'github-slugger'
import { allCoreContent, sortPosts } from '@/lib/content/core.mjs'
import { normalizeTagParam, tagToRouteParam } from '@/lib/content/tag-routes.mjs'
import siteMetadata from '@/data/siteMetadata'
import ListLayout from '@/layouts/ListLayoutWithTags'
import { allBlogs } from 'contentlayer/generated'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

const POSTS_PER_PAGE = 5

export async function generateMetadata(props: {
  params: Promise<{ tag: string }>
}): Promise<Metadata> {
  const params = await props.params
  const tag = normalizeTagParam(params.tag)
  return genPageMetadata({
    title: tag,
    description: `${siteMetadata.title} 关于 ${tag} 的技术文章`,
    alternates: {
      canonical: './',
      types: {
        'application/rss+xml': `${siteMetadata.siteUrl}/tags/${tag}/feed.xml`,
      },
    },
  })
}

export const generateStaticParams = async () => {
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  return tagKeys.map((tag) => ({
    tag: tagToRouteParam(tag),
  }))
}

export default async function TagPage(props: { params: Promise<{ tag: string }> }) {
  const params = await props.params
  const tag = normalizeTagParam(params.tag)
  const filteredPosts = allCoreContent(
    sortPosts(allBlogs.filter((post) => post.tags && post.tags.map((t) => slug(t)).includes(tag)))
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
      currentPath={`/tags/${tag}`}
      currentTag={tag}
      pagination={pagination}
      title={title}
    />
  )
}
