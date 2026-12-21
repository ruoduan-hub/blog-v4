import { sortPosts, allCoreContent } from '@/lib/content/core.mjs'
import { allBlogs } from 'contentlayer/generated'
import tagData from 'app/tag-data.json'
import Main from './Main'

export default async function Page() {
  const sortedPosts = sortPosts(allBlogs)
  const posts = allCoreContent(sortedPosts)
  const tagCount = Object.keys(tagData as Record<string, number>).length
  return <Main posts={posts} tagCount={tagCount} />
}
