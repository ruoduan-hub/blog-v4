import { defineDocumentType, ComputedFields, makeSource } from 'contentlayer2/source-files'
import { writeFileSync } from 'fs'
import readingTime from 'reading-time'
import path from 'path'
import { fromHtmlIsomorphic } from 'hast-util-from-html-isomorphic'
// Remark packages
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import { remarkAlert } from 'remark-github-blockquote-alert'
import {
  remarkExtractFrontmatter,
  remarkCodeTitles,
  remarkImgToJsx,
  extractTocHeadings,
} from './lib/mdx/plugins.mjs'
// Rehype packages
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeKatex from 'rehype-katex'
import rehypeKatexNoTranslate from 'rehype-katex-notranslate'
import rehypeCitation from 'rehype-citation'
import rehypePrismPlus from 'rehype-prism-plus'
import rehypePresetMinify from 'rehype-preset-minify'
import siteMetadata from './data/siteMetadata'
import {
  buildSearchDocumentsForLocale,
  buildTagCounts,
  resolveAuthorLocale,
  resolveAuthorSlug,
  resolveBlogLocale,
  resolveBlogPath,
  resolveBlogSlug,
  resolveBlogUrlPath,
} from './lib/content/locale-posts'

const root = process.cwd()
const isProduction = process.env.NODE_ENV === 'production'

// heroicon mini link
const icon = fromHtmlIsomorphic(
  `
  <span class="content-header-link">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 linkicon">
  <path d="M12.232 4.232a2.5 2.5 0 0 1 3.536 3.536l-1.225 1.224a.75.75 0 0 0 1.061 1.06l1.224-1.224a4 4 0 0 0-5.656-5.656l-3 3a4 4 0 0 0 .225 5.865.75.75 0 0 0 .977-1.138 2.5 2.5 0 0 1-.142-3.667l3-3Z" />
  <path d="M11.603 7.963a.75.75 0 0 0-.977 1.138 2.5 2.5 0 0 1 .142 3.667l-3 3a2.5 2.5 0 0 1-3.536-3.536l1.225-1.224a.75.75 0 0 0-1.061-1.06l-1.224 1.224a4 4 0 1 0 5.656 5.656l3-3a4 4 0 0 0-.225-5.865Z" />
  </svg>
  </span>
`,
  { fragment: true }
)

const sharedComputedFields: ComputedFields = {
  readingTime: { type: 'json', resolve: (doc) => readingTime(doc.body.raw) },
  filePath: {
    type: 'string',
    resolve: (doc) => doc._raw.sourceFilePath,
  },
  toc: { type: 'json', resolve: (doc) => extractTocHeadings(doc.body.raw) },
}

const blogComputedFields: ComputedFields = {
  ...sharedComputedFields,
  locale: {
    type: 'string',
    resolve: (doc) => resolveBlogLocale(doc),
  },
  slug: {
    type: 'string',
    resolve: (doc) => resolveBlogSlug(doc._raw.flattenedPath),
  },
  path: {
    type: 'string',
    resolve: (doc) => resolveBlogPath(doc._raw.flattenedPath),
  },
  urlPath: {
    type: 'string',
    resolve: (doc) =>
      resolveBlogUrlPath(resolveBlogSlug(doc._raw.flattenedPath), resolveBlogLocale(doc)),
  },
}

const authorComputedFields: ComputedFields = {
  ...sharedComputedFields,
  locale: {
    type: 'string',
    resolve: (doc) => resolveAuthorLocale(doc),
  },
  slug: {
    type: 'string',
    resolve: (doc) => resolveAuthorSlug(doc._raw.flattenedPath),
  },
  path: {
    type: 'string',
    resolve: (doc) => `authors/${resolveAuthorSlug(doc._raw.flattenedPath)}`,
  },
}

/**
 * Count the occurrences of all tags per locale across blog posts and write to json file.
 */
async function createTagCount(allBlogs) {
  const tagCount = buildTagCounts(allBlogs, { includeDrafts: !isProduction })
  writeFileSync('./app/tag-data.json', JSON.stringify(tagCount, null, 2) + '\n')
}

