import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

// "Card / …" (Wearable metrics): the lavender card every wearable metric sits
// in. Head (the number, its unit, when), an optional chip, one plain sentence,
// then a plot drawn on a 340px wide grid, and an optional note.
//
// This file holds the shared shell and the plot pieces the metric cards use.
// On the plot: brand at 60% for earlier readings, solid brand for the newest,
// brand at 10% for the band of your usual.

/** Width of every plot, in px. The SVG scales down with the card. */
const PLOT_W = 340
/** Seven day columns: the first sits at 22, the last at 286. */
const DAY_X0 = 22
const DAY_X1 = 286
/** Where the right-hand scale labels start. */
const LABEL_X = 312

function dayX(index: number, count = 7) {
  if (count <= 1) return DAY_X0
  return DAY_X0 + (index * (DAY_X1 - DAY_X0)) / (count - 1)
}

type WearableCardProps = React.ComponentProps<"div">

/** The lavender card: 40px corners, the violet inner glow, 382px wide at most. */
function WearableCard({ className, ...props }: WearableCardProps) {
  return (
    <SurfaceCard
      data-slot="wearable-card"
      tone="lavender"
      radius="lg"
      padding="none"
      className={cn("w-full max-w-[382px] items-start gap-3 px-[21px] py-5 font-app", className)}
      {...props}
    />
  )
}

type WearableCardHeadProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** The number ("58", "7 h 40 m") or, with no reading, a short title ("No reading yet"). */
  value: React.ReactNode
  /** Unit after the number ("bpm"). */
  unit?: React.ReactNode
  /** When it was measured ("Last night"). */
  when?: React.ReactNode
  /**
   * `number` is 56px; `long` is 46px for long values such as a sleep length;
   * `title` is 28px for a card with no reading.
   */
  size?: "number" | "long" | "title"
}

function WearableCardHead({ value, unit, when, size = "number", className, ...props }: WearableCardHeadProps) {
  return (
    <div
      data-slot="wearable-card-head"
      className={cn("flex w-full items-baseline gap-2", className)}
      {...props}
    >
      <p
        className={cn(
          "shrink-0 leading-[1.25] font-medium whitespace-nowrap text-foreground",
          size === "number" && "text-[56px] tracking-[-0.02em]",
          size === "long" && "text-[46px] tracking-[-0.02em]",
          size === "title" && "text-[28px] tracking-[-0.01em]"
        )}
      >
        {value}
      </p>
      {unit ? <p className="min-w-0 truncate text-[18px] leading-[1.25] text-subtle">{unit}</p> : null}
      <span aria-hidden className="min-w-0 flex-1" />
      {when ? <p className="shrink-0 text-[14px] leading-[1.25] whitespace-nowrap text-subtle">{when}</p> : null}
    </div>
  )
}

/** "PREDICT / Chip": a small lavender pill that names the card's state ("6 of 14 nights"). */
function WearableCardChip({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="wearable-card-chip"
      className={cn(
        "inline-flex h-7 min-w-[157px] items-center justify-center rounded-full bg-lavender px-3 text-[12px] leading-5 whitespace-nowrap text-subtle shadow-[inset_0_-1px_8px_rgb(0_0_0/0.1)] dark:shadow-[inset_0_-1px_8px_rgb(255_255_255/0.08)]",
        className
      )}
      {...props}
    />
  )
}

/** The one plain sentence under the head. */
function WearableCardText({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="wearable-card-text"
      className={cn("w-full text-[16px] leading-[1.25] text-foreground", className)}
      {...props}
    />
  )
}

/** A 13px note in the secondary colour, under the plot. */
function WearableCardNote({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="wearable-card-note"
      className={cn("w-full text-[13px] leading-[1.25] text-subtle", className)}
      {...props}
    />
  )
}

