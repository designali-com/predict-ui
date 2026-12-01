import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Chart/Day stream": heart rate through the day. On `day` each capsule is one
// hour, low to high, with the High and Low named. On 7 and 30 each capsule is
// one day. The newest capsule sits in a halo.

type DayStreamRange = "day" | 7 | 30
type DayStreamFill =
  /** Every slot has readings. */
  | "filled"
  /** Some hours today have no readings. On `day`, a dashed line marks the gap. */
  | "partial-day"
  /** The device has not synced. On `day`, open rings mark the hours not synced. */
  | "not-synced"

type DayStreamReading = {
  low: number
  high: number
}

type DayStreamProps = Omit<React.ComponentProps<"div">, "children"> & {
  range?: DayStreamRange
  fill?: DayStreamFill
  /** One entry per hour (on `day`) or per day, oldest first. `null` is a slot with no readings. */
  readings?: (DayStreamReading | null)[]
  /** The value at the bottom and top of the plot. */
  domain?: [number, number]
  unit?: string
  /** A logged workout at the high, on `day`: "07:10". */
  workout?: string
  /** `partial-day`: the hours with no readings. */
  gapLabel?: string
  /** `not-synced`: the last sync time. */
  lastSynced?: string
  startLabel?: string
  endLabel?: string
  /** Replaces the readout line at the top. */
  readout?: React.ReactNode
}

const axisLabels: Record<DayStreamRange, [string, string]> = {
  day: ["00:00", "Now"],
  7: ["Thu 19", "Today"],
  30: ["27 Oct", "Today"],
}

/** Sample hourly heart rate, 00:00 to 16:00, with a workout at 07:00. */
const sampleDay: DayStreamReading[] = [
  { low: 51, high: 58 },
  { low: 54, high: 65 },
  { low: 53, high: 59 },
  { low: 50, high: 59 },
  { low: 52, high: 59 },
  { low: 55, high: 65 },
  { low: 56, high: 73 },
  { low: 96, high: 132 },
  { low: 66, high: 81 },
  { low: 64, high: 84 },
  { low: 63, high: 78 },
  { low: 60, high: 80 },
  { low: 64, high: 82 },
  { low: 67, high: 86 },
  { low: 62, high: 84 },
  { low: 64, high: 86 },
  { low: 68, high: 84 },
]

/** Sample daily heart rate ranges. */
function sampleDays(count: number): DayStreamReading[] {
  return Array.from({ length: count }, (_, i) => ({
    low: 50 + 2 * Math.sin(i * 1.3),
    high: 114 + 6 * Math.sin(i * 2.2 + 0.6) + 3 * Math.cos(i * 0.8),
  }))
}

const W = 342
const text = "fill-subtle text-[13px]"

