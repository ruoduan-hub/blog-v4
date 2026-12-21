import { allCoreContent, sortPosts } from '@/lib/content/core.mjs'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import ListLayout from '@/layouts/ListLayoutWithTags'

const POSTS_PER_PAGE = 5

export const metadata = genPageMetadata({
  title: '文章',
  description:
    'Chad 的技术实验笔记，聚焦 AI Agent 开发、LLM 工程化、Python、TypeScript 与系统实践。',
})

export default async function BlogPage() {
  const posts = allCoreContent(sortPosts([...allBlogs]))
  const pageNumber = 1
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE)
  const displayPosts = posts.slice(0, POSTS_PER_PAGE * pageNumber)
  const pagination = {
    currentPage: pageNumber,
    totalPages,
    basePath: 'blog',
  }

  return (
    <ListLayout posts={displayPosts} currentPath="/blog" pagination={pagination} title="文章" />
  )
}
