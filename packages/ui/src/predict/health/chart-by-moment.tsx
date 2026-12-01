import * as React from "react"

import {
  ChartFrame,
  ChartText,
  LimitKey,
  NewestRing,
  dayX,
  defaultRangeDates,
  wobble,
  type ChartFrameProps,
  type ChartRange,
} from "@workspace/ui/predict/health/chart-lines-kit"

// "Chart/By moment": meter readings (glucose spot checks) in one labelled lane
// per moment of the day: Fasting, 1 h after a meal, 2 h after a meal, and
// Other times when needed. Every lane shares one scale, stated on the first.

type ChartByMomentFill =
  /** A lane for each moment with readings. */
  | "filled"
  /** Readings for one moment only. The state line asks for another. */
  | "one-moment"
  /** A placeholder row for the limit a clinician sets. Never a line at a value. */
  | "limit-no-number"

type ChartByMomentReading = {
  /** 0 is the first day of the range, `range - 1` the last. At 90 days, the week centre. */
  day: number
  value: number
}

type ChartByMomentLane = {
  /** "Fasting", "1 h after a meal", "2 h after a meal", "Other times". */
  label: string
  /** Oldest first. */
  readings: ChartByMomentReading[]
}

type ChartByMomentProps = Omit<ChartFrameProps, "children" | "height" | "note"> & {
  range?: ChartRange
  fill?: ChartByMomentFill
  /** One lane per moment, top to bottom. The newest reading of the last lane gets the ring. */
  lanes?: ChartByMomentLane[]
  unit?: string
  /** The value on a lane's floor and 38px above it. */
  scale?: [min: number, max: number]
  /** The labels of the scale on the first lane. */
  scaleLabels?: [min: React.ReactNode, max: React.ReactNode]
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  limitLabel?: React.ReactNode
  /** The state line on `one-moment`. */
  note?: React.ReactNode
}

const X0 = 118
const X1 = 312
const FIRST_FLOOR = 70
const PITCH = 60
const LANE_RISE = 38

const exampleLane = (range: ChartRange, label: string, base: number, spread: number, seed: number): ChartByMomentLane => {
  const days =
    range === 7
      ? Array.from({ length: 7 }, (_, i) => i)
      : range === 30
        ? Array.from({ length: 15 }, (_, i) => Math.round((i * 29) / 14))
        : Array.from({ length: 13 }, (_, i) => 2 + i * 7)
  return { label, readings: days.map((day, i) => ({ day, value: Math.round(base + wobble(i, seed) * spread) })) }
}

const exampleLanes = (range: ChartRange, fill: ChartByMomentFill): ChartByMomentLane[] => {
  const fasting = exampleLane(range, "Fasting", 98, range === 90 ? 3 : 7, 5)
  if (fill === "one-moment") return [fasting]
  return [
    fasting,
    exampleLane(range, "1 h after a meal", 148, range === 90 ? 6 : 14, 9),
    exampleLane(range, "2 h after a meal", 118, range === 90 ? 3 : 7, 13),
  ]
}

function ChartByMoment({
  range = 7,
  fill = "filled",
  lanes,
  unit = "mg/dL",
  scale = [36, 180],
  scaleLabels = ["40", "180"],
  startLabel = defaultRangeDates[range][0],
  endLabel = defaultRangeDates[range][1],
  limitLabel = "Limit your clinician sets (not set yet)",
  note,
  "aria-label": ariaLabel,
  ...props
}: ChartByMomentProps) {
  const list = lanes ?? exampleLanes(range, fill)
  const [min, max] = scale
  const x = (day: number) => dayX(day, range, X0, X1)
  const floorOf = (lane: number) => FIRST_FLOOR + lane * PITCH
  const y = (lane: number, v: number) => floorOf(lane) - ((v - min) / (max - min)) * LANE_RISE
  const lastFloor = floorOf(Math.max(list.length - 1, 0))
  const axisTop = lastFloor + 14
  const height = axisTop + 21
  const lastLane = list.length - 1
  const newest = list[lastLane]?.readings.at(-1)
  const stateNote =
    fill === "one-moment" ? (note ?? `Only ${list[0]?.label ?? "one moment"} so far. Add a reading after a meal to compare.`) : undefined
  const label =
    ariaLabel ??
    (newest
      ? `${newest.value} ${unit} ${list[lastLane]?.label.toLowerCase()} on Sun 22 Nov. Lanes: ${list.map((l) => l.label).join(", ")}.`
      : "No readings in this range.")

  return (
    <ChartFrame
      height={height}
      note={stateNote}
      noteTop={height + 4}
      data-slot="chart-by-moment"
      data-range={range}
      data-fill={fill}
      aria-label={label}
      {...props}
    >
      {fill === "limit-no-number" ? <LimitKey x={0} top={0} label={limitLabel} /> : null}
      <ChartText x={342} top={0} textAnchor="end">
        {unit}
      </ChartText>
      <ChartText x={342} top={FIRST_FLOOR - LANE_RISE - 6.5} textAnchor="end">
        {scaleLabels[1]}
      </ChartText>
      <ChartText x={342} top={FIRST_FLOOR - 7.5} textAnchor="end">
        {scaleLabels[0]}
      </ChartText>

      {list.map((lane, l) => (
        <g key={lane.label} data-slot="moment-lane">
          <ChartText x={0} top={floorOf(l) - 32.5}>
            {lane.label}
          </ChartText>
          <line x1={114} x2={316} y1={floorOf(l) - 0.5} y2={floorOf(l) - 0.5} className="stroke-foreground/12" strokeWidth={1} />
          {lane.readings.map((r, i) =>
            l === lastLane && i === lane.readings.length - 1 ? (
              <NewestRing key={i} cx={x(r.day)} cy={y(l, r.value)} r={6.25} dot={3} />
            ) : (
              <circle key={i} cx={x(r.day)} cy={y(l, r.value)} r={3} className="fill-foreground" />
            )
          )}
        </g>
      ))}

      <ChartText x={X0} top={axisTop}>
        {startLabel}
      </ChartText>
      <ChartText x={X1} top={axisTop} textAnchor="end">
        {endLabel}
      </ChartText>
    </ChartFrame>
  )
}

export { ChartByMoment, type ChartByMomentFill, type ChartByMomentLane, type ChartByMomentProps, type ChartByMomentReading }
