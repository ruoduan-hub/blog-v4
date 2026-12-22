'use client'

import {
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import * as m from 'motion/react-m'
import { useRouter } from 'next/navigation'
import {
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import Link from '@/components/Link'
import { openSearchDialog } from '@/components/search/SearchDialogController'
import { localePath, type Locale } from 'i18n/config'
import { useLocale } from 'i18n/locale-context'
import { MotionIsland } from './MotionIsland'

export type HorizonCommandDialProps = {
  postCount: number
  tagCount: number
  trackCount: number
  locale?: Locale
}

const DIAL_COPY: Record<
  Locale,
  {
    commandBarAriaLabel: string
    rangeAriaLabel: string
    currentTickPrefix: string
    comma: string
    blogLabel: string
    blogMeta: (count: number) => string
    blogDesc: (count: number) => string
    blogAction: string
    tagsLabel: string
    tagsMeta: (count: number) => string
    tagsDesc: (count: number) => string
    tagsAction: string
    searchLabel: string
    searchDesc: string
    searchAction: string
    aboutLabel: string
    aboutMeta: (count: string) => string
    aboutDesc: (count: string) => string
    aboutAction: string
    designLabel: string
    designDesc: string
    designAction: string
  }
> = {
  zh: {
    commandBarAriaLabel: 'CHAD LAB 交互指令栏',
    rangeAriaLabel: 'CHAD LAB 水平交互指令码表刻度',
    currentTickPrefix: '当前刻度：',
    comma: '，',
    blogLabel: '文章',
    blogMeta: (count) => `${count} 篇`,
    blogDesc: (count) => `全部文章 (${count})`,
    blogAction: '进入文章',
    tagsLabel: '标签',
    tagsMeta: (count) => `${count} 个`,
    tagsDesc: (count) => `标签索引 (${count})`,
    tagsAction: '浏览标签',
    searchLabel: '搜索',
    searchDesc: '全站检索',
    searchAction: '打开搜索',
    aboutLabel: '关于',
    aboutMeta: (count) => `${count} 曲目`,
    aboutDesc: (count) => `关于与曲目 (${count})`,
    aboutAction: '查看关于',
    designLabel: '设计',
    designDesc: '设计体系',
    designAction: '查看规范',
  },
  en: {
    commandBarAriaLabel: 'CHAD LAB command bar',
    rangeAriaLabel: 'CHAD LAB horizontal command dial',
    currentTickPrefix: 'Current station: ',
    comma: ', ',
    blogLabel: 'Blog',
    blogMeta: (count) => `${count} posts`,
    blogDesc: (count) => `All posts (${count})`,
    blogAction: 'Open Blog',
    tagsLabel: 'Tags',
    tagsMeta: (count) => `${count} tags`,
    tagsDesc: (count) => `Tag index (${count})`,
    tagsAction: 'Browse Tags',
    searchLabel: 'Search',
    searchDesc: 'Site-wide search',
    searchAction: 'Open Search',
    aboutLabel: 'About',
    aboutMeta: (count) => `${count} tracks`,
    aboutDesc: (count) => `About & tracks (${count})`,
    aboutAction: 'View About',
    designLabel: 'Design',
    designDesc: 'Design system',
    designAction: 'View Spec',
  },
}

type StationKind = 'link' | 'search'

type DialStation = {
  id: string
  code: string
  label: string
  enLabel: string
  meta: string
  kind: StationKind
  href?: string
  channelCode: string
  description: string
  actionShort: string
}

const STATION_COUNT = 5
const STEP_DEG = 24
const CYCLE_DEG = STATION_COUNT * STEP_DEG // 120 deg per 5-station cycle; 3 cycles = 360 deg
const DRAG_THRESHOLD_PX = 6
const WHEEL_STEP_PX = 48

const ECHO_OFFSETS = [
  { factor: 0.25, weight: 0.34 },
  { factor: 0.5, weight: 0.24 },
  { factor: 0.75, weight: 0.16 },
  { factor: 1.0, weight: 0.09 },
] as const

const RING_SLOTS = Array.from({ length: 15 }, (_, idx) => ({
  slotIndex: idx,
  stationIndex: idx % STATION_COUNT,
  angleDeg: idx * STEP_DEG,
  degreeText: String(idx * STEP_DEG).padStart(3, '0'),
}))

const HALF_STEP_MARKERS = Array.from({ length: 15 }, (_, idx) => {
  const angleDeg = idx * STEP_DEG + 12
  return {
    angleDeg,
    degreeText: String(angleDeg).padStart(3, '0'),
  }
})

// Precompute 360-degree horological graduations into 4 compact SVG paths (reduces 1800 DOM lines to 20 paths)
function buildRadialTickPath(
  degrees: number[],
  rOuter: number,
  rInner: number,
  center = 600
): string {
  const segments: string[] = []
  for (const deg of degrees) {
    // Offset by -90 deg so 0 deg aligns with 12 o'clock instead of SVG's default 3 o'clock axis
    const rad = ((deg - 90) * Math.PI) / 180
    const cos = Math.cos(rad)
    const sin = Math.sin(rad)
    const x1 = (center + rOuter * cos).toFixed(2)
    const y1 = (center + rOuter * sin).toFixed(2)
    const x2 = (center + rInner * cos).toFixed(2)
    const y2 = (center + rInner * sin).toFixed(2)
    segments.push(`M${x1} ${y1}L${x2} ${y2}`)
  }
  return segments.join('')
}

const MICRO_TICK_DEGS: number[] = []
const SUB_TICK_DEGS: number[] = []
const HALF_TICK_DEGS: number[] = []
const MAJOR_TICK_DEGS: number[] = []

for (let deg = 0; deg < 360; deg += 1) {
  if (deg % STEP_DEG === 0) {
    MAJOR_TICK_DEGS.push(deg)
  } else if (deg % 12 === 0) {
    HALF_TICK_DEGS.push(deg)
  } else if (deg % 4 === 0) {
    SUB_TICK_DEGS.push(deg)
  } else {
    MICRO_TICK_DEGS.push(deg)
  }
}

const MICRO_TICKS_PATH = buildRadialTickPath(MICRO_TICK_DEGS, 578, 569) // 1 deg: y=22..31
const SUB_TICKS_PATH = buildRadialTickPath(SUB_TICK_DEGS, 578, 562) // 4 deg: y=22..38
const HALF_TICKS_PATH = buildRadialTickPath(HALF_TICK_DEGS, 578, 552) // 12 deg: y=22..48
const MAJOR_TICKS_PATH = buildRadialTickPath(MAJOR_TICK_DEGS, 580, 545) // 24 deg: y=20..55

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

function normalizeStationIndex(angleDeg: number): number {
  const step = Math.round(-angleDeg / STEP_DEG)
  return ((step % STATION_COUNT) + STATION_COUNT) % STATION_COUNT
}

function shortestTargetAngle(currentAngle: number, targetIndex: number): number {
  const desiredMod = (((-targetIndex * STEP_DEG) % CYCLE_DEG) + CYCLE_DEG) % CYCLE_DEG
  const currentMod = ((currentAngle % CYCLE_DEG) + CYCLE_DEG) % CYCLE_DEG
  let delta = desiredMod - currentMod
  if (delta > CYCLE_DEG / 2) delta -= CYCLE_DEG
  if (delta < -CYCLE_DEG / 2) delta += CYCLE_DEG
  return currentAngle + delta
}

function formatAzimuth(angleDeg: number): string {
  const normalized = (((-angleDeg % 360) + 360) % 360).toFixed(1)
  return normalized.padStart(5, '0')
}

function RotorGraphic({
  stations,
  activeIndex,
  mode,
}: {
  stations: DialStation[]
  activeIndex: number
  mode: 'primary' | 'echo'
}) {
  const isPrimary = mode === 'primary'

  return (
    <svg
      viewBox="0 0 1200 1200"
      aria-hidden="true"
      shapeRendering="geometricPrecision"
      className="h-full w-full overflow-visible select-none"
    >
      {isPrimary && (
        <defs>
          <radialGradient id="chad-dial-face-light" cx="50%" cy="50%" r="50%">
            <stop offset="76%" stopColor="#ECECE8" />
            <stop offset="88%" stopColor="#F5F5F2" />
            <stop offset="100%" stopColor="#FDFDFC" />
          </radialGradient>
          <radialGradient id="chad-dial-face-dark" cx="50%" cy="50%" r="50%">
            <stop offset="76%" stopColor="#121418" />
            <stop offset="89%" stopColor="#17191E" />
            <stop offset="100%" stopColor="#1E2026" />
          </radialGradient>
        </defs>
      )}

      {/* Concentric machined horological bezel rings (primary layer only so echoes stay crisp) */}
      {isPrimary && (
        <>
          <circle
            cx="600"
            cy="600"
            r="586"
            fill="url(#chad-dial-face-light)"
            className="stroke-[#C5C6C0] dark:hidden"
            strokeWidth="1.25"
          />
          <circle
            cx="600"
            cy="600"
            r="586"
            fill="url(#chad-dial-face-dark)"
            className="hidden stroke-[#343842] dark:block"
            strokeWidth="1.25"
          />
          <circle
            cx="600"
            cy="600"
            r="584.5"
            fill="none"
            className="stroke-[#FFFFFF]/80 dark:stroke-[#FFFFFF]/8"
            strokeWidth="0.75"
          />
          <circle
            cx="600"
            cy="600"
            r="578"
            fill="none"
            className="stroke-[#DFDFDA] dark:stroke-[#23262D]"
            strokeWidth="0.75"
          />
          <circle
            cx="600"
            cy="600"
            r="542"
            fill="none"
            className="stroke-[#DFDFDA] dark:stroke-[#23262D]"
            strokeWidth="0.75"
          />
          <circle
            cx="600"
            cy="600"
            r="456"
            className="fill-[#E4E4DF] stroke-[#C5C6C0] dark:fill-[#0B0C0E] dark:stroke-[#23262D]"
            strokeWidth="1"
          />
          <circle
            cx="600"
            cy="600"
            r="446"
            fill="none"
            strokeDasharray="1.5 4.5"
            className="stroke-[#B4B6B0] dark:stroke-[#343842]"
            strokeWidth="0.75"
          />
          <circle
            cx="600"
            cy="600"
            r="428"
            fill="none"
            className="stroke-[#D4D5CF] dark:stroke-[#1B1E24]"
            strokeWidth="0.6"
          />
        </>
      )}

      {/* 4-tier 360-degree horological graduation paths */}
      <g fill="none">
        {isPrimary && (
          <path
            d={MICRO_TICKS_PATH}
            strokeWidth="0.65"
            className="stroke-[#C7C8C2] dark:stroke-[#2C3038]"
          />
        )}
        <path
          d={SUB_TICKS_PATH}
          strokeWidth="0.9"
          className="stroke-[#96999E] dark:stroke-[#464C58]"
        />
        <path
          d={HALF_TICKS_PATH}
          strokeWidth="1.15"
          className="stroke-[#5D6169] dark:stroke-[#7B8290]"
        />
        <path
          d={MAJOR_TICKS_PATH}
          strokeWidth="1.5"
          className="stroke-[#141517] dark:stroke-[#F2F3F5]"
        />
      </g>

      {/* Subtle 12-degree mid-scale numerals (primary layer only) */}
      {isPrimary && (
        <g>
          {HALF_STEP_MARKERS.map(({ angleDeg, degreeText }) => (
            <text
              key={angleDeg}
              x="600"
              y="63"
              textAnchor="middle"
              transform={`rotate(${angleDeg} 600 600)`}
              className="fill-[#858890] font-mono text-[9.5px] tracking-[0.06em] dark:fill-[#5E6470]"
            >
              {degreeText}
            </text>
          ))}
        </g>
      )}

      {/* Etched station legends, active diamond calibration pip & degree indices */}
      <g>
        {RING_SLOTS.map(({ slotIndex, stationIndex, angleDeg, degreeText }) => {
          const station = stations[stationIndex]
          const isActiveStation = isPrimary && stationIndex === activeIndex

          return (
            <g key={slotIndex} transform={`rotate(${angleDeg} 600 600)`}>
              {isPrimary && (
                <>
                  {/* 3x3 precision diamond calibration marker on outer rim */}
                  <polygon
                    points="600,12 602.2,14.2 600,16.4 597.8,14.2"
                    className={
                      isActiveStation
                        ? 'fill-primary-500 dark:fill-primary-400'
                        : 'fill-[#96999E] dark:fill-[#464C58]'
                    }
                  />
                  {/* Active station major tick highlight */}
                  {isActiveStation && (
                    <line
                      x1="600"
                      y1="20"
                      x2="600"
                      y2="55"
                      strokeWidth="1.75"
                      className="stroke-primary-500 dark:stroke-primary-400"
                    />
                  )}
                  {/* Etched degree index */}
                  <text
                    x="600"
                    y="70"
                    textAnchor="middle"
                    className={
                      isActiveStation
                        ? 'fill-primary-700 dark:fill-primary-400 font-mono text-[10px] font-semibold tracking-[0.08em]'
                        : 'fill-[#5D6169] font-mono text-[9.5px] tracking-[0.08em] dark:fill-[#7B8290]'
                    }
                  >
                    {degreeText}
                  </text>
                </>
              )}

              {/* Primary Chinese/code station legend */}
              <text
                x="600"
                y="96"
                textAnchor="middle"
                className={
                  isActiveStation
                    ? 'fill-primary-700 dark:fill-primary-400 font-sans text-[14.5px] font-semibold tracking-[0.02em]'
                    : 'fill-[#1C1E22] font-sans text-[14px] font-medium tracking-[0.02em] dark:fill-[#D5D8DE]'
                }
              >
                {`${station.code} ${station.label}`}
              </text>

              {/* Micro mono English + metric legend */}
              <text
                x="600"
                y="115"
                textAnchor="middle"
                className={
                  isActiveStation
                    ? 'fill-primary-600 dark:fill-primary-300 font-mono text-[10.5px] font-medium tracking-[0.07em]'
                    : 'fill-[#5D6169] font-mono text-[10.5px] tracking-[0.07em] dark:fill-[#8E939E]'
                }
              >
                {`${station.enLabel} · ${station.meta}`}
              </text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}

function ShutterEchoLayer({
  smoothAngle,
  shutterArc,
  factor,
  weight,
  stations,
  activeIndex,
  reducedMotion,
}: {
  smoothAngle: MotionValue<number>
  shutterArc: MotionValue<number>
  factor: number
  weight: number
  stations: DialStation[]
  activeIndex: number
  reducedMotion: boolean
}) {
  // 4-layer GPU shutter-echo: trails behind smoothAngle by `arc * factor` using only rotate + opacity (zero filter: blur())
  const echoAngle = useTransform(
    [smoothAngle, shutterArc],
    ([angle, arc]: number[]) => angle - arc * factor
  )
  const echoOpacity = useTransform(shutterArc, (arc) => {
    if (reducedMotion) return 0
    const magnitude = Math.abs(arc)
    if (magnitude < 0.3) return 0
    return clamp((magnitude - 0.3) / 10, 0, 1) * weight
  })

  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 will-change-transform"
      style={{ rotate: echoAngle, opacity: echoOpacity }}
    >
      <RotorGraphic stations={stations} activeIndex={activeIndex} mode="echo" />
    </m.div>
  )
}

function HorizonCommandDialInner({
  postCount,
  tagCount,
  trackCount,
  locale,
}: HorizonCommandDialProps) {
  const contextLocale = useLocale()
  const activeLocale = locale ?? contextLocale
  const copy = DIAL_COPY[activeLocale]

  const router = useRouter()
  const prefersReducedMotion = Boolean(useReducedMotion())

  const stations = useMemo<DialStation[]>(() => {
    const blogHref = localePath('/blog', activeLocale)
    const tagsHref = localePath('/tags', activeLocale)
    const aboutHref = localePath('/about', activeLocale)
    const designHref = localePath('/design', activeLocale)
    const paddedTracks = String(trackCount).padStart(2, '0')

    return [
      {
        id: 'blog',
        code: '01',
        label: copy.blogLabel,
        enLabel: 'BLOG',
        meta: copy.blogMeta(postCount),
        kind: 'link',
        href: blogHref,
        channelCode: `CH-01 // ${blogHref}`,
        description: copy.blogDesc(postCount),
        actionShort: copy.blogAction,
      },
      {
        id: 'tags',
        code: '02',
        label: copy.tagsLabel,
        enLabel: 'TAGS',
        meta: copy.tagsMeta(tagCount),
        kind: 'link',
        href: tagsHref,
        channelCode: `CH-02 // ${tagsHref}`,
        description: copy.tagsDesc(tagCount),
        actionShort: copy.tagsAction,
      },
      {
        id: 'search',
        code: '03',
        label: copy.searchLabel,
        enLabel: 'SEARCH',
        meta: '⌘K',
        kind: 'search',
        channelCode: 'CH-03 // ⌘K',
        description: copy.searchDesc,
        actionShort: copy.searchAction,
      },
      {
        id: 'about',
        code: '04',
        label: copy.aboutLabel,
        enLabel: 'ABOUT',
        meta: copy.aboutMeta(paddedTracks),
        kind: 'link',
        href: aboutHref,
        channelCode: `CH-04 // ${aboutHref}`,
        description: copy.aboutDesc(paddedTracks),
        actionShort: copy.aboutAction,
      },
      {
        id: 'design',
        code: '05',
        label: copy.designLabel,
        enLabel: 'DESIGN',
        meta: 'SPEC',
        kind: 'link',
        href: designHref,
        channelCode: `CH-05 // ${designHref}`,
        description: copy.designDesc,
        actionShort: copy.designAction,
      },
    ]
  }, [activeLocale, copy, postCount, tagCount, trackCount])

  const [activeIndex, setActiveIndex] = useState(0)
  const activeIndexRef = useRef(0)
  const dialStageRef = useRef<HTMLDivElement>(null)
  const azimuthRef = useRef<HTMLSpanElement>(null)
  const wheelAccumRef = useRef(0)

  const gestureRef = useRef({
    pointerId: -1,
    active: false,
    isDragging: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityDegPerSec: 0,
    suppressClickUntil: 0,
  })

  const targetAngle = useMotionValue(0)
  // Snappy mechanical detent flywheel tuned for crisp settle without ringing (stiffness 210, damping 24, mass 0.85)
  const smoothAngle = useSpring(targetAngle, {
    stiffness: 210,
    damping: 24,
    mass: 0.85,
  })
  const angularVelocity = useVelocity(smoothAngle)
  const shutterArc = useTransform(angularVelocity, (v) =>
    prefersReducedMotion ? 0 : clamp(v * 0.024, -22, 22)
  )
  const rimStreakOpacity = useTransform(shutterArc, (arc) => {
    if (prefersReducedMotion) return 0
    return clamp(Math.abs(arc) / 14, 0, 0.8)
  })

  useMotionValueEvent(smoothAngle, 'change', (latest) => {
    if (azimuthRef.current) {
      azimuthRef.current.textContent = `${formatAzimuth(latest)}°`
    }
  })

  const selectStation = useCallback(
    (index: number) => {
      const clampedIndex = ((index % STATION_COUNT) + STATION_COUNT) % STATION_COUNT
      activeIndexRef.current = clampedIndex
      setActiveIndex(clampedIndex)

      const nextAngle = shortestTargetAngle(targetAngle.get(), clampedIndex)
      if (prefersReducedMotion) {
        targetAngle.jump(nextAngle)
        smoothAngle.jump(nextAngle)
      } else {
        targetAngle.set(nextAngle)
      }
    },
    [prefersReducedMotion, smoothAngle, targetAngle]
  )

  const executeStation = useCallback(
    (station: DialStation) => {
      if (station.kind === 'link' && station.href) {
        router.push(station.href)
      } else if (station.kind === 'search') {
        openSearchDialog()
      }
    },
    [router]
  )

  const handleDialPointerDown = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return

    gestureRef.current = {
      pointerId: event.pointerId,
      active: true,
      isDragging: false,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocityDegPerSec: 0,
      suppressClickUntil: gestureRef.current.suppressClickUntil,
    }
  }, [])

  const handleDialPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const stage = dialStageRef.current
      if (!stage) return

      const g = gestureRef.current
      if (g.active && g.pointerId === event.pointerId) {
        const travel = Math.hypot(event.clientX - g.startX, event.clientY - g.startY)
        if (!g.isDragging && travel > DRAG_THRESHOLD_PX) {
          g.isDragging = true
          stage.setPointerCapture(event.pointerId)
        }

        if (g.isDragging) {
          const now = performance.now()
          const dt = Math.max(now - g.lastTime, 8)
          const dx = event.clientX - g.lastX
          const rect = stage.getBoundingClientRect()
          const degDelta = (dx / Math.max(rect.width, 320)) * 110
          const nextRaw = targetAngle.get() + degDelta

          if (prefersReducedMotion) {
            targetAngle.jump(nextRaw)
            smoothAngle.jump(nextRaw)
          } else {
            targetAngle.set(nextRaw)
          }

          g.velocityDegPerSec = (degDelta / dt) * 1000
          g.lastX = event.clientX
          g.lastTime = now

          const liveIdx = normalizeStationIndex(nextRaw)
          if (liveIdx !== activeIndexRef.current) {
            activeIndexRef.current = liveIdx
            setActiveIndex(liveIdx)
          }
          return
        }
      }

      // Hover-to-scroll: moving mouse across the dial immediately rolls to the matching station tick
      if (event.pointerType === 'mouse' && !g.active) {
        const rect = stage.getBoundingClientRect()
        if (rect.width <= 0) return
        const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 0.9999)
        const zoneIndex = Math.floor(ratio * STATION_COUNT)
        if (zoneIndex !== activeIndexRef.current) {
          selectStation(zoneIndex)
        }
      }
    },
    [prefersReducedMotion, selectStation, smoothAngle, targetAngle]
  )

  const finishDrag = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const g = gestureRef.current
      if (!g.active || g.pointerId !== event.pointerId) return

      const wasDragging = g.isDragging
      g.active = false
      g.isDragging = false
      g.pointerId = -1

      const stage = dialStageRef.current
      if (wasDragging && stage?.hasPointerCapture(event.pointerId)) {
        stage.releasePointerCapture(event.pointerId)
      }

      if (wasDragging) {
        g.suppressClickUntil = performance.now() + 100
        const inertiaBoost = prefersReducedMotion ? 0 : clamp(g.velocityDegPerSec * 0.18, -144, 144)
        const projected = targetAngle.get() + inertiaBoost
        const snappedStep = Math.round(projected / STEP_DEG)
        const snappedAngle = snappedStep * STEP_DEG
        const snappedIndex = normalizeStationIndex(snappedAngle)

        activeIndexRef.current = snappedIndex
        setActiveIndex(snappedIndex)
        if (prefersReducedMotion) {
          targetAngle.jump(snappedAngle)
          smoothAngle.jump(snappedAngle)
        } else {
          targetAngle.set(snappedAngle)
        }
        return
      }

      // Pointer tap (<= 6px travel) directly on the dial executes the locked station
      if (event.type === 'pointerup' && performance.now() >= g.suppressClickUntil) {
        executeStation(stations[activeIndexRef.current])
      }
    },
    [executeStation, prefersReducedMotion, smoothAngle, stations, targetAngle]
  )

  const handleRangeKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        executeStation(stations[activeIndexRef.current])
      }
    },
    [executeStation, stations]
  )

  // Native non-passive wheel listener avoids browser passive-listener warnings while never blocking vertical page scroll
  useEffect(() => {
    const stage = dialStageRef.current
    if (!stage) return

    const onWheel = (event: WheelEvent) => {
      const isHorizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY)
      if (!isHorizontal && !event.shiftKey) return

      event.preventDefault()
      const delta = isHorizontal ? event.deltaX : event.deltaY
      wheelAccumRef.current += delta

      if (Math.abs(wheelAccumRef.current) >= WHEEL_STEP_PX) {
        const direction = wheelAccumRef.current > 0 ? 1 : -1
        wheelAccumRef.current = 0
        selectStation(activeIndexRef.current + direction)
      }
    }

    stage.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      stage.removeEventListener('wheel', onWheel)
    }
  }, [selectStation])

  const activeStation = stations[activeIndex]

  return (
    <div className="w-full border-y border-[#26282C] bg-[#ECECE8] dark:border-[#343842] dark:bg-[#16181C]">
      {/* TOP COMMAND BAR: 5 integrated real page actions flush above the horological dial */}
      <nav
        aria-label={copy.commandBarAriaLabel}
        className="grid grid-cols-2 border-b border-[#DFDFDA] bg-[#ECECE8] sm:grid-cols-5 dark:border-[#23262D] dark:bg-[#16181C]"
      >
        {stations.map((station, index) => {
          const isActive = index === activeIndex
          const cellClass = [
            'group relative flex min-w-0 cursor-pointer flex-col justify-between gap-1 border-r border-b border-[#DFDFDA] px-3 py-2.5 text-left transition-colors duration-150 outline-none select-none active:scale-[0.99] sm:border-b-0 sm:px-3.5 sm:py-3 dark:border-[#23262D]',
            index === 4 ? 'col-span-2 border-r-0 border-b-0 sm:col-span-1' : '',
            index % 2 === 1 ? 'border-r-0 sm:border-r' : '',
            isActive
              ? 'bg-[#FDFDFC] text-[#141517] dark:bg-[#1E2026] dark:text-[#F2F3F5]'
              : 'bg-[#ECECE8] text-[#2F3237] hover:bg-[#F6F6F4] hover:text-[#141517] dark:bg-[#16181C] dark:text-[#9CA1AC] dark:hover:bg-[#1A1C22] dark:hover:text-[#F2F3F5]',
          ].join(' ')

          const innerContent = (
            <>
              <span
                aria-hidden="true"
                className={`absolute top-0 right-0 left-0 h-[2px] transition-colors duration-150 ${
                  isActive
                    ? 'bg-primary-500 dark:bg-primary-400'
                    : 'bg-transparent group-hover:bg-[#C5C6C0] dark:group-hover:bg-[#343842]'
                }`}
              />
              <span className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-semibold tracking-[0.06em] tabular-nums ${
                    isActive
                      ? 'text-primary-700 dark:text-primary-400'
                      : 'text-[#5D6169] dark:text-[#8E939E]'
                  }`}
                >
                  {station.code} {station.enLabel}
                </span>
                <span className="font-mono text-[11px] text-[#5D6169] tabular-nums dark:text-[#8E939E]">
                  {station.meta}
                </span>
              </span>
              <span className="flex items-center justify-between gap-2">
                <span className="truncate text-sm font-semibold tracking-tight">
                  {station.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`font-mono text-xs transition-opacity duration-150 ${
                    isActive
                      ? 'text-primary-700 dark:text-primary-400 opacity-100'
                      : 'text-[#5D6169] opacity-40 group-hover:opacity-100 dark:text-[#8E939E]'
                  }`}
                >
                  ↵
                </span>
              </span>
            </>
          )

          if (station.kind === 'link' && station.href) {
            return (
              <Link
                key={station.id}
                href={station.href}
                onMouseEnter={() => selectStation(index)}
                onFocus={() => selectStation(index)}
                className={cellClass}
              >
                {innerContent}
              </Link>
            )
          }

          return (
            <button
              key={station.id}
              type="button"
              onMouseEnter={() => selectStation(index)}
              onFocus={() => selectStation(index)}
              onClick={() => {
                selectStation(index)
                executeStation(station)
              }}
              className={cellClass}
            >
              {innerContent}
            </button>
          )
        })}
      </nav>

      {/* HOROLOGICAL HORIZON DIAL STAGE: completely unobstructed concentric arc */}
      <div
        ref={dialStageRef}
        onPointerDown={handleDialPointerDown}
        onPointerMove={handleDialPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
        className="relative h-[184px] w-full cursor-ew-resize touch-none overflow-hidden bg-[#ECECE8] select-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#C84632] has-[:focus-visible]:ring-inset sm:h-[210px] dark:bg-[#121418] dark:has-[:focus-visible]:ring-[#DF6B57]"
      >
        <input
          type="range"
          min={1}
          max={STATION_COUNT}
          step={1}
          value={activeIndex + 1}
          aria-label={copy.rangeAriaLabel}
          aria-valuetext={`${activeStation.code} ${activeStation.label} ${activeStation.enLabel}${copy.comma}${activeStation.description}`}
          onChange={(event) => selectStation(Number(event.target.value) - 1)}
          onKeyDown={handleRangeKeyDown}
          className="sr-only"
        />

        {/* Top telemetry metadata bar */}
        <div className="pointer-events-none absolute top-2.5 right-3.5 left-3.5 z-20 flex items-center justify-between font-mono text-[11px] tracking-[0.06em] text-[#5D6169] dark:text-[#8E939E]">
          <span>DIAL // 01-05</span>
          <span className="text-primary-700 dark:text-primary-400 font-medium tabular-nums">
            AZIMUTH ·{' '}
            <span ref={azimuthRef} className="inline-block min-w-[44px] text-right">
              000.0°
            </span>
          </span>
        </div>

        {/* Fixed 12 o'clock Leica vernier reticle pointer (crisp open chevron + 1px hairline) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[6px] left-1/2 z-30 flex -translate-x-1/2 flex-col items-center"
        >
          <svg
            width="16"
            height="10"
            viewBox="0 0 16 10"
            fill="none"
            className="stroke-primary-500 dark:stroke-primary-400"
          >
            <path d="M1.5 1.5L8 8.5L14.5 1.5" strokeWidth="1.5" strokeLinecap="square" />
            <circle cx="8" cy="2" r="1.25" className="fill-primary-500 dark:fill-primary-400" />
          </svg>
          <span className="bg-primary-500 dark:bg-primary-400 h-[31px] w-px sm:h-[43px] lg:h-[49px]" />
        </div>

        {/* Velocity-reactive cinnabar rim highlight */}
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18px] left-1/2 z-20 h-px w-44 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#C84632] to-transparent dark:via-[#DF6B57]"
          style={{ opacity: rimStreakOpacity }}
        />

        {/* Large cropped horological rotor (primary + 4 GPU trailing shutter echoes) */}
        <div className="pointer-events-none absolute top-[16px] left-1/2 aspect-square w-[740px] -translate-x-1/2 sm:top-[14px] sm:w-[1040px] lg:w-[1160px]">
          {ECHO_OFFSETS.map((echo) => (
            <ShutterEchoLayer
              key={echo.factor}
              smoothAngle={smoothAngle}
              shutterArc={shutterArc}
              factor={echo.factor}
              weight={echo.weight}
              stations={stations}
              activeIndex={activeIndex}
              reducedMotion={prefersReducedMotion}
            />
          ))}

          <m.div className="absolute inset-0 will-change-transform" style={{ rotate: smoothAngle }}>
            <RotorGraphic stations={stations} activeIndex={activeIndex} mode="primary" />
          </m.div>
        </div>

        {/* Subtle side vignette framing the cropped horizon arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#ECECE8] to-transparent sm:w-16 dark:from-[#121418]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#ECECE8] to-transparent sm:w-16 dark:from-[#121418]"
        />

        <output className="sr-only" aria-live="polite">
          {`${copy.currentTickPrefix}${activeStation.code} ${activeStation.label}${copy.comma}${activeStation.description}`}
        </output>
      </div>

      {/* FLUSH INTEGRATED BOTTOM STATUS STRIP: matches top command bar material & hairline craft */}
      <div className="flex min-h-[42px] items-stretch justify-between border-t border-[#DFDFDA] bg-[#ECECE8] dark:border-[#23262D] dark:bg-[#16181C]">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 px-3.5 py-2">
          <span
            aria-hidden="true"
            className="bg-primary-500 dark:bg-primary-400 size-1.5 shrink-0"
          />
          <span className="text-primary-700 dark:text-primary-400 shrink-0 font-mono text-[11px] font-semibold tracking-[0.06em] uppercase">
            {activeStation.channelCode}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-3 w-px shrink-0 bg-[#C5C6C0] sm:inline-block dark:bg-[#343842]"
          />
          <span className="truncate text-xs text-[#2F3237] dark:text-[#D5D8DE]">
            {activeStation.description}
          </span>
        </div>

        {activeStation.kind === 'link' && activeStation.href ? (
          <Link
            href={activeStation.href}
            className="hover:text-primary-700 dark:hover:text-primary-400 inline-flex shrink-0 items-center gap-2 border-l border-[#DFDFDA] px-4 font-mono text-xs font-semibold tracking-[0.04em] text-[#141517] transition-colors duration-150 hover:bg-[#FDFDFC] active:scale-[0.99] dark:border-[#23262D] dark:text-[#F2F3F5] dark:hover:bg-[#1E2026]"
          >
            <span>{activeStation.actionShort}</span>
            <span aria-hidden="true" className="text-primary-600 dark:text-primary-400">
              ↵
            </span>
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => executeStation(activeStation)}
            className="hover:text-primary-700 dark:hover:text-primary-400 inline-flex shrink-0 cursor-pointer items-center gap-2 border-l border-[#DFDFDA] px-4 font-mono text-xs font-semibold tracking-[0.04em] text-[#141517] transition-colors duration-150 hover:bg-[#FDFDFC] active:scale-[0.99] dark:border-[#23262D] dark:text-[#F2F3F5] dark:hover:bg-[#1E2026]"
          >
            <span>{activeStation.actionShort}</span>
            <span aria-hidden="true" className="text-primary-600 dark:text-primary-400">
              ↵
            </span>
          </button>
        )}
      </div>
    </div>
  )
}

export function HorizonCommandDial(props: HorizonCommandDialProps) {
  return (
    <MotionIsland>
      <HorizonCommandDialInner {...props} />
    </MotionIsland>
  )
}
