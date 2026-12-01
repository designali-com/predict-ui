"use client"

import * as React from "react"

import {
  BarsGlyph,
  ChangeGlyph,
  LineDotsGlyph,
  ProgressGlyph,
  RangeDotsGlyph,
  StackGlyph,
} from "@workspace/ui/predict/app/metric-charts"
import { cn } from "@workspace/ui/lib/utils"

// "Row / Metric" (Wearable metrics): a lavender row, 60px high. A 56 by 36
// glyph that sketches the measure's chart in brand violet, the name and one
// line about it, the reading, and a chevron. The whole row opens the metric.

type WearableMetricGlyph =
  | "nights"
  | "nights-outside"
  | "night-length"
  | "stacked"
  | "change"
  | "stream"
  | "totals"
  | "estimate"
  | "pair"
  | "moments"
  | "trend"
  | "spot"
  | "methods"
  | "learning"
  | "no-reading"

type WearableMetricRowProps = Omit<React.ComponentProps<"button">, "children" | "value"> & {
  glyph?: WearableMetricGlyph
  name?: React.ReactNode
  /** The line under the name ("Inside your usual so far"). */
  caption?: React.ReactNode
  value?: React.ReactNode
  unit?: React.ReactNode
  /** Your own glyph, 56 by 36. Replaces the drawn one. */
  chart?: React.ReactNode
}

const rows: Record<WearableMetricGlyph, { name: string; caption: string; value: string; unit?: string }> = {
  nights: { name: "Resting heart rate", caption: "Inside your usual so far", value: "58", unit: "bpm" },
  "nights-outside": { name: "Resting heart rate", caption: "Above your usual so far", value: "65", unit: "bpm" },
  "night-length": { name: "Sleep", caption: "40 min under your usual", value: "7 h 40 m" },
  stacked: { name: "Breathing rate", caption: "Inside your usual so far", value: "14", unit: "a minute" },
  change: { name: "Wrist temperature", caption: "From your watch’s baseline", value: "+0.1", unit: "°C" },
  stream: { name: "Hourly heart rate", caption: "Yesterday, 54 to 128", value: "72", unit: "bpm" },
  totals: { name: "Steps", caption: "Yesterday", value: "8,420" },
  estimate: { name: "VO2 max", caption: "Estimated, November", value: "42", unit: "ml/kg/min" },
  pair: { name: "Blood pressure", caption: "Today, 7:30 am", value: "120/80", unit: "mmHg" },
  moments: { name: "Glucose, fasting", caption: "Today, 7:10 am", value: "92", unit: "mg/dL" },
  trend: { name: "Weight", caption: "Mon 23 Nov", value: "72.4", unit: "kg" },
  spot: { name: "Blood oxygen, spot", caption: "Mon 23 Nov, 9 pm", value: "97", unit: "%" },
  methods: { name: "Body fat, clinic", caption: "18 Nov", value: "21", unit: "%" },
  learning: { name: "Resting heart rate", caption: "6 of 14 nights", value: "58", unit: "bpm" },
  "no-reading": { name: "Resting heart rate", caption: "Nothing since Sunday 22 Nov", value: "No reading" },
}

/** The 56 × 36 frame, in brand violet through currentColor. */
function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden
      width={56}
      height={36}
      viewBox="0 0 56 36"
      fill="none"
      overflow="visible"
      className="shrink-0 text-brand dark:text-primary"
    >
      {children}
    </svg>
  )
}

const PAST = 0.6
const BAND = 0.12

function DashedRing({ cx, cy, r = 2.6 }: { cx: number; cy: number; r?: number }) {
  return <circle cx={cx} cy={cy} r={r} stroke="currentColor" strokeOpacity={PAST} strokeWidth={1} strokeDasharray="1.6 1.4" />
}

