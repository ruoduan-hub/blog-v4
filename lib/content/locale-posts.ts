import { slug as githubSlug } from 'github-slugger'
import { coreContent, sortPosts } from './core.mjs'
import type { CoreContent } from './types'

export type ContentLocale = 'zh' | 'en'

export interface RawDocumentMetadata {
  sourceFilePath?: string
  sourceFileName?: string
  flattenedPath?: string
}

export interface LocalizedBlogLike {
  slug: string
  date: string
  title?: string
  summary?: string
  tags?: string[]
  draft?: boolean
  locale?: string
  lang?: string
  path?: string
  urlPath?: string
  _raw?: RawDocumentMetadata
  body?: unknown
  _id?: string
}

export interface LocalizedAuthorLike {
  slug: string
  name?: string
  locale?: string
  lang?: string
  _raw?: RawDocumentMetadata
  body?: unknown
  _id?: string
}

export type LocalizedTagData = Record<ContentLocale, Record<string, number>>

export interface ResolvedPostResult<T extends LocalizedBlogLike> {
  post: T
  isFallback: boolean
  hasCounterpart: boolean
}

export interface SearchDocument {
  path: string
  slug: string
  title: string
  summary: string
  date: string
  tags: string[]
  locale: ContentLocale
  isFallback?: boolean
}

export interface ContentFilterOptions {
  includeDrafts?: boolean
}

export interface SearchBuildOptions extends ContentFilterOptions {
  includeFallback?: boolean
}

function shouldIncludeDrafts(options?: ContentFilterOptions): boolean {
  if (typeof options?.includeDrafts === 'boolean') {
    return options.includeDrafts
  }
  return process.env.NODE_ENV !== 'production'
}

function filterPublishable<T extends { draft?: boolean }>(
  posts: readonly T[],
  options?: ContentFilterOptions
): T[] {
  if (shouldIncludeDrafts(options)) {
    return [...posts]
  }
  return posts.filter((post) => post.draft !== true)
}

export function resolveBlogLocale(doc: {
  _raw?: RawDocumentMetadata
  lang?: string
  locale?: string
}): ContentLocale {
  if (doc.locale === 'en' || doc.locale === 'zh') {
    return doc.locale
  }

  const sourceFilePath = doc._raw?.sourceFilePath ?? ''
  const sourceFileName = doc._raw?.sourceFileName ?? ''

  if (
    sourceFilePath.startsWith('blog/en/') ||
    sourceFileName.endsWith('.en.mdx') ||
    doc.lang === 'en'
  ) {
    return 'en'
  }

  return 'zh'
}

export function resolveBlogSlug(flattenedPath: string): string {
  return flattenedPath.replace(/^blog\/(?:(?:zh|en)\/)?/, '').replace(/\.en$/, '')
}

export function resolveBlogPath(flattenedPath: string): string {
  return `blog/${resolveBlogSlug(flattenedPath)}`
}

export function resolveBlogUrlPath(postSlug: string, locale: ContentLocale): string {
  return locale === 'en' ? `en/blog/${postSlug}` : `blog/${postSlug}`
}

export function resolveAuthorLocale(doc: {
  _raw?: RawDocumentMetadata
  lang?: string
  locale?: string
}): ContentLocale {
  if (doc.locale === 'en' || doc.locale === 'zh') {
    return doc.locale
  }

  const sourceFilePath = doc._raw?.sourceFilePath ?? ''
  const sourceFileName = doc._raw?.sourceFileName ?? ''

  if (
    sourceFileName.endsWith('.en.mdx') ||
    sourceFilePath.startsWith('authors/en/') ||
    doc.lang === 'en'
  ) {
    return 'en'
  }

  return 'zh'
}

export function resolveAuthorSlug(flattenedPath: string): string {
  return flattenedPath.replace(/^authors\/(?:(?:zh|en)\/)?/, '').replace(/\.en$/, '')
}

export function getPostsByLocale<T extends LocalizedBlogLike>(
  allBlogs: readonly T[],
  locale: ContentLocale,
  options?: ContentFilterOptions
): CoreContent<T>[] {
  const publishable = filterPublishable(allBlogs, options).filter(
    (post) => resolveBlogLocale(post) === locale
  )
  return sortPosts(publishable).map((post) => coreContent(post) as CoreContent<T>)
}

export function getAllCanonicalPostsForLocale<T extends LocalizedBlogLike>(
  allBlogs: readonly T[],
  locale: ContentLocale,
  options?: ContentFilterOptions
): Array<CoreContent<T> & { isFallback: boolean; hasCounterpart: boolean }> {
  const publishable = filterPublishable(allBlogs, options)
  const slugs = getAllCanonicalSlugs(publishable, { includeDrafts: true })
  const resolved: Array<CoreContent<T> & { isFallback: boolean; hasCounterpart: boolean }> = []

  for (const postSlug of slugs) {
    const match = findPostByLocaleAndSlug(publishable, locale, postSlug, { includeDrafts: true })
    if (!match) continue
    resolved.push({
      ...(coreContent(match.post) as CoreContent<T>),
      isFallback: match.isFallback,
      hasCounterpart: match.hasCounterpart,
    })
  }

  return sortPosts(resolved)
}

