import * as React from "react"

import {
  ChartFrame,
  ChartText,
  dayX,
  defaultRangeDates,
  linear,
  wobble,
  type ChartFrameProps,
  type ChartRange,
} from "@workspace/ui/predict/health/chart-lines-kit"

// "Chart/Spot checks": readings taken now and then, never joined by a line.
// `place-lines` gives each place its own lane (temperature by mouth and by
// ear) on one shared scale; `single-checks` is one lane for one measure.

type ChartSpotChecksForm = "place-lines" | "single-checks"
type ChartSpotChecksFill =
  /** Readings across the range. */
  | "filled"
  /** Too few readings to show how it moves. A line above says so. */
  | "not-enough"

type ChartSpotChecksReading = {
  /** 0 is the first day of the range, `range - 1` the last. */
  day: number
  value: number
}

type ChartSpotChecksLane = {
  /** "Mouth", "Ear", "RMSSD". */
  label: string
  /** `dot`: 8px dot. `square`: 7px square, for a second place. */
  shape?: "dot" | "square"
  /** Oldest first. */
  readings: ChartSpotChecksReading[]
}

type ChartSpotChecksProps = Omit<ChartFrameProps, "children" | "height" | "note"> & {
  form?: ChartSpotChecksForm
  range?: ChartRange
  fill?: ChartSpotChecksFill
  /** `place-lines`: two lanes. `single-checks`: one. The newest reading of all gets the ring. */
  lanes?: ChartSpotChecksLane[]
  /** The value at the bottom and top of every lane. */
  scale?: [min: number, max: number]
  /** Labels of the scale, stated once on the first lane. */
  scaleLabels?: [min: React.ReactNode, max: React.ReactNode]
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  /** The line above the plot on `not-enough`. */
  note?: React.ReactNode
}

const X1 = 288

const daysFor = (range: ChartRange) =>
  range === 7
    ? [0, 2, 3, 5, 6]
    : range === 30
      ? Array.from({ length: 10 }, (_, i) => Math.round((i * 29) / 9))
      : Array.from({ length: 16 }, (_, i) => Math.round((i * 89) / 15))

function exampleLanes(form: ChartSpotChecksForm, range: ChartRange, fill: ChartSpotChecksFill): ChartSpotChecksLane[] {
  const last = range - 1
  if (form === "single-checks") {
    const readings =
      fill === "not-enough"
        ? [
            { day: range === 7 ? 2 : last - 2, value: 54 },
            { day: range === 7 ? 5 : last - 1, value: 42 },
          ]
        : daysFor(range).map((day, i) => ({ day, value: Math.round(46 + wobble(i, 6) * 10) }))
    return [{ label: "RMSSD", readings }]
  }
  if (fill === "not-enough") {
    return [
      { label: "Mouth", shape: "dot", readings: [{ day: range === 7 ? 2 : last - 2, value: 36.85 }] },
      { label: "Ear", shape: "square", readings: [{ day: range === 7 ? 5 : last - 1, value: 36.9 }] },
    ]
  }
  const days = daysFor(range)
  return [
    { label: "Mouth", shape: "dot", readings: days.map((day, i) => ({ day, value: +(36.95 + wobble(i, 2) * 0.12).toFixed(2) })) },
    { label: "Ear", shape: "square", readings: days.map((day, i) => ({ day, value: +(36.9 + wobble(i, 8) * 0.12).toFixed(2) })) },
  ]
}

