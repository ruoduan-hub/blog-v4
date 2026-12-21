import { DesignSystemPage } from '@/components/design/DesignSystemPage'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '设计体系',
  description: 'CHAD LAB 轻机械精密仪表美学：0px 工业直边、双主题色板、徕卡朱砂与中文排印规范。',
})

export default function DesignPage() {
  return <DesignSystemPage />
}
