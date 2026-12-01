import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Chart/Nights": one dot per night over 7, 30 or 90 nights, drawn against the
// band of "your usual". The band shows how settled the baseline is (bracket,
// broken, solid). Gaps, unsynced nights and a device change are said in words.
//
// The plot is drawn at phone scale, 342 x 160:
//   x = 12 + i x 318 / (N - 1), so the first and last night sit on the axis labels.
//   y runs from 120 (scale min) up to 24 (scale max).

/** How many nights the chart spans. */
type ChartRange = 7 | 30 | 90

/**
 * One night on a chart.
 * - a number: the night's reading
 * - `null`: no reading that night (a missed night, drawn as an open ring)
 * - `undefined`: nothing to draw (before the data starts, or not synced yet)
 */
type ChartNightValue = number | null | undefined

const PLOT_WIDTH = 342
const PLOT_HEIGHT = 160
const X_START = 12
const X_END = 330
const Y_TOP = 24
const Y_BOTTOM = 120
const AXIS_TOP = 140
/** Height of one 13px caption line at 1.3 line height. */
const LINE = 17
/** The row of open rings for missed nights, between the plot and the axis. */
const RING_Y = 128

/** Mark, last reading and halo diameters per range. */
const markSizes: Record<ChartRange, { dot: number; last: number; halo: number }> = {
  7: { dot: 8, last: 8, halo: 20 },
  30: { dot: 6, last: 6, halo: 16 },
  90: { dot: 3, last: 4, halo: 16 },
}

function nightX(index: number, count: number) {
  if (count <= 1) return X_END
  return X_START + (index * (X_END - X_START)) / (count - 1)
}

function scaleY(value: number, [min, max]: readonly [number, number]) {
  return Y_BOTTOM - ((value - min) / (max - min)) * (Y_BOTTOM - Y_TOP)
}

function lastReadingIndex(values: readonly ChartNightValue[]) {
  for (let i = values.length - 1; i >= 0; i--) {
    if (typeof values[i] === "number") return i
  }
  return -1
}

/** A smooth, repeatable sample series for examples. Not real data. */
function sampleSeries(count: number, center: number, spread: number, seed = 1) {
  return Array.from({ length: count }, (_, i) => {
    const t = i + seed
    const v = center + spread * (0.6 * Math.sin(t * 1.9) + 0.4 * Math.sin(t * 0.77 + 2))
    return Math.round(v * 10) / 10
  })
}

/** Ends the series with the given last nights, so every range shows the same week. */
function endWith(series: number[], tail: readonly number[]) {
  const out = series.slice()
  const start = Math.max(0, out.length - tail.length)
  tail.slice(-out.length).forEach((v, i) => {
    out[start + i] = v
  })
  return out
}

function rangeAxisLabels(range: ChartRange): [string, string] {
  if (range === 7) return ["Mon 16", "Sun 22 Nov"]
  if (range === 30) return ["24 Oct", "22 Nov"]
  return ["25 Aug", "22 Nov"]
}

type ChartCaptionProps = Omit<React.ComponentProps<"span">, "children"> & { children?: React.ReactNode }

/** A 13px caption placed on the plot. Decorative: the chart's aria-label says it all. */
function ChartCaption({ className, ...props }: ChartCaptionProps) {
  return (
    <span
      aria-hidden
      className={cn("absolute whitespace-nowrap text-[13px] leading-[1.3] text-subtle", className)}
      {...props}
    />
  )
}

type PlotMarksProps = {
  values: readonly ChartNightValue[]
  range: ChartRange
  scale: readonly [number, number]
  /** Nights before this index are drawn muted (an earlier device). */
  mutedBefore?: number
  /** Draw open rings for missed nights. */
  showMissed?: boolean
}

