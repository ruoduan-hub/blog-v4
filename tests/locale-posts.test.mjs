import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import {
  buildSearchDocumentsForLocale,
  buildTagCounts,
  findAuthorByLocale,
  findPostByLocaleAndSlug,
  getAllCanonicalPostsForLocale,
  getAllCanonicalSlugs,
  getPostsByLocale,
  getTagCountsByLocale,
  resolveAuthorLocale,
  resolveAuthorSlug,
  resolveBlogLocale,
  resolveBlogPath,
  resolveBlogSlug,
  resolveBlogUrlPath,
} from '../lib/content/locale-posts.ts'

test('resolveBlogLocale classifies zh and en blog documents accurately', () => {
  assert.equal(
    resolveBlogLocale({
      _raw: { sourceFilePath: 'blog/zh/hello.mdx', sourceFileName: 'hello.mdx' },
    }),
    'zh'
  )
  assert.equal(
    resolveBlogLocale({
      _raw: { sourceFilePath: 'blog/en/hello.en.mdx', sourceFileName: 'hello.en.mdx' },
    }),
    'en'
  )
  assert.equal(
    resolveBlogLocale({
      _raw: { sourceFilePath: 'blog/en/hello.mdx', sourceFileName: 'hello.mdx' },
    }),
    'en'
  )
  assert.equal(
    resolveBlogLocale({
      _raw: { sourceFilePath: 'blog/hello.en.mdx', sourceFileName: 'hello.en.mdx' },
    }),
    'en'
  )
  assert.equal(
    resolveBlogLocale({
      _raw: { sourceFilePath: 'blog/hello.mdx', sourceFileName: 'hello.mdx' },
      lang: 'en',
    }),
    'en'
  )
})

test('resolveBlogSlug, resolveBlogPath, and resolveBlogUrlPath strip locale prefixes and .en suffix cleanly', () => {
  assert.equal(resolveBlogSlug('blog/zh/hello'), 'hello')
  assert.equal(resolveBlogSlug('blog/en/hello.en'), 'hello')
  assert.equal(resolveBlogSlug('blog/hello'), 'hello')
  assert.equal(resolveBlogSlug('blog/zh/nested/series/part-1'), 'nested/series/part-1')
  assert.equal(resolveBlogSlug('blog/en/nested/series/part-1.en'), 'nested/series/part-1')
  assert.equal(resolveBlogSlug('blog/zh/vue.config'), 'vue.config')
  assert.equal(resolveBlogSlug('blog/en/vue.config.en'), 'vue.config')
  assert.equal(resolveBlogSlug('blog/zh/你不知道的js-上'), '你不知道的js-上')
  assert.equal(resolveBlogSlug('blog/en/你不知道的js-上.en'), '你不知道的js-上')
  assert.equal(resolveBlogSlug('blog/zh/en-guide'), 'en-guide')
  assert.equal(resolveBlogSlug('blog/en-guide'), 'en-guide')

  assert.equal(resolveBlogPath('blog/zh/hello'), 'blog/hello')
  assert.equal(resolveBlogPath('blog/en/hello.en'), 'blog/hello')
  assert.equal(resolveBlogUrlPath('hello', 'zh'), 'blog/hello')
  assert.equal(resolveBlogUrlPath('hello', 'en'), 'en/blog/hello')
})

test('resolveAuthorLocale and resolveAuthorSlug normalize author documents', () => {
  assert.equal(
    resolveAuthorLocale({
      _raw: { sourceFilePath: 'authors/default.mdx', sourceFileName: 'default.mdx' },
    }),
    'zh'
  )
  assert.equal(
    resolveAuthorLocale({
      _raw: { sourceFilePath: 'authors/default.en.mdx', sourceFileName: 'default.en.mdx' },
    }),
    'en'
  )
  assert.equal(resolveAuthorSlug('authors/default'), 'default')
  assert.equal(resolveAuthorSlug('authors/default.en'), 'default')
})

