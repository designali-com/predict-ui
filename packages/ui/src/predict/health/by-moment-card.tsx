import * as React from "react"

import {
  PLOT_W,
  PlotDot,
  WearableCard,
  WearableCardChip,
  WearableCardHead,
  WearableCardText,
  WearablePlot,
} from "@workspace/ui/predict/health/wearable-card"

// "Card / By moment": meter readings, such as glucose, in one lane per moment
// of the day. Readings only sit beside others taken at the same moment. A lane
// can carry an example limit as a dotted mark. A reading with no moment is not
// drawn until you say when it was taken.

type ByMomentCardState = "by-moment" | "one-reading" | "no-moment-given"

type ByMomentCardLane = {
  /** The moment ("Fasting", "1 hour after food"). */
  label: string
  /** Readings in this lane, oldest first. */
  readings: readonly number[]
  /** An example limit for this moment. */
  limit?: number
}

type ByMomentCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  state?: ByMomentCardState
  /** The newest reading. */
  value?: number
  unit?: React.ReactNode
  when?: React.ReactNode
  text?: React.ReactNode
  /** The chip under the head. Pass `null` to hide it. */
  chip?: React.ReactNode
  lanes?: readonly ByMomentCardLane[]
  /** The lane that holds the newest reading (its last reading). */
  newestLane?: number
  /** Scale, low to high. */
  scale?: readonly [number, number]
  /** Unit after the top of the scale. */
  scaleUnit?: string
}

const presets: Record<
  ByMomentCardState,
  Pick<ByMomentCardProps, "value" | "unit" | "when" | "text" | "chip" | "lanes">
> = {
  "by-moment": {
    value: 92,
    unit: "mg/dL, fasting",
    when: "Today, 7:10 am",
    text: "92 mg/dL by meter, fasting. Your 5 fasting readings this month ran from 88 to 97.",
    lanes: [
      { label: "Fasting", readings: [88, 90, 97, 95, 92], limit: 100 },
      { label: "1 hour after food", readings: [124, 131, 134] },
      { label: "2 hours after food", readings: [108, 114], limit: 140 },
    ],
  },
  "one-reading": {
    value: 92,
    unit: "mg/dL, fasting",
    when: "Today, 7:10 am",
    chip: "First reading",
    text: "92 mg/dL by meter, fasting. One reading tells us little.",
    lanes: [{ label: "Fasting", readings: [92], limit: 100 }],
  },
  "no-moment-given": {
    value: 96,
    unit: "mg/dL",
    when: "Sun 22 Nov, 1:15 pm",
    chip: "Moment not given",
    text: "96 mg/dL by meter. Say if you had eaten, so it sits beside the right readings.",
    lanes: [],
  },
}

const LANE_H = 50

function ByMomentCard({ state = "by-moment", className, ...props }: ByMomentCardProps) {
  const preset = presets[state]
  const {
    value = preset.value,
    unit = preset.unit,
    when = preset.when,
    text = preset.text,
    chip = preset.chip,
    lanes = preset.lanes ?? [],
    newestLane = 0,
    scale = [60, 200],
    scaleUnit = "mg/dL",
    ...rest
  } = props

  const [min, max] = scale
  const x = (v: number) => 6 + ((Math.max(min, Math.min(max, v)) - min) / (max - min || 1)) * (PLOT_W - 12)
  const mid = Math.round((min + max) / 2)
  const showPlot = state !== "no-moment-given" && lanes.length > 0

  return (
    <WearableCard data-slot="by-moment-card" data-state={state} className={className} {...rest}>
      <WearableCardHead value={value} unit={unit} when={when} />
      {chip ? <WearableCardChip>{chip}</WearableCardChip> : null}
      <WearableCardText>{text}</WearableCardText>
      {showPlot ? (
        <WearablePlot
          height={lanes.length * LANE_H + 24}
          label={`Readings by moment, on one scale from ${min} to ${max} ${scaleUnit}. ${lanes
            .map(
              (l) =>
                `${l.label}: ${l.readings.join(", ")}${l.limit !== undefined ? `, example limit ${l.limit}` : ""}`
            )
            .join(". ")}.`}
        >
          {lanes.map((lane, li) => {
            const top = li * LANE_H
            const lineY = top + 30
            return (
              <g key={lane.label}>
                <text x={0} y={top + 12} className="fill-foreground">
                  {lane.label}
                </text>
                <line x1={0} x2={PLOT_W} y1={lineY} y2={lineY} strokeWidth={1.5} className="stroke-brand/20" />
                {lane.limit !== undefined ? (
                  <g>
                    <line
                      x1={x(lane.limit)}
                      x2={x(lane.limit)}
                      y1={lineY - 10}
                      y2={lineY + 10}
                      strokeWidth={1.5}
                      strokeDasharray="2 2"
                      className="stroke-brand"
                    />
                    <text x={x(lane.limit) + 6} y={top + 12} className="fill-foreground">
                      Limit, example
                    </text>
                  </g>
                ) : null}
                {lane.readings.map((v, i) => {
                  const newest = li === newestLane && i === lane.readings.length - 1
                  return newest ? null : <PlotDot key={i} cx={x(v)} cy={lineY} kind="past" />
                })}
                {li === newestLane && lane.readings.length ? (
                  <PlotDot cx={x(lane.readings[lane.readings.length - 1]!)} cy={lineY} kind="last" />
                ) : null}
              </g>
            )
          })}
          <text x={0} y={lanes.length * LANE_H + 18} className="fill-subtle">
            {min}
          </text>
          <text x={x(mid)} y={lanes.length * LANE_H + 18} textAnchor="middle" className="fill-subtle">
            {mid}
          </text>
          <text x={PLOT_W} y={lanes.length * LANE_H + 18} textAnchor="end" className="fill-subtle">
            {max} {scaleUnit}
          </text>
        </WearablePlot>
      ) : null}
    </WearableCard>
  )
}

export { ByMomentCard, type ByMomentCardLane, type ByMomentCardProps, type ByMomentCardState }
