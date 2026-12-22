const BARE_URL_RE = /^https?:\/\/\S+$/i

/**
 * Convert a raw http(s) URL used as visible link text into a concise,
 * descriptive label that satisfies SEO/accessibility link-text guidelines.
 */
export function formatBareUrlLabel(rawUrl: string): string {
  const trimmed = rawUrl.trim()
  if (!BARE_URL_RE.test(trimmed)) {
    return rawUrl
  }

  try {
    const parsed = new URL(trimmed)
    const host = parsed.hostname.replace(/^www\./i, '').toLowerCase()
    const cleanPath = parsed.pathname.replace(/\/+$/, '')

    if (host === 'doi.org' && cleanPath.length > 1) {
      return `DOI: ${cleanPath.slice(1)}`
    }

    if (host === 'arxiv.org') {
      const arxivMatch = /^\/(?:abs|pdf)\/([^/?#]+?)(?:\.pdf)?$/i.exec(cleanPath)
      if (arxivMatch) {
        return `arXiv:${arxivMatch[1]}`
      }
    }

    if (host === 'github.com') {
      const parts = cleanPath.split('/').filter(Boolean)
      if (parts.length === 2) {
        return `GitHub: ${parts[0]}/${parts[1]}`
      }
    }

    const displayPath = cleanPath === '' || cleanPath === '/' ? '' : cleanPath
    return `${host}${displayPath}${parsed.search}`
  } catch {
    return trimmed.replace(/^https?:\/\//i, '')
  }
}