function ChartSpotChecks({
  form = "place-lines",
  range = 7,
  fill = "filled",
  lanes,
  scale = form === "place-lines" ? [36.4, 37.2] : [20, 80],
  scaleLabels = form === "place-lines" ? ["36.4 °C", "37.2"] : ["20 ms", "80"],
  startLabel = defaultRangeDates[range][0],
  endLabel = defaultRangeDates[range][1],
  note,
  "aria-label": ariaLabel,
  ...props
}: ChartSpotChecksProps) {
  const list = lanes ?? exampleLanes(form, range, fill)
  const places = form === "place-lines"
  const x0 = places ? 68 : 76
  const [min, max] = scale
  const x = (day: number) => dayX(day, range, x0, X1)
  // Place lanes are 36px tall, 20px apart. A single check uses 24 to 116.
  const laneBox = (i: number): [top: number, bottom: number] => (places ? [24 + i * 56, 60 + i * 56] : [24, 116])
  const y = (i: number, v: number) => {
    const [top, bottom] = laneBox(i)
    return linear(v, min, bottom, max, top)
  }

  let newestLane = 0
  let newestIndex = -1
  let newestDay = -Infinity
  list.forEach((lane, l) =>
    lane.readings.forEach((r, i) => {
      if (r.day > newestDay) {
        newestDay = r.day
        newestLane = l
        newestIndex = i
      }
    })
  )
  const newest = list[newestLane]?.readings[newestIndex]
  const total = list.reduce((sum, lane) => sum + lane.readings.length, 0)
  const topNote =
    fill === "not-enough"
      ? (note ??
        (places
          ? `${list.map((l) => `${l.readings.length} by ${l.label.toLowerCase()}`).join(", ")} so far. A third shows how each moves.`
          : `${total} spot checks so far. More checks show how it moves.`))
      : undefined
  const label =
    ariaLabel ??
    (newest
      ? `${places ? newest.value.toFixed(1) : newest.value} ${places ? "degrees" : "ms"} ${places ? `by ${list[newestLane]?.label.toLowerCase()}` : list[newestLane]?.label} on Sun 22 Nov. ${total} readings in this range.`
      : "No readings in this range.")

  return (
    <ChartFrame
      height={160}
      data-slot="chart-spot-checks"
      data-form={form}
      data-range={range}
      data-fill={fill}
      aria-label={label}
      {...props}
    >
      {topNote ? (
        <ChartText x={0} top={0}>
          {topNote}
        </ChartText>
      ) : null}
      <ChartText x={342} top={15.5} textAnchor="end">
        {scaleLabels[1]}
      </ChartText>
      <ChartText x={342} top={places ? 51.5 : 107.5} textAnchor="end">
        {scaleLabels[0]}
      </ChartText>

      {list.map((lane, l) => {
        const [top, bottom] = laneBox(l)
        return (
          <g key={lane.label} data-slot="spot-lane">
            <ChartText x={0} top={(top + bottom) / 2 - 8.5}>
              {lane.label}
            </ChartText>
            <line x1={x0 - 4} x2={292} y1={top - 0.5} y2={top - 0.5} className="stroke-foreground/12" strokeWidth={1} />
            <line x1={x0 - 4} x2={292} y1={bottom - 0.5} y2={bottom - 0.5} className="stroke-foreground/12" strokeWidth={1} />
            {lane.readings.map((r, i) => {
              const cx = x(r.day)
              const cy = y(l, r.value)
              const isNewest = l === newestLane && i === newestIndex
              return (
                <g key={i}>
                  {lane.shape === "square" ? (
                    <rect x={cx - 3.5} y={cy - 3.5} width={7} height={7} className="fill-foreground" />
                  ) : (
                    <circle cx={cx} cy={cy} r={4} className="fill-foreground" />
                  )}
                  {isNewest ? (
                    <circle cx={cx} cy={cy} r={7} className="fill-none stroke-foreground" strokeWidth={2} />
                  ) : null}
                </g>
              )
            })}
          </g>
        )
      })}

      <ChartText x={x0} top={140}>
        {startLabel}
      </ChartText>
      <ChartText x={X1} top={140} textAnchor="end">
        {endLabel}
      </ChartText>
    </ChartFrame>
  )
}

export {
  ChartSpotChecks,
  type ChartSpotChecksFill,
  type ChartSpotChecksForm,
  type ChartSpotChecksLane,
  type ChartSpotChecksProps,
  type ChartSpotChecksReading,
}
