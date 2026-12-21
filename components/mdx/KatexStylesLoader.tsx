'use client'

import dynamic from 'next/dynamic'

const KatexStyles = dynamic(() => import('./KatexStyles'), {
  ssr: false,
})

export function KatexStylesLoader() {
  return <KatexStyles />
}

export default KatexStylesLoader
