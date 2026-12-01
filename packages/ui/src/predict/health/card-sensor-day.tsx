"use client"

import * as React from "react"

import {
  METRIC_PLOT_LABEL_X,
  METRIC_PLOT_X0,
  METRIC_PLOT_X1,
  MetricPlotGrid,
  MetricPlotText,
  MetricCardShell,
  MetricPlot,
  metricLinear,
  type MetricCardShellProps,
} from "@workspace/ui/predict/health/metric-card-kit"

// "Card / Sensor day": a day of glucose from a sensor (CGM), midnight to
// midnight. The line breaks where the sensor read nothing, and a row of open
// dots names the gap. "Warming up" starts the line when the new sensor did.

type CardSensorDayState = "full-day" | "warming-up"

type CardSensorDayPoint = {
  /** Minutes since midnight, 0 to 1440. */
  minute: number
  value: number
}

type CardSensorDayProps = MetricCardShellProps & {
  state?: CardSensorDayState
  /** Each run of readings is one unbroken line. Oldest first. */
  segments?: CardSensorDayPoint[][]
  /** Times with no readings, in minutes since midnight. Drawn as open dots. */
  gaps?: [from: number, to: number][]
  /** Value at the bottom and top grid lines. */
  scale?: [min: number, max: number]
  /** The three axis labels: start, middle, end. */
  axis?: [React.ReactNode, React.ReactNode, React.ReactNode]
  /** Accessible summary of the plot. */
  chartLabel?: string
}

const bump = (minute: number, at: number, height: number, width: number) =>
  height * Math.exp(-(((minute - at) / width) ** 2))

/** An example day: steady at night, a rise after breakfast, lunch and dinner. */
const exampleValue = (minute: number) =>
  Math.round(
    93 +
      3 * Math.sin(minute / 260) -
      bump(minute, 600, 6, 40) +
      bump(minute, 525, 30, 28) +
      bump(minute, 790, 44, 30) +
      bump(minute, 1290, 30, 26) -
      bump(minute, 1380, 6, 40)
  )

const run = (from: number, to: number) =>
  Array.from({ length: Math.floor((to - from) / 10) + 1 }, (_, i) => {
    const minute = Math.min(from + i * 10, to)
    return { minute, value: exampleValue(minute) }
  })

const defaults: Record<
  CardSensorDayState,
  {
    chip: string
    sentence: string
    segments: CardSensorDayPoint[][]
    gaps: [number, number][]
  }
> = {
  "full-day": {
    chip: "Sensor, not a finger prick",
    sentence:
      "Yesterday ran from 86 to 134 mg/dL. The sensor reads under the skin, so it trails your blood.",
    segments: [run(0, 965), run(1095, 1440)],
    gaps: [[980, 1080]],
  },
  "warming-up": {
    chip: "Sensor on for 15 hours",
    sentence: "The sensor started at 7 am, so nothing shows before that.",
    segments: [run(420, 965), run(1095, 1440)],
    gaps: [
      [0, 410],
      [980, 1080],
    ],
  },
}

const TOP = 10
const MID = 67
const BOTTOM = 124

function CardSensorDay({
  state = "full-day",
  value = 98,
  unit = "mg/dL, average",
  date = "Yesterday",
  chip,
  sentence,
  segments,
  gaps,
  scale = [60, 180],
  axis = ["12 am", "Noon", "12 am"],
  chartLabel,
  ...props
}: CardSensorDayProps) {
  const d = defaults[state]
  const lines = segments ?? d.segments
  const empty = gaps ?? d.gaps
  const x = (minute: number) =>
    metricLinear(minute, 0, METRIC_PLOT_X0, 1440, METRIC_PLOT_X1)
  const y = (v: number) => metricLinear(v, scale[0], BOTTOM, scale[1], TOP)
  const all = lines.flat().map((p) => p.value)
  const label =
    chartLabel ??
    (all.length
      ? `Glucose through the day, ${Math.min(...all)} to ${Math.max(...all)} mg/dL.${
          empty.length
            ? ` ${empty.length === 1 ? "One gap" : `${empty.length} gaps`} with no readings.`
            : ""
        }`
      : "No sensor readings.")

  return (
    <MetricCardShell
      data-card="sensor-day"
      data-state={state}
      value={value}
      unit={unit}
      date={date}
      chip={chip ?? d.chip}
      sentence={sentence ?? d.sentence}
      {...props}
    >
      <MetricPlot height={166} aria-label={label}>
        <MetricPlotGrid y={TOP} />
        <MetricPlotGrid y={MID} />
        <MetricPlotGrid y={BOTTOM} />
        <MetricPlotText x={METRIC_PLOT_LABEL_X} top={TOP - 8}>
          {scale[1]}
        </MetricPlotText>
        <MetricPlotText x={METRIC_PLOT_LABEL_X} top={MID - 8}>
          {Math.round((scale[0] + scale[1]) / 2)}
        </MetricPlotText>
        <MetricPlotText x={METRIC_PLOT_LABEL_X} top={BOTTOM - 8}>
          {scale[0]}
        </MetricPlotText>

        {lines.map((line, i) =>
          line.length > 1 ? (
            <polyline
              key={i}
              points={line
                .map(
                  (p) => `${x(p.minute).toFixed(1)},${y(p.value).toFixed(1)}`
                )
                .join(" ")}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="fill-none stroke-brand dark:stroke-white"
            />
          ) : null
        )}

        {empty.map(([from, to], i) => {
          const x0 = x(from) + 3
          const count = Math.max(1, Math.floor((x(to) - x(from)) / 6.1) + 1)
          return (
            <g key={i} data-slot="no-readings">
              {Array.from({ length: count }, (_, k) => (
                <circle
                  key={k}
                  cx={x0 + k * 6.1}
                  cy={136}
                  r={2.4}
                  strokeWidth={1.2}
                  className="fill-none stroke-brand/60 dark:stroke-white/60"
                />
              ))}
            </g>
          )
        })}

        <MetricPlotText x={2} top={148}>
          {axis[0]}
        </MetricPlotText>
        <MetricPlotText
          x={(METRIC_PLOT_X0 + METRIC_PLOT_X1) / 2}
          top={148}
          textAnchor="middle"
        >
          {axis[1]}
        </MetricPlotText>
        <MetricPlotText x={METRIC_PLOT_X1} top={148} textAnchor="end">
          {axis[2]}
        </MetricPlotText>
      </MetricPlot>
    </MetricCardShell>
  )
}

export {
  CardSensorDay,
  type CardSensorDayPoint,
  type CardSensorDayProps,
  type CardSensorDayState,
}
