import 'css/prism.css'

import { getMDXComponents } from '@/components/MDXComponents'
import { KatexStylesLoader } from '@/components/mdx/KatexStylesLoader'
import { MDXLayoutRenderer } from '@/lib/mdx/mdx-layout-renderer'
import { coreContent } from '@/lib/content/core.mjs'
import {
  findAuthorByLocale,
  findPostByLocaleAndSlug,
  getAllCanonicalSlugs,
  getPostsByLocale,
} from '@/lib/content/locale-posts'
import { allBlogs, allAuthors } from 'contentlayer/generated'
import type { Authors, Blog } from 'contentlayer/generated'
import PostSimple from '@/layouts/PostSimple'
import PostLayout from '@/layouts/PostLayout'
import PostBanner from '@/layouts/PostBanner'
import type { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'
import { notFound } from 'next/navigation'
import { getOgLocale, isValidLocale, localePath } from 'i18n/config'

const defaultLayout = 'PostLayout'
const layouts = {
  PostSimple,
  PostLayout,
  PostBanner,
}

type BlogWithMath = Blog & { hasMath?: boolean }

export async function generateMetadata(props: {
  params: Promise<{ locale: string; slug: string[] }>
}): Promise<Metadata | undefined> {
  const params = await props.params
  if (!isValidLocale(params.locale)) {
    notFound()
  }

  const locale = params.locale
  const slug = decodeURI(params.slug.join('/'))
  const resolved = findPostByLocaleAndSlug(allBlogs, locale, slug)
  if (!resolved) {
    return
  }

  const { post, isFallback, hasCounterpart } = resolved
  const authorList = post.authors || ['default']
  const authorDetails = authorList
    .map((author) => findAuthorByLocale(allAuthors, author, locale))
    .filter((author): author is Authors => Boolean(author))
    .map((author) => coreContent(author))

  const publishedAt = new Date(post.date).toISOString()
  const modifiedAt = new Date(post.lastmod || post.date).toISOString()
  const authors = authorDetails
    .map((author) => author.name)
    .filter((author): author is string => Boolean(author))
  let imageList = [siteMetadata.socialBanner]
  if (post.images) {
    imageList = typeof post.images === 'string' ? [post.images] : post.images
  }
  const ogImages = imageList.map((img) => {
    return {
      url: img && img.includes('http') ? img : siteMetadata.siteUrl + img,
    }
  })

  const zhUrl = `${siteMetadata.siteUrl}${localePath(`/blog/${slug}`, 'zh')}`
  const enUrl = `${siteMetadata.siteUrl}${localePath(`/blog/${slug}`, 'en')}`
  const canonicalUrl = isFallback && locale === 'en' ? zhUrl : locale === 'en' ? enUrl : zhUrl

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: canonicalUrl,
      ...(hasCounterpart
        ? {
            languages: {
              'zh-CN': zhUrl,
              en: enUrl,
              'x-default': zhUrl,
            },
          }
        : {}),
    },
    openGraph: {
      title: post.title,
      description: post.summary,
      siteName: siteMetadata.title,
      locale: getOgLocale(locale),
      type: 'article',
      publishedTime: publishedAt,
      modifiedTime: modifiedAt,
      url: canonicalUrl,
      images: ogImages,
      authors: authors.length > 0 ? authors : [siteMetadata.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images: imageList,
    },
  }
}

export const generateStaticParams = async () => {
  return getAllCanonicalSlugs(allBlogs).map((postSlug) => ({
    slug: postSlug.split('/').map((name) => decodeURI(name)),
  }))
}

export default async function Page(props: { params: Promise<{ locale: string; slug: string[] }> }) {
  const params = await props.params
  if (!isValidLocale(params.locale)) {
    notFound()
  }

  const locale = params.locale
  const slug = decodeURI(params.slug.join('/'))
  const resolved = findPostByLocaleAndSlug(allBlogs, locale, slug)
  if (!resolved) {
    return notFound()
  }

  const { post: resolvedPost, isFallback } = resolved
  const post = resolvedPost as BlogWithMath
  const sortedLocaleContents = getPostsByLocale(allBlogs, locale)
  const postIndex = isFallback ? -1 : sortedLocaleContents.findIndex((p) => p.slug === slug)

  const prev = postIndex >= 0 ? sortedLocaleContents[postIndex + 1] : undefined
  const next = postIndex >= 0 ? sortedLocaleContents[postIndex - 1] : undefined

  const authorList = post.authors || ['default']
  const authorDetails = authorList
    .map((author) => findAuthorByLocale(allAuthors, author, locale))
    .filter((author): author is Authors => Boolean(author))
    .map((author) => coreContent(author))

  const mainContent = coreContent(post)
  const jsonLd = {
    ...post.structuredData,
    author: authorDetails.map((author) => ({
      '@type': 'Person',
      name: author.name,
    })),
  }

  const Layout = layouts[post.layout || defaultLayout]

  return (
    <>
      {post.hasMath && <KatexStylesLoader />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Layout
        content={mainContent}
        authorDetails={authorDetails}
        next={next}
        prev={prev}
        locale={locale}
        isFallback={isFallback}
      >
        <MDXLayoutRenderer
          code={post.body.code}
          components={getMDXComponents(locale)}
          toc={post.toc}
        />
      </Layout>
    </>
  )
}
