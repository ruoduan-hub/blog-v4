const basePath = process.env.BASE_PATH || ''

const siteMetadata = {
  title: "Chad's Blog",
  author: 'Chad',
  headerTitle: 'Chad Lab',
  description: '若端的个人技术实验室，聚焦 AI Agent 架构、工具调用、多智能体协同、评估与工程实践。',
  language: 'zh-cn',
  theme: 'system',
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.0x1ai.com').replace(/\/+$/, ''),
  socialBanner: `${basePath}/static/images/twitter-card.png`,
  email: 'z.ruoduan@gmail.com',
  github: 'https://github.com/ruoduan-hub',
  locale: 'zh-CN',
  stickyNav: false,
  analytics: {},
  newsletter: {
    provider: '',
  },
  comments: {
    provider: 'giscus',
  },
  search: {
    provider: 'kbar',
    kbarConfig: {
      searchDocumentsPath: `${basePath}/search.json`,
    },
  },
  localized: {
    zh: {
      title: "Chad's Blog",
      headerTitle: 'Chad Lab',
      description:
        '若端的个人技术实验室，聚焦 AI Agent 架构、工具调用、多智能体协同、评估与工程实践。',
      language: 'zh-CN',
      locale: 'zh-CN',
      ogLocale: 'zh_CN',
      feedPath: '/feed.xml',
      searchDocumentsPath: `${basePath}/search-zh.json`,
    },
    en: {
      title: "Chad's Blog",
      headerTitle: 'Chad Lab',
      description:
        "Chad's personal engineering lab covering AI Agent architecture, tool use, multi-agent orchestration, evaluation, and full-stack practice.",
      language: 'en',
      locale: 'en-US',
      ogLocale: 'en_US',
      feedPath: '/en/feed.xml',
      searchDocumentsPath: `${basePath}/search-en.json`,
    },
  },
}

module.exports = siteMetadata
