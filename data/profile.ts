import type { Locale } from 'i18n/config'

export type SocialLink = {
  label: string
  href: string
}

export type MusicTrack = {
  title: string
  description: string
  src: string
}

export type SiteStackNote = {
  title: string
  description: string
}

const sharedSkills = {
  aiAgent: [
    'Agent Architecture',
    'Tool Use & MCP',
    'Multi-Agent Orchestration',
    'RAG & Context Engineering',
    'LLM Eval & Prompting',
  ],
  languages: ['Python', 'TypeScript', 'R', 'SQL', 'Bash'],
  engineering: ['Next.js', 'Node.js & NestJS', 'FastAPI & Flask', 'Docker', 'Linux & Serverless'],
  dataAndMl: ['PyTorch & Transformers', 'NumPy & Pandas', 'Tidyverse', 'SQLite & Vector Stores'],
}

const zhProfile = {
  name: 'Chad',
  handle: 'ruoduan-hub',
  title: 'AI Agent 开发工程师',
  email: 'z.ruoduan@gmail.com',
  location: 'China',
  intro: '聚焦 AI Agent 架构、工具调用与多智能体编排，记录评估方法、上下文工程与系统落地实验。',
  quote: '我们逆水行舟，奋力向前，直至被推回到往昔岁月。',
  quoteOriginal: 'So we beat on, boats against the current, borne back ceaselessly into the past.',
  quoteWork: 'The Great Gatsby',
  quoteAuthor: 'Novel by F. Scott Fitzgerald',
  focusAreas: ['Agent 架构与编排', 'Tool Use · MCP', 'Context & Eval', '全栈工程落地'],
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/ruoduan-hub' },
  ] satisfies SocialLink[],
  interests: ['AI Agent', 'Coding', '吉他', '民谣', '游戏'],
  skills: sharedSkills,
  siteHistory: [
    '2026年12月 升级 Next.js 16 与 Oxc 工具链，优化 Precision Mineral Lab 视觉与性能，聚焦 AI Agent 工程记录',
    '2026年6月26日(Vibe Coding) ClaudeCode、Codex 接力完成 BlogV4：Next.js 全新技术架构迁移',
    '2024年6月14日 use loremflickr.com | rm unsplash',
    '2024年03月08日 Comment use Gitalk（Leancloud 节点关闭数据丢失）',
    '2024年02月18日 更新 Avatar & Guitar Video',
    '2023年12月09日 更新 Header 烟花效果',
    '2023年11月26日 更新吉他曲目',
    '2023年09月09日 添加 OpenAI DALL.E 绘图工具',
    '2023年4月 迁移阿里云服务器，使用 Vercel + Serverless 部署',
    '2023年3月 重构 Gatsby，升级到 V5 版本，使用 Node.js 18 构建',
    '2022年11月25日 添加 Google reCAPTCHA',
    '2022年4月 框架升级到 V4 版本，更新 webpack 5、React 18 等插件',
    '2021年8月 移除 antd，使用 material-ui 并优化 typographyjs',
    '2021年7月 增加 Sentry 错误监控',
    '2021年7月 增加 Algolia Search 功能',
    '2021年3月 增加 Valine-Admin 评论管理后台（已移除）',
    '2021年2月 重构 Gatsby 博客',
    '2020年2月 使用 Gatsby',
    '2019年3月 切换到 VuePress',
    '2018年7月 使用 Hexo 正式搭建博客',
  ],
  siteStackNotes: [
    {
      title: '当前版本',
      description:
        'Next.js 16、React 19、TypeScript、Contentlayer2、Tailwind CSS v4、Oxc、Giscus。',
    },
    {
      title: '旧站能力',
      description: 'Gatsby、MDX、Github Actions、Sitemap、SEO、暗色模式、搜索、评论系统。',
    },
    {
      title: '部署方式',
      description: '从 CentOS7、Nginx、certbot 迁移到 Vercel CI/CD 与 Serverless。',
    },
  ] satisfies SiteStackNote[],
  music: [
    {
      src: '/static/music/老男孩-(片段).m4a',
      title: '老男孩 - ruoduan .cover 筷子兄弟',
      description: '也许永远都不会跟她说出那句话 注定我要浪迹天涯 怎么能有牵挂。',
    },
    {
      src: '/static/music/我是真的爱上你-cover王杰.m4a',
      title: '我是真的爱上你 - ruoduan .cover 王杰',
      description: '你有一双会说话的眼睛 你有善解人意的心。',
    },
    {
      src: '/static/music/晴天-coverJay.m4a',
      title: '晴天 - ruoduan .cover 周杰伦',
      description: '刮风这天 我试过握着你手 但偏偏 雨渐渐 大到我看你不见。',
    },
    {
      src: '/static/music/玫瑰.mp3',
      title: '玫瑰 - ruoduan .cover 贰佰',
      description: '玫瑰你在哪里，你说你爱过的人都已经离去。',
    },
    {
      src: '/static/music/忽然2.0.mp3',
      title: '忽然 - ruoduan .cover 李志',
      description: '幻想朝西的生活 幻想着你被害怕定格的角落最后，我一个人就越走越孤单',
    },
    {
      src: '/static/music/纸短情长.mp3',
      title: '纸短情长（粗糙版）- ruoduan .cover 烟把儿',
      description: '岁月无法停留，流云的等候',
    },
    {
      src: '/static/music/南山南.m4a',
      title: '南山南 - ruoduan（指弹）.cover 马頔',
      description: '他不再和谁谈论相逢的孤岛，因为心里早已荒无人烟',
    },
    {
      src: '/static/music/告白气球.m4a',
      title: '告白气球 - ruoduan（指弹）.cover 周杰伦',
      description: '我手一杯，品尝你的美，留下唇印的嘴',
    },
  ] satisfies MusicTrack[],
}

