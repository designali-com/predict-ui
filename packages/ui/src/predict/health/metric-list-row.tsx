"use client"

import * as React from "react"

import { TodayGlyph, type TodayGlyphForm } from "@workspace/ui/predict/health/today-glyph"
import { cn } from "@workspace/ui/lib/utils"

// "Row/Metric": one measure in the All metrics list, 64px high. Glyph, name and
// date, then the value with its usual under it, and a chevron. Every row keeps
// the usual line (a no-break space when there is none), so rows never change
// height. The whole row opens the metric page.

type MetricListRowGlyph = TodayGlyphForm

type MetricListRowState = "filled" | "learning" | "pressed"

type MetricListRowProps = Omit<React.ComponentProps<"button">, "children" | "value"> & {
  glyph?: MetricListRowGlyph
  /** `pressed` draws the held look (it also shows while the row is held). */
  state?: MetricListRowState
  name?: React.ReactNode
  date?: React.ReactNode
  value?: React.ReactNode
  /** The line under the value ("usual 55 to 62"). Learning rows default to what remains. */
  usual?: React.ReactNode
  /** Nights left before the usual, on learning night measures. */
  nightsToGo?: number
  /** Hide the inset divider, for the last row of a group. */
  divider?: boolean
}

const glyphs: Record<MetricListRowGlyph, { name: string; value: string; usual?: string }> = {
  "night-length": { name: "Asleep", value: "7h40m", usual: "usual 7h10m to 8h05m" },
  nights: { name: "Resting heart rate", value: "58 bpm", usual: "usual 55 to 62" },
  stacked: { name: "Breathing rate", value: "14/min", usual: "usual 13 to 15" },
  spot: { name: "Blood oxygen, spot", value: "97 %" },
  change: { name: "Wrist temperature", value: "+0.3 °C" },
  stream: { name: "Hourly heart rate", value: "62 to 118 bpm" },
  totals: { name: "Steps", value: "8,420" },
  estimate: { name: "VO2 max", value: "42 ml/kg/min" },
  pair: { name: "Blood pressure", value: "128/82 mmHg" },
  moments: { name: "Glucose, meter", value: "5.4 mmol/L" },
  trend: { name: "Weight", value: "72.4 kg" },
  methods: { name: "Body fat", value: "24 %" },
}

/** Night measures with a nights-based usual: learning says how many nights remain. */
const nightGlyphs = new Set<MetricListRowGlyph>(["night-length", "nights", "stacked"])

function RowChevron({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      width={7}
      height={12}
      viewBox="0 0 7 12"
      className={cn("shrink-0 fill-none stroke-subtle", className)}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m1 1 5 5-5 5" />
    </svg>
  )
}

function MetricListRow({
  glyph = "nights",
  state = "filled",
  name,
  date = "Sun 22 Nov",
  value,
  usual,
  nightsToGo = 9,
  divider = true,
  className,
  type = "button",
  ...props
}: MetricListRowProps) {
  const d = glyphs[glyph]
  const learning = state === "learning"
  // A change is not shown until its baseline is named.
  const hideValue = learning && glyph === "change"
  const usualLine =
    usual ??
    (learning
      ? nightGlyphs.has(glyph)
        ? `${nightsToGo} ${nightsToGo === 1 ? "night" : "nights"} to your usual`
        : "Building your usual"
      : d.usual)

  return (
    <button
      type={type}
      data-slot="metric-list-row"
      data-glyph={glyph}
      data-state={state}
      className={cn(
        "relative flex h-16 w-full max-w-[342px] cursor-pointer items-center gap-3 px-3.5 py-2.5 text-left font-app text-foreground outline-none transition-colors duration-140 ease-out focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-inset active:bg-foreground/8 motion-reduce:transition-none dark:active:bg-white/10",
        state === "pressed" && "bg-foreground/8 dark:bg-white/10",
        className
      )}
      {...props}
    >
      <TodayGlyph form={glyph} size={24} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-[15px] leading-[1.35]">{name ?? d.name}</span>
        <span className="truncate text-[13px] leading-[1.3] text-subtle">{date}</span>
      </span>
      {hideValue ? (
        <span className="shrink-0 text-right text-[13px] leading-[1.3] whitespace-nowrap text-subtle">{usualLine}</span>
      ) : (
        <span className="flex shrink-0 flex-col items-end gap-0.5 whitespace-nowrap">
          <span className="text-[17px] leading-[1.25] font-medium tracking-[-0.005em] tabular-nums">{value ?? d.value}</span>
          <span className="text-right text-[13px] leading-[1.3] text-subtle">{usualLine ?? " "}</span>
        </span>
      )}
      <RowChevron className="h-2.5" />
      {divider ? <span aria-hidden className="absolute right-0 bottom-0 left-[50px] h-px bg-foreground/8 dark:bg-white/10" /> : null}
    </button>
  )
}

export { MetricListRow, type MetricListRowGlyph, type MetricListRowProps, type MetricListRowState }
