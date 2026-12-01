import * as React from "react"

import { formatSleep } from "@workspace/ui/predict/health/sleep-night-card"
import {
  PlotDayLabels,
  PlotGridLine,
  PlotScaleLabel,
  WearableCard,
  WearableCardHead,
  WearableCardText,
  WearablePlot,
  dayX,
} from "@workspace/ui/predict/health/wearable-card"

// "Card / Sleep week": when you slept over the last seven nights. Each night is
// a bar from bedtime to wake time on a clock that runs down the plot, 11 pm at
// the top and 7 am at the bottom. A night with no record is a dotted outline.

type SleepWeekCardState = "week" | "week-with-a-gap"

/** One night. Times are hours on a 24 hour clock; `null` means not recorded. */
type SleepWeekCardNight = { bedtime: number; wakeTime: number } | null

type SleepWeekCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  state?: SleepWeekCardState
  /** Minutes asleep last night. */
  asleep?: number
  when?: React.ReactNode
  text?: React.ReactNode
  /** Seven nights, oldest first. */
  nights?: readonly SleepWeekCardNight[]
  days?: readonly string[]
}

const DAYS = ["T", "F", "S", "S", "M", "T", "Last night"] as const

const WEEK: SleepWeekCardNight[] = [
  { bedtime: 22.95, wakeTime: 7.1 },
  { bedtime: 23.4, wakeTime: 7.3 },
  { bedtime: 22.85, wakeTime: 7.0 },
  { bedtime: 22.83, wakeTime: 6.95 },
  { bedtime: 23.25, wakeTime: 7.0 },
  { bedtime: 22.95, wakeTime: 6.9 },
  { bedtime: 23.25, wakeTime: 6.9 },
]

const presets: Record<SleepWeekCardState, Required<Pick<SleepWeekCardProps, "asleep" | "when" | "text" | "nights">>> = {
  week: {
    asleep: 460,
    when: "Last night",
    text: "This week you fell asleep between 10:50 pm and 11:35 pm.",
    nights: WEEK,
  },
  "week-with-a-gap": {
    asleep: 460,
    when: "Last night",
    text: "6 of the last 7 nights. Saturday was not recorded.",
    nights: [
      { bedtime: 23.0, wakeTime: 7.15 },
      { bedtime: 23.35, wakeTime: 7.3 },
      null,
      { bedtime: 22.75, wakeTime: 7.0 },
      { bedtime: 23.2, wakeTime: 7.1 },
      { bedtime: 22.95, wakeTime: 6.95 },
      { bedtime: 23.2, wakeTime: 6.6 },
    ],
  },
}

/** 11 pm sits at y 20, 7 am at y 120: 12.5px an hour. */
const TOP = 20
const PER_HOUR = 12.5

function clockY(hour: number) {
  const since = hour >= 12 ? hour - 23 : hour + 1
  return TOP + since * PER_HOUR
}

function clockLabel(hour: number) {
  const h = Math.floor(hour) % 24
  const m = Math.round((hour - Math.floor(hour)) * 60)
  const suffix = h >= 12 ? "pm" : "am"
  const h12 = h % 12 || 12
  return m ? `${h12}:${String(m).padStart(2, "0")} ${suffix}` : `${h12} ${suffix}`
}

function SleepWeekCard({ state = "week", className, ...props }: SleepWeekCardProps) {
  const preset = presets[state]
  const {
    asleep = preset.asleep,
    when = preset.when,
    text = preset.text,
    nights = preset.nights,
    days = DAYS,
    ...rest
  } = props

  const n = nights.length
  const label =
    "When you slept, " +
    nights
      .map((night, i) =>
        night
          ? `${days[i] ?? `Night ${i + 1}`}: ${clockLabel(night.bedtime)} to ${clockLabel(night.wakeTime)}`
          : `${days[i] ?? `Night ${i + 1}`}: not recorded`
      )
      .join(", ") +
    "."

  return (
    <WearableCard data-slot="sleep-week-card" data-state={state} className={className} {...rest}>
      <WearableCardHead value={formatSleep(asleep)} unit="asleep" when={when} size="long" />
      <WearableCardText>{text}</WearableCardText>
      <WearablePlot height={156} label={label}>
        {[23, 3, 7].map((h) => (
          <g key={h}>
            <PlotGridLine y={clockY(h)} />
            <PlotScaleLabel y={clockY(h)}>{clockLabel(h)}</PlotScaleLabel>
          </g>
        ))}
        {nights.map((night, i) => {
          const cx = dayX(i, n)
          if (!night) {
            return (
              <rect
                key={i}
                x={cx - 8.25}
                y={clockY(23) + 2}
                width={16.5}
                height={clockY(7) - clockY(23) - 4}
                rx={8}
                strokeWidth={1.5}
                strokeDasharray="3 3"
                className="fill-none stroke-brand/60"
              />
            )
          }
          const y1 = clockY(night.bedtime)
          const y2 = clockY(night.wakeTime)
          return (
            <rect
              key={i}
              x={cx - 9}
              y={y1}
              width={18}
              height={Math.max(18, y2 - y1)}
              rx={9}
              className={i === n - 1 ? "fill-brand" : "fill-brand/54"}
            />
          )
        })}
        <PlotDayLabels labels={days} y={150} />
      </WearablePlot>
    </WearableCard>
  )
}

export { SleepWeekCard, type SleepWeekCardNight, type SleepWeekCardProps, type SleepWeekCardState }
