import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import {
  PlotDayLabels,
  PlotGridLine,
  PlotScaleLabel,
  WearableCard,
  WearableCardChip,
  WearableCardHead,
  WearableCardText,
  WearablePlot,
  dayX,
} from "@workspace/ui/predict/health/wearable-card"

// "Card / Day totals": a daily count such as steps, one bar a day for a week.
// The newest bar is solid. A day that is still going, or had hours with the
// watch off, carries a dotted cap to say it may be low.

type DayTotalsCardState = "full-days" | "today-so-far" | "part-of-a-day-missing" | "phone-and-watch"

type DayTotalsCardDay = {
  label: string
  value: number
  /** The day is incomplete: still going, or the watch was off for part of it. */
  partial?: boolean
}

type DayTotalsCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  state?: DayTotalsCardState
  /** The big number. Defaults to the newest day. */
  value?: number
  unit?: React.ReactNode
  when?: React.ReactNode
  text?: React.ReactNode
  /** The chip under the head. Pass `null` to hide it. */
  chip?: React.ReactNode
  /** Seven days, oldest first. */
  days?: readonly DayTotalsCardDay[]
  /** Top of the scale. */
  max?: number
}

const WEEK: DayTotalsCardDay[] = [
  { label: "W", value: 8900 },
  { label: "T", value: 6300 },
  { label: "F", value: 12300 },
  { label: "S", value: 4100 },
  { label: "S", value: 7900 },
  { label: "M", value: 8700 },
  { label: "Yesterday", value: 8420 },
]

const presets: Record<DayTotalsCardState, Pick<DayTotalsCardProps, "unit" | "when" | "text" | "chip" | "days">> = {
  "full-days": {
    unit: "steps",
    when: "Yesterday",
    text: "8,420 steps yesterday. Your last 7 days ran from 4,100 to 12,300.",
    days: WEEK,
  },
  "today-so-far": {
    unit: "steps so far",
    when: "Today, 9:41 am",
    text: "1,140 steps so far today. Yesterday was 8,420.",
    days: [
      { label: "T", value: 6400 },
      { label: "F", value: 12300 },
      { label: "S", value: 4100 },
      { label: "S", value: 7900 },
      { label: "M", value: 8700 },
      { label: "T", value: 8420 },
      { label: "Today", value: 1140, partial: true },
    ],
  },
  "part-of-a-day-missing": {
    unit: "steps",
    when: "Yesterday",
    text: "8,420 steps yesterday. On Saturday your watch was off for 4 hours, so that day may be low.",
    days: WEEK.map((d, i) => (i === 3 ? { ...d, partial: true } : d)),
  },
  "phone-and-watch": {
    unit: "steps",
    when: "Yesterday",
    chip: "Counted once",
    text: "Your phone and your watch both counted. Predict used the watch and never adds the two.",
    days: WEEK,
  },
}

const TOP = 14
const BOTTOM = 124

function DayTotalsCard({ state = "full-days", className, ...props }: DayTotalsCardProps) {
  const preset = presets[state]
  const {
    days = preset.days ?? [],
    value = days[days.length - 1]?.value ?? 0,
    unit = preset.unit,
    when = preset.when,
    text = preset.text,
    chip = preset.chip,
    max = 12000,
    ...rest
  } = props

  const fmt = (v: number) => v.toLocaleString("en-GB")
  const y = (v: number) => BOTTOM - (Math.max(0, Math.min(max, v)) / max) * (BOTTOM - TOP)
  const n = days.length

  return (
    <WearableCard data-slot="day-totals-card" data-state={state} className={className} {...rest}>
      <WearableCardHead value={fmt(value)} unit={unit} when={when} />
      {chip ? <WearableCardChip>{chip}</WearableCardChip> : null}
      <WearableCardText>{text}</WearableCardText>
      <WearablePlot
        height={156}
        label={days
          .map((d) => `${d.label}: ${fmt(d.value)}${d.partial ? ", part of the day" : ""}`)
          .join(", ")}
      >
        {[max, max / 2, 0].map((v) => (
          <g key={v}>
            <PlotGridLine y={y(v)} />
            <PlotScaleLabel y={y(v)}>{fmt(v)}</PlotScaleLabel>
          </g>
        ))}
        {days.map((d, i) => {
          const cx = dayX(i, n)
          const top = y(d.value)
          const newest = i === n - 1
          return (
            <g key={i}>
              <rect
                x={cx - 11}
                y={top}
                width={22}
                height={Math.max(2, BOTTOM - top)}
                rx={3}
                className={cn(newest ? "fill-brand" : d.partial ? "fill-brand/25" : "fill-brand/54")}
              />
              {d.partial ? (
                <rect
                  x={cx - 10}
                  y={top - 28}
                  width={20}
                  height={22}
                  rx={6}
                  strokeWidth={1.2}
                  strokeDasharray="3 2"
                  className="fill-none stroke-brand/60"
                />
              ) : null}
            </g>
          )
        })}
        <PlotDayLabels labels={days.map((d) => d.label)} y={150} />
      </WearablePlot>
    </WearableCard>
  )
}

export { DayTotalsCard, type DayTotalsCardDay, type DayTotalsCardProps, type DayTotalsCardState }
