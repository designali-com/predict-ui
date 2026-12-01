import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Chart/Nights stacked": each night as a capsule from its low to its high,
// with a notch at the nightly value, over the band of your usual. Used for
// breathing rate. The newest night is ink, in a halo; earlier nights are grey.

type NightsStackedRange = 7 | 30 | 90
type NightsStackedFill =
  /** Every night has a reading. */
  | "filled"
  /** No usual yet: no band, and a count of nights to go. */
  | "learning"
  /** A night has no reading. */
  | "missed-nights"
  /** The last nights have not synced. */
  | "not-synced"

type NightsStackedNight = {
  /** The night's lowest value. */
  low: number
  /** The night's highest value. */
  high: number
  /** The nightly value. */
  value: number
}

type NightsStackedProps = Omit<React.ComponentProps<"div">, "children"> & {
  range?: NightsStackedRange
  fill?: NightsStackedFill
  /** One entry per night, oldest first. `null` is a night with no reading. */
  nights?: (NightsStackedNight | null)[]
  /** Your usual. */
  usual?: { low: number; high: number }
  /** The value at the bottom and top of the plot. */
  domain?: [number, number]
  unit?: string
  /** `learning`: nights still needed. */
  nightsToGo?: number
  /** `learning`: nights recorded so far. */
  nightsSoFar?: number
  /** `not-synced`: nights not synced at the end. */
  unsynced?: number
  /** `missed-nights`: which night has no reading. */
  missedIndex?: number
  startLabel?: string
  endLabel?: string
  /** Replaces the note above the axis. */
  note?: React.ReactNode
}

const axisLabels: Record<NightsStackedRange, [string, string]> = {
  7: ["Mon 16", "Sun 22 Nov"],
  30: ["24 Oct", "22 Nov"],
  90: ["25 Aug", "22 Nov"],
}

/** Sample breathing rates, in breaths a minute. */
function sampleBreathing(count: number): NightsStackedNight[] {
  return Array.from({ length: count }, (_, i) => {
    const value = 14 + 1.4 * Math.sin(i * 2.1 + 0.4) + 0.6 * Math.cos(i * 0.7)
    const spread = 0.65 + 0.15 * Math.cos(i * 1.9)
    return { low: value - spread, high: value + spread, value }
  })
}

const W = 342
const text = "fill-subtle text-[13px]"
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`

function NightsStacked({
  range = 7,
  fill = "filled",
  nights: nightsProp,
  usual = { low: 13, high: 15 },
  domain = [10, 18],
  unit = "breaths a minute",
  nightsToGo = 8,
  nightsSoFar = 6,
  unsynced = 4,
  missedIndex,
  startLabel,
  endLabel,
  note,
  className,
  "aria-label": ariaLabel,
  ...props
}: NightsStackedProps) {
  const missedAt = missedIndex ?? range - 4
  const nights = React.useMemo<(NightsStackedNight | null)[]>(() => {
    if (nightsProp) return nightsProp
    const base: (NightsStackedNight | null)[] = sampleBreathing(range)
    if (fill === "learning")
      return base.map((n, i) =>
        i >= base.length - Math.min(nightsSoFar, range === 90 ? 4 : 6)
          ? n
          : null
      )
    if (fill === "missed-nights")
      return base.map((n, i) => (i === missedAt ? null : n))
    if (fill === "not-synced")
      return base.map((n, i) => (i >= base.length - unsynced ? null : n))
    return base
  }, [nightsProp, range, fill, nightsSoFar, missedAt, unsynced])
  const count = nights.length
  const x = (i: number) => 12 + (i * 318) / Math.max(1, count - 1)
  const y = (value: number) =>
    120 - ((value - domain[0]) / (domain[1] - domain[0])) * 96
  const width = range === 7 ? 10 : range === 30 ? 6 : 3
  const haloR = range === 7 ? 10 : 8
  const newest = nights.reduce<number>((last, n, i) => (n ? i : last), -1)
  const [start, end] = [
    startLabel ?? axisLabels[range][0],
    endLabel ?? axisLabels[range][1],
  ]

  const sideNote =
    fill === "missed-nights"
      ? null
      : (note ??
        (fill === "learning"
          ? `Learning: ${plural(nightsToGo, "more night")}`
          : fill === "not-synced"
            ? `${plural(unsynced, "night")} not synced`
            : null))
  const latest = newest >= 0 ? nights[newest] : null
  const label =
    ariaLabel ??
    (latest
      ? `${Math.round(latest.value)} ${unit} on the newest night${fill === "learning" ? ". Learning your usual" : `, usual ${usual.low} to ${usual.high}`}.`
      : `No readings, ${start} to ${end}.`)

  return (
    <div
      data-slot="nights-stacked"
      data-range={range}
      data-fill={fill}
      className={cn(
        "w-full max-w-[342px] font-app text-[13px] leading-[1.3]",
        className
      )}
      {...props}
    >
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${W} 160`}
        className="w-full overflow-visible"
      >
        {fill !== "learning" ? (
          <g>
            <rect
              x={0}
              y={y(usual.high)}
              width={W}
              height={y(usual.low) - y(usual.high)}
              className="fill-brand/12 dark:fill-brand/35"
            />
            <line
              x1={0}
              x2={W}
              y1={y(usual.high) + 0.5}
              y2={y(usual.high) + 0.5}
              className="stroke-subtle"
            />
            <line
              x1={0}
              x2={W}
              y1={y(usual.low) - 0.5}
              y2={y(usual.low) - 0.5}
              className="stroke-subtle"
            />
          </g>
        ) : null}

        {nights.map((night, i) => {
          if (!night) return null
          const top = y(night.high)
          const height = Math.max(width, y(night.low) - top)
          return (
            <g key={i}>
              <rect
                x={x(i) - width / 2}
                y={top}
                width={width}
                height={height}
                rx={width / 2}
                className={i === newest ? "fill-foreground" : "fill-subtle"}
              />
              {range !== 90 ? (
                <rect
                  x={x(i) - width / 2}
                  y={y(night.value) - 1}
                  width={width}
                  height={2}
                  className="fill-background"
                />
              ) : null}
            </g>
          )
        })}

        {latest ? (
          <circle
            cx={x(newest)}
            cy={(y(latest.high) + y(latest.low)) / 2}
            r={haloR - 0.75}
            className="fill-none stroke-subtle"
            strokeWidth={1.5}
          />
        ) : null}

        {fill === "missed-nights" && range !== 90 ? (
          <circle
            cx={x(missedAt)}
            cy={128}
            r={3.25}
            className="fill-none stroke-subtle"
            strokeWidth={1.5}
          />
        ) : null}

        {sideNote ? (
          <text x={330} y={127.5} textAnchor="end" className={text}>
            {sideNote}
          </text>
        ) : null}

        <text x={12} y={152.5} className={text}>
          {start}
        </text>
        <text x={330} y={152.5} textAnchor="end" className={text}>
          {end}
        </text>
        {fill === "missed-nights" ? (
          <text x={W / 2} y={152.5} textAnchor="middle" className={text}>
            {note ?? "1 night without a reading"}
          </text>
        ) : null}
      </svg>
    </div>
  )
}

export {
  NightsStacked,
  sampleBreathing,
  type NightsStackedFill,
  type NightsStackedNight,
  type NightsStackedProps,
  type NightsStackedRange,
}
