import { createLlmsTxtResponse } from '@/lib/content/llms-route'

export const dynamic = 'force-static'

export function GET() {
  return createLlmsTxtResponse('zh')
}
