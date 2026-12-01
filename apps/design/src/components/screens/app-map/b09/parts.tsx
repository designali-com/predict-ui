"use client"

import * as React from "react"
import { Activity, Heart, Plus, Sparkle, User } from "lucide-react"
import { GlassLayer } from "@workspace/ui/components/liquid-glass/glass-layer"
import { AppGlassBar } from "@workspace/ui/predict/app/app-glass"
import { surfaceCardVariants } from "@workspace/ui/predict/app/surface-card"
import { cn } from "@workspace/ui/lib/utils"

import { GoodToKnow, LavenderCard } from "../b01/parts"
import { FlowPage, StatusChip } from "../b04/parts"

// Shared parts of app-map batch b09: the metric detail page (a big reading, the
// "In your usual range" chip, a 14-day line, then Low / Average / High tiles),
// the five-tab dock of Predict White's Home, and the pickable mood cards.

/* -------------------------------------------------------------------------- */
/* Metric detail                                                               */
/* -------------------------------------------------------------------------- */

/** The y of each of the 14 days, in the 314 × 120 chart (x is spread evenly). */
export type DayLine = number[]

function FourteenDays({ days, label }: { days: DayLine; label: string }) {
  const step = (306 - 8) / (days.length - 1)
  const points = days.map((y, index) => [8 + index * step, y] as const)
  const last = points[points.length - 1]!
  return (
    <svg
      viewBox="0 0 314 120"
      className="h-[120px] w-full overflow-visible"
      role="img"
      aria-label={`${label} over the last 14 days, ending at the latest reading.`}
    >
      <rect x="0" y="36" width="314" height="48" rx="10" className="fill-white/35 dark:fill-white/8" />
      <polyline
        points={points.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="stroke-brand dark:stroke-primary"
      />
      <circle cx={last[0]} cy={last[1]} r="5" className="fill-brand dark:fill-primary" />
    </svg>
  )
}

/**
 * A measure's page: the reading with its unit, the green chip, the last 14 days,
 * three tiles, and the Good to know note.
 */
export function MetricDetail({
  title,
  value,
  unit,
  days,
  low,
  average,
  high,
  note = "Placeholder values for design review. Not clinically reviewed.",
}: {
  title: string
  value: string
  unit: string
  days: DayLine
  low: string
  average: string
  high: string
  note?: string
}) {
  return (
    <FlowPage title={title}>
      <LavenderCard className="gap-2.5">
        <p className="flex items-end gap-2 whitespace-nowrap">
          <span className="text-[56px] leading-none font-medium text-foreground tabular-nums">{value}</span>
          <span className="text-lg leading-none text-subtle">{unit}</span>
        </p>
        <StatusChip className="w-[130px]">In your usual range</StatusChip>
        <FourteenDays days={days} label={title} />
        <div className="flex w-full justify-between text-xs text-subtle">
          <span>14 days ago</span>
          <span>Latest</span>
        </div>
      </LavenderCard>
      <div className="flex w-full gap-2.5">
        {[
          { label: "Low", value: low },
          { label: "Average", value: average },
          { label: "High", value: high },
        ].map((tile) => (
          <div
            key={tile.label}
            className="flex min-w-0 flex-1 flex-col gap-1 rounded-[18px] border border-[#dadada] bg-tint p-3.5 dark:border-white/15"
          >
            <span className="text-xs text-subtle">{tile.label}</span>
            <span className="text-base font-medium text-foreground tabular-nums">{tile.value}</span>
          </div>
        ))}
      </div>
      <GoodToKnow>{note}</GoodToKnow>
    </FlowPage>
  )
}

/* -------------------------------------------------------------------------- */
/* Predict White dock                                                          */
/* -------------------------------------------------------------------------- */

const DOCK_TABS = [
  { label: "Home", Icon: Activity },
  { label: "Health", Icon: Heart },
  { label: "Quick log", Icon: Plus },
  { label: "You", Icon: User },
  { label: "Ask PREDICT", Icon: Sparkle },
] as const

/** The 382 × 60 glass dock of Predict White: five tabs, the first one selected. */
export function WhiteDock({ active = "Home" }: { active?: (typeof DOCK_TABS)[number]["label"] }) {
  return (
    <nav aria-label="Main" className="absolute bottom-[14px] left-2.5 z-40">
      <AppGlassBar className="flex h-[60px] w-[382px] items-center justify-center gap-1.5 bg-white/90 px-2 dark:bg-white/10">
        {DOCK_TABS.map(({ label, Icon }) => {
          const selected = label === active
          return (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-current={selected ? "page" : undefined}
              data-glass-host={selected ? "" : undefined}
              className={cn(
                "relative flex h-12 w-[60px] items-center justify-center rounded-[26px] outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                selected
                  ? "bg-brand text-white shadow-[inset_0_4px_6px_rgb(255_255_255/0.4),inset_0_-1px_8px_rgb(255_255_255/0.2)] dark:bg-primary dark:text-primary-foreground"
                  : "text-brand dark:text-primary"
              )}
            >
              {selected ? <GlassLayer material="tinted" /> : null}
              <Icon className="relative size-[22px]" strokeWidth={1.75} />
            </button>
          )
        })}
      </AppGlassBar>
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/* Pickable cards                                                              */
/* -------------------------------------------------------------------------- */

export type PickOption = { title: string; text: string }

/** Lavender cards to pick one from: 17px title, 14px line, a violet ring on the chosen one. */
export function PickCards({ label, options }: { label: string; options: PickOption[] }) {
  const [picked, setPicked] = React.useState<string | null>(null)
  return (
    <div role="radiogroup" aria-label={label} className="flex w-full flex-col gap-4">
      {options.map((option) => {
        const checked = picked === option.title
        return (
          <button
            key={option.title}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => setPicked(option.title)}
            className={cn(
              surfaceCardVariants({ tone: "lavender", radius: "lg", padding: "none" }),
              "w-full gap-1 p-[18px] text-start outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-brand/40",
              checked && "border-brand dark:border-primary"
            )}
          >
            <span className="text-[17px] leading-none font-medium text-foreground">{option.title}</span>
            <span className="text-sm leading-5 text-subtle">{option.text}</span>
          </button>
        )
      })}
    </div>
  )
}
