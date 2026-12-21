import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function PageTitle({ children }: Props) {
  return (
    <h1 className="text-balance text-3xl leading-tight font-semibold tracking-[-0.025em] text-gray-950 sm:text-4xl dark:text-gray-50">
      {children}
    </h1>
  )
}
