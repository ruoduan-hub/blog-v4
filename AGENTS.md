<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Architecture (`chad-lab-blog`)

Read [PRODUCT.md](./PRODUCT.md) before making UI, copy, or design decisions.

### Core Stack

- **Framework**: Next.js `16.5.3` (App Router, Turbopack, `proxy.ts`, `next/root-params`), React `19.3.1`, TypeScript `5.8`
- **Content**: Contentlayer2 `0.5.5` + MDX (`remark-gfm`, `remark-math`, `remark-github-blockquote-alert`, `rehype-katex`, `rehype-prism-plus`, `rehype-citation`)
- **Styling & UI**: Tailwind CSS v4 (`css/tailwind.css`, SPEC 02: Alabaster `#F6F6F4` / Obsidian `#0F1012` / Leica Cinnabar `#C84632`, `rounded-none`, zero shadows), `@base-ui/react`, `lucide-react`, `motion/react-m` (`LazyMotion`), `next-themes`
- **Tooling & Deployment**: Oxc (`oxlint`, `oxfmt`), Node built-in test runner (`node --test`), Husky + Commitlint + `lint-staged`, Vercel (`vercel.json` CDN caching `s-maxage=3600`)

### Directory & Routing Map

- `proxy.ts`: Next.js 16 request proxy (replaces `middleware.ts`). Keeps default Chinese (`zh`) unprefixed by transparently rewriting `/` and `/...` to `/zh/...`; 308-redirects `/zh` and `/zh/*` to unprefixed paths; passes `/en` and `/en/*` through. Matcher explicitly includes `/blog/:path*` and `/zh/blog/:path*` so dotted slugs (e.g., `/blog/vue.config`) resolve cleanly.
- `i18n/`: Zero-dependency bilingual core:
  - `i18n/config.ts`: `locales = ['zh', 'en']`, `defaultLocale = 'zh'`, `localePath()`, `stripLocalePrefix()`, `getHtmlLang()`, `getIntlLocale()`, `getOgLocale()`, `getFeedPath()`, `getSearchDocumentsPath()`, `LOCALE_COOKIE_NAME`.
  - `i18n/dictionaries/{zh,en}.ts`: Strongly typed UI dictionaries (`en satisfies Dictionary`). Adding a UI string requires updating both files.
  - `i18n/get-dictionary.ts`: Server-only helpers using `next/root-params` (`getCurrentLocale`, `getDictionary`, `getDictionarySync`, `getLocalizedSiteMetadata`).
  - `i18n/locale-context.tsx`: Minimal `'use client'` context holding only `locale: Locale` for deeply nested client islands (e.g., `components/mdx/Pre.tsx`, `components/ui/dialog.tsx`). Never import full dictionaries into it.
- `app/[locale]/`: All localized routes and root layout (`generateStaticParams` generates both `zh` and `en` statically):
  - `layout.tsx`, `page.tsx`, `Main.tsx`, `not-found.tsx`, `about/page.tsx`, `design/page.tsx`, `projects/page.tsx`, `blog/page.tsx`, `blog/page/[page]/page.tsx`, `blog/[...slug]/page.tsx`, `tags/page.tsx`, `tags/[tag]/page.tsx`, `tags/[tag]/page/[page]/page.tsx`.
- `app/` root (non-localized): `api/newsletter/route.ts`, `robots.ts`, `sitemap.ts` (emits bilingual URLs + `alternates.languages`), `llms.txt/route.ts` & `en/llms.txt/route.ts` (`force-static` Markdown indexes following `llmstxt.org`, powered by `lib/content/llms.ts`), `seo.tsx` (`genPageMetadata` with `locale`, `pathname`, `includeLanguageAlternates`), `theme-providers.tsx`, and generated `tag-data.json`.
- `data/`:
  - `data/blog/zh/<slug>.mdx` & `data/blog/en/<slug>.en.mdx`: 1:1 paired bilingual MDX posts.
  - `data/authors/default.mdx` & `data/authors/default.en.mdx`: Localized author profiles.
  - `data/profile.ts` (`getProfile(locale)`), `data/headerNavLinks.ts` (`getHeaderNavLinks(locale)`), `data/siteMetadata.js` (CommonJS-compatible for Contentlayer and RSS scripts, with `localized.{zh,en}`).
