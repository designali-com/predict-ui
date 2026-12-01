"use client"

import * as React from "react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { cn } from "@workspace/ui/lib/utils"

// Shared parts for the "Card / Sensor day", "Slow trend", "Methods apart",
// "Body split", "Spot checks" and "Month" cards: the lavender glass card with
// its head (the number, the unit, the date), the chip, the plain sentence, and
// the 340px plot they draw in. Plots use the theme tokens (`brand`,
// `foreground`, `subtle`), so light and dark both work.

/** Every plot in this family is drawn on a 340px-wide canvas. */
const METRIC_PLOT_WIDTH = 340
/** Left and right end of the plot area. Scale labels sit right of it. */
const METRIC_PLOT_X0 = 4
const METRIC_PLOT_X1 = 300
/** x of the scale labels on the right. */
const METRIC_PLOT_LABEL_X = 312

const metricLinear = (
  value: number,
  v0: number,
  y0: number,
  v1: number,
  y1: number
) => y0 + ((value - v0) / (v1 - v0)) * (y1 - y0)

/** A deterministic wobble for example data, between -1 and 1. */
const metricWobble = (i: number, seed = 1) => {
  const s = Math.sin(i * 12.9898 * seed + seed * 78.233) * 43758.5453
  return (s - Math.floor(s)) * 2 - 1
}

type MetricCardShellProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** The big number. */
  value?: React.ReactNode
  /** Next to the number: the unit and, often, what kind of reading it is. */
  unit?: React.ReactNode
  /** Right of the head: when the reading is from. */
  date?: React.ReactNode
  /** A small label under the head, e.g. "Estimated by the watch". */
  chip?: React.ReactNode
  /** The one plain sentence. */
  sentence?: React.ReactNode
}

/** The card: head, chip, sentence, then whatever the card draws. */
function MetricCardShell({
  value,
  unit,
  date,
  chip,
  sentence,
  className,
  children,
  ...props
}: MetricCardShellProps) {
  return (
    <GlassCard
      material="tinted"
      data-slot="metric-card"
      className={cn(
        "relative isolate flex w-full max-w-[382px] flex-col items-start gap-3 rounded-[40px] border border-lavender bg-lavender px-[21px] py-5 font-app text-foreground",
        className
      )}
      {...props}
    >
      <div
        data-slot="metric-card-head"
        className="flex w-full min-w-0 items-baseline gap-2"
      >
        <p className="shrink-0 text-[56px] leading-[1.25] font-medium tracking-[-0.02em] whitespace-nowrap text-foreground">
          {value}
        </p>
        {unit ? (
          <p className="min-w-0 truncate text-[18px] leading-[1.25] text-subtle">
            {unit}
          </p>
        ) : null}
        <span aria-hidden className="min-w-px flex-1" />
        {date ? (
          <p className="shrink-0 text-[14px] leading-[1.25] whitespace-nowrap text-subtle">
            {date}
          </p>
        ) : null}
      </div>
      {chip ? <MetricCardChip>{chip}</MetricCardChip> : null}
      {sentence ? (
        <p
          data-slot="metric-card-sentence"
          className="w-full text-[16px] leading-[1.25] break-words text-foreground"
        >
          {sentence}
        </p>
      ) : null}
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_30px_rgb(66_0_128/0.2)] dark:shadow-[inset_0_0_30px_rgb(0_0_0/0.35)]"
      />
    </GlassCard>
  )
}

/** "PREDICT / Chip / Default": a 28px pill with a soft inner shadow. */
function MetricCardChip({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="metric-card-chip"
      className={cn(
        "inline-flex h-7 max-w-full items-center justify-center rounded-full bg-lavender px-3 py-1 text-center text-[12px] leading-5 text-subtle shadow-card dark:shadow-[inset_0_-1px_8px_rgb(255_255_255/0.08)]",
        className
      )}
      {...props}
    />
  )
}

type MetricPlotProps = Omit<React.ComponentProps<"div">, "children"> & {
  height: number
  /** What the plot shows, read by screen readers. */
  "aria-label": string
  children: React.ReactNode
}