export type ProfileData = typeof zhProfile

const enProfile: ProfileData = {
  name: 'Chad',
  handle: 'ruoduan-hub',
  title: 'AI Agent Engineer',
  email: 'z.ruoduan@gmail.com',
  location: 'China',
  intro:
    'Focused on AI Agent architecture, tool use, and multi-agent orchestration. Documenting evaluation methods, context engineering, and production system experiments.',
  quote: 'So we beat on, boats against the current, borne back ceaselessly into the past.',
  quoteOriginal: 'So we beat on, boats against the current, borne back ceaselessly into the past.',
  quoteWork: 'The Great Gatsby',
  quoteAuthor: 'Novel by F. Scott Fitzgerald',
  focusAreas: [
    'Agent Architecture & Orchestration',
    'Tool Use · MCP',
    'Context & Eval',
    'Full-Stack Engineering',
  ],
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/ruoduan-hub' },
  ],
  interests: ['AI Agent', 'Coding', 'Guitar', 'Folk Music', 'Gaming'],
  skills: sharedSkills,
  siteHistory: [
    'Dec 2026: Upgraded to Next.js 16 and Oxc toolchain, refined Precision Mineral Lab visuals and performance, focused on AI Agent engineering notes',
    'Jun 26, 2026 (Vibe Coding): Built BlogV4 with ClaudeCode and Codex, completing the migration to a new Next.js architecture',
    'Jun 14, 2024: Switched placeholder imagery to loremflickr.com and removed Unsplash',
    'Mar 8, 2024: Switched comments to Gitalk after LeanCloud node shutdown caused data loss',
    'Feb 18, 2024: Updated avatar and guitar video',
    'Dec 9, 2023: Updated header fireworks effect',
    'Nov 26, 2023: Added new guitar cover recordings',
    'Sep 9, 2023: Added OpenAI DALL-E image generation tool',
    'Apr 2023: Migrated off Alibaba Cloud VPS to Vercel + Serverless deployment',
    'Mar 2023: Refactored Gatsby blog, upgraded to v5, built with Node.js 18',
    'Nov 25, 2022: Added Google reCAPTCHA',
    'Apr 2022: Upgraded framework to v4 with webpack 5 and React 18',
    'Aug 2021: Removed Ant Design, migrated to Material UI and refined typography.js',
    'Jul 2021: Added Sentry error monitoring',
    'Jul 2021: Added Algolia Search',
    'Mar 2021: Added Valine-Admin comment dashboard (later removed)',
    'Feb 2021: Refactored Gatsby blog',
    'Feb 2020: Migrated to Gatsby',
    'Mar 2019: Switched to VuePress',
    'Jul 2018: Launched the blog with Hexo',
  ],
  siteStackNotes: [
    {
      title: 'Current Stack',
      description:
        'Next.js 16, React 19, TypeScript, Contentlayer2, Tailwind CSS v4, Oxc, and Giscus.',
    },
    {
      title: 'Legacy Capabilities',
      description: 'Gatsby, MDX, GitHub Actions, Sitemap, SEO, dark mode, search, and comments.',
    },
    {
      title: 'Deployment',
      description: 'Migrated from CentOS 7, Nginx, and certbot to Vercel CI/CD and Serverless.',
    },
  ],
  music: [
    {
      src: '/static/music/老男孩-(片段).m4a',
      title: 'Old Boy (Snippet) - ruoduan cover (Chopstick Brothers)',
      description: 'Acoustic vocal clip covering the Mandarin folk-pop classic Old Boy.',
    },
    {
      src: '/static/music/我是真的爱上你-cover王杰.m4a',
      title: 'Truly Falling for You - ruoduan cover (Dave Wang)',
      description: 'Acoustic guitar and vocal cover of Dave Wang.',
    },
    {
      src: '/static/music/晴天-coverJay.m4a',
      title: 'Sunny Day - ruoduan cover (Jay Chou)',
      description: 'Acoustic guitar and vocal cover of Sunny Day by Jay Chou.',
    },
    {
      src: '/static/music/玫瑰.mp3',
      title: 'Rose - ruoduan cover (Er Bai)',
      description: 'Indie folk guitar cover of Rose by Er Bai.',
    },
    {
      src: '/static/music/忽然2.0.mp3',
      title: 'Suddenly (v2.0) - ruoduan cover (Li Zhi)',
      description: 'Acoustic folk recording covering Suddenly by Li Zhi.',
    },
    {
      src: '/static/music/纸短情长.mp3',
      title: 'Short Paper, Long Affection (Rough Cut) - ruoduan cover (Yanbaer)',
      description: 'Unpolished home acoustic guitar recording.',
    },
    {
      src: '/static/music/南山南.m4a',
      title: 'South of the Southern Mountain (Fingerstyle) - ruoduan cover (Ma Di)',
      description: 'Solo fingerstyle acoustic guitar arrangement.',
    },
    {
      src: '/static/music/告白气球.m4a',
      title: 'Love Confession (Fingerstyle) - ruoduan cover (Jay Chou)',
      description: 'Solo fingerstyle acoustic guitar arrangement.',
    },
  ],
}

const profiles: Record<Locale, ProfileData> = {
  zh: zhProfile,
  en: enProfile,
}

export function getProfile(locale: Locale = 'zh'): ProfileData {
  return profiles[locale]
}

export const profile: ProfileData = getProfile('zh')
