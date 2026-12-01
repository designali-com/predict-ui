"use client"

import * as React from "react"

import {
  MetricCardShell,
  type MetricCardShellProps,
} from "@workspace/ui/predict/health/metric-card-kit"
import { cn } from "@workspace/ui/lib/utils"

// "Card / Methods apart": one measure taken by different methods (body fat by
// a clinic analyser, a home scale and a DXA scan). Each method has its own
// lane on the same time axis and is never joined to the others. The method
// behind the headline number has the filled big dot; another method's newest
// reading is an open ring.

type CardMethodsApartState = "three-methods" | "home-scale-only"

type CardMethodsApartLane = {
  /** The method, e.g. "Home scale". */
  label: React.ReactNode
  /** One line on how it measures. */
  detail?: React.ReactNode
  /** The method's newest value. */
  value?: React.ReactNode
  /** Shown instead of a value and a track when there are no readings. */
  empty?: React.ReactNode
  /** When each reading was taken, 0 (start of the axis) to 1 (end). Oldest first. */
  readings?: number[]
  /** How the newest reading is drawn. `filled` when it is the headline number. */
  newest?: "filled" | "open"
}

type CardMethodsApartProps = MetricCardShellProps & {
  state?: CardMethodsApartState
  lanes?: CardMethodsApartLane[]
  /** Start and end of the time axis. */
  axis?: [React.ReactNode, React.ReactNode]
}

const defaults: Record<
  CardMethodsApartState,
  {
    value: React.ReactNode
    unit: string
    date: string
    chip?: string
    sentence: string
    lanes: CardMethodsApartLane[]
  }
> = {
  "three-methods": {
    value: 21,
    unit: "%, clinic analyser",
    date: "18 Nov",
    sentence:
      "21 % by the clinic analyser. Three methods measure body fat differently, so Predict never joins them.",
    lanes: [
      {
        label: "Clinic analyser",
        detail: "One visit, 18 Nov",
        value: "21 %",
        readings: [0.92],
        newest: "filled",
      },
      {
        label: "Home scale",
        detail: "Estimated from electrical resistance",
        value: "23 %",
        readings: [0.2, 0.46, 0.72, 0.98],
        newest: "open",
      },
      { label: "DXA", detail: "From a scan you upload", empty: "No scan yet" },
    ],
  },
  "home-scale-only": {
    value: 23,
    unit: "%, home scale",
    date: "Mon 23 Nov",
    chip: "Estimated by the scale",
    sentence:
      "Your scale estimated 23 %. Water, food and exercise move this number.",
    lanes: [
      {
        label: "Home scale",
        detail: "4 readings in 8 weeks before a change can be said",
        value: "23 %",
        readings: [0.2, 0.46, 0.72, 0.98],
        newest: "filled",
      },
    ],
  },
}

const TRACK_X0 = 4
const TRACK_X1 = 336

function LaneTrack({
  readings,
  newest,
  label,
}: {
  readings: number[]
  newest?: "filled" | "open"
  label: string
}) {
  const x = (t: number) =>
    TRACK_X0 + Math.min(Math.max(t, 0), 1) * (TRACK_X1 - TRACK_X0 - 8) + 4
  return (
    <div role="img" aria-label={label} className="w-full">
      <svg
        aria-hidden
        viewBox="0 0 340 20"
        width="100%"
        className="block overflow-visible"
      >
        <line
          x1={TRACK_X0}
          x2={TRACK_X1}
          y1={10}
          y2={10}
          strokeWidth={1.5}
          className="stroke-brand/15 dark:stroke-white/15"
        />
        {readings.map((t, i) => {
          const last = i === readings.length - 1
          if (last && newest === "filled")
            return (
              <circle
                key={i}
                cx={x(t)}
                cy={10}
                r={8}
                className="fill-brand dark:fill-white"
              />
            )
          if (last && newest === "open")
            return (
              <circle
                key={i}
                cx={x(t)}
                cy={10}
                r={6.75}
                strokeWidth={1.5}
                className="fill-lavender stroke-brand/60 dark:stroke-white/60"
              />
            )
          return (
            <circle
              key={i}
              cx={x(t)}
              cy={10}
              r={5}
              className="fill-brand/60 dark:fill-white/60"
            />
          )
        })}
      </svg>
    </div>
  )
}

function CardMethodsApart({
  state = "three-methods",
  value,
  unit,
  date,
  chip,
  sentence,
  lanes,
  axis = ["Oct", "Nov"],
  ...props
}: CardMethodsApartProps) {
  const d = defaults[state]
  const shown = lanes ?? d.lanes
  const single = shown.length === 1

  return (
    <MetricCardShell
      data-card="methods-apart"
      data-state={state}
      value={value ?? d.value}
      unit={unit ?? d.unit}
      date={date ?? d.date}
      chip={chip ?? d.chip}
      sentence={sentence ?? d.sentence}
      {...props}
    >
      <ul data-slot="methods" className="flex w-full flex-col gap-3">
        {shown.map((lane, i) => {
          const readings = lane.readings ?? []
          const name =
            typeof lane.label === "string" ? lane.label : `Method ${i + 1}`
          return (
            <li
              key={i}
              data-slot="method"
              className="flex w-full flex-col gap-1.5"
            >
              <div className="flex w-full items-start gap-3">
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-[15px] leading-[1.3] text-foreground">
                    {lane.label}
                  </p>
                  {lane.detail ? (
                    <p className="text-[12px] leading-[1.35] text-subtle">
                      {lane.detail}
                    </p>
                  ) : null}
                </div>
                {lane.value !== undefined && !lane.empty ? (
                  <p className="shrink-0 text-[18px] leading-[1.25] font-medium whitespace-nowrap text-foreground">
                    {lane.value}
                  </p>
                ) : lane.empty ? (
                  <p className="shrink-0 text-[13px] leading-[1.3] whitespace-nowrap text-subtle">
                    {lane.empty}
                  </p>
                ) : null}
              </div>
              {readings.length && !lane.empty ? (
                <LaneTrack
                  readings={readings}
                  newest={lane.newest}
                  label={`${name}: ${readings.length} ${readings.length === 1 ? "reading" : "readings"}${
                    typeof lane.value === "string" ||
                    typeof lane.value === "number"
                      ? `, newest ${lane.value}`
                      : ""
                  }.`}
                />
              ) : null}
            </li>
          )
        })}
      </ul>
      <div
        data-slot="methods-axis"
        className={cn("flex w-full flex-col gap-1", single && "-mt-2")}
      >
        {single ? null : (
          <svg
            aria-hidden
            viewBox="0 0 340 4"
            width="100%"
            className="block overflow-visible"
          >
            <line
              x1={TRACK_X0}
              x2={TRACK_X1}
              y1={2}
              y2={2}
              strokeWidth={1.5}
              strokeDasharray="3 4"
              className="stroke-brand/20 dark:stroke-white/20"
            />
          </svg>
        )}
        <div className="flex w-full justify-between px-1 text-[12px] leading-[1.25] text-subtle">
          <span>{axis[0]}</span>
          <span>{axis[1]}</span>
        </div>
      </div>
    </MetricCardShell>
  )
}

export {
  CardMethodsApart,
  type CardMethodsApartLane,
  type CardMethodsApartProps,
  type CardMethodsApartState,
}
