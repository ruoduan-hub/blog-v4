'use client'

import { LazyMotion, MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'

// Dynamically splits domAnimation out of the initial JS chunk and isolates Motion strictly to wrapped islands (0 KB on inner reading routes).
const loadDomAnimation = () => import('@/lib/motion-features').then((mod) => mod.default)

export function MotionIsland({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadDomAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