async function createSearchIndex(allBlogs) {
  if (
    siteMetadata?.search?.provider === 'kbar' &&
    siteMetadata.search.kbarConfig.searchDocumentsPath
  ) {
    const includeDrafts = !isProduction
    const zhSearchDocuments = buildSearchDocumentsForLocale(allBlogs, 'zh', {
      includeDrafts,
      includeFallback: false,
    })
    const enSearchDocuments = buildSearchDocumentsForLocale(allBlogs, 'en', {
      includeDrafts,
      includeFallback: true,
    })

    writeFileSync('public/search-zh.json', JSON.stringify(zhSearchDocuments))
    writeFileSync('public/search-en.json', JSON.stringify(enSearchDocuments))
    writeFileSync(
      `public/${path.basename(siteMetadata.search.kbarConfig.searchDocumentsPath)}`,
      JSON.stringify(zhSearchDocuments)
    )
    console.log('Local search indexes generated (search.json, search-zh.json, search-en.json)...')
  }
}

export const Blog = defineDocumentType(() => ({
  name: 'Blog',
  filePathPattern: 'blog/**/*.mdx',
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    date: { type: 'date', required: true },
    tags: { type: 'list', of: { type: 'string' }, default: [] },
    categories: { type: 'list', of: { type: 'string' }, default: [] },
    lastmod: { type: 'date' },
    draft: { type: 'boolean' },
    summary: { type: 'string' },
    images: { type: 'json' },
    authors: { type: 'list', of: { type: 'string' } },
    layout: { type: 'string' },
    bibliography: { type: 'string' },
    canonicalUrl: { type: 'string' },
    lang: { type: 'string' },
    sourceHash: { type: 'string' },
  },
  computedFields: {
    ...blogComputedFields,
    hasMath: {
      type: 'boolean',
      resolve: (doc) => /\$\$[\s\S]+?\$\$|\$[^$\n]+\$/.test(doc.body.raw),
    },
    structuredData: {
      type: 'json',
      resolve: (doc) => {
        const locale = resolveBlogLocale(doc)
        const cleanSlug = resolveBlogSlug(doc._raw.flattenedPath)
        const urlPath = resolveBlogUrlPath(cleanSlug, locale)
        return {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: doc.title,
          datePublished: doc.date,
          dateModified: doc.lastmod || doc.date,
          description: doc.summary,
          image: doc.images ? doc.images[0] : siteMetadata.socialBanner,
          inLanguage: locale === 'en' ? 'en' : 'zh-CN',
          url: `${siteMetadata.siteUrl}/${urlPath}`,
        }
      },
    },
  },
}))

export const Authors = defineDocumentType(() => ({
  name: 'Authors',
  filePathPattern: 'authors/**/*.mdx',
  contentType: 'mdx',
  fields: {
    name: { type: 'string', required: true },
    avatar: { type: 'string' },
    occupation: { type: 'string' },
    company: { type: 'string' },
    email: { type: 'string' },
    twitter: { type: 'string' },
    bluesky: { type: 'string' },
    linkedin: { type: 'string' },
    github: { type: 'string' },
    layout: { type: 'string' },
    lang: { type: 'string' },
  },
  computedFields: authorComputedFields,
}))

export default makeSource({
  contentDirPath: 'data',
  documentTypes: [Blog, Authors],
  disableImportAliasWarning: true,
  mdx: {
    cwd: process.cwd(),
    remarkPlugins: [
      remarkExtractFrontmatter,
      remarkGfm,
      remarkCodeTitles,
      remarkMath,
      remarkImgToJsx,
      remarkAlert,
    ],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'prepend',
          headingProperties: {
            className: ['content-header'],
          },
          content: icon,
        },
      ],
      rehypeKatex,
      rehypeKatexNoTranslate,
      [rehypeCitation, { path: path.join(root, 'data') }],
      [rehypePrismPlus, { defaultLanguage: 'js', ignoreMissing: true }],
      rehypePresetMinify,
    ],
  },
  onSuccess: async (importData) => {
    const { allBlogs } = await importData()
    await createTagCount(allBlogs)
    await createSearchIndex(allBlogs)
  },
})