/** The night marks, the missed-night rings, off-scale chevrons and the last reading's halo. */
function PlotMarks({ values, range, scale, mutedBefore = 0, showMissed = true }: PlotMarksProps) {
  const size = markSizes[range]
  const n = values.length
  const last = lastReadingIndex(values)
  const [min, max] = scale

  return (
    <g>
      {values.map((value, i) => {
        const x = nightX(i, n)
        if (value === null) {
          return showMissed ? (
            <circle
              key={i}
              cx={x}
              cy={RING_Y}
              r={3.25}
              className="fill-none stroke-subtle"
              strokeWidth={1.5}
            />
          ) : null
        }
        if (value === undefined) return null
        if (value < min || value > max) {
          const up = value > max
          const tip = up ? Y_TOP - 10 : Y_BOTTOM + 4
          return (
            <path
              key={i}
              d={up ? `M${x} ${tip}l5 6h-10Z` : `M${x - 5} ${tip}h10l-5 6Z`}
              className="fill-foreground"
            />
          )
        }
        const y = scaleY(value, scale)
        if (i === last) {
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r={(size.halo - 1.5) / 2}
                className="fill-none stroke-subtle"
                strokeWidth={1.5}
              />
              <circle cx={x} cy={y} r={size.last / 2} className="fill-foreground" />
            </g>
          )
        }
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={size.dot / 2}
            className={i < mutedBefore ? "fill-subtle/70" : "fill-foreground"}
          />
        )
      })}
    </g>
  )
}

/** Values next to off-scale chevrons ("88%"). */
function OffScaleLabels({
  values,
  range,
  scale,
  format,
}: {
  values: readonly ChartNightValue[]
  range: ChartRange
  scale: readonly [number, number]
  format: (value: number) => React.ReactNode
}) {
  const n = values.length
  return (
    <>
      {values.map((value, i) => {
        if (typeof value !== "number" || (value >= scale[0] && value <= scale[1])) return null
        const x = nightX(i, n)
        const up = value > scale[1]
        const top = (up ? Y_TOP - 7 : Y_BOTTOM + 7) - LINE / 2
        // At 7 the value follows the chevron; at 30 and 90 it sits before it,
        // so it stays inside the plot end.
        return range === 7 ? (
          <ChartCaption key={i} style={{ left: x + 9, top }}>
            {format(value)}
          </ChartCaption>
        ) : (
          <ChartCaption key={i} className="text-right" style={{ right: PLOT_WIDTH - (x - 9), top }}>
            {format(value)}
          </ChartCaption>
        )
      })}
    </>
  )
}

/** Where the device post sits and how far down it runs, clear of nearby marks. */
function devicePost(
  values: readonly ChartNightValue[],
  index: number,
  range: ChartRange,
  scale: readonly [number, number]
) {
  const n = values.length
  const x = Math.round((nightX(index - 1, n) + nightX(index, n)) / 2)
  const r = markSizes[range].dot / 2
  let bottom = 124
  values.forEach((value, i) => {
    if (typeof value !== "number") return
    if (Math.abs(nightX(i, n) - x) > 4 + r) return
    bottom = Math.min(bottom, scaleY(value, scale) - r - 4)
  })
  return { x, bottom }
}

function DevicePostLine({ x, top, bottom }: { x: number; top: number; bottom: number }) {
  return (
    <line
      x1={x + 0.75}
      x2={x + 0.75}
      y1={top}
      y2={bottom}
      className="stroke-subtle"
      strokeWidth={1.5}
      strokeDasharray="2 3"
    />
  )
}

