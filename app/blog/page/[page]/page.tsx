import ListLayout from '@/layouts/ListLayoutWithTags'
import { allCoreContent, sortPosts } from '@/lib/content/core.mjs'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

const POSTS_PER_PAGE = 5

export async function generateMetadata(props: {
  params: Promise<{ page: string }>
}): Promise<Metadata> {
  const params = await props.params
  const pageNumber = parseInt(params.page, 10)
  return genPageMetadata({
    title: Number.isNaN(pageNumber) ? '文章' : `文章 - 第 ${pageNumber} 页`,
    description:
      'Chad 的技术实验笔记，聚焦 AI Agent 开发、LLM 工程化、Python、TypeScript 与系统实践。',
  })
}

export const generateStaticParams = async () => {
  const posts = allCoreContent(allBlogs)
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))
  return Array.from({ length: totalPages }, (_, i) => ({ page: (i + 1).toString() }))
}

export default async function Page(props: { params: Promise<{ page: string }> }) {
  const params = await props.params
  const posts = allCoreContent(sortPosts([...allBlogs]))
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
      currentPath={`/blog/page/${pageNumber}`}
      pagination={pagination}
      title="文章"
    />
  )
}
