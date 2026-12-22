# Product

## Register

brand

## Users

主要用户是阅读 AI Agent 工程实践、机器学习与统计实证研究、检索全栈技术记录、了解若端（Chad）个人经历与实验方向的中文及英文读者。访问场景以桌面端深度阅读和移动端快速查找为主，用户需要中英文无摩擦切换、稳定的文章索引、清晰的标签导航、本地全文搜索和跨语种统一的评论讨论入口。

## Product Purpose

这是若端（Chad，AI Agent 开发工程师）的双语个人技术实验室博客（`Chad Lab` / `ruoduan.cn`）。它用于沉淀 AI Agent 架构、Tool Use 与 MCP、多智能体编排、上下文工程、LLM 评估、机器学习与数据分析以及全栈工程落地记录，同时承载关于页、设计体系页（SPEC 02）、吉他录音、站点演进刻度与个人社交入口。成功标准是在 Next.js 16、React 19、Contentlayer2、Tailwind CSS v4 与 Oxc 工具链下，保持中英文路由稳定与全量 SSG 高速渲染，让长文阅读、KaTeX 数学公式、代码高亮、本地搜索、Giscus 评论、双语 RSS 与 Sitemap 保持高速与可靠。

## Brand Personality

Precision Mineral Lab（SPEC 02）：轻机械精密仪表美学，克制、准确、实验导向且带有个人温度。界面以建筑矿物白（`#F6F6F4`）与阳极黑曜石（`#0F1012`）为中性基面，锁定徕卡朱砂漆（Leica Cinnabar Lacquer，`#C84632`）单强调色，采用 0px 工业直边（`rounded-none`）与零阴影体系，配合 `Geist` / `Geist Mono` 清爽的中英混排层级（关于页引言局部点缀 `Bad Script` 手写体），保留吉他录音、轻量交互和真实的折腾痕迹。文案直接自然，避免模板化营销语气和空洞的 AI 宣传话术。

## Anti-references

不要保留 Tailwind Next.js Starter Blog 的示例身份、示例文章、示例作者或默认项目文案。不要引入紫色渐变、玻璃拟态卡片、大圆角卡片阴影或过度装饰动效。不要把旧站硬编码的密钥、Sentry DSN、Gitalk client secret 或第三方 token 提交到客户端代码。不要引入重型第三方 i18n 运行时库破坏 Server Component 优先边界，也不要为中文默认路由强加 `/zh` 前缀而破坏既有收录与外链。界面文案与正文中不使用破折号（原著引文署名格式除外）。

## Design Principles

1. 内容先于装饰：文章正文（68ch 行宽）、发布时间、标签、数学公式与搜索结果必须稳定、清晰、可访问，首屏核心内容不得被入场透明动画阻塞。
2. 现代工程栈与 Server Component 优先：基于 Next.js 16、React 19、TypeScript、Contentlayer2、Tailwind CSS v4 与 Oxc 维护精简的 Server Component 优先架构与最小化客户端岛屿，严格守住 `tests/performance-boundaries.test.mjs` 的性能边界。
3. SPEC 02 视觉纪律：锁定 Leica Cinnabar OKLCH 单强调色（chroma ≤ 0.165）、0px 工业直边与零阴影体系，保证信息密度克制、刻度清楚。
4. 原生轻量双语体验：中文默认无前缀（`/`、`/blog/...`），英文独立 `/en` 前缀并输出完整 `hreflang` 与双语 RSS/Sitemap；文章在 `data/blog/zh` 与 `data/blog/en` 按 1:1 slug 归档，中英文共用同一 Giscus 讨论串；未译文章支持优雅降级提示与 canonical 指向原文。
5. 个人实验室感与克制动效：关于页、音乐与项目页可以表达个人兴趣与实验状态，但动效统一走 `motion/react-m` + `LazyMotion` 按需加载，服务于反馈而不干扰阅读与性能。
6. 安全配置外置：评论、统计和第三方服务配置通过环境变量管理，避免敏感信息进入版本控制。

## Accessibility & Inclusion

目标至少满足 WCAG AA 的文本对比度和键盘可访问性。根据当前语言准确输出 `<html lang="zh-CN">` / `<html lang="en">` 与对应语言的 `aria-label`。主题模式继续尊重系统偏好并保留手动切换。动画必须支持 `prefers-reduced-motion`，音乐播放器必须使用原生可访问控件或等价语义控件，评论、搜索、语言切换和导航都应支持键盘操作。
