import { writeFileSync, mkdirSync } from 'fs'
import path from 'path'
import { slug } from 'github-slugger'
import { escape } from '../lib/content/html-escape.mjs'
import siteMetadata from '../data/siteMetadata.js'
import tagData from '../app/tag-data.json' with { type: 'json' }
import { allBlogs } from '../.contentlayer/generated/index.mjs'
import { sortPosts } from '../lib/content/core.mjs'

const outputFolder = process.env.EXPORT ? 'out' : 'public'

const EN_FALLBACK_DESCRIPTION =
  "Chad's personal tech lab focusing on AI Agent architecture, tool use, multi-agent orchestration, evaluation, and engineering practice."

function getPostLocale(post) {
  return post.locale === 'en' ? 'en' : 'zh'
}

function getTagBucket(data, locale) {
  if (!data || typeof data !== 'object') return {}
  if (data[locale] && typeof data[locale] === 'object') {
    return data[locale]
  }
  if (locale === 'zh' && !data.zh && !data.en) {
    return data
  }
  return {}
}

function getLocaleFeedConfig(config, locale) {
  const localized = config.localized?.[locale]

  if (locale === 'en') {
    return {
      blogBasePath: 'en/blog',
      tagsBasePath: 'en/tags',
      feedOutputDir: path.join(outputFolder, 'en'),
      feedUrlPrefix: 'en/',
      title: localized?.title || config.title,
      language: localized?.language || 'en',
      description: localized?.description || config.descriptionEn || EN_FALLBACK_DESCRIPTION,
    }
  }

  return {
    blogBasePath: 'blog',
    tagsBasePath: 'tags',
    feedOutputDir: outputFolder,
    feedUrlPrefix: '',
    title: localized?.title || config.title,
    language: config.language,
    description: localized?.description || config.description,
  }
}

const generateRssItem = (config, post, blogBasePath) => `
  <item>
    <guid>${config.siteUrl}/${blogBasePath}/${post.slug}</guid>
    <title>${escape(post.title)}</title>
    <link>${config.siteUrl}/${blogBasePath}/${post.slug}</link>
    ${post.summary ? `<description>${escape(post.summary)}</description>` : ''}
    <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    <author>${config.email} (${config.author})</author>
    ${post.tags ? post.tags.map((t) => `<category>${escape(t)}</category>`).join('') : ''}
  </item>
`

const generateRss = (config, posts, page = 'feed.xml', localeConfig) => `
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
      <title>${escape(localeConfig.title)}</title>
      <link>${config.siteUrl}/${localeConfig.blogBasePath}</link>
      <description>${escape(localeConfig.description)}</description>
      <language>${localeConfig.language}</language>
      <managingEditor>${config.email} (${config.author})</managingEditor>
      <webMaster>${config.email} (${config.author})</webMaster>
      <lastBuildDate>${new Date(posts[0].date).toUTCString()}</lastBuildDate>
      <atom:link href="${config.siteUrl}/${page}" rel="self" type="application/rss+xml"/>
      ${posts.map((post) => generateRssItem(config, post, localeConfig.blogBasePath)).join('')}
    </channel>
  </rss>
`

async function generateLocaleRSS(config, posts, localeTags, locale, page = 'feed.xml') {
  const publishPosts = sortPosts(
    posts.filter((post) => getPostLocale(post) === locale && post.draft !== true)
  )

  if (publishPosts.length === 0) {
    return
  }

  const localeConfig = getLocaleFeedConfig(config, locale)

  mkdirSync(localeConfig.feedOutputDir, { recursive: true })
  const mainFeedPage = `${localeConfig.feedUrlPrefix}${page}`
  const rss = generateRss(config, publishPosts, mainFeedPage, localeConfig)
  writeFileSync(path.join(localeConfig.feedOutputDir, page), rss)

  for (const tag of Object.keys(localeTags)) {
    const filteredPosts = publishPosts.filter(
      (post) => post.tags && post.tags.map((t) => slug(t)).includes(tag)
    )
    if (filteredPosts.length === 0) continue

    const tagFeedPage = `${localeConfig.tagsBasePath}/${tag}/${page}`
    const tagRss = generateRss(config, filteredPosts, tagFeedPage, localeConfig)
    const rssPath = path.join(outputFolder, localeConfig.tagsBasePath, tag)
    mkdirSync(rssPath, { recursive: true })
    writeFileSync(path.join(rssPath, page), tagRss)
  }
}

async function generateRSS(config, posts, page = 'feed.xml') {
  await generateLocaleRSS(config, posts, getTagBucket(tagData, 'zh'), 'zh', page)
  await generateLocaleRSS(config, posts, getTagBucket(tagData, 'en'), 'en', page)
}

const rss = async () => {
  await generateRSS(siteMetadata, allBlogs)
  console.log('RSS feed generated...')
}

export default rss
