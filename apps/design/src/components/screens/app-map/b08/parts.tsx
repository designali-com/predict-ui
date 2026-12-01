"use client"

import * as React from "react"
import { Activity, Heart, Plus, Sparkles, User } from "lucide-react"

import { AppGlassBar } from "@workspace/ui/predict/app/app-glass"
import { BackButton, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app/app-page"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"
import { cn } from "@workspace/ui/lib/utils"

import { StateBody } from "../b02/parts"
import { GlucoseStats, GoodToKnow } from "../b03/parts"
import { StatusChip } from "../b04/parts"
import { Screen } from "../../screen"

export { GoodToKnow, StatusChip }

// Shared parts of app-map batch b08 (Figma "Phone app map · flows, actions,
// gaps"): the plain flow page (back button, 30px title, its lead, cards 16px
// apart over the violet band), the wearable reading pages (value, status chip,
// 14-day line, Low / Average / High), the capture prompts (120px lavender icon,
// 28px title, one action), the lavender choice cards, the learning ring and the
// five-tab dock of the white Home.

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */

/** A plain flow page. `back={false}` drops the back button (Home, Quick log). */
export function FlowPage({
  title,
  lead,
  back = true,
  className,
  overlay,
  children,
}: {
  title: React.ReactNode
  lead?: React.ReactNode
  back?: boolean
  className?: string
  /** Fixed parts over the scrolling page (the dock). */
  overlay?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Screen className={className}>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="absolute inset-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex flex-col items-start gap-4 px-2.5 pt-12 pb-[130px]">
          {back ? <BackButton /> : null}
          <h1 className="w-full text-[30px] leading-9 font-medium text-foreground">{title}</h1>
          {lead ? <p className="w-full text-[15px] leading-[21px] text-subtle">{lead}</p> : null}
          {children}
        </div>
      </div>
      {overlay}
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* Wearable reading pages                                                      */
/* -------------------------------------------------------------------------- */

/** x of the 14 daily readings across the 314px chart. */
const DAY_X = [8, 30.9, 53.8, 76.8, 99.7, 122.6, 145.5, 168.5, 191.4, 214.3, 237.2, 260.2, 283.1, 306]

/** The last 14 days as a line over the usual band, the latest one a dot. `ys` in a 314 × 120 box. */
function FourteenDayLine({ ys, label }: { ys: number[]; label: string }) {
  const points = ys.map((y, index) => `${DAY_X[index]},${y}`).join(" ")
  const lastY = ys[ys.length - 1] ?? 60
  return (
    <svg
      viewBox="0 0 314 120"
      className="h-[120px] w-full overflow-visible"
      role="img"
      aria-label={`${label} over the last 14 days, against your usual range`}
    >
      <rect x={0} y={36} width={314} height={48} rx={10} className="fill-lavender opacity-70 dark:fill-white/10" />
      <polyline
        points={points}
        fill="none"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand dark:stroke-primary"
      />
      <circle cx={306} cy={lastY} r={5} className="fill-brand dark:fill-primary" />
    </svg>
  )
}

/**
 * A wearable reading page: the value and unit, "In your usual range", the
 * 14-day line, Low / Average / High and the placeholder note.
 */
export function ReadingPage({
  title,
  value,
  unit,
  ys,
  low,
  average,
  high,
}: {
  title: string
  value: string
  unit: string
  /** The 14 y positions of the line, oldest first. */
  ys: number[]
  low: string
  average: string
  high: string
}) {
  return (
    <FlowPage title={title}>
      <SurfaceCard tone="lavender" radius="lg" padding="md" className="w-full gap-2.5">
        <p className="flex items-end gap-2 leading-none whitespace-nowrap">
          <span className="text-[56px] font-medium text-foreground tabular-nums">{value}</span>
          <span className="pb-1.5 text-lg text-subtle">{unit}</span>
        </p>
        <StatusChip className="w-[130px]">In your usual range</StatusChip>
        <FourteenDayLine ys={ys} label={title} />
        <div className="flex w-full justify-between text-xs leading-none text-subtle">
          <span>14 days ago</span>
          <span>Latest</span>
        </div>
      </SurfaceCard>
      <GlucoseStats low={low} average={average} high={high} />
      <GoodToKnow radius="lg" glow>
        Placeholder values for design review. Not clinically reviewed.
      </GoodToKnow>
    </FlowPage>
  )
}

/* -------------------------------------------------------------------------- */
/* Capture prompts                                                             */
/* -------------------------------------------------------------------------- */

/** A capture prompt: the 120px lavender icon, a 28px title, its line and the action. */
export function CapturePage({
  className,
  ...props
}: React.ComponentProps<typeof StateBody>) {
  return (
    <Screen className={className}>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <StateBody {...props} />
    </Screen>
  )
}

/* -------------------------------------------------------------------------- */
/* Cards                                                                       */
/* -------------------------------------------------------------------------- */

/** A lavender card with a 17px title and a 14px grey line ("Dal / 1 bowl, 180 kcal"). */
export function ItemCard({
  title,
  text,
  className,
  ...props
}: Omit<React.ComponentProps<typeof SurfaceCard>, "title"> & { title: React.ReactNode; text: React.ReactNode }) {
  return (
    <SurfaceCard tone="lavender" radius="lg" padding="none" className={cn("w-full gap-1 p-[18px]", className)} {...props}>
      <h2 className="text-[17px] leading-[1.25] font-medium text-foreground">{title}</h2>
      <p className="text-sm leading-5 text-subtle">{text}</p>
    </SurfaceCard>
  )
}

/* -------------------------------------------------------------------------- */
/* Home                                                                        */
/* -------------------------------------------------------------------------- */

/** The learning ring: a lavender track, the violet arc, the night count inside. */
export function LearningRing({
  night,
  of,
  fraction,
}: {
  night: number
  of: number
  /** How much of the ring the arc covers, 0 to 1. */
  fraction: number
}) {
  const radius = 106
  const length = 2 * Math.PI * radius
  return (
    <div
      role="progressbar"
      aria-label="Learning your normal"
      aria-valuenow={night}
      aria-valuemin={0}
      aria-valuemax={of}
      className="relative size-[240px] shrink-0"
    >
      <svg aria-hidden viewBox="0 0 240 240" className="size-full -rotate-90">
        <circle cx={120} cy={120} r={radius} fill="none" strokeWidth={16} className="stroke-lavender dark:stroke-white/10" />
        <circle
          cx={120}
          cy={120}
          r={radius}
          fill="none"
          strokeWidth={16}
          strokeLinecap="round"
          strokeDasharray={`${length * fraction} ${length}`}
          className="stroke-brand dark:stroke-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pt-1">
        <span className="text-[58px] leading-none font-medium text-foreground tabular-nums">{night}</span>
        <span className="text-sm leading-none text-subtle">of {of} nights</span>
      </div>
    </div>
  )
}

const HOME_TABS = [
  { label: "Home", Icon: Activity },
  { label: "Health", Icon: Heart },
  { label: "Log", Icon: Plus },
  { label: "You", Icon: User },
  { label: "Ask", Icon: Sparkles },
] as const

/** The white Home dock: five 60 × 48 tabs on frosted glass, the selected one violet. */
export function HomeDock({ active = "Home" }: { active?: (typeof HOME_TABS)[number]["label"] }) {
  return (
    <nav aria-label="Main" className="absolute top-[800px] left-2.5 z-40 w-[382px]">
      <AppGlassBar className="flex h-[60px] w-full items-center justify-center gap-1.5 rounded-[40px] border border-border px-2 py-1.5 bg-white/90 dark:bg-white/10">
        {HOME_TABS.map(({ label, Icon }) => {
          const selected = label === active
          return (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-current={selected ? "page" : undefined}
              className={cn(
                "relative flex h-12 w-[60px] items-center justify-center rounded-[26px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/40",
                selected ? "bg-brand text-white dark:bg-primary dark:text-primary-foreground" : "text-brand hover:bg-lavender/60 dark:text-primary"
              )}
            >
              <Icon className="size-[22px]" strokeWidth={1.5} />
            </button>
          )
        })}
      </AppGlassBar>
    </nav>
  )
}
