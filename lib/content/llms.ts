import { coreContent, sortPosts } from './core.mjs'
import type { Locale } from '../../i18n/config'
import type { LocalizedBlogLike } from './locale-posts'

const DEFAULT_RECENT_FROM_YEAR = 2026

export interface LlmsSiteInput {
  headerTitle: string
  title: string
  description: string
  siteUrl: string
  authorName: string
  authorTitle: string
  focusAreas: readonly string[]
}

export interface BuildLlmsTxtOptions {
  locale: Locale
  site: LlmsSiteInput
  posts: readonly LocalizedBlogLike[]
  recentFromYear?: number
}

function normalizeInlineText(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

function escapeMarkdownLinkText(text: string): string {
  return normalizeInlineText(text).replace(/[[\]]/g, '\\$&')
}

function getPostLocale(post: LocalizedBlogLike): Locale {
  if (post.locale === 'en' || post.locale === 'zh') {
    return post.locale
  }
  const sourceFilePath = post._raw?.sourceFilePath ?? ''
  const sourceFileName = post._raw?.sourceFileName ?? ''
  if (
    sourceFilePath.startsWith('blog/en/') ||
    sourceFileName.endsWith('.en.mdx') ||
    post.lang === 'en'
  ) {
    return 'en'
  }
  return 'zh'
}

function localizedRoutePath(pathname: string, locale: Locale): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`
  if (locale === 'zh') {
    return clean
  }
  return clean === '/' ? '/en' : `/en${clean}`
}

export function formatMarkdownUrl(siteUrl: string, pathname: string): string {
  const base = siteUrl.replace(/\/+$/, '')
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`
  const encodedPath = normalizedPath
    .split('/')
    .map((segment) =>
      segment ? encodeURIComponent(segment).replace(/\(/g, '%28').replace(/\)/g, '%29') : ''
    )
    .join('/')

  return `${base}${encodedPath}`
}

function formatDateYmd(dateValue: string): string {
  const parsed = new Date(dateValue)
  if (Number.isNaN(parsed.getTime())) {
    return dateValue.slice(0, 10)
  }
  return parsed.toISOString().slice(0, 10)
}

function getPostYear(dateValue: string): number {
  const parsed = new Date(dateValue)
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.getUTCFullYear()
  }
  const match = /^(\d{4})/.exec(dateValue)
  return match ? Number(match[1]) : 0
}

function formatPostBullet(
  post: Pick<LocalizedBlogLike, 'slug' | 'title' | 'summary' | 'date'>,
  locale: Locale,
  siteUrl: string
): string {
  const title = escapeMarkdownLinkText(post.title || post.slug)
  const url = formatMarkdownUrl(siteUrl, localizedRoutePath(`/blog/${post.slug}`, locale))
  const date = formatDateYmd(post.date)
  const summary = post.summary ? normalizeInlineText(post.summary) : ''

  if (summary) {
    return `- [${title}](${url}): (${date}) ${summary}`
  }

  return `- [${title}](${url}): (${date})`
}

