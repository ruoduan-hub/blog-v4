import type { ComponentProps } from 'react'
import TOCInline from '@/components/mdx/TOCInline'
import Pre from '@/components/mdx/Pre'
import BlogNewsletterForm from '@/components/newsletter/BlogNewsletterForm'
import type { MDXComponents } from 'mdx/types'
import { defaultLocale, type Locale } from 'i18n/config'
import Image from './Image'
import CustomLink from './Link'
import TableWrapper from './TableWrapper'
import { ProseIframe } from './mdx/ProseIframe'
import { ProseImage } from './mdx/ProseImage'

export function getMDXComponents(locale: Locale = defaultLocale): MDXComponents {
  return {
    Image,
    TOCInline: (props: ComponentProps<typeof TOCInline>) => (
      <TOCInline {...props} locale={props.locale ?? locale} />
    ),
    a: CustomLink,
    img: ProseImage,
    iframe: (props: ComponentProps<typeof ProseIframe>) => (
      <ProseIframe {...props} locale={props.locale ?? locale} />
    ),
    pre: Pre,
    table: TableWrapper,
    BlogNewsletterForm: (props: ComponentProps<typeof BlogNewsletterForm>) => (
      <BlogNewsletterForm {...props} locale={props.locale ?? locale} />
    ),
  }
}

export const components: MDXComponents = getMDXComponents(defaultLocale)
