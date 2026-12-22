import { allBlogs } from 'contentlayer/generated'
import { getProfile } from '@/data/profile'
import siteMetadata from '@/data/siteMetadata'
import type { Locale } from 'i18n/config'
import { buildLlmsTxt } from './llms'

export function createLlmsTxtResponse(locale: Locale): Response {
  const profile = getProfile(locale)
  const localizedMeta = siteMetadata.localized?.[locale]

  const body = buildLlmsTxt({
    locale,
    posts: allBlogs,
    site: {
      headerTitle: siteMetadata.headerTitle,
      title: localizedMeta?.title || siteMetadata.title,
      description: localizedMeta?.description || siteMetadata.description,
      siteUrl: siteMetadata.siteUrl,
      authorName: profile.name,
      authorTitle: profile.title,
      focusAreas: profile.focusAreas,
    },
  })

  return new Response(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  })
}
