import * as React from "react"

import {
  ChartFrame,
  ChartText,
  NewestRing,
  linear,
  smoothPath,
  type ChartFrameProps,
} from "@workspace/ui/predict/health/chart-lines-kit"

// "Chart/Sensor day": today's line from a sensor (CGM glucose), 00:00 to now.
// It is the only joined line in the family. A warm-up names clock times, never
// a countdown, and a sensor-off gap is named and never bridged.

type ChartSensorDayFill =
  /** One line from 00:00 to now. */
  | "filled"
  /** A new sensor warming up: a block, then the line starts. */
  | "warm-up"
  /** The sensor was off: the line breaks and the gap is named. */
  | "sensor-off"
  /** The sensor has not synced: the line ends at the last sync. */
  | "not-synced"

type ChartSensorDayPoint = {
  /** Minutes since 00:00. */
  minute: number
  value: number
}

type ChartSensorDayProps = Omit<ChartFrameProps, "children" | "height" | "note"> & {
  fill?: ChartSensorDayFill
  /** Oldest first, one every 5 to 15 minutes. The last one gets the ring. */
  points?: ChartSensorDayPoint[]
  /** Minutes since 00:00 at the right end of the plot ("Now"). */
  now?: number
  /** No readings between these minutes, on `sensor-off`. */
  gap?: [from: number, to: number]
  /** Sensor put in, and first reading, on `warm-up`. */
  warmUp?: [inserted: number, readingsFrom: number]
  /** Last sync, on `not-synced`. */
  lastSync?: number
  unit?: string
  /** The value at the bottom and top of the plot. */
  scale?: [min: number, max: number]
  /** Values labelled on the left. */
  ticks?: [low: number, high: number]
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  /** Replaces the state text above the plot. */
  stateLabel?: React.ReactNode
}

const X0 = 48
const X1 = 330
const BOTTOM = 116
const TOP = 24

const clock = (minute: number) => {
  const h = Math.floor(minute / 60) % 24
  const m = Math.round(minute % 60)
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
}

const bump = (minute: number, at: number, height: number, width: number) =>
  height * Math.exp(-(((minute - at) / width) ** 2))

/** An example day: a low at night, a rise after breakfast and after lunch. */
const exampleValue = (minute: number) =>
  100 -
  bump(minute, 180, 20, 90) +
  bump(minute, 530, 22, 60) +
  bump(minute, 820, 55, 30) -
  bump(minute, 650, 4, 60) +
  bump(minute, 885, 25, 22) +
  bump(minute, 970, 40, 25) +
  bump(minute, 1010, 18, 20) +
  4 * Math.sin(minute / 45)

const examplePoints = (until: number): ChartSensorDayPoint[] =>
  Array.from({ length: Math.floor(until / 10) + 1 }, (_, i) => {
    const minute = Math.min(i * 10, until)
    return { minute, value: Math.round(exampleValue(minute)) }
  })

function ChartSensorDay({
  fill = "filled",
  points,
  now = fill === "not-synced" ? 21 * 60 : 17 * 60 + 20,
  gap = [130, 185],
  warmUp = [460, 520],
  lastSync = 17 * 60 + 20,
  unit = "mg/dL",
  scale = [36, 216],
  ticks = [40, 200],
  startLabel = "00:00",
  endLabel = "Now",
  stateLabel,
  "aria-label": ariaLabel,
  ...props
}: ChartSensorDayProps) {
  const lineEnd = fill === "not-synced" ? lastSync : now
  const [min, max] = scale
  const x = (minute: number) => linear(minute, 0, X0, now, X1)
  const y = (v: number) => linear(v, min, BOTTOM, max, TOP)
  const all = (points ?? examplePoints(lineEnd)).filter((p) => p.minute <= lineEnd)
  const shown = fill === "warm-up" ? all.filter((p) => p.minute >= warmUp[1]) : all

  // Break the line at the gap, never bridge it.
  const segments: ChartSensorDayPoint[][] =
    fill === "sensor-off"
      ? [shown.filter((p) => p.minute <= gap[0]), shown.filter((p) => p.minute >= gap[1])]
      : [shown]
  const newest = shown.at(-1)
  const values = shown.map((p) => p.value)
  const label =
    ariaLabel ??
    (newest
      ? `Glucose today: ${Math.min(...values)} to ${Math.max(...values)} ${unit}, now ${newest.value} at ${clock(newest.minute)}.${
          fill === "sensor-off" ? ` No readings ${clock(gap[0])} to ${clock(gap[1])}.` : ""
        }${fill === "not-synced" ? ` Not synced since ${clock(lastSync)}.` : ""}`
      : "No readings today.")

  return (
    <ChartFrame
      height={160}
      data-slot="chart-sensor-day"
      data-fill={fill}
      aria-label={label}
      {...props}
    >
      {fill === "warm-up" ? (
        <g data-slot="warm-up">
          <rect
            x={x(warmUp[0])}
            y={TOP}
            width={x(warmUp[1]) - x(warmUp[0])}
            height={BOTTOM - TOP}
            className="fill-brand/12 dark:fill-brand/35"
          />
          <ChartText x={x(warmUp[0]) - 6} top={28} textAnchor="end">
            {stateLabel ?? "Sensor warming up"}
          </ChartText>
          <ChartText x={x(warmUp[0]) - 6} top={45} textAnchor="end">
            {clock(warmUp[0])} to {clock(warmUp[1])}
          </ChartText>
        </g>
      ) : null}

      <ChartText x={0} top={0}>
        {unit}
      </ChartText>
      <ChartText x={46} top={y(ticks[1]) - 8.5} textAnchor="end">
        {ticks[1]}
      </ChartText>
      <ChartText x={46} top={y(ticks[0]) - 8.5} textAnchor="end">
        {ticks[0]}
      </ChartText>

      {fill === "sensor-off" ? (
        <ChartText x={x(gap[0])} top={0}>
          {stateLabel ?? `No readings ${clock(gap[0])} to ${clock(gap[1])}`}
        </ChartText>
      ) : null}
      {fill === "not-synced" ? (
        <ChartText x={X1} top={0} textAnchor="end">
          {stateLabel ?? `Not synced. Last synced ${clock(lastSync)}.`}
        </ChartText>
      ) : null}

      {segments.map((segment, i) =>
        segment.length > 1 ? (
          <path
            key={i}
            d={smoothPath(segment.map((p) => [x(p.minute), y(p.value)] as const))}
            className="fill-none stroke-foreground"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null
      )}
      {newest ? <NewestRing cx={x(newest.minute)} cy={y(newest.value)} /> : null}

      <ChartText x={X0} top={140}>
        {startLabel}
      </ChartText>
      <ChartText x={X1} top={140} textAnchor="end">
        {endLabel}
      </ChartText>
    </ChartFrame>
  )
}

export { ChartSensorDay, type ChartSensorDayFill, type ChartSensorDayPoint, type ChartSensorDayProps }
