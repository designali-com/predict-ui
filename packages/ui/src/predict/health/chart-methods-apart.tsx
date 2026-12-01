import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import {
  ChartFrame,
  ChartText,
  dayX,
  type ChartFrameProps,
} from "@workspace/ui/predict/health/chart-lines-kit"

// "Chart/Methods apart": one measure taken by different methods (body fat by
// scale, clinic and DXA), never mixed. `total` gives each method its own lane;
// `parts` stacks one method's own parts, with scale water as a bar of its own.

type ChartMethodsApartForm = "total" | "parts"
type ChartMethodsApartFill =
  /** Two or more methods. */
  | "two-or-more"
  /** One method only. */
  | "one-method"
  /** Too few readings to show a trend. A note says so. */
  | "learning"

type ChartMethodsApartLane = {
  /** The server's method name: "Scale", "Method, clinic", "DXA". */
  method: string
  /** Count and date: "9 weigh-ins", "1 scan, 14 Oct". */
  detail: string
  /** Oldest first. `day` runs 0 (first day) to `days - 1`. */
  readings: { day: number; value: number }[]
}

type ChartMethodsApartPart = {
  /** "Fat", "Lean", "Bone". */
  name: string
  percent: number
  /** `hatched`: outlined with stripes. `solid`: ink. `muted`: the secondary colour. */
  look?: "hatched" | "solid" | "muted"
}

type ChartMethodsApartWater = {
  /** "Water, scale, 9 weigh-ins". */
  label: string
  percent: number
  /** The weigh-in the value comes from: "25 Nov". Never an average. */
  date: string
}

type ChartMethodsApartProps = Omit<ChartFrameProps, "children" | "height" | "note"> & {
  form?: ChartMethodsApartForm
  fill?: ChartMethodsApartFill
  /** `total`: one lane per method. */
  lanes?: ChartMethodsApartLane[]
  /** Days the lanes cover. */
  days?: number
  /** `parts`: the stack's label, "DXA, 1 scan, 14 Oct". */
  stackLabel?: string
  parts?: ChartMethodsApartPart[]
  /** `parts`: scale water. Leave it out on `one-method`. */
  water?: ChartMethodsApartWater
  unit?: string
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  /** The note on `learning`. */
  note?: React.ReactNode
}

const X0 = 104
const X1 = 334
const LANE_Y = 20
const PITCH = 40
const GAP = 4

const exampleLanes = (fill: ChartMethodsApartFill): ChartMethodsApartLane[] => {
  if (fill === "learning") {
    return [{ method: "Scale", detail: "2 weigh-ins", readings: [{ day: 74, value: 27.1 }, { day: 89, value: 26.9 }] }]
  }
  const scale: ChartMethodsApartLane = {
    method: "Scale",
    detail: "9 weigh-ins",
    readings: Array.from({ length: 9 }, (_, i) => ({ day: 4 + i * 10.6, value: +(27.6 - i * 0.09).toFixed(1) })),
  }
  if (fill === "one-method") return [scale]
  return [
    scale,
    { method: "Method, clinic", detail: "2 readings", readings: [{ day: 20, value: 25.4 }, { day: 70, value: 25.0 }] },
    { method: "DXA", detail: "1 scan, 14 Oct", readings: [{ day: 47, value: 24.1 }] },
  ]
}

const defaultParts: ChartMethodsApartPart[] = [
  { name: "Fat", percent: 24, look: "hatched" },
  { name: "Lean", percent: 72, look: "solid" },
  { name: "Bone", percent: 4, look: "muted" },
]

