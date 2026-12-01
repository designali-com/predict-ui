"use client"

import * as React from "react"

import {
  METRIC_PLOT_LABEL_X,
  METRIC_PLOT_X0,
  MetricPlotDash,
  MetricPlotDot,
  MetricPlotGrid,
  MetricPlotText,
  MetricCardShell,
  MetricPlot,
  metricLinear,
  type MetricCardShellProps,
} from "@workspace/ui/predict/health/metric-card-kit"

// "Card / Slow trend": a measure that moves slowly (weight). Each week is a
// short bar at its middle value with the weigh-ins around it; the newest
// weigh-in is the big dot. A new scale starts a new part: the weeks before the
// post fade and are not compared. With nothing new, the card is words only.

type CardSlowTrendState =
  "six-weeks" | "device-changed" | "nothing-since-monday"

type CardSlowTrendWeek = {
  /** The middle of the week. */
  middle: number
  /** That week's weigh-ins, oldest first. */
  readings: number[]
  /** Optional date under the week. */
  label?: React.ReactNode
}

type CardSlowTrendProps = MetricCardShellProps & {
  state?: CardSlowTrendState
  weeks?: CardSlowTrendWeek[]
  /** The newest weigh-in, drawn as the big dot. */
  newest?: number
  /** Label under the newest weigh-in. */
  newestLabel?: React.ReactNode
  /** `device-changed`: index of the first week on the new scale. */
  changeWeek?: number
  /** `device-changed`: labels either side of the post. */
  changeLabels?: [before: React.ReactNode, after: React.ReactNode]
  /** Values at the top, middle and bottom grid lines. */
  ticks?: [top: number, middle: number, bottom: number]
  /** Accessible summary of the plot. */
  chartLabel?: string
}

const fiveWeeks: CardSlowTrendWeek[] = [
  { middle: 73.9, readings: [74.1, 73.7, 73.9], label: "20 Oct" },
  { middle: 73.2, readings: [73.4, 73.1, 73.3] },
  { middle: 73.1, readings: [73.4, 72.8, 73.1], label: "3 Nov" },
  { middle: 72.8, readings: [72.6, 72.9, 72.9] },
  { middle: 72.5, readings: [72.3, 72.7, 72.5], label: "17 Nov" },
]

const newScaleWeeks: CardSlowTrendWeek[] = [
  { middle: 74.6, readings: [74.7, 74.3], label: "20 Oct" },
  { middle: 73.9, readings: [74.1, 73.8] },
  { middle: 73.1, readings: [73.0, 72.8], label: "3 Nov" },
  { middle: 72.9, readings: [72.7, 73.0] },
  { middle: 72.4, readings: [72.2, 72.7], label: "17 Nov" },
]

const defaults: Record<
  CardSlowTrendState,
  { chip?: string; sentence: string }
> = {
  "six-weeks": {
    sentence:
      "72.4 kg on your home scale. The middle of each week went from 73.9 to 72.5 over five weeks.",
  },
  "device-changed": {
    chip: "New scale since 3 Nov",
    sentence:
      "72.4 kg on this scale. Readings on the old scale are not compared with these.",
  },
  "nothing-since-monday": {
    sentence:
      "No new readings from your home scale. Nothing since Monday. Open Predict near the scale, then sync.",
  },
}

const AREA_X1 = 250
const NEWEST_X = 272

function CardSlowTrend({
  state = "six-weeks",
  value = 72.4,
  unit = "kg",
  date = "Mon 23 Nov",
  chip,
  sentence,
  weeks,
  newest = 72.4,
  newestLabel = "Mon",
  changeWeek = 2,
  changeLabels = ["Old scale", "This scale"],
  ticks = [75, 73, 71],
  chartLabel,
  ...props
}: CardSlowTrendProps) {
  const d = defaults[state]
  const changed = state === "device-changed"
  const shown = weeks ?? (changed ? newScaleWeeks : fiveWeeks)
  const n = shown.length
  const step = (AREA_X1 - METRIC_PLOT_X0) / Math.max(n, 1)
  const cx = (i: number) => METRIC_PLOT_X0 + step * (i + 0.5)
  const half = Math.min(22, step * 0.42)
  const top = changed ? 32 : 14
  const bottom = changed ? 136 : 114
  const yy = (v: number) => metricLinear(v, ticks[0], top, ticks[2], bottom)
  const labelsTop = bottom + 8
  const postX = METRIC_PLOT_X0 + step * changeWeek
  const label =
    chartLabel ??
    `Weekly middle weight over ${n} weeks, from ${shown[0]?.middle ?? newest} to ${
      shown.at(-1)?.middle ?? newest
    }. Newest ${newest}.${changed ? " A new scale started part way; earlier weeks are not compared." : ""}`

  return (
    <MetricCardShell
      data-card="slow-trend"
      data-state={state}
      value={value}
      unit={unit}
      date={date}
      chip={chip ?? d.chip}
      sentence={sentence ?? d.sentence}
      {...props}
    >
      {state === "nothing-since-monday" ? null : (
        <MetricPlot height={labelsTop + 18} aria-label={label}>
          {ticks.map((t, i) => (
            <React.Fragment key={i}>
              <MetricPlotGrid y={yy(t)} x1={296} />
              <MetricPlotText x={METRIC_PLOT_LABEL_X} top={yy(t) - 8}>
                {t}
              </MetricPlotText>
            </React.Fragment>
          ))}

          {changed ? (
            <g data-slot="device-change">
              <MetricPlotDash
                x1={postX}
                x2={postX}
                y1={4}
                y2={labelsTop + 16}
              />
              <MetricPlotText x={postX - 6} top={0} textAnchor="end">
                {changeLabels[0]}
              </MetricPlotText>
              <MetricPlotText x={postX + 6} top={0}>
                {changeLabels[1]}
              </MetricPlotText>
            </g>
          ) : null}

          {shown.map((week, i) => {
            const old = changed && i < changeWeek
            const k = week.readings.length
            return (
              <g key={i} data-slot="week" data-old={old || undefined}>
                <line
                  x1={cx(i) - half}
                  x2={cx(i) + half}
                  y1={yy(week.middle)}
                  y2={yy(week.middle)}
                  strokeWidth={4}
                  strokeLinecap="round"
                  className={
                    old
                      ? "stroke-brand/25 dark:stroke-white/25"
                      : "stroke-brand/75 dark:stroke-white/75"
                  }
                />
                {week.readings.map((r, j) => (
                  <MetricPlotDot
                    key={j}
                    cx={
                      cx(i) +
                      (k <= 1
                        ? 0
                        : metricLinear(j, 0, -half * 0.75, k - 1, half * 0.75))
                    }
                    cy={yy(r)}
                    r={3.3}
                    kind={old ? "faded" : "past"}
                  />
                ))}
                {week.label ? (
                  <MetricPlotText x={cx(i) - half} top={labelsTop}>
                    {week.label}
                  </MetricPlotText>
                ) : null}
              </g>
            )
          })}

          <MetricPlotDot cx={NEWEST_X} cy={yy(newest)} kind="last" />
          <MetricPlotText
            x={NEWEST_X}
            top={labelsTop}
            tone="ink"
            strong
            textAnchor="middle"
          >
            {newestLabel}
          </MetricPlotText>
        </MetricPlot>
      )}
    </MetricCardShell>
  )
}

export {
  CardSlowTrend,
  type CardSlowTrendProps,
  type CardSlowTrendState,
  type CardSlowTrendWeek,
}