const fixtureBlogs = [
  {
    slug: 'hello',
    locale: 'zh',
    date: '2020-01-09',
    title: '我的BLOG_V-2.0发布了',
    summary: '中文摘要',
    tags: ['记'],
    draft: false,
    body: { raw: 'zh body' },
    _raw: { sourceFilePath: 'blog/zh/hello.mdx' },
    _id: 'blog/zh/hello.mdx',
  },
  {
    slug: 'hello',
    locale: 'en',
    date: '2020-01-09',
    title: 'My BLOG_V-2.0 Is Live',
    summary: 'English summary',
    tags: ['Notes'],
    draft: false,
    body: { raw: 'en body' },
    _raw: { sourceFilePath: 'blog/en/hello.en.mdx' },
    _id: 'blog/en/hello.en.mdx',
  },
  {
    slug: 'quarto-guide',
    locale: 'zh',
    date: '2026-12-18',
    title: 'Quarto 指南',
    summary: '中文 Quarto',
    tags: ['Data-Science', 'R'],
    draft: false,
    body: { raw: 'zh quarto' },
    _raw: { sourceFilePath: 'blog/zh/quarto-guide.mdx' },
    _id: 'blog/zh/quarto-guide.mdx',
  },
  {
    slug: 'quarto-guide',
    locale: 'en',
    date: '2026-12-18',
    title: 'Quarto Guide',
    summary: 'English Quarto',
    tags: ['Data-Science', 'R'],
    draft: false,
    body: { raw: 'en quarto' },
    _raw: { sourceFilePath: 'blog/en/quarto-guide.en.mdx' },
    _id: 'blog/en/quarto-guide.en.mdx',
  },
  {
    slug: 'zh-only-post',
    locale: 'zh',
    date: '2025-05-01',
    title: '仅中文文章',
    summary: '只有中文版本',
    tags: ['R', 'AI'],
    draft: false,
    body: { raw: 'zh only' },
    _raw: { sourceFilePath: 'blog/zh/zh-only-post.mdx' },
    _id: 'blog/zh/zh-only-post.mdx',
  },
  {
    slug: 'draft-post',
    locale: 'en',
    date: '2026-12-20',
    title: 'Draft EN Post',
    summary: 'Should hide in production',
    tags: ['DraftTag'],
    draft: true,
    body: { raw: 'draft body' },
    _raw: { sourceFilePath: 'blog/en/draft-post.en.mdx' },
    _id: 'blog/en/draft-post.en.mdx',
  },
]

test('getPostsByLocale returns sorted core content for each locale and excludes drafts when requested', () => {
  const enPosts = getPostsByLocale(fixtureBlogs, 'en', { includeDrafts: false })
  assert.deepEqual(
    enPosts.map((p) => p.slug),
    ['quarto-guide', 'hello']
  )
  assert.equal('body' in enPosts[0], false)
  assert.equal('_raw' in enPosts[0], false)
  assert.equal('_id' in enPosts[0], false)

  const zhPosts = getPostsByLocale(fixtureBlogs, 'zh', { includeDrafts: false })
  assert.deepEqual(
    zhPosts.map((p) => p.slug),
    ['quarto-guide', 'zh-only-post', 'hello']
  )
})

test('findPostByLocaleAndSlug resolves exact matches, fallbacks, and counterpart flags', () => {
  const enExact = findPostByLocaleAndSlug(fixtureBlogs, 'en', 'hello', { includeDrafts: false })
  assert.ok(enExact)
  assert.equal(enExact.post.locale, 'en')
  assert.equal(enExact.isFallback, false)
  assert.equal(enExact.hasCounterpart, true)
  assert.ok(enExact.post.body)

  const enFallback = findPostByLocaleAndSlug(fixtureBlogs, 'en', 'zh-only-post', {
    includeDrafts: false,
  })
  assert.ok(enFallback)
  assert.equal(enFallback.post.locale, 'zh')
  assert.equal(enFallback.isFallback, true)
  assert.equal(enFallback.hasCounterpart, false)

  const zhWithoutEn = findPostByLocaleAndSlug(fixtureBlogs, 'zh', 'zh-only-post', {
    includeDrafts: false,
  })
  assert.ok(zhWithoutEn)
  assert.equal(zhWithoutEn.post.locale, 'zh')
  assert.equal(zhWithoutEn.isFallback, false)
  assert.equal(zhWithoutEn.hasCounterpart, false)

  assert.equal(
    findPostByLocaleAndSlug(fixtureBlogs, 'en', 'draft-post', { includeDrafts: false }),
    null
  )
  assert.equal(
    findPostByLocaleAndSlug(fixtureBlogs, 'en', 'missing-slug', { includeDrafts: false }),
    null
  )
})

