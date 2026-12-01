import * as React from "react"

import {
  ChartFrame,
  ChartText,
  LimitKey,
  dayX,
  defaultRangeDates,
  linear,
  wobble,
  type ChartFrameProps,
  type ChartRange,
} from "@workspace/ui/predict/health/chart-lines-kit"

// "Chart/Pairs": readings that come as a pair (blood pressure). Each reading is
// a capsule from the lower value to the upper one. At 90 days each capsule is
// one week, from the lowest lower value to the highest upper value.

type ChartPairsFill =
  /** Readings across the range. */
  | "filled"
  /** A placeholder row for the limit a clinician sets. Never a line at a value. */
  | "named-limit"
  /** The newest reading is very high: severity fill and a label, number first. */
  | "very-high"
  /** Only a few readings. The state line gives the count. */
  | "few-readings"

type ChartPairsReading = {
  /** 0 is the first day of the range, `range - 1` the last. At 90 days, the week centre. */
  day: number
  /** The upper value (systolic). */
  high: number
  /** The lower value (diastolic). */
  low: number
}

type ChartPairsProps = Omit<ChartFrameProps, "children" | "height" | "note"> & {
  range?: ChartRange
  fill?: ChartPairsFill
  /** Oldest first. The last one is the newest. */
  readings?: ChartPairsReading[]
  unit?: string
  scale?: [min: number, max: number]
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  /** Label over the newest capsule on `very-high`. */
  severeLabel?: React.ReactNode
  /** Legend text on `named-limit`. */
  limitLabel?: React.ReactNode
  /** The state line on `few-readings`. */
  note?: React.ReactNode
}

const X0 = 56
const X1 = 330
const BOTTOM = 116
const TOP = 24

const sample = (day: number, i: number, seed: number): ChartPairsReading => ({
  day,
  high: Math.round(125 + wobble(i, seed) * 6),
  low: Math.round(79 + wobble(i, seed + 1) * 4),
})

function exampleReadings(range: ChartRange, fill: ChartPairsFill): ChartPairsReading[] {
  if (fill === "few-readings") {
    if (range === 90) return [{ day: 89, high: 128, low: 82 }]
    const days = range === 7 ? [2, 4, 6] : [27, 28, 29]
    return [
      { day: days[0]!, high: 125, low: 80 },
      { day: days[1]!, high: 131, low: 78 },
      { day: days[2]!, high: 128, low: 82 },
    ]
  }
  let list: ChartPairsReading[]
  if (range === 7) {
    list = [
      [121, 77],
      [122, 76],
      [124, 79],
      [129, 80],
      [131, 78],
      [128, 79],
      [128, 82],
    ].map(([high, low], day) => ({ day, high: high!, low: low! }))
  } else if (range === 30) {
    const days = [0, 1, 3, 4, 6, 7, 8, 10, 11, 13, 14, 15, 17, 18, 20, 21, 23, 24, 26, 27, 28, 29]
    list = days.map((day, i) => sample(day, i, 7))
    list[list.length - 1] = { day: 29, high: 128, low: 82 }
  } else {
    list = Array.from({ length: 13 }, (_, i) => ({
      day: 2 + i * 7,
      high: Math.round(132 + wobble(i, 11) * 4),
      low: Math.round(74 + wobble(i, 12) * 3),
    }))
  }
  if (fill === "very-high") {
    const severe = { day: range - 1, high: 182, low: 121 }
    // At 90 days a very high reading stays its own capsule, after the weeks.
    if (range === 90) list.push(severe)
    else list[list.length - 1] = severe
  }
  return list
}

function ChartPairs({
  range = 7,
  fill = "filled",
  readings,
  unit = "mmHg",
  scale = [40, 200],
  startLabel = defaultRangeDates[range][0],
  endLabel = defaultRangeDates[range][1],
  severeLabel,
  limitLabel = "Limit your clinician sets (not set yet)",
  note,
  "aria-label": ariaLabel,
  ...props
}: ChartPairsProps) {
  const list = readings ?? exampleReadings(range, fill)
  const [min, max] = scale
  const y = (v: number) => linear(v, min, BOTTOM, max, TOP)
  const x = (day: number) => dayX(day, range, X0, X1)
  const width = fill === "few-readings" && range === 90 ? 4 : range === 7 ? 10 : 6
  const newest = list.at(-1)
  const past = list.slice(0, -1)
  const severe = fill === "very-high"
  const severeWidth = range === 90 ? 4 : width
  const stateNote =
    fill === "few-readings"
      ? (note ?? (
          <>
            {list.length} reading{list.length === 1 ? "" : "s"} since Wed 18 Nov.
            <br />
            More, morning and evening, show a clearer pattern.
          </>
        ))
      : undefined
  const label =
    ariaLabel ??
    (newest
      ? `${newest.high} over ${newest.low} ${unit} on Sun 22 Nov${severe ? ", very high" : ""}. ${list.length} reading${list.length === 1 ? "" : "s"} in this range.`
      : "No readings in this range.")

  const capsule = (r: ChartPairsReading, key?: React.Key, className = "fill-foreground", w = width) => {
    const top = y(r.high)
    return (
      <rect
        key={key}
        x={x(r.day) - w / 2}
        y={top}
        width={w}
        height={Math.max(y(r.low) - top, w)}
        rx={w / 2}
        className={className}
      />
    )
  }

  return (
    <ChartFrame
      height={160}
      note={stateNote}
      data-slot="chart-pairs"
      data-range={range}
      data-fill={fill}
      aria-label={label}
      {...props}
    >
      {fill === "named-limit" ? <LimitKey x={X0} top={0} label={limitLabel} /> : null}
      <ChartText x={50} top={15.5} textAnchor="end">
        {max}
      </ChartText>
      <ChartText x={50} top={107.5} textAnchor="end">
        {min} {unit}
      </ChartText>

      {past.map((r, i) => capsule(r, i))}
      {newest && severe ? (
        <g data-slot="very-high">
          {capsule(newest, undefined, "fill-status-severe stroke-foreground [stroke-width:2]", severeWidth)}
          <ChartText x={x(newest.day) + severeWidth / 2} top={y(newest.high) - 21} textAnchor="end" tone="severe">
            {severeLabel ?? `${newest.high} over ${newest.low} ${unit}, very high`}
          </ChartText>
        </g>
      ) : null}
      {newest && !severe ? (
        <g data-slot="newest-reading">
          {capsule(newest)}
          <rect
            x={x(newest.day) - width / 2 - 3}
            y={y(newest.high) - 3}
            width={width + 6}
            height={Math.max(y(newest.low) - y(newest.high), width) + 6}
            rx={width / 2 + 3}
            className="fill-none stroke-subtle"
            strokeWidth={1.5}
          />
        </g>
      ) : null}

      <ChartText x={X0} top={140}>
        {startLabel}
      </ChartText>
      <ChartText x={X1} top={140} textAnchor="end">
        {endLabel}
      </ChartText>
    </ChartFrame>
  )
}

export { ChartPairs, type ChartPairsFill, type ChartPairsProps, type ChartPairsReading }