export function buildLlmsTxt({
  locale,
  site,
  posts,
  recentFromYear = DEFAULT_RECENT_FROM_YEAR,
}: BuildLlmsTxtOptions): string {
  const isEn = locale === 'en'
  const publishedPosts = sortPosts(
    posts.filter((post) => post.draft !== true && getPostLocale(post) === locale)
  ).map((post) => coreContent(post) as LocalizedBlogLike)

  const recentPosts = publishedPosts.filter((post) => getPostYear(post.date) >= recentFromYear)
  const archivePosts = publishedPosts.filter((post) => getPostYear(post.date) < recentFromYear)

  const homeUrl = formatMarkdownUrl(site.siteUrl, localizedRoutePath('/', locale))
  const blogUrl = formatMarkdownUrl(site.siteUrl, localizedRoutePath('/blog', locale))
  const tagsUrl = formatMarkdownUrl(site.siteUrl, localizedRoutePath('/tags', locale))
  const aboutUrl = formatMarkdownUrl(site.siteUrl, localizedRoutePath('/about', locale))
  const designUrl = formatMarkdownUrl(site.siteUrl, localizedRoutePath('/design', locale))
  const projectsUrl = formatMarkdownUrl(site.siteUrl, localizedRoutePath('/projects', locale))
  const feedUrl = formatMarkdownUrl(site.siteUrl, isEn ? '/en/feed.xml' : '/feed.xml')
  const sitemapUrl = formatMarkdownUrl(site.siteUrl, '/sitemap.xml')
  const counterpartLlmsUrl = formatMarkdownUrl(site.siteUrl, isEn ? '/llms.txt' : '/en/llms.txt')

  const lines: string[] = []

  lines.push(`# ${site.headerTitle} (${site.title})`)
  lines.push('')
  lines.push(`> ${normalizeInlineText(site.description)}`)
  lines.push('')

  if (isEn) {
    lines.push(
      `Personal technical lab blog by ${site.authorName} (${site.authorTitle}). Focus areas: ${site.focusAreas.join(', ')}. All ${publishedPosts.length} published notes are available in both Chinese (default unprefixed routes) and English (/en routes).`
    )
    lines.push('')
    lines.push(`- Chinese index: [llms.txt](${counterpartLlmsUrl})`)
    lines.push(`- RSS Feed: [en/feed.xml](${feedUrl})`)
    lines.push(`- Sitemap: [sitemap.xml](${sitemapUrl})`)
    lines.push('- License: CC BY-SA 4.0')
    lines.push('')
    lines.push('## Core Pages')
    lines.push(`- [Home](${homeUrl}): Latest technical notes and lab command deck`)
    lines.push(`- [Blog](${blogUrl}): Full archive of ${publishedPosts.length} bilingual posts`)
    lines.push(`- [Tags](${tagsUrl}): Browse articles by technical topic`)
    lines.push(`- [About](${aboutUrl}): Author bio, engineering stack, site history, and music`)
    lines.push(`- [Design System](${designUrl}): Precision Mineral Lab (SPEC 02) design tokens`)
    lines.push(`- [Projects](${projectsUrl}): AI Agent workbench and long-term experiments`)
  } else {
    lines.push(
      `若端（${site.authorName}，${site.authorTitle}）的个人技术实验室博客，关注方向：${site.focusAreas.join('、')}。全站 ${publishedPosts.length} 篇已发布文章均提供中文（默认无前缀路径）与英文（/en 路径）双语版本。`
    )
    lines.push('')
    lines.push(`- English index: [en/llms.txt](${counterpartLlmsUrl})`)
    lines.push(`- RSS Feed: [feed.xml](${feedUrl})`)
    lines.push(`- Sitemap: [sitemap.xml](${sitemapUrl})`)
    lines.push('- License: CC BY-SA 4.0')
    lines.push('')
    lines.push('## Core Pages')
    lines.push(`- [首页](${homeUrl}): 最新实验记录与站点总览`)
    lines.push(`- [文章列表](${blogUrl}): 全部 ${publishedPosts.length} 篇技术文章索引`)
    lines.push(`- [标签索引](${tagsUrl}): 按技术主题分类浏览`)
    lines.push(`- [关于我](${aboutUrl}): 个人简介、技术栈、建站历程与吉他录音`)
    lines.push(`- [设计体系](${designUrl}): Precision Mineral Lab (SPEC 02) 视觉规范`)
    lines.push(`- [项目](${projectsUrl}): AI Agent 实验台与长期工程项目`)
  }

  if (recentPosts.length > 0) {
    lines.push('')
    lines.push(
      isEn
        ? `## Featured & Recent Notes (${recentFromYear}+)`
        : `## Featured & Recent Notes (${recentFromYear}+ 核心长文)`
    )
    for (const post of recentPosts) {
      lines.push(formatPostBullet(post, locale, site.siteUrl))
    }
  }

  if (archivePosts.length > 0) {
    lines.push('')
    lines.push('## Optional')
    for (const post of archivePosts) {
      lines.push(formatPostBullet(post, locale, site.siteUrl))
    }
  }

  lines.push('')
  return lines.join('\n')
}