function DayStream({
  range = "day",
  fill = "filled",
  readings: readingsProp,
  domain = [40, 140],
  unit = "bpm",
  workout,
  gapLabel = "10:00 to 13:00",
  lastSynced = "20:00",
  startLabel,
  endLabel,
  readout,
  className,
  "aria-label": ariaLabel,
  ...props
}: DayStreamProps) {
  const isDay = range === "day"
  const readings = React.useMemo<(DayStreamReading | null)[]>(() => {
    if (readingsProp) return readingsProp
    if (!isDay) return sampleDays(range)
    if (fill === "partial-day")
      return sampleDay.map((r, i) => (i >= 10 && i <= 12 ? null : r))
    if (fill === "not-synced")
      return [...sampleDay.slice(0, 15), null, null, null, null]
    return sampleDay
  }, [readingsProp, isDay, range, fill])

  const count = readings.length
  const pitch = 294 / count
  const cx = (i: number) => 44 + (i + 0.5) * pitch
  const y = (value: number) =>
    108 - ((value - domain[0]) / (domain[1] - domain[0])) * 80
  const width = isDay ? 8 : range === 7 ? 10 : 6
  const newest = readings.reduce<number>((last, r, i) => (r ? i : last), -1)
  const [start, end] = [
    startLabel ?? axisLabels[range][0],
    endLabel ?? axisLabels[range][1],
  ]

  const box = (r: DayStreamReading) => {
    const top = y(r.high)
    return { top, height: Math.max(width, y(r.low) - top) }
  }

  // High and Low labels, on `day`.
  const present = readings.flatMap((r, i) => (r ? [{ r, i }] : []))
  const high = present.reduce<{ r: DayStreamReading; i: number } | null>(
    (best, p) => (!best || p.r.high > best.r.high ? p : best),
    null
  )
  const low = present.reduce<{ r: DayStreamReading; i: number } | null>(
    (best, p) => (!best || p.r.low < best.r.low ? p : best),
    null
  )

  // The run of empty slots, on `day` + `partial-day`.
  const gap = (() => {
    if (!isDay || fill !== "partial-day") return null
    const first = readings.findIndex((r, i) => !r && i < newest)
    if (first < 0) return null
    let last = first
    while (last + 1 < count && !readings[last + 1]) last++
    return { from: 44 + first * pitch, to: 44 + (last + 1) * pitch }
  })()
  const unsyncedSlots =
    isDay && fill === "not-synced"
      ? readings.flatMap((r, i) => (!r && i > newest ? [i] : []))
      : []

  const line =
    readout ??
    (fill === "partial-day"
      ? isDay
        ? `No readings ${gapLabel}`
        : `Today: no readings ${gapLabel}`
      : fill === "not-synced"
        ? `Not synced. Last synced ${lastSynced}.`
        : null)
  const label =
    ariaLabel ??
    (high && low
      ? `Heart rate, ${start} to ${end}. Low ${Math.round(low.r.low)} ${unit}, high ${Math.round(high.r.high)} ${unit}.${line && typeof line === "string" ? ` ${line}` : ""}`
      : `Heart rate, ${start} to ${end}. No readings.`)

  return (
    <div
      data-slot="day-stream"
      data-range={range}
      data-fill={fill}
      className={cn(
        "w-full max-w-[342px] font-app text-[13px] leading-[1.3]",
        className
      )}
      {...props}
    >
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${W} 160`}
        className="w-full overflow-visible"
      >
        {line ? (
          fill === "not-synced" ? (
            <text x={44} y={12.5} className={text}>
              {line}
            </text>
          ) : (
            <text x={338} y={12.5} textAnchor="end" className={text}>
              {line}
            </text>
          )
        ) : null}

        <text x={40} y={32} textAnchor="end" className={text}>
          {domain[1]}
        </text>
        <text x={40} y={112} textAnchor="end" className={text}>
          {`${domain[0]} ${unit}`}
        </text>

        {readings.map((r, i) => {
          if (!r) return null
          const { top, height } = box(r)
          return (
            <rect
              key={i}
              x={cx(i) - width / 2}
              y={top}
              width={width}
              height={height}
              rx={width / 2}
              className="fill-foreground"
            />
          )
        })}

        {newest >= 0 && readings[newest]
          ? (() => {
              const { top, height } = box(readings[newest]!)
              return (
                <rect
                  x={cx(newest) - width / 2 - 3}
                  y={top - 3}
                  width={width + 6}
                  height={height + 6}
                  rx={width / 2 + 3}
                  className="fill-none stroke-subtle"
                  strokeWidth={1.5}
                />
              )
            })()
          : null}

        {isDay && high ? (
          <text
            x={cx(high.i) - width / 2 + 11.5}
            y={box(high.r).top + 4}
            className={text}
          >
            {`High ${Math.round(high.r.high)} ${unit}${workout ? `, workout ${workout}` : ""}`}
          </text>
        ) : null}
        {isDay && low ? (
          <text
            x={cx(low.i) - width / 2 + 3}
            y={box(low.r).top - 12.5}
            className={text}
          >
            {`Low ${Math.round(low.r.low)} ${unit}`}
          </text>
        ) : null}

        {gap ? (
          <line
            x1={gap.from}
            x2={gap.to}
            y1={107.5}
            y2={107.5}
            className="stroke-subtle"
            strokeDasharray="3 2"
          />
        ) : null}

        {unsyncedSlots.map((i) => (
          <circle
            key={i}
            cx={cx(i)}
            cy={120}
            r={3.25}
            className="fill-none stroke-subtle"
            strokeWidth={1.5}
          />
        ))}

        <text x={44} y={152.5} className={text}>
          {start}
        </text>
        <text x={338} y={152.5} textAnchor="end" className={text}>
          {end}
        </text>
      </svg>
    </div>
  )
}

export {
  DayStream,
  sampleDays,
  type DayStreamFill,
  type DayStreamProps,
  type DayStreamRange,
  type DayStreamReading,
}
