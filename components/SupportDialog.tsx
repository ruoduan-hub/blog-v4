'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

export type SupportDialogCopy = {
  dialogTitle: string
  dialogDescription: string
  wechatLabel: string
  alipayLabel: string
  qrAlt: (label: string) => string
  scanHint: (label: string) => string
}

type SupportDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  copy: SupportDialogCopy
}

export function SupportDialog({ open, onOpenChange, copy }: SupportDialogProps) {
  const [activeTab, setActiveTab] = useState<'wechat' | 'alipay'>('wechat')

  const qrItems = [
    { key: 'wechat' as const, src: '/static/about/we_p.png', label: copy.wechatLabel },
    { key: 'alipay' as const, src: '/static/about/al_p.png', label: copy.alipayLabel },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-none border-[#C5C6C0] bg-[#FDFDFC] dark:border-[#343842] dark:bg-[#16181C]">
        <DialogHeader>
          <DialogTitle className="text-center text-lg text-gray-950 dark:text-gray-50">
            {copy.dialogTitle}
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600 dark:text-gray-400">
            {copy.dialogDescription}
          </DialogDescription>
        </DialogHeader>

        {/* Segmented switcher for payment QR codes */}
        <div className="mx-auto grid w-full max-w-[280px] grid-cols-2 gap-px border border-[#C5C6C0] bg-[#DFDFDA] dark:border-[#343842] dark:bg-[#23262D]">
          {qrItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveTab(item.key)}
              className={`cursor-pointer rounded-none py-2 text-sm font-medium transition-colors ${
                activeTab === item.key
                  ? 'bg-primary-600 text-white'
                  : 'bg-[#FDFDFC] text-gray-700 hover:bg-[#ECECE8] dark:bg-[#16181C] dark:text-gray-300 dark:hover:bg-[#1E2026]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* QR code kept on a crisp white surface for reliable scanning */}
        {qrItems.map(
          (item) =>
            activeTab === item.key && (
              <div key={item.key} className="mt-2">
                <div className="relative mx-auto aspect-square w-full max-w-[240px] overflow-hidden rounded-none border border-[#C5C6C0] bg-white p-4">
                  <Image
                    src={item.src}
                    alt={copy.qrAlt(item.label)}
                    fill
                    className="object-contain"
                    sizes="240px"
                  />
                </div>
                <p className="mt-3 text-center text-xs text-gray-600 dark:text-gray-400">
                  {copy.scanHint(item.label)}
                </p>
              </div>
            )
        )}
      </DialogContent>
    </Dialog>
  )
}
