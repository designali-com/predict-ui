"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import { formatMinutes } from "@workspace/ui/predict/health/sleep-night"

// "Chart/Sleep week": many nights of sleep. `length` draws how long you slept
// against your usual band; `when-you-slept` draws each night from bedtime to
// wake time. At 90 days each bar is a weekly average. Tap a night to select it.

type SleepWeekForm = "length" | "when-you-slept"
type SleepWeekRange = 7 | 30 | 90
type SleepWeekFill =
  /** Every night has a reading. */
  | "filled"
  /** One night has no reading: an open ring under its slot. */
  | "missed-night"
  /** One night is selected; the others go grey. */
  | "selected"

type SleepWeekNight = {
  /** Names the night (or the week, at 90): "Tue 17 Nov". */
  label: string
  /** Bedtime, in hours after 21:00 (23:20 is 2.33). */
  bedtime: number
  /** Wake time, in hours after 21:00 (06:45 is 9.75). */
  wake: number
  /** Minutes asleep. Defaults to the time between bedtime and wake. */
  asleep?: number
}

type SleepWeekProps = Omit<React.ComponentProps<"div">, "children"> & {
  form?: SleepWeekForm
  range?: SleepWeekRange
  fill?: SleepWeekFill
  /** One entry per slot: 7 nights, 30 nights, or 13 weekly averages. `null` is a night with no reading. */
  nights?: (SleepWeekNight | null)[]
  /** Slots that hold a missed night. At 90 the ring sits under that week's bar. */
  missed?: number[]
  /** Your usual length, in minutes. */
  usual?: { low: number; high: number }
  source?: string
  /** Nights counted in the readout. Defaults to the nights with a reading. */
  nightCount?: number
  /** The selected slot. Leave it out to let the chart keep its own. */
  selected?: number | null
  onSelectedChange?: (index: number | null) => void
  startLabel?: string
  endLabel?: string
  /** Replaces the readout line above the chart. */
  readout?: React.ReactNode
}

const END = new Date(2026, 10, 22)
const dateLabel = (daysBack: number) =>
  new Date(
    END.getFullYear(),
    END.getMonth(),
    END.getDate() - daysBack
  ).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  })

const axisLabels: Record<SleepWeekRange, [string, string]> = {
  7: ["Mon 16", "Sun 22 Nov"],
  30: ["24 Oct", "22 Nov"],
  90: ["25 Aug", "22 Nov"],
}

/** Sample nights ending Sun 22 Nov. */
function sampleSleepNights(range: SleepWeekRange): SleepWeekNight[] {
  const count = range === 90 ? 13 : range
  return Array.from({ length: count }, (_, i) => {
    const bedtime =
      2.15 +
      0.3 * Math.sin(i * 1.7) +
      (range === 90 ? 0 : 0.1 * Math.cos(i * 2.3))
    const wake = 9.55 + 0.25 * Math.cos(i * 1.3)
    const asleep = (wake - bedtime) * 60 - 24 - 12 * Math.sin(i * 2.1)
    const back = range === 90 ? (count - 1 - i) * 7 : count - 1 - i
    return {
      label: range === 90 ? `Week to ${dateLabel(back)}` : dateLabel(back),
      bedtime,
      wake,
      asleep,
    }
  })
}

