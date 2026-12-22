import assert from 'node:assert/strict'
import test from 'node:test'
import { buildLlmsTxt, formatMarkdownUrl } from '../lib/content/llms.ts'

const ZH_SITE = {
  headerTitle: 'Chad Lab',
  title: "Chad's Blog",
  description: '若端的个人技术实验室，聚焦 AI Agent 架构、工具调用与工程实践。',
  siteUrl: 'https://www.ruoduan.cn',
  authorName: 'Chad',
  authorTitle: 'AI Agent 开发工程师',
  focusAreas: ['Agent 架构与编排', 'Tool Use · MCP'],
}

const EN_SITE = {
  headerTitle: 'Chad Lab',
  title: "Chad's Blog",
  description: "Chad's personal technical lab focused on AI Agent architecture and engineering.",
  siteUrl: 'https://www.ruoduan.cn',
  authorName: 'Chad',
  authorTitle: 'AI Agent Engineer',
  focusAreas: ['Agent Architecture & Orchestration', 'Tool Use · MCP'],
}

const SAMPLE_POSTS = [
  {
    slug: 'ai-agent-eval',
    date: '2026-12-18',
    title: 'AI Agent Evaluation Harness',
    summary: 'Designing reproducible evaluation pipelines.',
    locale: 'en',
  },
  {
    slug: 'ai-agent-eval',
    date: '2026-12-18',
    title: 'AI Agent 评测框架实战',
    summary: '构建可复现的评测流水线。',
    locale: 'zh',
  },
  {
    slug: 'ECMA2020(ES11)',
    date: '2020-07-01',
    title: 'ECMA2020 (ES11) Notes',
    summary: 'Optional chaining and nullish coalescing.',
    locale: 'en',
  },
  {
    slug: 'ECMA2020(ES11)',
    date: '2020-07-01',
    title: 'ECMA2020(ES11) 特性整理',
    summary: '可选链与空值合并运算符。',
    locale: 'zh',
  },
  {
    slug: 'draft-post',
    date: '2026-12-20',
    title: 'Secret Draft',
    summary: 'Must not appear in llms.txt.',
    locale: 'en',
    draft: true,
  },
]

test('formatMarkdownUrl percent-encodes parentheses and non-ASCII slugs safely', () => {
  assert.equal(
    formatMarkdownUrl('https://www.ruoduan.cn', '/blog/ECMA2020(ES11)'),
    'https://www.ruoduan.cn/blog/ECMA2020%28ES11%29'
  )
  assert.equal(
    formatMarkdownUrl('https://www.ruoduan.cn/', '/en/blog/vue.config'),
    'https://www.ruoduan.cn/en/blog/vue.config'
  )
})

test('buildLlmsTxt generates spec-compliant Chinese index with Optional archive and no drafts', () => {
  const output = buildLlmsTxt({
    locale: 'zh',
    site: ZH_SITE,
    posts: SAMPLE_POSTS,
  })

  assert.match(output, /^# Chad Lab \(Chad's Blog\)\n\n> /)
  assert.match(
    output,
    /English index: \[en\/llms\.txt\]\(https:\/\/www\.ruoduan\.cn\/en\/llms\.txt\)/
  )
  assert.match(output, /## Core Pages/)
  assert.match(output, /## Featured & Recent Notes \(2026\+ 核心长文\)/)
  assert.match(output, /## Optional/)
  assert.match(output, /\(https:\/\/www\.ruoduan\.cn\/blog\/ai-agent-eval\)/)
  assert.match(output, /\(https:\/\/www\.ruoduan\.cn\/blog\/ECMA2020%28ES11%29\)/)
  assert.doesNotMatch(output, /Secret Draft/)
  assert.doesNotMatch(output, /—/)

  const recentIdx = output.indexOf('ai-agent-eval')
  const optionalIdx = output.indexOf('## Optional')
  const archiveIdx = output.indexOf('ECMA2020%28ES11%29')
  assert.ok(recentIdx > 0 && recentIdx < optionalIdx && optionalIdx < archiveIdx)
})

test('buildLlmsTxt generates spec-compliant English index with /en URLs and no drafts', () => {
  const output = buildLlmsTxt({
    locale: 'en',
    site: EN_SITE,
    posts: SAMPLE_POSTS,
  })

  assert.match(output, /^# Chad Lab \(Chad's Blog\)\n\n> /)
  assert.match(output, /Chinese index: \[llms\.txt\]\(https:\/\/www\.ruoduan\.cn\/llms\.txt\)/)
  assert.match(output, /- \[Home\]\(https:\/\/www\.ruoduan\.cn\/en\)/)
  assert.match(output, /\(https:\/\/www\.ruoduan\.cn\/en\/blog\/ai-agent-eval\)/)
  assert.match(output, /\(https:\/\/www\.ruoduan\.cn\/en\/blog\/ECMA2020%28ES11%29\)/)
  assert.doesNotMatch(output, /Secret Draft/)
  assert.doesNotMatch(output, /—/)
})
