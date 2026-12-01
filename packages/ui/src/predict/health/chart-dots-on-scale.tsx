import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import {
  ChartAxis,
  ChartCaption,
  DevicePostLine,
  OffScaleLabels,
  PlotMarks,
  X_END,
  X_START,
  Y_BOTTOM,
  Y_TOP,
  LINE,
  PLOT_HEIGHT,
  PLOT_WIDTH,
  devicePost,
  endWith,
  formatNumber,
  lastReadingIndex,
  plural,
  rangeAxisLabels,
  sampleSeries,
  type ChartNightValue,
  type ChartRange,
} from "@workspace/ui/predict/health/chart-nights"

// "Chart/Dots on scale": one dot per night between two hairlines that mark the
// scale's bounds. No usual band. For measures like overnight SpO2 or walking
// heart rate. Values beyond the scale get a chevron and their value.

type ChartDotsOnScaleFill =
  /** Every night has a reading. */
  | "filled"
  /** Some nights have no reading: open rings and a count in words. */
  | "missed-nights"
  /** The last nights have not synced yet: said in words. */
  | "not-synced"
  /** A new watch: earlier nights are muted, a dotted post marks the change. */
  | "device-changed"
  /** One night falls below the scale: a chevron and its value. */
  | "off-scale"

type ChartDotsOnScaleProps = Omit<React.ComponentProps<"div">, "children"> & {
  range?: ChartRange
  fill?: ChartDotsOnScaleFill
  /** One value per night, oldest first. Defaults to sample SpO2 for `range` and `fill`. */
  values?: ChartNightValue[]
  /** The plot's bounds, low to high. These come from the server per measure. */
  scale?: [number, number]
  /** Label over the top hairline. Never show a bound that reads as a clinical threshold. */
  maxLabel?: React.ReactNode
  /** Label over the bottom hairline. */
  minLabel?: React.ReactNode
  /** Index of the first night on the new device (`device-changed`). */
  deviceChangeAt?: number
  /** How many trailing nights are not synced (`not-synced`). */
  notSynced?: number
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  deviceLabel?: React.ReactNode
  /** Formats a value for off-scale labels and the accessible name. */
  formatValue?: (value: number) => string
  /** Used in the accessible name, for example "Overnight SpO2". */
  metric?: string
  /** Date of the newest reading, for the accessible name. */
  latestDate?: string
}

/** Sample overnight SpO2, Mon 16 to Sun 22 Nov. */
const spo2Week = [97.6, 98, 95.6, 94.3, 94.1, 95.4, 96]

function sampleDots(range: ChartRange, fill: ChartDotsOnScaleFill): ChartNightValue[] {
  const full = endWith(sampleSeries(range, 95.6, 3, range + 3), spo2Week)
  const n = full.length
  const values: ChartNightValue[] = full.slice()
  switch (fill) {
    case "missed-nights":
      values[n - 5] = null
      values[n - 4] = null
      values[n - 2] = null
      return values
    case "not-synced":
      return values.map((v, i) => (i >= n - 4 ? undefined : v))
    case "off-scale":
      // Thu 19 Nov.
      values[n - 4] = 88
      return values
    default:
      return values
  }
}

const percent = (value: number) => `${formatNumber(value)}%`

function ChartDotsOnScale({
  range = 7,
  fill = "filled",
  values: valuesProp,
  scale = [90, 100],
  maxLabel = "Scale max",
  minLabel = "Scale min",
  deviceChangeAt: deviceProp,
  notSynced: notSyncedProp,
  startLabel,
  endLabel,
  deviceLabel = "New watch",
  formatValue = percent,
  metric = "Overnight SpO2",
  latestDate,
  className,
  "aria-label": ariaLabel,
  ...props
}: ChartDotsOnScaleProps) {
  const values = valuesProp ?? sampleDots(range, fill)
  const n = values.length
  const [axisStart, axisEnd] = rangeAxisLabels(range)

  const deviceAt = fill === "device-changed" ? (deviceProp ?? Math.max(1, n - 6)) : deviceProp
  const post = deviceAt !== undefined && deviceAt > 0 ? devicePost(values, deviceAt, range, scale) : null
  const notSynced = notSyncedProp ?? (fill === "not-synced" ? 4 : 0)
  const missed = values.filter((v) => v === null).length
  const offScale = values.filter((v): v is number => typeof v === "number" && (v < scale[0] || v > scale[1]))

  const last = lastReadingIndex(values)
  const lastValue = last >= 0 ? (values[last] as number) : undefined

  const label =
    ariaLabel ??
    (lastValue === undefined
      ? `${metric}, ${n} nights. No readings yet.`
      : `${metric}, ${n} nights. Latest ${formatValue(lastValue)} on ${
          latestDate ?? (notSynced > 0 ? "Wed 18 Nov" : "Sun 22 Nov")
        }.${offScale.map((v) => ` ${formatValue(v)}, ${v < scale[0] ? "below" : "above"} the chart's scale.`).join("")}${
          missed > 0 ? ` ${plural(missed, "night", "nights")} without a reading.` : ""
        }${notSynced > 0 ? ` ${plural(notSynced, "night", "nights")} not synced.` : ""}`)

  let note: string | undefined
  if (missed > 0) note = plural(missed, "night without a reading", "nights without a reading")
  else if (notSynced > 0) note = plural(notSynced, "night not synced", "nights not synced")

  return (
    <div
      role="img"
      aria-label={label}
      data-slot="chart-dots-on-scale"
      data-range={range}
      data-fill={fill}
      className={cn("relative h-40 w-[342px] shrink-0 font-app text-[13px] leading-[1.3]", className)}
      {...props}
    >
      <svg
        aria-hidden
        width={PLOT_WIDTH}
        height={PLOT_HEIGHT}
        viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
        className="absolute inset-0 overflow-visible"
      >
        {[Y_TOP, Y_BOTTOM].map((y) => (
          <line key={y} x1={X_START} x2={X_END} y1={y + 0.5} y2={y + 0.5} className="stroke-foreground/15" strokeWidth={1} />
        ))}
        {post ? <DevicePostLine x={post.x} top={Y_TOP} bottom={post.bottom} /> : null}
        <PlotMarks values={values} range={range} scale={scale} mutedBefore={post ? deviceAt : 0} showMissed={range !== 90} />
      </svg>

      {/* Bounds, right-aligned 4px above each hairline */}
      <ChartCaption className="text-right" style={{ right: PLOT_WIDTH - X_END, top: Y_TOP - 4 - LINE }}>
        {maxLabel}
      </ChartCaption>
      <ChartCaption className="text-right" style={{ right: PLOT_WIDTH - X_END, top: Y_BOTTOM - 4 - LINE }}>
        {minLabel}
      </ChartCaption>

      {/* "New watch": on the bound row at 7, inside the plot at 30 and 90 */}
      {post ? (
        range === 7 ? (
          <ChartCaption className="-translate-x-1/2" style={{ left: post.x + 0.75, top: Y_TOP - 4 - LINE }}>
            {deviceLabel}
          </ChartCaption>
        ) : (
          <ChartCaption className="text-right" style={{ right: PLOT_WIDTH - (post.x - 4), top: Y_TOP + 4 }}>
            {deviceLabel}
          </ChartCaption>
        )
      ) : null}

      <OffScaleLabels values={values} range={range} scale={scale} format={formatValue} />

      <ChartAxis start={startLabel ?? axisStart} end={endLabel ?? axisEnd} note={note} />
    </div>
  )
}

export { ChartDotsOnScale, type ChartDotsOnScaleFill, type ChartDotsOnScaleProps }