const clock = (hoursAfter21: number) => {
  const total = Math.round((21 + hoursAfter21) * 60) % (24 * 60)
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`
}

const W = 342
const text = "fill-subtle text-[13px]"

function SleepWeek({
  form = "length",
  range = 7,
  fill = "filled",
  nights: nightsProp,
  missed: missedProp,
  usual = { low: 350, high: 460 },
  source = "Oura Ring",
  nightCount,
  selected,
  onSelectedChange,
  startLabel,
  endLabel,
  readout,
  className,
  "aria-label": ariaLabel,
  ...props
}: SleepWeekProps) {
  const nights = React.useMemo<(SleepWeekNight | null)[]>(() => {
    if (nightsProp) return nightsProp
    const sample: (SleepWeekNight | null)[] = sampleSleepNights(range)
    if (fill === "missed-night" && range !== 90)
      sample[Math.floor(sample.length / 2) - 1] = null
    return sample
  }, [nightsProp, range, fill])
  const count = nights.length
  const missed =
    missedProp ??
    (fill === "missed-night"
      ? range === 90
        ? [7]
        : nights.flatMap((night, index) => (night ? [] : [index]))
      : [])

  const [own, setOwn] = React.useState<number | null>(
    fill === "selected" ? count - 2 : null
  )
  React.useEffect(() => {
    setOwn(fill === "selected" ? count - 2 : null)
  }, [fill, count])
  const active = selected !== undefined ? selected : own
  const select = (index: number) => {
    const next = active === index ? null : index
    if (selected === undefined) setOwn(next)
    onSelectedChange?.(next)
  }

  const plotWidth = range === 30 ? 298 : 302
  const pitch = plotWidth / count
  const cx = (i: number) => 40 + (i + 0.5) * pitch
  const barWidth = range === 7 ? 30 : range === 30 ? 5 : 8
  const length = form === "length"
  const asleepOf = (night: SleepWeekNight) =>
    night.asleep ?? (night.wake - night.bedtime) * 60
  const newest = nights.reduce(
    (last, night, index) => (night ? index : last),
    -1
  )

  const box = (night: SleepWeekNight) => {
    if (length) {
      const top = 112 - (asleepOf(night) / 60) * 9
      return { top, bottom: 112, rx: range === 7 ? 4 : barWidth / 2 }
    }
    return {
      top: 8 + night.bedtime * 10,
      bottom: 8 + night.wake * 10,
      rx: barWidth / 2,
    }
  }

  const withReading = nights.filter(Boolean) as SleepWeekNight[]
  const shown =
    nightCount ?? (range === 90 ? 90 - missed.length : withReading.length)
  const average =
    withReading.reduce((sum, night) => sum + asleepOf(night), 0) /
    Math.max(1, withReading.length)
  const activeNight = active !== null ? nights[active] : null
  const line =
    readout ??
    (activeNight
      ? length
        ? `${activeNight.label}, ${formatMinutes(asleepOf(activeNight))} asleep, ${source}`
        : `${activeNight.label}, ${clock(activeNight.bedtime)} to ${clock(activeNight.wake)}, ${source}`
      : length
        ? `${formatMinutes(average)} average over ${shown} nights, ${source}`
        : `Bedtime and wake time, ${shown} nights, ${source}`)

  const [start, end] = [
    startLabel ?? axisLabels[range][0],
    endLabel ?? axisLabels[range][1],
  ]
  const describe = (night: SleepWeekNight | null, index: number) =>
    night
      ? `${night.label}, asleep ${formatMinutes(asleepOf(night))}, ${clock(night.bedtime)} to ${clock(night.wake)}`
      : `${dateLabel(count - 1 - index)}, no reading`

  return (
    <div
      data-slot="sleep-week"
      data-form={form}
      data-range={range}
      data-fill={fill}
      className={cn(
        "flex w-full max-w-[342px] flex-col gap-[5px] font-app text-[13px] leading-[1.3]",
        className
      )}
      {...props}
    >
      <p className="ps-[40px] text-subtle" aria-live="polite">
        {line}
      </p>
      <div className="relative">
        <svg
          role="img"
          aria-label={
            ariaLabel ??
            (length
              ? `Sleep length, ${start} to ${end}. Usual ${formatMinutes(usual.low)} to ${formatMinutes(usual.high)}.`
              : `Bedtime and wake time, ${start} to ${end}.`)
          }
          viewBox={`0 0 ${W} 160`}
          className="w-full overflow-visible"
        >
          {length ? (
            <g>
              <rect
                x={40}
                y={112 - (usual.high / 60) * 9}
                width={W - 40}
                height={((usual.high - usual.low) / 60) * 9}
                className="fill-brand/12 dark:fill-brand/35"
              />
              {[usual.high, usual.low].map((edge) => (
                <line
                  key={edge}
                  x1={40}
                  x2={W}
                  y1={112 - (edge / 60) * 9}
                  y2={112 - (edge / 60) * 9}
                  className="stroke-subtle"
                  strokeDasharray="4 3"
                />
              ))}
              <text x={36} y={26} textAnchor="end" className={text}>
                10h
              </text>
              <text x={36} y={116} textAnchor="end" className={text}>
                0h
              </text>
            </g>
          ) : (
            <g>
              <text x={0} y={22} className={text}>
                22:00
              </text>
              <text x={0} y={112} className={text}>
                07:00
              </text>
            </g>
          )}

          {nights.map((night, index) => {
            if (!night) return null
            const { top, bottom, rx } = box(night)
            const dim = active !== null && active !== index
            return (
              <rect
                key={index}
                x={cx(index) - barWidth / 2}
                y={top}
                width={barWidth}
                height={Math.max(barWidth, bottom - top)}
                rx={rx}
                className={cn(
                  "transition-colors",
                  dim ? "fill-foreground/35" : "fill-foreground"
                )}
              />
            )
          })}

          {active === null && newest >= 0 && nights[newest]
            ? (() => {
                const { top, bottom, rx } = box(nights[newest]!)
                return (
                  <rect
                    x={cx(newest) - barWidth / 2 - 3}
                    y={top - 3}
                    width={barWidth + 6}
                    height={Math.max(barWidth, bottom - top) + 6}
                    rx={rx + 3}
                    className="fill-none stroke-subtle"
                    strokeWidth={1.5}
                  />
                )
              })()
            : null}

          {missed.map((index) => (
            <circle
              key={index}
              cx={cx(index)}
              cy={120}
              r={3.25}
              className="fill-none stroke-subtle"
              strokeWidth={1.5}
            />
          ))}

          <text x={40} y={152.5} className={text}>
            {start}
          </text>
          <text x={W} y={152.5} textAnchor="end" className={text}>
            {end}
          </text>
        </svg>

        {nights.map((night, index) =>
          night ? (
            <button
              key={index}
              type="button"
              aria-pressed={active === index}
              aria-label={describe(night, index)}
              onClick={() => select(index)}
              className="absolute top-0 h-[80%] cursor-pointer rounded-md outline-none focus-visible:ring-2 focus-visible:ring-foreground"
              style={{
                left: `${((cx(index) - pitch / 2) / W) * 100}%`,
                width: `${(pitch / W) * 100}%`,
              }}
            />
          ) : null
        )}
      </div>
    </div>
  )
}

export {
  SleepWeek,
  sampleSleepNights,
  type SleepWeekFill,
  type SleepWeekForm,
  type SleepWeekNight,
  type SleepWeekProps,
  type SleepWeekRange,
}
