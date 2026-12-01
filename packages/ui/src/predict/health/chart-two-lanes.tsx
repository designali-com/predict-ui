import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import { ChartFrame, ChartText, type ChartFrameProps } from "@workspace/ui/predict/health/chart-lines-kit"

// "Chart/Two lanes": two devices report the same measure by the same method.
// Each gets a lane labelled device · method. The lane in your numbers is drawn
// in ink; the other is in the secondary colour. Its data exists, so no rings.

type ChartTwoLanesForm =
  /** One dot a night (overnight resting heart rate). */
  | "nights"
  /** One capsule a night, its length the time asleep. */
  | "sleep"
  /** A few spot readings a week. */
  | "spot"

type ChartTwoLanesUsed = "first" | "second"

type ChartTwoLanesLane = {
  /** "Oura Ring". */
  device: string
  /** Seven slots, Monday to Sunday. `null` is a day with no reading. Hours on `sleep`. */
  values: (number | null)[]
}

type ChartTwoLanesProps = Omit<ChartFrameProps, "children" | "height" | "note"> & {
  form?: ChartTwoLanesForm
  /** Which lane is in your numbers. */
  used?: ChartTwoLanesUsed
  lanes?: [ChartTwoLanesLane, ChartTwoLanesLane]
  /** The method in each lane label. Defaults by `form`. */
  method?: string
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  /** The note between the dates on `sleep`. */
  sleepNote?: React.ReactNode
}

const LANE_Y = [43, 104] as const
const LABEL_TOP = [12, 73] as const

const methods: Record<ChartTwoLanesForm, string> = {
  nights: "overnight resting HR",
  sleep: "time asleep",
  spot: "spot readings",
}

const exampleLanes: Record<ChartTwoLanesForm, [ChartTwoLanesLane, ChartTwoLanesLane]> = {
  nights: [
    { device: "Oura Ring", values: [56, 57, 55, 58, 56, 57, 56] },
    { device: "Apple Watch", values: [58, 59, 57, 60, 58, 59, 58] },
  ],
  sleep: [
    { device: "Oura Ring", values: [6.2, 7.3, 6.8, 6, 7.4, 7.1, 6.6] },
    { device: "Apple Watch", values: [6.9, 7.5, 6.4, 6.6, 7.8, 6.5, 5.9] },
  ],
  spot: [
    { device: "Oura Ring", values: [null, 57, null, 56, null, 58, null] },
    { device: "Apple Watch", values: [null, 59, null, 58, null, 60, null] },
  ],
}

const hours = (h: number) => `${Math.floor(h)}h${String(Math.round((h % 1) * 60)).padStart(2, "0")}m`

function ChartTwoLanes({
  form = "nights",
  used = "first",
  lanes = exampleLanes[form],
  method = methods[form],
  startLabel = "Mon 16",
  endLabel = "Sun 22 Nov",
  sleepNote = "Length = time asleep",
  "aria-label": ariaLabel,
  ...props
}: ChartTwoLanesProps) {
  const usedIndex = used === "first" ? 0 : 1
  const usedLane = lanes[usedIndex]
  const lastOf = (lane: ChartTwoLanesLane) => [...lane.values].reverse().find((v) => v !== null) ?? null
  const say = (v: number | null) => (v === null ? "no reading" : form === "sleep" ? hours(v) : `${v}`)
  const label =
    ariaLabel ??
    `Your ${lanes[0].device} and your ${lanes[1].device} disagree: ${say(lastOf(lanes[0]))} and ${say(lastOf(lanes[1]))}. Predict is using the ${usedLane.device}.`

  return (
    <ChartFrame
      height={160}
      data-slot="chart-two-lanes"
      data-form={form}
      data-used={used}
      aria-label={label}
      {...props}
    >
      {lanes.map((lane, l) => {
        const inUse = l === usedIndex
        const y = LANE_Y[l] ?? 0
        return (
          <g key={`${lane.device}-${l}`} data-slot="lane" data-used={inUse ? "" : undefined}>
            <ChartText x={12} top={LABEL_TOP[l] ?? 0} tone={inUse ? "ink" : "subtle"}>
              {lane.device} · {method} · {inUse ? "in your numbers" : "not in your numbers"}
            </ChartText>
            {lane.values.map((v, i) => {
              if (v === null) return null
              if (form === "sleep") {
                const h = inUse ? 12 : 6
                return (
                  <rect
                    key={i}
                    x={12 + i * 46.33}
                    y={y - h / 2}
                    width={Math.min(Math.max(v, 0), 10) * 3.8}
                    height={h}
                    rx={h / 2}
                    className={cn(inUse ? "fill-foreground" : "fill-subtle")}
                  />
                )
              }
              return (
                <circle
                  key={i}
                  cx={12 + i * 53}
                  cy={y}
                  r={inUse ? 4 : 3}
                  className={cn(inUse ? "fill-foreground" : "fill-subtle")}
                />
              )
            })}
          </g>
        )
      })}
      <ChartText x={12} top={126}>
        {startLabel}
      </ChartText>
      {form === "sleep" ? (
        <ChartText x={171} top={126} textAnchor="middle">
          {sleepNote}
        </ChartText>
      ) : null}
      <ChartText x={330} top={126} textAnchor="end">
        {endLabel}
      </ChartText>
    </ChartFrame>
  )
}

export { ChartTwoLanes, type ChartTwoLanesForm, type ChartTwoLanesLane, type ChartTwoLanesProps, type ChartTwoLanesUsed }
