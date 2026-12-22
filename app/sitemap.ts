import { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'
import { localePath } from 'i18n/config'
import { resolveBlogLocale } from '@/lib/content/locale-posts'

export const dynamic = 'force-static'

const STATIC_ROUTES = ['/', '/blog', '/tags', '/about', '/design', '/projects'] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl
  const today = new Date().toISOString().split('T')[0]

  const staticRoutes: MetadataRoute.Sitemap = STATIC_ROUTES.flatMap((route) => {
    const zhUrl = `${siteUrl}${localePath(route, 'zh')}`
    const enUrl = `${siteUrl}${localePath(route, 'en')}`
    const alternates = {
      languages: {
        'zh-CN': zhUrl,
        en: enUrl,
      },
    }

    return [
      {
        url: zhUrl,
        lastModified: today,
        alternates,
      },
      {
        url: enUrl,
        lastModified: today,
        alternates,
      },
    ]
  })

  const publishedBlogs = allBlogs.filter((post) => !post.draft)
  const localesBySlug = new Map<string, Set<'zh' | 'en'>>()

  for (const post of publishedBlogs) {
    const postLocale = resolveBlogLocale(post)
    const set = localesBySlug.get(post.slug) ?? new Set<'zh' | 'en'>()
    set.add(postLocale)
    localesBySlug.set(post.slug, set)
  }

  const blogRoutes: MetadataRoute.Sitemap = publishedBlogs.map((post) => {
    const postLocale = resolveBlogLocale(post)
    const availableLocales = localesBySlug.get(post.slug)
    const hasBoth = Boolean(availableLocales?.has('zh') && availableLocales?.has('en'))
    const zhUrl = `${siteUrl}${localePath(`/blog/${post.slug}`, 'zh')}`
    const enUrl = `${siteUrl}${localePath(`/blog/${post.slug}`, 'en')}`

    return {
      url: postLocale === 'en' ? enUrl : zhUrl,
      lastModified: post.lastmod || post.date,
      ...(hasBoth
        ? {
            alternates: {
              languages: {
                'zh-CN': zhUrl,
                en: enUrl,
              },
            },
          }
        : {}),
    }
  })

  return [...staticRoutes, ...blogRoutes]
}
