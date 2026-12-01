"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Chart/Day totals": one bar per day, such as steps. At 90 days each bar is a
// weekly average. The newest bar sits in a halo. Pass `onDaySelect` to make
// each day a button that opens its hours.

type DayTotalsRange = 7 | 30 | 90
type DayTotalsFill =
  /** Every day has a total. */
  | "filled"
  /** Today is not over: its bar is an outline and the average leaves it out. */
  | "today-so-far"
  /** Part of today has no data. */
  | "part-of-day-missing"
  /** A day has no total: an open ring under its slot. */
  | "missed-day"
  /** The last days have not synced: their slots stay empty. */
  | "not-synced"

type DayTotalsProps = Omit<React.ComponentProps<"div">, "children"> & {
  range?: DayTotalsRange
  fill?: DayTotalsFill
  /** One total per slot, oldest first: 7 days, 30 days, or 13 weekly averages. `null` is an empty slot. */
  days?: (number | null)[]
  /** Slots that hold a missed day. At 90 the ring sits under that week's bar. */
  missed?: number[]
  /** The value at the top of the plot. */
  max?: number
  unit?: string
  /** Days counted in the readout. */
  dayCount?: number
  /** `today-so-far`: the last sync time. */
  syncedAt?: string
  /** The newest day, for state lines: "Sun 22". */
  today?: string
  /** `not-synced`: the last synced day. */
  lastSyncedDay?: string
  /** `not-synced`: days not synced at the end. */
  unsynced?: number
  startLabel?: string
  endLabel?: string
  /** Replaces the readout line. */
  readout?: React.ReactNode
  /** Makes each day a button. */
  onDaySelect?: (index: number) => void
}

const axisLabels: Record<DayTotalsRange, [string, string]> = {
  7: ["Mon 16", "Sun 22 Nov"],
  30: ["24 Oct", "22 Nov"],
  90: ["25 Aug", "22 Nov"],
}

/** Sample daily step counts. */
function sampleSteps(range: DayTotalsRange) {
  if (range === 7) return [9200, 10900, 6000, 5100, 8500, 5800, 4270]
  const count = range === 90 ? 13 : 30
  return Array.from({ length: count }, (_, i) =>
    Math.round(
      range === 90
        ? 7300 + 300 * Math.sin(i * 1.7)
        : 7400 + 2600 * Math.sin(i * 2.3 + 1) + 900 * Math.cos(i * 0.6)
    )
  )
}

const W = 342
const text = "fill-subtle text-[13px]"
const number = (n: number) => Math.round(n).toLocaleString("en-US")