test('findAuthorByLocale prefers matching locale and falls back to zh and default', () => {
  const authors = [
    { slug: 'default', locale: 'zh', name: '若端' },
    { slug: 'default', locale: 'en', name: 'Chad' },
    { slug: 'guest', locale: 'zh', name: '客座作者' },
  ]

  assert.equal(findAuthorByLocale(authors, 'default', 'en')?.name, 'Chad')
  assert.equal(findAuthorByLocale(authors, 'default', 'zh')?.name, '若端')
  assert.equal(findAuthorByLocale(authors, 'guest', 'en')?.name, '客座作者')
  assert.equal(findAuthorByLocale(authors, 'unknown', 'en')?.name, 'Chad')
  assert.equal(findAuthorByLocale(authors, 'unknown', 'zh')?.name, '若端')
})

test('buildTagCounts separates zh and en tag counts without double counting', () => {
  const tagCounts = buildTagCounts(fixtureBlogs, { includeDrafts: false })

  assert.deepEqual(tagCounts, {
    zh: {
      记: 1,
      'data-science': 1,
      r: 2,
      ai: 1,
    },
    en: {
      notes: 1,
      'data-science': 1,
      r: 1,
    },
  })

  assert.deepEqual(getTagCountsByLocale(tagCounts, 'zh'), tagCounts.zh)
  assert.deepEqual(getTagCountsByLocale(tagCounts, 'en'), tagCounts.en)
  assert.deepEqual(getTagCountsByLocale({ legacy: 3 }, 'zh'), { legacy: 3 })
  assert.deepEqual(getTagCountsByLocale({ legacy: 3 }, 'en'), {})
  assert.deepEqual(getTagCountsByLocale(null, 'en'), {})
})

test('getAllCanonicalSlugs deduplicates bilingual slugs in newest-first order', () => {
  assert.deepEqual(getAllCanonicalSlugs(fixtureBlogs, { includeDrafts: false }), [
    'quarto-guide',
    'zh-only-post',
    'hello',
  ])
})

test('getAllCanonicalPostsForLocale and buildSearchDocumentsForLocale pair EN posts with ZH fallbacks', () => {
  const canonicalEn = getAllCanonicalPostsForLocale(fixtureBlogs, 'en', { includeDrafts: false })
  assert.deepEqual(
    canonicalEn.map((p) => ({ slug: p.slug, locale: p.locale, isFallback: p.isFallback })),
    [
      { slug: 'quarto-guide', locale: 'en', isFallback: false },
      { slug: 'zh-only-post', locale: 'zh', isFallback: true },
      { slug: 'hello', locale: 'en', isFallback: false },
    ]
  )

  const zhDocs = buildSearchDocumentsForLocale(fixtureBlogs, 'zh', {
    includeDrafts: false,
    includeFallback: false,
  })
  assert.deepEqual(
    zhDocs.map((d) => ({ path: d.path, locale: d.locale, isFallback: d.isFallback })),
    [
      { path: 'blog/quarto-guide', locale: 'zh', isFallback: undefined },
      { path: 'blog/zh-only-post', locale: 'zh', isFallback: undefined },
      { path: 'blog/hello', locale: 'zh', isFallback: undefined },
    ]
  )

  const enDocs = buildSearchDocumentsForLocale(fixtureBlogs, 'en', {
    includeDrafts: false,
    includeFallback: true,
  })
  assert.deepEqual(
    enDocs.map((d) => ({ path: d.path, locale: d.locale, isFallback: d.isFallback })),
    [
      { path: 'en/blog/quarto-guide', locale: 'en', isFallback: undefined },
      { path: 'en/blog/zh-only-post', locale: 'zh', isFallback: true },
      { path: 'en/blog/hello', locale: 'en', isFallback: undefined },
    ]
  )
})

test('generated app/tag-data.json separates zh and en tag buckets', async () => {
  const raw = await readFile('app/tag-data.json', 'utf8')
  const parsed = JSON.parse(raw)

  assert.equal(typeof parsed.zh, 'object')
  assert.equal(typeof parsed.en, 'object')
  assert.ok(Object.keys(parsed.zh).length > 0)
  assert.ok(Object.keys(parsed.en).length > 0)
  assert.equal(parsed.en.quarto, 1)
  assert.equal(parsed.zh.quarto, 1)
})