function ChartMethodsApart({
  form = "total",
  fill = "two-or-more",
  lanes,
  days = 90,
  stackLabel = "DXA, 1 scan, 14 Oct",
  parts = defaultParts,
  water = fill === "one-method"
    ? undefined
    : { label: `Water, scale, ${fill === "learning" ? 2 : 9} weigh-ins`, percent: 55, date: "25 Nov" },
  unit = "%",
  startLabel = "28 Aug",
  endLabel = "25 Nov",
  note,
  "aria-label": ariaLabel,
  ...props
}: ChartMethodsApartProps) {
  const patternId = React.useId()
  const format = (v: number) => `${v.toFixed(1)}${unit}`

  if (form === "parts") {
    const total = parts.reduce((sum, p) => sum + p.percent, 0) || 1
    const room = 342 - GAP * Math.max(parts.length - 1, 0)
    let cursor = 0
    const placed = parts.map((p) => {
      const width = (p.percent / total) * room
      const at = cursor
      cursor += width + GAP
      return { ...p, x: at, width }
    })
    const height = water ? 130 : 66
    const learningNote = fill === "learning" ? (note ?? "2 weigh-ins so far. More show how water moves.") : undefined
    const label =
      ariaLabel ??
      `${stackLabel}: ${parts.map((p) => `${p.name.toLowerCase()} ${p.percent}%`).join(", ")}.${
        water ? ` ${water.label}: ${water.percent}% on ${water.date}.` : ""
      }`
    return (
      <ChartFrame
        height={height}
        note={learningNote}
        noteTop={135}
        data-slot="chart-methods-apart"
        data-form={form}
        data-fill={fill}
        aria-label={label}
        {...props}
      >
        <defs>
          <pattern id={patternId} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={6} className="stroke-foreground" strokeWidth={1} />
          </pattern>
        </defs>
        <ChartText x={0} top={0}>
          {stackLabel}
        </ChartText>
        {placed.map((p, i) => (
          <g key={p.name} data-slot="part">
            {p.look === "hatched" ? (
              <rect
                x={p.x + 0.5}
                y={20.5}
                width={Math.max(p.width - 1, 0)}
                height={21}
                rx={4}
                fill={`url(#${patternId})`}
                className="stroke-foreground"
                strokeWidth={1}
              />
            ) : (
              <rect
                x={p.x}
                y={20}
                width={p.width}
                height={22}
                rx={4}
                className={cn(p.look === "muted" ? "fill-subtle" : "fill-foreground")}
              />
            )}
            <ChartText
              x={i === placed.length - 1 && placed.length > 1 ? 342 : p.x}
              top={46}
              textAnchor={i === placed.length - 1 && placed.length > 1 ? "end" : "start"}
            >
              {p.name} {p.percent}%
            </ChartText>
          </g>
        ))}
        {water ? (
          <g data-slot="water">
            <ChartText x={0} top={74}>
              {water.label}
            </ChartText>
            <rect x={0} y={96} width={342} height={10} rx={5} className="fill-foreground/10" />
            <rect x={0} y={96} width={(342 * Math.min(Math.max(water.percent, 0), 100)) / 100} height={10} rx={5} className="fill-foreground" />
            <ChartText x={0} top={110}>
              {water.percent}%, {water.date}
            </ChartText>
          </g>
        ) : null}
      </ChartFrame>
    )
  }

  const list = lanes ?? exampleLanes(fill)
  const x = (day: number) => dayX(day, days, X0, X1)
  const laneY = (i: number) => LANE_Y + i * PITCH
  const axisTop = list.length <= 1 ? 48 : laneY(list.length - 1) + PITCH
  const height = list.length <= 1 ? (fill === "learning" ? 68 : 80) : axisTop + 20
  const learningNote = fill === "learning" ? (note ?? "2 weigh-ins so far. More show how it moves.") : undefined
  const label =
    ariaLabel ??
    list
      .map((lane) => {
        const last = lane.readings.at(-1)
        return `${lane.method}, ${lane.detail}${last ? `: newest ${format(last.value)}` : ""}.`
      })
      .join(" ")

  return (
    <ChartFrame
      height={height}
      note={learningNote}
      noteTop={73}
      data-slot="chart-methods-apart"
      data-form={form}
      data-fill={fill}
      aria-label={label}
      {...props}
    >
      {list.map((lane, i) => {
        const y = laneY(i)
        const last = lane.readings.at(-1)
        return (
          <g key={lane.method} data-slot="method-lane">
            <ChartText x={0} top={y - 13}>
              {lane.method}
            </ChartText>
            <ChartText x={0} top={y + 4}>
              {lane.detail}
            </ChartText>
            <line x1={X0} x2={342} y1={y} y2={y} className="stroke-foreground/12" strokeWidth={1} />
            {lane.readings.map((r, j) => (
              <circle key={j} cx={x(r.day)} cy={y} r={4} className="fill-foreground" />
            ))}
            {last ? (
              <ChartText x={Math.min(x(last.day), 342 - 18)} top={y - 21} textAnchor="middle">
                {format(last.value)}
              </ChartText>
            ) : null}
          </g>
        )
      })}
      <ChartText x={X0} top={axisTop}>
        {startLabel}
      </ChartText>
      <ChartText x={X1} top={axisTop} textAnchor="end">
        {endLabel}
      </ChartText>
    </ChartFrame>
  )
}

export {
  ChartMethodsApart,
  type ChartMethodsApartFill,
  type ChartMethodsApartForm,
  type ChartMethodsApartLane,
  type ChartMethodsApartPart,
  type ChartMethodsApartProps,
  type ChartMethodsApartWater,
}
