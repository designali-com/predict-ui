import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// Shared parts for the "Health · Charts 3 · lines, pairs and methods" charts:
// the 342px-wide plot frame, caption text in SVG, the newest-reading ring,
// scales and a smooth line. Every chart draws in `currentColor`-free theme
// tokens (`foreground`, `subtle`, `brand`), so light and dark both work.

/** The days a chart covers. */
type ChartRange = 7 | 30 | 90

/** Every chart in this family is drawn on a 342px-wide plot. */
const CHART_WIDTH = 342

/** Caption text (13px, 1.3 line height) has its baseline 12.5px under its top. */
const CAPTION_BASELINE = 12.5

const linear = (value: number, v0: number, y0: number, v1: number, y1: number) =>
  y0 + ((value - v0) / (v1 - v0)) * (y1 - y0)

/** x of `day` (0 = first day of the range, `range - 1` = the last) between `x0` and `x1`. */
const dayX = (day: number, range: number, x0: number, x1: number) =>
  x0 + (Math.min(Math.max(day, 0), range - 1) / Math.max(range - 1, 1)) * (x1 - x0)

/** First and last date under the plot, ending on Sun 22 Nov. */
const defaultRangeDates: Record<ChartRange, [string, string]> = {
  7: ["Mon 16", "Sun 22 Nov"],
  30: ["24 Oct", "22 Nov"],
  90: ["25 Aug", "22 Nov"],
}

/** A deterministic wobble for example data, between -1 and 1. */
const wobble = (i: number, seed = 1) => {
  const s = Math.sin(i * 12.9898 * seed + seed * 78.233) * 43758.5453
  return (s - Math.floor(s)) * 2 - 1
}

type ChartTextTone = "subtle" | "ink" | "severe"

type ChartTextProps = Omit<React.ComponentProps<"text">, "y"> & {
  /** Top of the text box, as in Figma. */
  top: number
  tone?: ChartTextTone
  strong?: boolean
}

const toneClass: Record<ChartTextTone, string> = {
  subtle: "fill-subtle",
  ink: "fill-foreground",
  severe: "fill-danger",
}

/** One line of caption text inside a chart's <svg>. */
function ChartText({ top, tone = "subtle", strong = false, className, ...props }: ChartTextProps) {
  return (
    <text
      y={top + CAPTION_BASELINE}
      className={cn("font-app text-[13px]", strong ? "font-medium" : "font-normal", toneClass[tone], className)}
      {...props}
    />
  )
}

type NewestRingProps = {
  cx: number
  cy: number
  /** Ring radius to the middle of its stroke. */
  r?: number
  /** Dot radius. `0` draws the ring alone. */
  dot?: number
  /** `soft`: 1.5px ring in the secondary text colour. `ink`: 2px ring in ink. */
  look?: "soft" | "ink"
}

/** The newest reading: a dot inside a ring. Only one per chart. */
function NewestRing({ cx, cy, r = 7.25, dot = 4, look = "soft" }: NewestRingProps) {
  return (
    <g data-slot="newest-reading">
      <circle
        cx={cx}
        cy={cy}
        r={r}
        className={cn("fill-none", look === "ink" ? "stroke-foreground" : "stroke-subtle")}
        strokeWidth={look === "ink" ? 2 : 1.5}
      />
      {dot > 0 ? <circle cx={cx} cy={cy} r={dot} className="fill-foreground" /> : null}
    </g>
  )
}

/** A 16px dashed legend key: "Limit your clinician sets (not set yet)". */
function LimitKey({ x, top, label }: { x: number; top: number; label: React.ReactNode }) {
  return (
    <g data-slot="limit-key">
      <line
        x1={x}
        x2={x + 16}
        y1={top + 8.5}
        y2={top + 8.5}
        className="stroke-subtle"
        strokeWidth={1}
        strokeDasharray="2 3"
      />
      <ChartText x={x + 24} top={top}>
        {label}
      </ChartText>
    </g>
  )
}

/** A smooth path through points (Catmull-Rom as cubic Béziers). */
function smoothPath(points: readonly (readonly [number, number])[], tension = 0.5) {
  if (points.length === 0) return ""
  const [first] = points
  if (!first) return ""
  if (points.length === 1) return `M${first[0]},${first[1]}`
  let d = `M${first[0]},${first[1]}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]!
    const p1 = points[i]!
    const p2 = points[i + 1]!
    const p3 = points[i + 2] ?? p2
    const k = tension / 3
    const c1x = p1[0] + (p2[0] - p0[0]) * k
    const c1y = p1[1] + (p2[1] - p0[1]) * k
    const c2x = p2[0] - (p3[0] - p1[0]) * k
    const c2y = p2[1] - (p3[1] - p1[1]) * k
    d += ` C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}`
  }
  return d
}

type ChartFrameProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Height of the plot in px, at 342px wide. */
  height: number
  /** Marks and labels, drawn in a 342 × `height` <svg>. */
  children: React.ReactNode
  /** A state line under the plot. It wraps. */
  note?: React.ReactNode
  /** Where the note starts, from the top of the plot. Defaults to 13px under it. */
  noteTop?: number
  /** Keep this much height whether or not the note shows, so the card does not move. */
  reserve?: number
}

/** The plot: an <svg> with an accessible name and an optional state line under it. */
function ChartFrame({
  height,
  children,
  note,
  noteTop,
  reserve,
  className,
  style,
  "aria-label": ariaLabel,
  ...props
}: ChartFrameProps) {
  const gap = (noteTop ?? height + 13) - height
  return (
    <div
      className={cn("relative flex w-[342px] max-w-full shrink-0 flex-col font-app text-[13px] leading-[1.3]", className)}
      style={{ minHeight: reserve, ...style }}
      {...props}
    >
      <svg
        role="img"
        aria-label={ariaLabel}
        width={CHART_WIDTH}
        height={height}
        viewBox={`0 0 ${CHART_WIDTH} ${height}`}
        overflow="visible"
        className="block h-auto w-full"
      >
        {children}
      </svg>
      {note ? (
        <p className="text-subtle" style={{ marginTop: gap }}>
          {note}
        </p>
      ) : null}
    </div>
  )
}

export {
  CAPTION_BASELINE,
  CHART_WIDTH,
  ChartFrame,
  ChartText,
  LimitKey,
  NewestRing,
  dayX,
  defaultRangeDates,
  linear,
  smoothPath,
  wobble,
  type ChartFrameProps,
  type ChartRange,
  type ChartTextProps,
  type ChartTextTone,
  type NewestRingProps,
}
