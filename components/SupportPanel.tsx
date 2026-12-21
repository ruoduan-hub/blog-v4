'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronRight, Coffee } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog'

const QR_ITEMS = [
  { key: 'wechat' as const, src: '/static/about/we_p.png', label: '微信赞赏' },
  { key: 'alipay' as const, src: '/static/about/al_p.png', label: '支付宝赞赏' },
]

export function SupportPanel() {
  const [activeTab, setActiveTab] = useState<'wechat' | 'alipay'>('wechat')

  return (
    <section className="py-10">
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-gray-950 dark:text-gray-50">
          赞赏支持
        </h2>
        <p className="mt-2 max-w-lg text-sm leading-7 text-gray-600 dark:text-gray-400">
          如果这些实验笔记对你有所帮助，欢迎请作者喝杯咖啡。
        </p>
      </div>

      <Dialog>
        <DialogTrigger className="group hover:border-primary-300 hover:bg-primary-50/40 dark:hover:border-primary-800 dark:hover:bg-primary-950/30 inline-flex cursor-pointer items-center gap-3.5 rounded-lg border border-gray-200 bg-white px-5 py-3.5 text-left transition-colors active:scale-[0.98] dark:border-gray-800 dark:bg-gray-950">
          <span className="bg-primary-50 text-primary-700 border-primary-200/80 dark:bg-primary-950 dark:text-primary-300 dark:border-primary-800/80 flex size-9 shrink-0 items-center justify-center rounded-md border">
            <Coffee aria-hidden="true" className="size-4" strokeWidth={1.75} />
          </span>

          <span className="flex flex-col items-start">
            <span className="text-sm font-semibold text-gray-950 dark:text-gray-50">
              请作者喝杯咖啡
            </span>
            <span className="text-xs text-gray-600 dark:text-gray-400">支持持续输出技术笔记</span>
          </span>

          <ChevronRight
            aria-hidden="true"
            className="group-hover:text-primary-600 dark:group-hover:text-primary-400 ml-2 size-4 text-gray-400 transition-transform group-hover:translate-x-0.5 dark:text-gray-500"
            strokeWidth={1.75}
          />
        </DialogTrigger>

        <DialogContent className="max-w-md rounded-lg border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
          <DialogHeader>
            <DialogTitle className="text-center text-lg text-gray-950 dark:text-gray-50">
              感谢你的支持
            </DialogTitle>
            <DialogDescription className="text-center text-gray-600 dark:text-gray-400">
              每一份赞赏都是持续写作与开源实验的动力
            </DialogDescription>
          </DialogHeader>

          {/* Segmented switcher for payment QR codes */}
          <div className="mx-auto flex w-full max-w-[280px] rounded-lg border border-gray-200 bg-gray-50 p-1 dark:border-gray-800 dark:bg-gray-900">
            {QR_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={`flex-1 cursor-pointer rounded-md py-2 text-sm font-medium transition-colors ${
                  activeTab === item.key
                    ? 'bg-white text-primary-700 ring-1 ring-gray-200 dark:bg-gray-950 dark:text-primary-300 dark:ring-gray-700'
                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* QR code kept on a crisp white surface for reliable scanning */}
          {QR_ITEMS.map(
            (item) =>
              activeTab === item.key && (
                <div key={item.key} className="mt-2">
                  <div className="relative mx-auto aspect-square w-full max-w-[240px] overflow-hidden rounded-lg border border-gray-200 bg-white p-4">
                    <Image
                      src={item.src}
                      alt={`${item.label}二维码`}
                      fill
                      className="object-contain"
                      sizes="240px"
                    />
                  </div>
                  <p className="mt-3 text-center text-xs text-gray-600 dark:text-gray-400">
                    打开{item.label}扫一扫
                  </p>
                </div>
              )
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