function DrawnGlyph({ glyph }: { glyph: WearableMetricGlyph }) {
  switch (glyph) {
    case "nights":
      return <RangeDotsGlyph values={[0.55, 0.3, 0.7, 0.4, 0.6]} />
    case "nights-outside":
      return <RangeDotsGlyph values={[0.5, 0.35, 0.65, 0.45, 1.6]} />
    case "night-length":
      return <ProgressGlyph value={0.82} usual={0.96} />
    case "stacked":
      return <StackGlyph columns={[2, 3, 2]} />
    case "change":
      return <ChangeGlyph values={[-0.4, 0.4, 0.1, 0.8]} />
    case "stream":
      return <BarsGlyph values={[0.35, 0.45, 0.5, 0.6, 0.55, 0.8, 0.95, 0.75, 0.9]} />
    case "spot":
      return <LineDotsGlyph values={[0.2, 0.4, 0.57]} />
    case "totals":
      return (
        <Frame>
          {[0.6, 0.45, 0.85, 0.5, 0.55, 0.75, 1].map((v, i, all) => (
            <rect
              key={i}
              x={1 + i * 8}
              y={30 - v * 24}
              width={6}
              height={v * 24}
              rx={1.5}
              fill="currentColor"
              fillOpacity={i === all.length - 1 ? 1 : 0.5}
            />
          ))}
        </Frame>
      )
    case "estimate":
      return (
        <Frame>
          {[0, 1, 2].map((i) => (
            <React.Fragment key={i}>
              <rect x={4 + i * 18} y={5} width={12} height={26} rx={6} fill="currentColor" fillOpacity={BAND} />
              <circle cx={10 + i * 18} cy={i === 2 ? 15 : 19} r={i === 2 ? 4.5 : 2.6} fill="currentColor" fillOpacity={i === 2 ? 1 : PAST} />
            </React.Fragment>
          ))}
        </Frame>
      )
    case "pair":
      return (
        <Frame>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={3 + i * 11}
              y={8 + (i % 2) * 2}
              width={5}
              height={18}
              rx={2.5}
              fill="currentColor"
              fillOpacity={i === 4 ? 1 : 0.5}
            />
          ))}
        </Frame>
      )
    case "moments":
      return (
        <Frame>
          <path d="M1 18H55" stroke="currentColor" strokeOpacity={0.25} strokeLinecap="round" />
          <rect x={6} y={10} width={12} height={2} rx={1} fill="currentColor" fillOpacity={PAST} />
          <circle cx={12} cy={22} r={2.6} fill="currentColor" fillOpacity={PAST} />
          <circle cx={28} cy={16} r={2.6} fill="currentColor" fillOpacity={PAST} />
          <circle cx={46} cy={18} r={4.5} fill="currentColor" />
        </Frame>
      )
    case "trend":
      return (
        <Frame>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={2 + i * 10} y={9 + i * 4} width={7} height={2} rx={1} fill="currentColor" fillOpacity={PAST} />
          ))}
          <circle cx={48} cy={28} r={4.5} fill="currentColor" />
        </Frame>
      )
    case "methods":
      return (
        <Frame>
          <path d="M1 16H55" stroke="currentColor" strokeOpacity={0.25} strokeLinecap="round" />
          <path d="M1 28H55" stroke="currentColor" strokeOpacity={0.4} strokeDasharray="2 2" />
          <circle cx={10} cy={20} r={2.6} fill="currentColor" fillOpacity={PAST} />
          <circle cx={24} cy={18} r={2.6} fill="currentColor" fillOpacity={PAST} />
          <circle cx={38} cy={20} r={2.6} fill="currentColor" fillOpacity={PAST} />
          <circle cx={48} cy={9} r={4.5} fill="currentColor" />
        </Frame>
      )
    case "learning":
      return (
        <Frame>
          {Array.from({ length: 7 }, (_, i) =>
            i < 5 ? (
              <circle key={i} cx={3 + i * 8} cy={11} r={2.6} fill="currentColor" fillOpacity={PAST} />
            ) : i === 5 ? (
              <circle key={i} cx={3 + i * 8} cy={11} r={2.9} fill="currentColor" />
            ) : (
              <DashedRing key={i} cx={3 + i * 8} cy={11} />
            )
          )}
          {Array.from({ length: 7 }, (_, i) => (
            <DashedRing key={`b-${i}`} cx={3 + i * 8} cy={25} />
          ))}
        </Frame>
      )
    case "no-reading":
      return (
        <Frame>
          {[0, 1, 2, 3].map((i) => (
            <DashedRing key={i} cx={7 + i * 14} cy={18} />
          ))}
        </Frame>
      )
  }
}

function WearableMetricRow({
  glyph = "nights",
  name,
  caption,
  value,
  unit,
  chart,
  className,
  type = "button",
  ...props
}: WearableMetricRowProps) {
  const d = rows[glyph]
  const shownUnit = unit ?? d.unit
  const noReading = glyph === "no-reading"
  return (
    <button
      type={type}
      data-slot="wearable-metric-row"
      data-glyph={glyph}
      className={cn(
        "flex h-[60px] w-full max-w-[366px] cursor-pointer items-center gap-3 bg-lavender py-[9px] pr-2 pl-3 text-left font-app text-foreground outline-none transition-colors hover:bg-[color-mix(in_oklch,var(--lavender),var(--brand)_5%)] focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-inset dark:bg-white/8",
        className
      )}
      {...props}
    >
      {chart ?? <DrawnGlyph glyph={glyph} />}
      <span className="flex min-w-0 flex-1 flex-col gap-px leading-[1.25]">
        <span className="truncate text-base">{name ?? d.name}</span>
        <span className="truncate text-[13px] text-subtle">{caption ?? d.caption}</span>
      </span>
      <span className="flex shrink-0 items-baseline gap-1 leading-[1.25] whitespace-nowrap">
        <span className={cn("font-medium tabular-nums", noReading ? "text-[15px]" : "text-lg")}>{value ?? d.value}</span>
        {shownUnit ? <span className="text-[13px] text-subtle">{shownUnit}</span> : null}
      </span>
      <svg aria-hidden width={16} height={16} viewBox="0 0 16 16" className="shrink-0 text-faint">
        <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </button>
  )
}

export { WearableMetricRow, type WearableMetricGlyph, type WearableMetricRowProps }
