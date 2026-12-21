# Product

## Register

brand

## Users

主要用户是阅读 AI Agent 工程实践、检索技术记录、了解若端（Chad）个人经历与实验方向的读者。访问场景以桌面端深度阅读和移动端快速查找为主，用户需要稳定的文章索引、清晰的标签导航、可搜索内容和可持续讨论的评论入口。

## Product Purpose

这是若端（Chad，AI Agent 开发工程师）的个人技术实验室博客。它用于沉淀 AI Agent 架构、Tool Use 与 MCP、多智能体编排、上下文工程、LLM 评估以及全栈工程落地记录，同时承载关于页、吉他录音、站点演进历史与个人社交入口。成功标准是保持内容完整与路由稳定，在 Next.js 16、React 19、Contentlayer2、Tailwind CSS v4 与 Oxc 工具链下，让长文阅读、搜索、评论、RSS 与 Sitemap 保持高速与可靠。

## Brand Personality

Precision Mineral Lab：克制、准确、实验导向且带有个人温度。界面像一间长期维护的技术实验室，使用 Mineral Teal 单强调色与清爽的中英混排层级，同时保留吉他录音、轻量交互和真实的折腾痕迹。文案直接自然，避免模板化营销语气和空洞的 AI 宣传话术。

## Anti-references

不要保留 Tailwind Next.js Starter Blog 的示例身份、示例文章、示例作者或默认项目文案。不要引入紫色渐变、玻璃拟态卡片、侧边色条边框或过度装饰动效。不要把旧站硬编码的密钥、Sentry DSN、Gitalk client secret 或第三方 token 提交到客户端代码。界面文案与内容中不使用破折号。

## Design Principles

1. 内容先于装饰：文章正文、发布时间、标签和搜索结果必须稳定、清晰、可访问，首屏核心内容不得被入场透明动画阻塞。
2. 现代工程栈：基于 Next.js 16、React 19、TypeScript、Contentlayer2、Tailwind CSS v4 与 Oxc 维护精简的 Server Component 优先架构与最小化客户端岛屿。
3. Precision Mineral Lab 视觉纪律：锁定 Mineral Teal OKLCH 单强调色与统一圆角体系，保证信息密度克制、层次清楚。
4. 个人实验室感：关于页、音乐与项目页可以表达个人兴趣与实验状态，但所有动效必须克制且服务于反馈，不干扰阅读与性能。
5. 安全配置外置：评论、统计、搜索和第三方服务配置通过环境变量管理，避免敏感信息进入版本控制。

## Accessibility & Inclusion

目标至少满足 WCAG AA 的文本对比度和键盘可访问性。主题模式继续尊重系统偏好并保留手动切换。动画必须支持 `prefers-reduced-motion`，音乐播放器必须使用原生可访问控件或等价语义控件，评论、搜索和导航都应支持键盘操作。