/** The axis row: first and last night, and an optional note in the middle. */
function ChartAxis({ start, end, note }: { start: React.ReactNode; end: React.ReactNode; note?: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className="absolute inset-x-0 flex items-start justify-between px-3 text-[13px] leading-[1.3] whitespace-nowrap text-subtle"
      style={{ top: AXIS_TOP }}
    >
      <span>{start}</span>
      {note ? <span className="absolute left-1/2 -translate-x-1/2">{note}</span> : null}
      <span>{end}</span>
    </div>
  )
}

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`
}

function formatNumber(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

// ---------------------------------------------------------------------------

type ChartNightsFill =
  /** Nights 3 to 13: the usual is new, drawn as a bracket at the right end. */
  | "bracket"
  /** Nights 14 to 27: a filled band with dashed edges. */
  | "broken-band"
  /** Night 28 on: a filled band with solid edges. */
  | "solid-band"
  /** A new watch: earlier nights are muted, a dotted post marks the change. */
  | "device-changed"
  /** Some nights have no reading: open rings and a count in words. */
  | "missed-nights"
  /** The last nights have not synced yet: said in words. */
  | "not-synced"
  /** The newest night is above the usual. */
  | "outside-usual"
  /** The last three nights are above the usual. */
  | "outside-usual-three-nights"

/** How the usual band is drawn. Follows `fill` unless you set it. */
type ChartNightsBand = "bracket" | "broken" | "solid" | "none"

type ChartNightsProps = Omit<React.ComponentProps<"div">, "children"> & {
  range?: ChartRange
  fill?: ChartNightsFill
  /** One value per night, oldest first. Defaults to sample resting heart rate for `range` and `fill`. */
  values?: ChartNightValue[]
  /** The usual range, low to high. */
  usual?: [number, number]
  /** The plot's bounds, low to high. */
  scale?: [number, number]
  band?: ChartNightsBand
  /** Index of the first night on the new device (`device-changed`). */
  deviceChangeAt?: number
  /** How many trailing nights are not synced (`not-synced`). */
  notSynced?: number
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  usualLabel?: React.ReactNode
  deviceLabel?: React.ReactNode
  /** Used in the accessible name, for example "Resting heart rate". */
  metric?: string
  unit?: string
  /** Date of the newest reading, for the accessible name. */
  latestDate?: string
}

/** Sample resting heart rate, Mon 16 to Sun 22 Nov. */
const nightsWeek = [57.8, 58.7, 58, 56.3, 56, 59.8, 58.8]

function sampleNights(range: ChartRange, fill: ChartNightsFill): ChartNightValue[] {
  const full = endWith(sampleSeries(range, 57.5, 4.6, range), nightsWeek)
  const n = full.length
  const values: ChartNightValue[] = full.slice()
  switch (fill) {
    case "bracket":
      // 7 draws every night; 30 and 90 draw the last 10.
      return values.map((v, i) => (range === 7 || i >= n - 10 ? v : undefined))
    case "missed-nights":
      // 18, 19 and 21 Nov.
      values[n - 5] = null
      values[n - 4] = null
      values[n - 2] = null
      return values
    case "not-synced":
      // 19 to 22 Nov; the newest reading is Wed 18 Nov.
      return values.map((v, i) => (i >= n - 4 ? undefined : v))
    case "outside-usual":
      values[n - 1] = 64
      return values
    case "outside-usual-three-nights":
      values[n - 3] = 63
      values[n - 2] = 64
      values[n - 1] = 65
      return values
    default:
      return values
  }
}

const fillBand: Record<ChartNightsFill, ChartNightsBand> = {
  bracket: "bracket",
  "broken-band": "broken",
  "solid-band": "solid",
  "device-changed": "bracket",
  "missed-nights": "solid",
  "not-synced": "solid",
  "outside-usual": "solid",
  "outside-usual-three-nights": "solid",
}

function ChartNights({
  range = 7,
  fill = "solid-band",
  values: valuesProp,
  usual = [54, 61],
  scale = [50, 66],
  band: bandProp,
  deviceChangeAt: deviceProp,
  notSynced: notSyncedProp,
  startLabel,
  endLabel,
  usualLabel = "Your usual",
  deviceLabel = "New watch",
  metric = "Resting heart rate",
  unit = "bpm",
  latestDate,
  className,
  "aria-label": ariaLabel,
  ...props
}: ChartNightsProps) {
  const values = valuesProp ?? sampleNights(range, fill)
  const n = values.length
  const band = bandProp ?? fillBand[fill]
  const [axisStart, axisEnd] = rangeAxisLabels(range)
  const [lo, hi] = usual
  const bandTop = scaleY(hi, scale)
  const bandBottom = scaleY(lo, scale)
  const size = markSizes[range]

  const deviceAt = fill === "device-changed" ? (deviceProp ?? Math.max(1, n - 6)) : deviceProp
  const post = deviceAt !== undefined && deviceAt > 0 ? devicePost(values, deviceAt, range, scale) : null
  const notSynced = notSyncedProp ?? (fill === "not-synced" ? 4 : 0)
  const missed = values.filter((v) => v === null).length

  const last = lastReadingIndex(values)
  const lastValue = last >= 0 ? (values[last] as number) : undefined
  const lastX = nightX(last, n)
  const lastY = lastValue !== undefined ? scaleY(lastValue, scale) : 0

  // Trailing run of nights above (or below) the usual.
  let streak = 0
  let streakSide: "above" | "below" | null = null
  if (lastValue !== undefined && (lastValue > hi || lastValue < lo)) {
    streakSide = lastValue > hi ? "above" : "below"
    for (let i = last; i >= 0; i--) {
      const v = values[i]
      if (typeof v !== "number") break
      if (streakSide === "above" ? v > hi : v < lo) streak++
      else break
    }
  }
  const showStatus = streakSide !== null && (band === "solid" || band === "broken")

  // Status sits on the row of the newest mark; "Your usual" shares that row when above.
  const statusTop = lastY - LINE / 2
  const usualTop = showStatus && streakSide === "above" ? Math.min(bandTop - 4 - LINE, statusTop) : bandTop - 4 - LINE
  const streakStart = last - streak + 1
  const streakX = nightX(streakStart, n)
  const twoLineStatus = streak > 1 && range === 7

  const status =
    streak > 1 ? `${streak} nights ${streakSide} your usual` : streakSide === "above" ? "Above your usual" : "Below your usual"

  const relation =
    lastValue === undefined ? "" : lastValue > hi ? "above" : lastValue < lo ? "below" : "inside"
  const label =
    ariaLabel ??
    (lastValue === undefined
      ? `${metric}, ${n} nights. No readings yet.`
      : `${metric}, ${n} nights. Latest ${formatNumber(lastValue)} ${unit} on ${
          latestDate ?? (notSynced > 0 ? "Wed 18 Nov" : "Sun 22 Nov")
        }, ${relation} your usual ${lo} to ${hi}.${missed > 0 ? ` ${plural(missed, "night", "nights")} without a reading.` : ""}${
          notSynced > 0 ? ` ${plural(notSynced, "night", "nights")} not synced.` : ""
        }`)

  const bandLeft = 0
  const bracketLeft = PLOT_WIDTH - 6

  return (
    <div
      role="img"
      aria-label={label}
      data-slot="chart-nights"
      data-range={range}
      data-fill={fill}
      className={cn("relative h-40 w-[342px] shrink-0 font-app text-[13px] leading-[1.3]", className)}
      {...props}
    >
      <svg aria-hidden width={PLOT_WIDTH} height={PLOT_HEIGHT} viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`} className="absolute inset-0 overflow-visible">
        {band === "solid" || band === "broken" ? (
          <g>
            <rect
              x={bandLeft}
              y={bandTop}
              width={PLOT_WIDTH - bandLeft}
              height={bandBottom - bandTop}
              className="fill-brand/12 dark:fill-brand/35"
            />
            {[bandTop, bandBottom].map((y) => (
              <line
                key={y}
                x1={bandLeft}
                x2={PLOT_WIDTH}
                y1={y + 0.5}
                y2={y + 0.5}
                className="stroke-subtle"
                strokeWidth={1}
                strokeDasharray={band === "broken" ? "4 4" : undefined}
              />
            ))}
          </g>
        ) : null}
        {band === "bracket" ? (
          <path
            d={`M${bracketLeft} ${bandTop + 0.5}H${PLOT_WIDTH - 0.5}V${bandBottom - 0.5}H${bracketLeft}`}
            className="fill-none stroke-subtle"
            strokeWidth={1}
          />
        ) : null}
        {post ? <DevicePostLine x={post.x} top={46} bottom={post.bottom} /> : null}
        <PlotMarks
          values={values}
          range={range}
          scale={scale}
          mutedBefore={post ? deviceAt : 0}
          showMissed={range !== 90}
        />
      </svg>

      {/* Band label */}
      {band === "solid" || band === "broken" ? (
        <ChartCaption style={{ left: X_START, top: usualTop }}>{usualLabel}</ChartCaption>
      ) : null}
      {band === "bracket" && !post ? (
        <ChartCaption className="text-right" style={{ right: PLOT_WIDTH - (bracketLeft - 4), top: bandTop - 4 - LINE }}>
          {usualLabel}
        </ChartCaption>
      ) : null}

      {/* Device change: "New watch" on the post, "Your usual" by the restarted bracket */}
      {post ? (
        <>
          {range === 7 ? (
            <ChartCaption className="-translate-x-1/2" style={{ left: post.x + 0.75, top: 25 }}>
              {deviceLabel}
            </ChartCaption>
          ) : (
            <ChartCaption className="text-right" style={{ right: PLOT_WIDTH - (post.x - 4), top: 25 }}>
              {deviceLabel}
            </ChartCaption>
          )}
          {band === "bracket" ? (
            <ChartCaption
              className="text-right"
              style={{ right: PLOT_WIDTH - (bracketLeft - 4), top: range === 7 ? 25 : bandBottom + 4 }}
            >
              {usualLabel}
            </ChartCaption>
          ) : null}
        </>
      ) : null}

      {/* Outside usual */}
      {showStatus ? (
        <ChartCaption
          className={cn("text-right", twoLineStatus && "whitespace-normal")}
          style={{
            right: PLOT_WIDTH - (streak > 1 ? streakX - size.dot / 2 - 4 : lastX - size.halo / 2 - 4),
            top: twoLineStatus ? statusTop - LINE / 2 : streak > 1 ? usualTop : statusTop,
            width: twoLineStatus ? 92 : undefined,
          }}
        >
          {status}
        </ChartCaption>
      ) : null}

      {/* Not synced: one fact, right-aligned 8px above the axis */}
      {notSynced > 0 ? (
        <ChartCaption className="text-right" style={{ right: PLOT_WIDTH - X_END, top: AXIS_TOP - 8 - LINE }}>
          {plural(notSynced, "night not synced", "nights not synced")}
        </ChartCaption>
      ) : null}

      <OffScaleLabels values={values} range={range} scale={scale} format={(v) => `${formatNumber(v)}`} />

      <ChartAxis
        start={startLabel ?? axisStart}
        end={endLabel ?? axisEnd}
        note={missed > 0 ? plural(missed, "night without a reading", "nights without a reading") : undefined}
      />
    </div>
  )
}

export {
  ChartNights,
  // Shared with the other night charts.
  ChartAxis,
  ChartCaption,
  DevicePostLine,
  OffScaleLabels,
  PlotMarks,
  devicePost,
  endWith,
  formatNumber,
  lastReadingIndex,
  markSizes,
  nightX,
  plural,
  rangeAxisLabels,
  sampleSeries,
  scaleY,
  AXIS_TOP,
  LINE,
  PLOT_HEIGHT,
  PLOT_WIDTH,
  X_END,
  X_START,
  Y_BOTTOM,
  Y_TOP,
  type ChartNightValue,
  type ChartNightsBand,
  type ChartNightsFill,
  type ChartNightsProps,
  type ChartRange,
}
