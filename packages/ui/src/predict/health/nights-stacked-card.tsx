import * as React from "react"

import {
  PlotDot,
  WearableCard,
  WearableCardChip,
  WearableCardHead,
  WearableCardText,
  WearablePlot,
} from "@workspace/ui/predict/health/wearable-card"

// "Card / Nights stacked": a whole-number measure such as breathing rate. Each
// night stacks one dot over its value, so the tallest column is the most
// common night. Last night's dot is solid, on top of its column. Once there is
// a usual, a dashed band frames it.

type NightsStackedCardState = "usual-so-far" | "still-learning"

type NightsStackedCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  state?: NightsStackedCardState
  /** Last night's value. */
  value?: number
  unit?: React.ReactNode
  when?: React.ReactNode
  text?: React.ReactNode
  /** The chip under the head. Pass `null` to hide it. */
  chip?: React.ReactNode
  /** Every night's value, oldest first. The last one is last night. */
  nights?: readonly number[]
  /** The values along the axis, low to high. */
  axis?: readonly [number, number]
  /** Your usual so far, low to high. Shown in `usual-so-far`. */
  usual?: readonly [number, number]
}

const presets: Record<NightsStackedCardState, Pick<NightsStackedCardProps, "text" | "chip" | "nights">> = {
  "usual-so-far": {
    text: "14 a minute is inside your usual range so far, 13 to 15.",
    nights: [13, 15, 13, 14, 15, 14, 13, 14, 15, 14, 14, 13, 15, 14, 14, 15, 14, 15, 14, 14, 14],
  },
  "still-learning": {
    chip: "6 of 14 nights",
    text: "14 a minute last night. Your 6 nights so far ran from 13 to 15.",
    nights: [14, 13, 14, 15, 14, 14],
  },
}

const COL_X0 = 26
const COL_STEP = 46
const BASE_Y = 128
const DOT_STEP = 11

function NightsStackedCard({ state = "usual-so-far", className, ...props }: NightsStackedCardProps) {
  const preset = presets[state]
  const {
    value,
    unit = "breaths a minute",
    when = "Last night",
    text = preset.text,
    chip = preset.chip,
    nights = preset.nights ?? [],
    axis = [11, 17],
    usual = [13, 15],
    ...rest
  } = props

  const latest = value ?? nights[nights.length - 1] ?? 0
  const [lo, hi] = axis
  const values = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)
  const counts = values.map((v) => nights.filter((n) => Math.round(n) === v).length)
  const x = (v: number) => COL_X0 + (v - lo) * COL_STEP
  const showBand = state === "usual-so-far"
  const tallest = Math.max(1, ...counts)
  const bandTop = Math.min(BASE_Y - 10, BASE_Y - (tallest - 1) * DOT_STEP - 18)

  const label = `${nights.length} nights. ${values
    .map((v, i) => (counts[i] ? `${v}: ${counts[i]} ${counts[i] === 1 ? "night" : "nights"}` : null))
    .filter(Boolean)
    .join(", ")}. Last night ${latest}.${showBand ? ` Your usual so far is ${usual[0]} to ${usual[1]}.` : ""}`

  return (
    <WearableCard data-slot="nights-stacked-card" data-state={state} className={className} {...rest}>
      <WearableCardHead value={latest} unit={unit} when={when} />
      {chip ? <WearableCardChip>{chip}</WearableCardChip> : null}
      <WearableCardText>{text}</WearableCardText>
      <WearablePlot height={166} label={label}>
        {showBand ? (
          <g>
            <rect
              x={x(usual[0]) - 23}
              y={bandTop}
              width={x(usual[1]) - x(usual[0]) + 46}
              height={BASE_Y + 12 - bandTop}
              className="fill-brand/10"
            />
            {[x(usual[0]) - 23, x(usual[1]) + 23].map((ex) => (
              <line
                key={ex}
                x1={ex}
                x2={ex}
                y1={bandTop}
                y2={BASE_Y + 12}
                strokeWidth={1.5}
                strokeDasharray="4 4"
                className="stroke-brand/50"
              />
            ))}
            <text x={x(usual[1]) + 31} y={bandTop + 14} className="fill-subtle">
              Your usual
            </text>
            <text x={x(usual[1]) + 31} y={bandTop + 29} className="fill-subtle">
              so far
            </text>
          </g>
        ) : null}
        {values.map((v, i) => {
          const count = counts[i] ?? 0
          const isLatest = v === Math.round(latest)
          return Array.from({ length: count }, (_, k) => {
            const top = k === count - 1
            if (isLatest && top) {
              return <PlotDot key={`${v}-${k}`} cx={x(v)} cy={BASE_Y - k * DOT_STEP - 3} kind="last" />
            }
            return <circle key={`${v}-${k}`} cx={x(v)} cy={BASE_Y - k * DOT_STEP} r={4.5} className="fill-brand/60" />
          })
        })}
        {values.map((v) => (
          <text
            key={v}
            x={x(v)}
            y={160}
            textAnchor="middle"
            className={v === Math.round(latest) ? "fill-foreground font-medium" : "fill-subtle"}
          >
            {v}
          </text>
        ))}
      </WearablePlot>
    </WearableCard>
  )
}

export { NightsStackedCard, type NightsStackedCardProps, type NightsStackedCardState }