/** The plot: a 340px-wide <svg> that scales to the card. */
function MetricPlot({
  height,
  className,
  children,
  "aria-label": label,
  ...props
}: MetricPlotProps) {
  return (
    <div
      role="img"
      aria-label={label}
      data-slot="metric-plot"
      className={cn("w-full", className)}
      {...props}
    >
      <svg
        aria-hidden
        viewBox={`0 0 ${METRIC_PLOT_WIDTH} ${height}`}
        width="100%"
        className="block overflow-visible font-app"
      >
        {children}
      </svg>
    </div>
  )
}

type MetricPlotTextProps = Omit<React.ComponentProps<"text">, "y"> & {
  /** Top of the text box, as in Figma. */
  top: number
  /** `ink` is the primary text colour (end labels, the zero line). */
  tone?: "subtle" | "ink"
  strong?: boolean
  /** 12px captions by default; 13px for band edge values. */
  size?: 12 | 13
}

/** One caption inside a plot. */
function MetricPlotText({
  top,
  tone = "subtle",
  strong = false,
  size = 12,
  className,
  ...props
}: MetricPlotTextProps) {
  return (
    <text
      y={top + (size === 13 ? 12 : 11.5)}
      className={cn(
        size === 13 ? "text-[13px]" : "text-[12px]",
        strong ? "font-medium" : "font-normal",
        tone === "ink" ? "fill-foreground" : "fill-subtle",
        className
      )}
      {...props}
    />
  )
}

/** A solid grid line across the plot area. */
function MetricPlotGrid({
  y,
  x0 = METRIC_PLOT_X0,
  x1 = METRIC_PLOT_X1,
}: {
  y: number
  x0?: number
  x1?: number
}) {
  return (
    <line
      x1={x0}
      x2={x1}
      y1={y}
      y2={y}
      strokeWidth={1}
      className="stroke-brand/15 dark:stroke-white/15"
    />
  )
}

/** A dashed line (band edges, example limits, a device change). */
function MetricPlotDash({
  x1,
  x2,
  y1,
  y2,
}: {
  x1: number
  x2: number
  y1: number
  y2: number
}) {
  return (
    <line
      x1={x1}
      x2={x2}
      y1={y1}
      y2={y2}
      strokeWidth={1.5}
      strokeDasharray="5 4"
      strokeLinecap="round"
      className="stroke-brand/50 dark:stroke-white/40"
    />
  )
}

type MetricPlotDotKind = "past" | "open" | "last" | "faded"

/** Dot / past (7.6px), Dot / open (7px ring), Dot / last (14px) and a faded dot for older data. */
function MetricPlotDot({
  cx,
  cy,
  kind = "past",
  r,
}: {
  cx: number
  cy: number
  kind?: MetricPlotDotKind
  r?: number
}) {
  if (kind === "open")
    return (
      <circle
        cx={cx}
        cy={cy}
        r={r ?? 2.875}
        strokeWidth={1.25}
        className="fill-none stroke-brand/60 dark:stroke-white/60"
      />
    )
  if (kind === "last")
    return (
      <circle
        cx={cx}
        cy={cy}
        r={r ?? 7}
        className="fill-brand dark:fill-white"
      />
    )
  if (kind === "faded")
    return (
      <circle
        cx={cx}
        cy={cy}
        r={r ?? 3.8}
        className="fill-brand/35 dark:fill-white/30"
      />
    )
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r ?? 3.8}
      className="fill-brand/60 dark:fill-white/60"
    />
  )
}

export {
  MetricCardShell,
  MetricCardChip,
  MetricPlot,
  MetricPlotText,
  MetricPlotGrid,
  MetricPlotDash,
  MetricPlotDot,
  METRIC_PLOT_WIDTH,
  METRIC_PLOT_X0,
  METRIC_PLOT_X1,
  METRIC_PLOT_LABEL_X,
  metricLinear,
  metricWobble,
  type MetricCardShellProps,
  type MetricPlotProps,
  type MetricPlotTextProps,
  type MetricPlotDotKind,
}
