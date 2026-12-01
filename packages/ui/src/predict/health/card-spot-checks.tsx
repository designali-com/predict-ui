"use client"

import * as React from "react"

import {
  MetricCardShell,
  metricLinear,
  type MetricCardShellProps,
} from "@workspace/ui/predict/health/metric-card-kit"

// "Card / Spot checks": readings taken now and then, not through the day
// (temperature, blood oxygen). Each place it is measured gets its own row on
// one scale, because each place reads differently. The newest is the big dot.

type CardSpotChecksState = "by-site" | "single-checks"

type CardSpotChecksSite = {
  /** Where it was measured, e.g. "Mouth". Leave out for a single row. */
  label?: React.ReactNode
  readings: number[]
  /** Index of the newest reading in `readings`, drawn as the big dot. */
  newest?: number
}

type CardSpotChecksProps = MetricCardShellProps & {
  state?: CardSpotChecksState
  sites?: CardSpotChecksSite[]
  /** Values at the left and right end of the scale. */
  scale?: [min: number, max: number]
  /** Labels at the left and right end of the scale. */
  axis?: [React.ReactNode, React.ReactNode]
  /** Accessible summary of the plot. */
  chartLabel?: string
}

const defaults: Record<
  CardSpotChecksState,
  {
    value: React.ReactNode
    unit: string
    date: string
    chip?: string
    sentence: string
    sites: CardSpotChecksSite[]
    scale: [number, number]
    axis: [string, string]
  }
> = {
  "by-site": {
    value: 36.7,
    unit: "°C, mouth",
    date: "Sun 22 Nov",
    sentence:
      "36.7 °C under the tongue. Each place reads differently, so they stay apart.",
    sites: [
      { label: "Mouth", readings: [36.6, 36.8, 36.7], newest: 2 },
      { label: "Armpit", readings: [36.3] },
      { label: "Ear", readings: [36.9] },
    ],
    scale: [35.5, 37.5],
    axis: ["35.5", "37.5 °C"],
  },
  "single-checks": {
    value: 97,
    unit: "%",
    date: "Mon 23 Nov, 9 pm",
    chip: "Estimated by the watch",
    sentence:
      "Your watch estimated 97 % in a spot check. It is not a medical oximeter.",
    sites: [{ readings: [95, 96, 97, 98, 99], newest: 2 }],
    scale: [90, 100.6],
    axis: ["90", "100 %"],
  },
}

const ROW = 38

function CardSpotChecks({
  state = "by-site",
  value,
  unit,
  date,
  chip,
  sentence,
  sites,
  scale,
  axis,
  chartLabel,
  ...props
}: CardSpotChecksProps) {
  const d = defaults[state]
  const rows = sites ?? d.sites
  const [min, max] = scale ?? d.scale
  const ends = axis ?? d.axis
  const labelled = rows.some((r) => r.label !== undefined)
  const x0 = labelled ? 88 : 4
  const x1 = 336
  const x = (v: number) =>
    metricLinear(Math.min(Math.max(v, min), max), min, x0 + 4, max, x1 - 4)
  const firstY = labelled ? 12 : 24
  const height = (rows.length - 1) * ROW + firstY + 36
  const label =
    chartLabel ??
    rows
      .map(
        (r, i) =>
          `${typeof r.label === "string" ? r.label : rows.length > 1 ? `Row ${i + 1}` : "Spot checks"}: ${r.readings.join(", ")}`
      )
      .join(". ") + "."

  return (
    <MetricCardShell
      data-card="spot-checks"
      data-state={state}
      value={value ?? d.value}
      unit={unit ?? d.unit}
      date={date ?? d.date}
      chip={chip ?? d.chip}
      sentence={sentence ?? d.sentence}
      {...props}
    >
      <div
        role="img"
        aria-label={label}
        data-slot="spot-checks-plot"
        className="w-full"
      >
        <svg
          aria-hidden
          viewBox={`0 0 340 ${height}`}
          width="100%"
          className="block overflow-visible font-app"
        >
          {rows.map((row, i) => {
            const cy = i * ROW + firstY
            const newest =
              row.newest ??
              (row.readings.length > 1 ? row.readings.length - 1 : -1)
            return (
              <g key={i} data-slot="site">
                {row.label !== undefined ? (
                  <text
                    x={0}
                    y={cy + 4.5}
                    className="fill-foreground text-[13px]"
                  >
                    {row.label}
                  </text>
                ) : null}
                <line
                  x1={x0}
                  x2={x1}
                  y1={cy}
                  y2={cy}
                  strokeWidth={1.5}
                  className="stroke-brand/15 dark:stroke-white/15"
                />
                {row.readings.map((v, j) =>
                  j === newest ? null : (
                    <circle
                      key={j}
                      cx={x(v)}
                      cy={cy}
                      r={5.5}
                      className="fill-brand/60 dark:fill-white/60"
                    />
                  )
                )}
                {newest >= 0 && row.readings[newest] !== undefined ? (
                  <circle
                    cx={x(row.readings[newest])}
                    cy={cy}
                    r={8}
                    className="fill-brand dark:fill-white"
                  />
                ) : null}
              </g>
            )
          })}
          <text x={x0} y={height - 2} className="fill-subtle text-[12px]">
            {ends[0]}
          </text>
          <text
            x={x1}
            y={height - 2}
            textAnchor="end"
            className="fill-subtle text-[12px]"
          >
            {ends[1]}
          </text>
        </svg>
      </div>
    </MetricCardShell>
  )
}

export {
  CardSpotChecks,
  type CardSpotChecksProps,
  type CardSpotChecksSite,
  type CardSpotChecksState,
}