function DayTotals({
  range = 7,
  fill = "filled",
  days: daysProp,
  missed: missedProp,
  max = 15000,
  unit = "steps",
  dayCount,
  syncedAt = "14:20",
  today = "Sun 22",
  lastSyncedDay = "Fri 20 Nov",
  unsynced = 2,
  startLabel,
  endLabel,
  readout,
  onDaySelect,
  className,
  "aria-label": ariaLabel,
  ...props
}: DayTotalsProps) {
  const days = React.useMemo<(number | null)[]>(() => {
    if (daysProp) return daysProp
    const base: (number | null)[] = sampleSteps(range)
    if (fill === "missed-day" && range !== 90) base[2] = null
    if (fill === "not-synced" && range !== 90)
      return base.map((d, i) => (i >= base.length - unsynced ? null : d))
    return base
  }, [daysProp, range, fill, unsynced])
  const count = days.length
  const missed =
    missedProp ??
    (fill === "missed-day"
      ? range === 90
        ? [7]
        : days.flatMap((d, i) => (d === null ? [i] : []))
      : [])

  const pitch = 296 / count
  const cx = (i: number) => 44 + (i + 0.5) * pitch
  const y = (value: number) => 112 - (Math.min(value, max) / max) * 90
  const width = range === 7 ? 30 : range === 30 ? 5 : 8
  const rx = range === 7 ? 4 : width / 2
  const newest = days.reduce<number>(
    (last, d, i) => (d !== null ? i : last),
    -1
  )
  const todayOutline = fill === "today-so-far" && range !== 90
  const [start, end] = [
    startLabel ?? axisLabels[range][0],
    endLabel ?? axisLabels[range][1],
  ]

  // The readout leaves out today on `today-so-far`.
  const counted = days.filter(
    (d, i): d is number => d !== null && !(todayOutline && i === newest)
  )
  const average =
    counted.reduce((sum, d) => sum + d, 0) / Math.max(1, counted.length)
  const shown =
    dayCount ??
    (range === 90
      ? 90 - missed.length - (fill === "not-synced" ? unsynced : 0)
      : counted.length)
  const line =
    readout ??
    (fill === "today-so-far"
      ? `${number(average)} ${unit} a day, today not counted`
      : `${number(average)} ${unit} a day over ${shown} days`)
  const aside =
    fill === "today-so-far"
      ? `Today so far, ${syncedAt}`
      : fill === "part-of-day-missing"
        ? `Part of ${today} is missing`
        : null

  const barBox = (value: number) => {
    const top = y(value)
    return { top, height: Math.max(todayOutline ? 8 : 2, 112 - top) }
  }
  const last = newest >= 0 ? days[newest] : null

  return (
    <div
      data-slot="day-totals"
      data-range={range}
      data-fill={fill}
      className={cn(
        "flex w-full max-w-[342px] flex-col gap-[5px] font-app text-[13px] leading-[1.3]",
        className
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-3 text-subtle">
        <p>{line}</p>
        {aside ? <p className="shrink-0 text-right">{aside}</p> : null}
      </div>
      <div className="relative">
        <svg
          role="img"
          aria-label={
            ariaLabel ??
            (last !== null && last !== undefined
              ? `${number(last)} ${unit} on the newest ${range === 90 ? "week" : "day"}${fill === "today-so-far" ? ", so far" : ""}. ${line}.`
              : `${line}.`)
          }
          viewBox={`0 0 ${W} 160`}
          className="w-full overflow-visible"
        >
          <text x={37} y={26} textAnchor="end" className={text}>
            {number(max)}
          </text>
          <text x={37} y={116} textAnchor="end" className={text}>
            0
          </text>
          <rect
            x={44}
            y={111.5}
            width={296}
            height={1}
            className="fill-foreground/14"
          />

          {days.map((value, i) => {
            if (value === null) return null
            const { top, height } = barBox(value)
            if (todayOutline && i === newest) {
              return (
                <rect
                  key={i}
                  x={cx(i) - width / 2 + 0.75}
                  y={top + 0.75}
                  width={width - 1.5}
                  height={height - 1.5}
                  rx={Math.max(0, rx - 0.75)}
                  className="fill-none stroke-subtle"
                  strokeWidth={1.5}
                />
              )
            }
            return (
              <rect
                key={i}
                x={cx(i) - width / 2}
                y={top}
                width={width}
                height={height}
                rx={rx}
                className="fill-foreground"
              />
            )
          })}

          {!todayOutline && last !== null && last !== undefined
            ? (() => {
                const { top, height } = barBox(last)
                return (
                  <rect
                    x={cx(newest) - width / 2 - 3}
                    y={top - 3}
                    width={width + 6}
                    height={height + 6}
                    rx={rx + 3}
                    className="fill-none stroke-subtle"
                    strokeWidth={1.5}
                  />
                )
              })()
            : null}

          {missed.map((i) => (
            <circle
              key={i}
              cx={cx(i)}
              cy={120}
              r={3.25}
              className="fill-none stroke-subtle"
              strokeWidth={1.5}
            />
          ))}

          {fill === "not-synced" ? (
            <text x={340} y={130.5} textAnchor="end" className={text}>
              {`Not synced since ${lastSyncedDay}`}
            </text>
          ) : null}

          <text x={44} y={152.5} className={text}>
            {start}
          </text>
          <text x={W} y={152.5} textAnchor="end" className={text}>
            {end}
          </text>
        </svg>

        {onDaySelect
          ? days.map((value, i) =>
              value !== null ? (
                <button
                  key={i}
                  type="button"
                  aria-label={`${number(value)} ${unit}, ${i === newest ? "newest" : `${count - 1 - i} ${range === 90 ? "weeks" : "days"} ago`}`}
                  onClick={() => onDaySelect(i)}
                  className="absolute top-0 h-[75%] cursor-pointer rounded-md outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-foreground"
                  style={{
                    left: `${((cx(i) - pitch / 2) / W) * 100}%`,
                    width: `${(pitch / W) * 100}%`,
                  }}
                />
              ) : null
            )
          : null}
      </div>
    </div>
  )
}

export {
  DayTotals,
  sampleSteps,
  type DayTotalsFill,
  type DayTotalsProps,
  type DayTotalsRange,
}
