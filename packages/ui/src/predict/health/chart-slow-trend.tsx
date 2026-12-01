import * as React from "react"

import {
  ChartFrame,
  ChartText,
  NewestRing,
  dayX,
  defaultRangeDates,
  linear,
  smoothPath,
  wobble,
  type ChartFrameProps,
  type ChartRange,
} from "@workspace/ui/predict/health/chart-lines-kit"

// "Chart/Slow trend": a measure that moves slowly (weight). Dots are weigh-ins
// and the middle line is their centred 7-day mean. The line never spans a
// device change: it ends at a post and a new segment starts after it.

type ChartSlowTrendFill =
  /** Weigh-ins and the middle line. */
  | "filled"
  /** Only a few weigh-ins: dots, no line, and a count above. */
  | "few-weigh-ins"
  /** A new scale: a post, and the earlier part in the secondary colour. */
  | "device-changed"

type ChartSlowTrendPoint = {
  /** 0 is the first day of the range, `range - 1` the last. At 90 days, the week centre. */
  day: number
  value: number
}

type ChartSlowTrendProps = Omit<ChartFrameProps, "children" | "height" | "note"> & {
  range?: ChartRange
  fill?: ChartSlowTrendFill
  /** Oldest first. The last one is the newest and gets the ring. */
  points?: ChartSlowTrendPoint[]
  /** The day the new device starts, on `device-changed`. The post sits half a day before it. */
  changeDay?: number
  changeLabel?: React.ReactNode
  unit?: string
  scale?: [min: number, max: number]
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  /** The count above the plot on `few-weigh-ins`. */
  note?: React.ReactNode
}

const X0 = 56
const X1 = 330
const BOTTOM = 112
const TOP = 32

function examplePoints(range: ChartRange, fill: ChartSlowTrendFill): ChartSlowTrendPoint[] {
  if (fill === "few-weigh-ins") {
    if (range === 7) return [{ day: 3, value: 72.4 }]
    if (range === 30) return [{ day: 27, value: 72.4 }]
    return [
      { day: 15, value: 72.9 },
      { day: 50, value: 72.6 },
      { day: 86, value: 72.4 },
    ]
  }
  if (range === 7) {
    return fill === "device-changed"
      ? [
          { day: 0, value: 72.6 },
          { day: 3, value: 72.6 },
          { day: 6, value: 72.4 },
        ]
      : [
          { day: 0, value: 72.5 },
          { day: 3, value: 72.6 },
          { day: 6, value: 72.5 },
        ]
  }
  if (range === 30) {
    const days = fill === "device-changed" ? [0, 3, 6, 9, 12, 15, 18, 21, 26, 29] : [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 29]
    return days.map((day, i) => ({ day, value: +(72.5 + i * 0.03 + wobble(i, 4) * 0.3).toFixed(1) }))
  }
  const weeks = Array.from({ length: 13 }, (_, i) => ({
    day: 2 + i * 7,
    value: +(72.4 + Math.cos(i / 2.1) * 0.5 + 0.1).toFixed(2),
  }))
  if (fill === "device-changed") weeks[12] = { day: 88, value: 72.3 }
  return weeks
}

/** Centred 7-day mean of the points in one segment. */
const middleLine = (points: ChartSlowTrendPoint[]) =>
  points.map((p) => {
    const near = points.filter((q) => Math.abs(q.day - p.day) <= 3)
    return { day: p.day, value: near.reduce((sum, q) => sum + q.value, 0) / near.length }
  })

function ChartSlowTrend({
  range = 7,
  fill = "filled",
  points,
  changeDay = range === 7 ? 3 : range === 30 ? 26 : 85,
  changeLabel = "New scale, 18 Nov",
  unit = "kg",
  scale = [70, 75],
  startLabel = defaultRangeDates[range][0],
  endLabel = defaultRangeDates[range][1],
  note,
  "aria-label": ariaLabel,
  ...props
}: ChartSlowTrendProps) {
  const list = points ?? examplePoints(range, fill)
  const [min, max] = scale
  const x = (day: number) => dayX(day, range, X0, X1)
  const y = (v: number) => linear(v, min, BOTTOM, max, TOP)
  const changed = fill === "device-changed"
  const before = changed ? list.filter((p) => p.day < changeDay) : []
  const after = changed ? list.filter((p) => p.day >= changeDay) : list
  const newest = list.at(-1)
  const postX = x(changeDay - 0.5)
  const showLine = fill !== "few-weigh-ins"
  const line = (segment: ChartSlowTrendPoint[], className: string) =>
    showLine && segment.length > 1 ? (
      <path
        d={smoothPath(middleLine(segment).map((p) => [x(p.day), y(p.value)] as const))}
        className={className}
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : null
  const fewNote =
    note ?? (range === 90 ? `${list.length} weigh-ins in 90 days.` : `${list.length} weigh-in${list.length === 1 ? "" : "s"} in this range, 3 in 90 days.`)
  const label =
    ariaLabel ??
    (newest ? `${newest.value.toFixed(1)} ${unit} on Sun 22 Nov. ${list.length} weigh-in${list.length === 1 ? "" : "s"} in this range.` : "No weigh-ins in this range.")

  return (
    <ChartFrame
      height={160}
      data-slot="chart-slow-trend"
      data-range={range}
      data-fill={fill}
      aria-label={label}
      {...props}
    >
      {fill === "few-weigh-ins" ? (
        <ChartText x={X0} top={0}>
          {fewNote}
        </ChartText>
      ) : null}
      <ChartText x={40} top={23.5} textAnchor="end">
        {max}
      </ChartText>
      <ChartText x={40} top={103.5} textAnchor="end">
        {min} {unit}
      </ChartText>

      {changed ? (
        <g data-slot="device-changed">
          <rect x={postX} y={20} width={1} height={116} className="fill-subtle" />
          <ChartText x={postX - 8} top={119} textAnchor="end">
            {changeLabel}
          </ChartText>
          {line(before, "stroke-subtle")}
          {before.map((p, i) => (
            <circle key={i} cx={x(p.day)} cy={y(p.value)} r={3} className="fill-subtle" />
          ))}
        </g>
      ) : null}

      {line(after, "stroke-foreground")}
      {after.slice(0, newest && after.at(-1) === newest ? -1 : undefined).map((p, i) => (
        <circle key={i} cx={x(p.day)} cy={y(p.value)} r={3} className="fill-foreground" />
      ))}
      {newest ? <NewestRing cx={x(newest.day)} cy={y(newest.value)} r={7} dot={4} look="ink" /> : null}

      <ChartText x={X0} top={140}>
        {startLabel}
      </ChartText>
      <ChartText x={X1} top={140} textAnchor="end">
        {endLabel}
      </ChartText>
    </ChartFrame>
  )
}

export { ChartSlowTrend, type ChartSlowTrendFill, type ChartSlowTrendPoint, type ChartSlowTrendProps }
