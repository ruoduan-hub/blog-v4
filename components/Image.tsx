import NextImage, { ImageProps } from 'next/image'

const basePath = process.env.BASE_PATH

const Image = ({ src, sizes, loading, unoptimized, className, ...rest }: ImageProps) => {
  const resolvedSrc = typeof src === 'string' ? `${basePath || ''}${src}` : src
  const isUnoptimizedFormat =
    typeof resolvedSrc === 'string' && /\.(?:gif|svg)(?:$|[?#])/i.test(resolvedSrc)

  return (
    <NextImage
      src={resolvedSrc}
      sizes={sizes ?? '(max-width: 768px) 100vw, 720px'}
      loading={loading ?? (rest.priority ? undefined : 'lazy')}
      unoptimized={unoptimized ?? isUnoptimizedFormat}
      className={className ?? 'my-6 h-auto max-w-full'}
      {...rest}
    />
  )
}

export default Image
