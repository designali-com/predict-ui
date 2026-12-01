import * as React from "react"

import {
  LABEL_X,
  PlotGridLine,
  PlotOpenRing,
  PlotScaleLabel,
  WearableCard,
  WearableCardHead,
  WearableCardText,
  WearablePlot,
} from "@workspace/ui/predict/health/wearable-card"

// "Card / Day stream": heart rate through one day, hour by hour. Each hour is
// a capsule from its low to its high, with a notch at its average. An hour the
// watch was off is a dotted ring under the plot.

type DayStreamCardState = "full-day" | "watch-off-for-part"

/** One hour: low, high and average. `null` is an hour the watch was off. */
type DayStreamCardHour = { low: number; high: number; average: number } | null

type DayStreamCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  state?: DayStreamCardState
  /** The day's average. */
  value?: number
  unit?: React.ReactNode
  when?: React.ReactNode
  text?: React.ReactNode
  /** 24 hours, from midnight. */
  hours?: readonly DayStreamCardHour[]
  /** Scale, low to high. */
  scale?: readonly [number, number]
}

const AVERAGES = [58, 60, 57, 57, 58, 62, 70, 84, 78, 76, 70, 74, 76, 72, 73, 74, 80, 98, 110, 82, 74, 68, 62, 58]

function sampleHours(off: readonly number[]): DayStreamCardHour[] {
  return AVERAGES.map((avg, i) => {
    if (off.includes(i)) return null
    const spread = i === 18 ? 22 : 6 + ((i * 7) % 5)
    return { low: avg - spread * 0.7, high: avg + spread, average: avg }
  })
}

const presets: Record<DayStreamCardState, Pick<DayStreamCardProps, "text" | "hours">> = {
  "full-day": {
    text: "Yesterday ran from 54 to 128 bpm, hour by hour.",
    hours: sampleHours([10]),
  },
  "watch-off-for-part": {
    text: "Your watch was off for 5 hours. The average covers the other 19.",
    hours: sampleHours([10, 13, 14, 15, 16]),
  },
}

const X0 = 12
const X1 = 296
const TOP = 12
const BOTTOM = 128

function hourLabel(h: number) {
  if (h === 0 || h === 24) return "12 am"
  if (h === 12) return "Noon"
  return h < 12 ? `${h} am` : `${h - 12} pm`
}

function DayStreamCard({ state = "full-day", className, ...props }: DayStreamCardProps) {
  const preset = presets[state]
  const {
    value = 72,
    unit = "bpm, average",
    when = "Yesterday",
    text = preset.text,
    hours = preset.hours ?? [],
    scale = [40, 140],
    ...rest
  } = props

  const [min, max] = scale
  const mid = Math.round((min + max) / 2)
  const y = (v: number) => TOP + ((max - Math.max(min, Math.min(max, v))) / (max - min || 1)) * (BOTTOM - TOP)
  const n = hours.length
  const x = (i: number) => X0 + (i * (X1 - X0)) / Math.max(1, n - 1)
  const recorded = hours.filter((h): h is NonNullable<DayStreamCardHour> => h !== null)
  const low = recorded.length ? Math.round(Math.min(...recorded.map((h) => h.low))) : 0
  const high = recorded.length ? Math.round(Math.max(...recorded.map((h) => h.high))) : 0
  const off = n - recorded.length
  let last = -1
  hours.forEach((h, i) => {
    if (h) last = i
  })

  return (
    <WearableCard data-slot="day-stream-card" data-state={state} className={className} {...rest}>
      <WearableCardHead value={value} unit={unit} when={when} />
      <WearableCardText>{text}</WearableCardText>
      <WearablePlot
        height={168}
        label={`Heart rate hour by hour, from ${low} to ${high}.${off ? ` The watch was off for ${off} ${off === 1 ? "hour" : "hours"}.` : ""}`}
      >
        {[max, mid, min].map((v) => (
          <g key={v}>
            <PlotGridLine y={y(v)} />
            <PlotScaleLabel y={y(v)} x={LABEL_X - 4}>
              {v}
            </PlotScaleLabel>
          </g>
        ))}
        {hours.map((h, i) => {
          const cx = x(i)
          if (!h) return <PlotOpenRing key={i} cx={cx} cy={143} r={3} />
          const top = y(h.high)
          const bottom = y(h.low)
          return (
            <g key={i}>
              <rect
                x={cx - 3}
                y={top}
                width={6}
                height={Math.max(6, bottom - top)}
                rx={3}
                className={i === last ? "fill-brand/40" : "fill-brand/30"}
              />
              <rect x={cx - 4} y={y(h.average) - 1.5} width={8} height={3} rx={1.5} className="fill-brand" />
            </g>
          )
        })}
        {[0, 6, 12, 18, 24].map((h, i) => {
          const cx = X0 + (h / 24) * (X1 - X0)
          return (
            <text key={h} x={cx} y={162} textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"} className="fill-subtle">
              {hourLabel(h)}
            </text>
          )
        })}
      </WearablePlot>
    </WearableCard>
  )
}

export { DayStreamCard, type DayStreamCardHour, type DayStreamCardProps, type DayStreamCardState }