export function findPostByLocaleAndSlug<T extends LocalizedBlogLike>(
  allBlogs: readonly T[],
  locale: ContentLocale,
  postSlug: string,
  options?: ContentFilterOptions
): ResolvedPostResult<T> | null {
  const publishable = filterPublishable(allBlogs, options)
  const fallbackLocale: ContentLocale = locale === 'en' ? 'zh' : 'en'

  const exactMatch = publishable.find(
    (post) => post.slug === postSlug && resolveBlogLocale(post) === locale
  )
  const counterpartMatch = publishable.find(
    (post) => post.slug === postSlug && resolveBlogLocale(post) === fallbackLocale
  )

  if (exactMatch) {
    return {
      post: exactMatch,
      isFallback: false,
      hasCounterpart: Boolean(counterpartMatch),
    }
  }

  if (counterpartMatch) {
    return {
      post: counterpartMatch,
      isFallback: true,
      hasCounterpart: false,
    }
  }

  return null
}

export function findAuthorByLocale<T extends LocalizedAuthorLike>(
  allAuthors: readonly T[],
  authorSlug: string,
  locale: ContentLocale
): T | undefined {
  const matchSlugAndLocale = (slugValue: string, targetLocale: ContentLocale) =>
    allAuthors.find(
      (author) => author.slug === slugValue && resolveAuthorLocale(author) === targetLocale
    )

  return (
    matchSlugAndLocale(authorSlug, locale) ??
    matchSlugAndLocale(authorSlug, 'zh') ??
    allAuthors.find((author) => author.slug === authorSlug) ??
    matchSlugAndLocale('default', locale) ??
    matchSlugAndLocale('default', 'zh') ??
    allAuthors.find((author) => author.slug === 'default')
  )
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function getTagCountsByLocale(
  tagData: LocalizedTagData | Record<string, number> | null | undefined,
  locale: ContentLocale
): Record<string, number> {
  if (!isPlainRecord(tagData)) {
    return {}
  }

  const localeBucket = tagData[locale]
  if (isPlainRecord(localeBucket)) {
    return localeBucket as Record<string, number>
  }

  const hasLocalizedBuckets = isPlainRecord(tagData.zh) || isPlainRecord(tagData.en)
  if (hasLocalizedBuckets) {
    return {}
  }

  // Backward compatibility if a caller still passes a legacy flat tag-count map
  if (locale === 'zh') {
    return tagData as Record<string, number>
  }

  return {}
}

export function getAllCanonicalSlugs(
  allBlogs: readonly LocalizedBlogLike[],
  options?: ContentFilterOptions
): string[] {
  const publishable = sortPosts(filterPublishable(allBlogs, options))
  const seen = new Set<string>()
  const slugs: string[] = []

  for (const post of publishable) {
    if (!seen.has(post.slug)) {
      seen.add(post.slug)
      slugs.push(post.slug)
    }
  }

  return slugs
}

export function buildTagCounts(
  allBlogs: readonly LocalizedBlogLike[],
  options?: ContentFilterOptions
): LocalizedTagData {
  const tagCounts: LocalizedTagData = {
    zh: {},
    en: {},
  }

  const publishable = filterPublishable(allBlogs, options)

  for (const post of publishable) {
    if (!post.tags || post.tags.length === 0) continue
    const locale = resolveBlogLocale(post)
    const bucket = tagCounts[locale]

    for (const tag of post.tags) {
      const formattedTag = githubSlug(tag)
      if (!formattedTag) continue
      bucket[formattedTag] = (bucket[formattedTag] ?? 0) + 1
    }
  }

  return tagCounts
}

export function buildSearchDocumentsForLocale(
  allBlogs: readonly LocalizedBlogLike[],
  locale: ContentLocale,
  options?: SearchBuildOptions
): SearchDocument[] {
  const includeFallback = options?.includeFallback ?? locale === 'en'

  if (!includeFallback) {
    return getPostsByLocale(allBlogs, locale, options).map((post) => ({
      path: resolveBlogUrlPath(post.slug, locale),
      slug: post.slug,
      title: post.title ?? '',
      summary: post.summary || '',
      date: post.date,
      tags: post.tags || [],
      locale,
    }))
  }

  return getAllCanonicalPostsForLocale(allBlogs, locale, options).map((post) => {
    const doc: SearchDocument = {
      path: resolveBlogUrlPath(post.slug, locale),
      slug: post.slug,
      title: post.title ?? '',
      summary: post.summary || '',
      date: post.date,
      tags: post.tags || [],
      locale: resolveBlogLocale(post),
    }

    if (post.isFallback) {
      doc.isFallback = true
    }

    return doc
  })
}
