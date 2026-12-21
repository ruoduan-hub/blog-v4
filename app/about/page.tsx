import { AboutPage } from '@/components/about/AboutPage'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '关于我',
  description:
    '关于若端（Chad）：AI Agent 开发工程师，专注 Agent 架构编排、Tool Use 与 MCP、上下文工程、LLM 评估与全栈工程落地。',
})

export default function Page() {
  return <AboutPage />
}