type WearablePlotProps = Omit<React.ComponentProps<"svg">, "height"> & {
  /** Plot height in px, on the 340px wide grid. */
  height: number
  /** What the chart shows, in words. */
  label: string
}

/** The plot: an SVG on the 340px grid, read out by its label. */
function WearablePlot({ height, label, className, children, ...props }: WearablePlotProps) {
  return (
    <div role="img" aria-label={label} data-slot="wearable-plot" className="w-full">
      <svg
        aria-hidden
        viewBox={`0 0 ${PLOT_W} ${height}`}
        width="100%"
        className={cn("block overflow-visible text-[12px]", className)}
        {...props}
      >
        {children}
      </svg>
    </div>
  )
}

/** Day labels under a plot. The last one is in ink ("Last night", "Today"). */
function PlotDayLabels({
  labels,
  y,
  x = (i) => dayX(i, labels.length),
  boldLast = true,
}: {
  labels: readonly React.ReactNode[]
  y: number
  x?: (index: number) => number
  boldLast?: boolean
}) {
  return (
    <g>
      {labels.map((label, i) => {
        const last = boldLast && i === labels.length - 1
        return (
          <text
            key={i}
            x={x(i)}
            y={y}
            textAnchor="middle"
            className={last ? "fill-foreground font-medium" : "fill-subtle"}
          >
            {label}
          </text>
        )
      })}
    </g>
  )
}

/** A label on the right-hand scale. */
function PlotScaleLabel({
  y,
  children,
  strong = false,
  x = LABEL_X,
}: {
  y: number
  children: React.ReactNode
  strong?: boolean
  x?: number
}) {
  return (
    <text
      x={x}
      y={y}
      dominantBaseline="central"
      className={cn("text-[13px]", strong ? "fill-foreground font-medium" : "fill-subtle")}
    >
      {children}
    </text>
  )
}

/** A thin horizontal grid line across the plot. */
function PlotGridLine({ y, x1 = 0, x2 = 300 }: { y: number; x1?: number; x2?: number }) {
  return <line x1={x1} x2={x2} y1={y} y2={y} strokeWidth={1.5} strokeLinecap="round" className="stroke-brand/20" />
}

/**
 * One reading. `past` is brand at 60%, 12px; `last` is solid brand, 16px;
 * `faded` is an earlier device, brand at 35%.
 */
function PlotDot({
  cx,
  cy,
  kind = "past",
  halo = false,
}: {
  cx: number
  cy: number
  kind?: "past" | "last" | "faded"
  /** A ring around the newest reading, when it sits outside the usual. */
  halo?: boolean
}) {
  const r = kind === "last" ? 8 : 6
  return (
    <g>
      {halo ? <circle cx={cx} cy={cy} r={13} strokeWidth={1.5} className="fill-none stroke-brand" /> : null}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        className={cn(kind === "last" && "fill-brand", kind === "past" && "fill-brand/60", kind === "faded" && "fill-brand/35")}
      />
    </g>
  )
}

/** A dotted open ring: a night with no reading, or one still to come. */
function PlotOpenRing({ cx, cy, r = 6 }: { cx: number; cy: number; r?: number }) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      strokeWidth={1.2}
      strokeDasharray="2 2"
      className="fill-none stroke-brand/60"
    />
  )
}

/** Sentence-case English list: "63, 64 and 65". */
function listWords(items: readonly React.ReactNode[]) {
  const words = items.map(String)
  if (words.length <= 1) return words.join("")
  return `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`
}

export {
  DAY_X0,
  DAY_X1,
  LABEL_X,
  PLOT_W,
  PlotDayLabels,
  PlotDot,
  PlotGridLine,
  PlotOpenRing,
  PlotScaleLabel,
  WearableCard,
  WearableCardChip,
  WearableCardHead,
  WearableCardNote,
  WearableCardText,
  WearablePlot,
  dayX,
  listWords,
  type WearableCardHeadProps,
  type WearableCardProps,
  type WearablePlotProps,
}
