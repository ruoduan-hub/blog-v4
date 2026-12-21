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
  params: Promise<{ tag: string; page: string }>
}): Promise<Metadata> {
  const params = await props.params
  const tag = normalizeTagParam(params.tag)
  const pageNumber = parseInt(params.page, 10)
  return genPageMetadata({
    title: Number.isNaN(pageNumber) ? tag : `${tag} - 第 ${pageNumber} 页`,
    description: `${siteMetadata.title} 关于 ${tag} 的技术文章`,
  })
}

export const generateStaticParams = async () => {
  const tagCounts = tagData as Record<string, number>
  return Object.keys(tagCounts).flatMap((tag) => {
    const postCount = tagCounts[tag]
    const totalPages = Math.max(1, Math.ceil(postCount / POSTS_PER_PAGE))
    return Array.from({ length: totalPages }, (_, i) => ({
      tag: tagToRouteParam(tag),
      page: (i + 1).toString(),
    }))
  })
}

export default async function TagPage(props: { params: Promise<{ tag: string; page: string }> }) {
  const params = await props.params
  const tag = normalizeTagParam(params.tag)
  const pageNumber = parseInt(params.page, 10)
  const filteredPosts = allCoreContent(
    sortPosts(allBlogs.filter((post) => post.tags && post.tags.map((t) => slug(t)).includes(tag)))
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
      currentPath={`/tags/${tag}/page/${pageNumber}`}
      currentTag={tag}
      pagination={pagination}
      title={title}
    />
  )
}
