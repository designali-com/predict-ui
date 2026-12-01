import * as React from "react"

import {
  ChartFrame,
  ChartText,
  NewestRing,
  dayX,
  linear,
  wobble,
  type ChartFrameProps,
} from "@workspace/ui/predict/health/chart-lines-kit"

// "Chart/Estimate": a measure the watch estimates now and then (VO2 max).
// Each estimate is an 8px dot; the newest has the only ring. A lab test keeps
// its own row and is never joined or averaged with the watch estimates.

type ChartEstimateRange = 30 | 90
type ChartEstimateFill =
  /** Estimates across the range. */
  | "filled"
  /** Only a few estimates. The state line says how to get more. */
  | "few-estimates"
  /** A lab test, on its own row under the plot. */
  | "with-lab-test"

type ChartEstimatePoint = {
  /** 0 is the first day of the range, `range - 1` the last. */
  day: number
  value: number
}

type ChartEstimateLabTest = {
  /** "14 Oct". */
  date: string
  value: number
  /** Day in the range, when the test falls inside it. Leave it out when it does not. */
  day?: number
}

type ChartEstimateProps = Omit<ChartFrameProps, "children" | "height" | "note"> & {
  range?: ChartEstimateRange
  fill?: ChartEstimateFill
  /** Oldest first. The last one is the newest and gets the ring. */
  estimates?: ChartEstimatePoint[]
  lab?: ChartEstimateLabTest
  unit?: string
  /** The value at the floor line and at the top of the scale. */
  scale?: [min: number, max: number]
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  /** The state line on `few-estimates`. */
  note?: React.ReactNode
}

const X0 = 44
const X1 = 334
const FLOOR = 96
const TOP = 24

const exampleEstimates = (range: ChartEstimateRange, fill: ChartEstimateFill): ChartEstimatePoint[] => {
  if (fill === "few-estimates") {
    return range === 30
      ? [{ day: 26, value: 42.1 }]
      : [
          { day: 1, value: 41.6 },
          { day: 47, value: 42.2 },
          { day: 86, value: 42.1 },
        ]
  }
  if (range === 30) {
    return [5, 12, 19, 26].map((day, i) => ({ day, value: [41.9, 42.4, 43, 42.1][i] ?? 42 }))
  }
  return Array.from({ length: 12 }, (_, i) => ({
    day: 3 + i * 7.6,
    value: 42.6 + Math.cos(i / 1.9) * 0.6 + wobble(i, 3) * 0.15,
  }))
}

function ChartEstimate({
  range = 30,
  fill = "filled",
  estimates,
  lab = fill === "with-lab-test" ? { date: "14 Oct", value: 44, day: range === 90 ? 47 : undefined } : undefined,
  unit = "ml/kg/min",
  scale = [30, 50],
  startLabel = range === 90 ? "28 Aug" : "27 Oct",
  endLabel = "22 Nov",
  note,
  "aria-label": ariaLabel,
  ...props
}: ChartEstimateProps) {
  const points = estimates ?? exampleEstimates(range, fill)
  const [min, max] = scale
  const y = (v: number) => linear(v, min, FLOOR, max, TOP)
  const x = (day: number) => dayX(day, range, X0, X1)
  const newest = points.at(-1)
  const past = points.slice(0, -1)
  const showLab = fill === "with-lab-test" && lab
  const labInRange = showLab && lab.day !== undefined
  const stateNote =
    fill === "few-estimates"
      ? (note ??
        (range === 30
          ? "1 estimate in this range, 3 since 2 Sep, from outdoor walks. Outdoor runs and hikes recorded as workouts add more."
          : "3 estimates since 2 Sep, from outdoor walks. Outdoor runs and hikes recorded as workouts add more."))
      : undefined
  const label =
    ariaLabel ??
    (newest
      ? `Estimated ${Math.round(newest.value)} ${unit} on Sun 22 Nov, from your Apple Watch. ${points.length} estimate${points.length === 1 ? "" : "s"} in this range.`
      : `No estimates in this range.`)

  return (
    <ChartFrame
      height={160}
      reserve={210}
      note={stateNote}
      data-slot="chart-estimate"
      data-range={range}
      data-fill={fill}
      aria-label={label}
      {...props}
    >
      <ChartText x={X0} top={0}>
        {fill === "with-lab-test" ? `Watch estimates, ${unit}` : unit}
      </ChartText>
      <ChartText x={40} top={15.5} textAnchor="end">
        {max}
      </ChartText>
      <ChartText x={40} top={87.5} textAnchor="end">
        {min}
      </ChartText>
      <line x1={X0} x2={X1} y1={FLOOR - 0.5} y2={FLOOR - 0.5} className="stroke-foreground/12" strokeWidth={1} />

      {past.map((p, i) => (
        <circle key={i} cx={x(p.day)} cy={y(p.value)} r={4} className="fill-foreground" />
      ))}
      {newest ? <NewestRing cx={x(newest.day)} cy={y(newest.value)} /> : null}

      {showLab && labInRange ? (
        <g data-slot="lab-test">
          <ChartText x={X0} top={109.5}>
            Lab test, {lab.date}
          </ChartText>
          <rect x={x(lab.day ?? 0) - 4} y={114} width={8} height={8} rx={1} className="fill-foreground" />
          <ChartText x={x(lab.day ?? 0) + 12} top={109.5} tone="ink" strong>
            {lab.value} {unit}
          </ChartText>
        </g>
      ) : null}
      {showLab && !labInRange ? (
        <ChartText x={X0} top={109.5}>
          Lab test, {lab.date}: {lab.value} {unit}, outside this range
        </ChartText>
      ) : null}

      <ChartText x={X0} top={140}>
        {startLabel}
      </ChartText>
      <ChartText x={342} top={140} textAnchor="end">
        {endLabel}
      </ChartText>
    </ChartFrame>
  )
}

export {
  ChartEstimate,
  type ChartEstimateFill,
  type ChartEstimateLabTest,
  type ChartEstimatePoint,
  type ChartEstimateProps,
  type ChartEstimateRange,
}