- `contentlayer.config.ts` & `lib/content/locale-posts.ts`:
  - Computes `locale` (`'zh' | 'en'`), normalized `slug` (strips `blog/zh/`, `blog/en/`, `blog/`, and trailing `.en`), `path` (`blog/<slug>`), `urlPath` (`blog/<slug>` or `en/blog/<slug>`), `hasMath`, and `structuredData`.
  - `onSuccess` generates per-locale `app/tag-data.json` (`{ zh: {...}, en: {...} }`) and `public/search-zh.json`, `public/search-en.json` (plus backward-compatible `public/search.json`).
- `scripts/rss.mjs` (called by `scripts/postbuild.mjs`): Generates `public/feed.xml`, `public/tags/<tag>/feed.xml`, `public/en/feed.xml`, and `public/en/tags/<tag>/feed.xml`.

### Hard Engineering Guardrails

1. **Preserve Server Component & Bundle Boundaries (`tests/performance-boundaries.test.mjs`)**:
   - `components/home/LabHero.tsx`, `components/home/PostFeed.tsx`, and `layouts/ListLayoutWithTags.tsx` MUST remain Server Components (no `'use client'`).
   - `components/search/SearchDialogController.tsx` MUST keep `dynamic(() => import('./SearchDialog'))` and MUST NOT import `@base-ui/react`, `components/ui/dialog`, `filterSearchDocuments`, or `useRouter`.
   - `components/motion/HorizonCommandDial.tsx` MUST import from `motion/react-m` and load features via `MotionIsland` (`LazyMotion` + `domAnimation`), never full `motion` or `domMax`.
   - `components/ThemeSwitch.tsx` and `components/MobileNav.tsx` MUST NOT import `@headlessui/react`.
   - `LabHero` MUST NOT gate above-the-fold LCP behind `opacity-0` or `animate-hero-reveal`; `PostFeed` MUST NOT use `hover:pl-` or `group-hover:pl-`.
2. **Cross-Locale Navigation & React 19 + `next-themes`**:
   - Because `app/[locale]/layout.tsx` is a dynamic root layout containing `<ThemeProviders>`, client-side soft navigation (`router.push` / `next/link`) across locales remounts `next-themes`'s inline `<script>` and triggers a React 19 dev error.
   - Always use full document navigation (`window.location.assign` in `components/LocaleSwitch.tsx` and native `<a href>` for cross-locale fallback links in `layouts/Post*.tsx`).
3. **Giscus Comment Thread Continuity (`components/comments/GiscusComments.tsx`)**:
   - Keep `data-mapping="specific"` with `data-term="blog/<slug>"` (or `"about"` on the About page) and dynamic `data-lang` (`zh-CN` / `en`) so Chinese and English pages share one GitHub Discussion thread without fragmenting comments.
4. **Content Authoring & MDX Hygiene**:
   - Place Chinese posts in `data/blog/zh/<slug>.mdx` and English counterparts in `data/blog/en/<slug>.en.mdx` with `lang: en`, identical `<slug>`, and matching `date`/`draft`/`images`/`authors`/`layout`.
   - Escape bare `<` / `<=` in MDX prose (e.g., `&lt;=`) and preserve LaTeX (`$...$` / `$$...$$`) and code fences cleanly.
   - Avoid em-dashes (`—`) in UI dictionaries and prose per `PRODUCT.md` (explicit literary attribution formatting excepted).
   - Run `contentlayer2 build` after editing `data/blog/**` or `data/authors/**` so `.contentlayer/`, `app/tag-data.json`, and `public/search-*.json` stay synchronized.
5. **Security & Static Config**:
   - Keep Giscus and analytics configuration in environment variables (`NEXT_PUBLIC_GISCUS_*`); never hardcode secrets or tokens in source files.
   - Note that `proxy.ts` requires a server/edge runtime (Vercel/Node) and does not run under `EXPORT=1` (`output: 'export'`).

### Commands & Verification

```bash
yarn dev            # Start local dev server (scripts/dev.mjs)
yarn build          # contentlayer2 build && next build && node ./scripts/postbuild.mjs
yarn typecheck      # tsc --noEmit
yarn lint           # oxlint .
yarn format:check   # oxfmt --check
yarn test           # node --test tests/*.test.mjs
```

- **Apple Silicon / Volta Note**: Native bindings (`oxlint`, `oxfmt`, `@next/swc`) are `arm64`. If the default Volta `node` resolves to `x64`, prepend an `arm64` Node binary (e.g., `PATH="/usr/local/bin:$PATH"`) when running CLI checks or builds.
- **Commits**: Follow Conventional Commits (`.commitlintrc.json`: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`). Husky + `lint-staged` automatically run `oxlint --fix` and `oxfmt` on staged files.
