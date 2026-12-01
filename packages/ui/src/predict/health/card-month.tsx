"use client"

import * as React from "react"

import {
  METRIC_PLOT_LABEL_X,
  METRIC_PLOT_X0,
  METRIC_PLOT_X1,
  MetricPlotDash,
  MetricPlotDot,
  MetricPlotGrid,
  MetricPlotText,
  MetricCardShell,
  MetricPlot,
  metricLinear,
  metricWobble,
  type MetricCardShellProps,
} from "@workspace/ui/predict/health/metric-card-kit"

// "Card / Month": the last 28 nights or days of one measure, in the form that
// suits it. Nights on a usual band, sleep as bedtime-to-wake bars, a change
// from zero as stems, a stream as daily low-to-high bars with the average, day
// totals as bars, and blood pressure as pairs. The newest one is always the
// darkest mark, at the right.

type CardMonthForm =
  | "nights"
  | "nights-device-changed"
  | "nights-no-usual"
  | "sleep"
  | "change-from-zero"
  | "stream-by-day"
  | "day-totals"
  | "pairs"

type CardMonthSleepNight = {
  /** Fell asleep, in minutes after 22:00 (e.g. 60 is 11 pm). */
  asleep: number
  /** Woke, in minutes after 22:00 (e.g. 540 is 7 am). */
  woke: number
}

type CardMonthDayRange = {
  low: number
  high: number
  average: number
}

type CardMonthPair = {
  /** 0 is 28 days ago, 27 is today. */
  day: number
  systolic: number
  diastolic: number
  moment: "morning" | "evening"
}

type CardMonthProps = MetricCardShellProps & {
  form?: CardMonthForm
  /**
   * One value per night or day, oldest first. `null` is a night without a
   * reading (an open dot). Used by `nights`, `nights-device-changed`,
   * `nights-no-usual`, `change-from-zero` and `day-totals`.
   */
  values?: (number | null)[]
  /** `nights`: the usual range, low and high. */
  usual?: [low: number, high: number]
  /** `nights-device-changed`: index of the first night on the new device. */
  changeIndex?: number
  /** `nights-device-changed`: the old and the new device. */
  devices?: [before: React.ReactNode, after: React.ReactNode]
  /** `sleep`: one bar per night. */
  nights?: CardMonthSleepNight[]
  /** `stream-by-day`: low, high and average per day. */
  days?: CardMonthDayRange[]
  /** `pairs`: each reading. */
  pairs?: CardMonthPair[]
  /** `pairs`: example limits, drawn dashed. */
  limits?: [systolic: number, diastolic: number]
  /** Values at the top, middle and bottom of the scale. Each form has a default. */
  ticks?: [React.ReactNode, React.ReactNode, React.ReactNode]
  /** Scale low and high, for `nights-no-usual`, `change-from-zero`, `stream-by-day` and `day-totals`. */
  scale?: [min: number, max: number]
  /** Labels under the plot: start, end, and (device changed) the change. */
  startLabel?: React.ReactNode
  endLabel?: React.ReactNode
  changeLabel?: React.ReactNode
  /** Caption at the top of the plot ("Your usual so far", "0 is…"). */
  caption?: React.ReactNode
  /** Accessible summary of the plot. */
  chartLabel?: string
}

const COUNT = 28
const DOT_X0 = 8
const DOT_X1 = 294
const xAt = (i: number, n = COUNT, x0 = DOT_X0, x1 = DOT_X1) =>
  n <= 1 ? x1 : x0 + (i * (x1 - x0)) / (n - 1)

// Example data, 28 of each.
const sampleNights: (number | null)[] = Array.from({ length: COUNT }, (_, i) =>
  [2, 7, 11, 13, 16, 20, 24].includes(i)
    ? null
    : Math.round((58.5 + metricWobble(i, 3) * 3.2) * 10) / 10
)
sampleNights[COUNT - 1] = 58
const sampleOxygen: (number | null)[] = Array.from({ length: COUNT }, (_, i) =>
  [6, 13, 22].includes(i) ? null : Math.round(96 + metricWobble(i, 5) * 1.2)
)
sampleOxygen[COUNT - 1] = 96
const sampleChanges: number[] = Array.from(
  { length: COUNT },
  (_, i) => Math.round(metricWobble(i, 7) * 22) / 100
)
sampleChanges[COUNT - 1] = 0.1
const sampleSleep: CardMonthSleepNight[] = Array.from(
  { length: COUNT },
  (_, i) => ({
    asleep: Math.round(70 + metricWobble(i, 2) * 25),
    woke: Math.round(525 + metricWobble(i, 9) * 25),
  })
)
const sampleDays: CardMonthDayRange[] = Array.from(
  { length: COUNT },
  (_, i) => {
    const low = Math.round(54 + metricWobble(i, 4) * 3)
    const high = Math.round(120 + metricWobble(i, 6) * 13)
    return { low, high, average: Math.round(72 + metricWobble(i, 8) * 3) }
  }
)
const sampleTotals: number[] = Array.from({ length: COUNT }, (_, i) =>
  Math.round(8200 + metricWobble(i, 11) * 4000)
)
sampleTotals[COUNT - 1] = 8420
const samplePairs: CardMonthPair[] = [
  { day: 0, systolic: 124, diastolic: 82, moment: "morning" },
  { day: 1, systolic: 122, diastolic: 80, moment: "evening" },
  { day: 4, systolic: 120, diastolic: 78, moment: "morning" },
  { day: 6, systolic: 122, diastolic: 80, moment: "evening" },
  { day: 10, systolic: 120, diastolic: 80, moment: "morning" },
  { day: 12, systolic: 123, diastolic: 82, moment: "evening" },
  { day: 15, systolic: 118, diastolic: 80, moment: "morning" },
  { day: 17, systolic: 120, diastolic: 78, moment: "evening" },
  { day: 21, systolic: 124, diastolic: 82, moment: "morning" },
  { day: 22, systolic: 126, diastolic: 84, moment: "morning" },
  { day: 23, systolic: 122, diastolic: 79, moment: "evening" },
  { day: 25, systolic: 124, diastolic: 82, moment: "morning" },
  { day: 26, systolic: 121, diastolic: 80, moment: "evening" },
  { day: 27, systolic: 120, diastolic: 80, moment: "morning" },
]

type FormDefaults = {
  value: React.ReactNode
  unit: string
  date: string
  chip?: string
  sentence: string
  start: string
  end: string
}

const defaults: Record<CardMonthForm, FormDefaults> = {
  nights: {
    value: 58,
    unit: "bpm",
    date: "Last night",
    sentence: "58 bpm is inside your usual range so far, 55 to 62.",
    start: "28 nights ago",
    end: "Last night",
  },
  "nights-device-changed": {
    value: 58,
    unit: "bpm",
    date: "Last night",
    chip: "Your usual starts again",
    sentence:
      "Since 4 Nov you wear your Apple Watch at night, so nights before it are not compared with these.",
    start: "28 Oct",
    end: "Last night",
  },
  "nights-no-usual": {
    value: 96,
    unit: "%",
    date: "Last night",
    chip: "Estimated by the watch",
    sentence:
      "Your watch estimated 96 % overnight. It is not a medical oximeter.",
    start: "28 nights ago",
    end: "Last night",
  },
  sleep: {
    value: "7 h 40 m",
    unit: "asleep",
    date: "Last night",
    sentence: "In 28 nights you fell asleep between 10:35 pm and 11:50 pm.",
    start: "28 nights ago",
    end: "Last night",
  },
  "change-from-zero": {
    value: "+0.1",
    unit: "°C, wrist",
    date: "Last night",
    sentence: "Your wrist ran 0.1 °C above your watch’s own baseline.",
    start: "28 nights ago",
    end: "Last night",
  },
  "stream-by-day": {
    value: 72,
    unit: "bpm, average",
    date: "Yesterday",
    sentence: "In 28 days your heart rate ran from 52 to 134 bpm.",
    start: "28 days ago",
    end: "Yesterday",
  },
  "day-totals": {
    value: "8,420",
    unit: "steps",
    date: "Yesterday",
    sentence:
      "8,420 steps yesterday. Your last 28 days ran from 4,100 to 12,300.",
    start: "28 days ago",
    end: "Yesterday",
  },
  pairs: {
    value: "120/80",
    unit: "mmHg",
    date: "Today, 7:30 am",
    sentence:
      "120 over 80 on your home cuff. Your 14 readings in 28 days: 118 to 126 over 78 to 84.",
    start: "28 days ago",
    end: "Today",
  },
}

const fmt = (n: number) => n.toLocaleString("en-GB")

function lastIndex(values: (number | null)[], from = values.length - 1) {
  for (let i = from; i >= 0; i--)
    if (values[i] !== null && values[i] !== undefined) return i
  return -1
}

/** Start and end labels under every plot. */
function Ends({
  top,
  start,
  end,
  middle,
}: {
  top: number
  start: React.ReactNode
  end: React.ReactNode
  middle?: { x: number; label: React.ReactNode }
}) {
  return (
    <>
      <MetricPlotText x={0} top={top}>
        {start}
      </MetricPlotText>
      {middle ? (
        <MetricPlotText x={middle.x} top={top} textAnchor="middle">
          {middle.label}
        </MetricPlotText>
      ) : null}
      <MetricPlotText
        x={DOT_X1 + 6}
        top={top}
        tone="ink"
        strong
        textAnchor="end"
      >
        {end}
      </MetricPlotText>
    </>
  )
}

/** Three right-hand scale labels on solid grid lines. */
function Scale({
  ys,
  ticks,
}: {
  ys: [number, number, number]
  ticks: [React.ReactNode, React.ReactNode, React.ReactNode]
}) {
  return (
    <>
      {ys.map((y, i) => (
        <React.Fragment key={i}>
          <MetricPlotGrid y={y} />
          <MetricPlotText x={METRIC_PLOT_LABEL_X} top={y - 8}>
            {ticks[i]}
          </MetricPlotText>
        </React.Fragment>
      ))}
    </>
  )
}

function CardMonth({
  form = "nights",
  value,
  unit,
  date,
  chip,
  sentence,
  values,
  usual = [55, 62],
  changeIndex = 7,
  devices = ["Garmin", "Apple Watch"],
  nights,
  days,
  pairs,
  limits = [140, 90],
  ticks,
  scale,
  startLabel,
  endLabel,
  changeLabel = "4 Nov",
  caption,
  chartLabel,
  ...props
}: CardMonthProps) {
  const d = defaults[form]
  const start = startLabel ?? d.start
  const end = endLabel ?? d.end
  let height = 166
  let plot: React.ReactNode = null
  let label = chartLabel ?? ""

  if (form === "nights" || form === "nights-device-changed") {
    const changed = form === "nights-device-changed"
    const v =
      values ??
      (changed
        ? sampleNights.map((n, i) =>
            i < changeIndex ? (n === null ? 64 : n + 3.5) : n === null ? 57 : n
          )
        : sampleNights)
    const [low, high] = usual
    const bandTop = 44.8
    const bandBottom = 95.2
    const y = (n: number) => metricLinear(n, high, bandTop, low, bandBottom)
    const postX = changed ? xAt(changeIndex - 0.5, v.length) : 0
    const x = (i: number) =>
      changed
        ? i < changeIndex
          ? xAt(i, changeIndex, DOT_X0, postX - 10)
          : xAt(i - changeIndex, v.length - changeIndex, postX + 10, DOT_X1)
        : xAt(i, v.length)
    const bandX = changed ? postX + 4 : 0
    const last = lastIndex(v)
    const missed = v.filter((n) => n === null).length
    label =
      chartLabel ??
      `${v.length} nights. Usual range ${low} to ${high}. Last night ${last >= 0 ? v[last] : "no reading"}.${
        missed && !changed ? ` ${missed} nights without a reading.` : ""
      }${changed ? " The device changed part way; earlier nights are not compared." : ""}`
    plot = (
      <>
        <rect
          x={bandX}
          y={bandTop}
          width={304 - bandX}
          height={bandBottom - bandTop}
          rx={10}
          className="fill-brand/10 dark:fill-white/10"
        />
        <MetricPlotDash
          x1={bandX + 4}
          x2={METRIC_PLOT_X1}
          y1={bandTop}
          y2={bandTop}
        />
        <MetricPlotDash
          x1={bandX + 4}
          x2={METRIC_PLOT_X1}
          y1={bandBottom}
          y2={bandBottom}
        />
        <MetricPlotText
          x={METRIC_PLOT_LABEL_X}
          top={bandTop - 8}
          size={13}
          tone="ink"
          strong
        >
          {high}
        </MetricPlotText>
        <MetricPlotText
          x={METRIC_PLOT_LABEL_X}
          top={bandBottom - 8}
          size={13}
          tone="ink"
          strong
        >
          {low}
        </MetricPlotText>
        <MetricPlotText x={bandX + 6} top={26}>
          {caption ?? "Your usual so far"}
        </MetricPlotText>
        {changed ? (
          <g data-slot="device-change">
            <MetricPlotDash x1={postX} x2={postX} y1={0} y2={140} />
            <MetricPlotText x={postX - 6} top={0} textAnchor="end">
              {devices[0]}
            </MetricPlotText>
            <MetricPlotText x={postX + 6} top={0}>
              {devices[1]}
            </MetricPlotText>
          </g>
        ) : null}
        {v.map((n, i) => {
          if (i === last) return null
          if (n === null)
            return changed ? null : (
              <MetricPlotDot key={i} cx={x(i)} cy={130} kind="open" />
            )
          return (
            <MetricPlotDot
              key={i}
              cx={x(i)}
              cy={y(n)}
              kind={changed && i < changeIndex ? "faded" : "past"}
            />
          )
        })}
        {last >= 0 ? (
          <MetricPlotDot cx={x(last)} cy={y(v[last] as number)} kind="last" />
        ) : null}
        <Ends
          top={148}
          start={start}
          end={end}
          middle={changed ? { x: postX, label: changeLabel } : undefined}
        />
      </>
    )
  } else if (form === "nights-no-usual") {
    const v = values ?? sampleOxygen
    const [min, max] = scale ?? [90, 100]
    const y = (n: number) => metricLinear(n, min, 124, max, 10)
    const last = lastIndex(v)
    const shownTicks = ticks ?? [max, (min + max) / 2, min]
    label =
      chartLabel ??
      `${v.length} nights, ${min} to ${max}. Last night ${last >= 0 ? v[last] : "no reading"}.`
    plot = (
      <>
        <Scale ys={[10, 67, 124]} ticks={shownTicks} />
        {v.map((n, i) =>
          i === last ? null : n === null ? (
            <MetricPlotDot key={i} cx={xAt(i, v.length)} cy={127} kind="open" />
          ) : (
            <MetricPlotDot key={i} cx={xAt(i, v.length)} cy={y(n)} />
          )
        )}
        {last >= 0 ? (
          <MetricPlotDot
            cx={xAt(last, v.length)}
            cy={y(v[last] as number)}
            kind="last"
          />
        ) : null}
        <Ends top={148} start={start} end={end} />
      </>
    )
  } else if (form === "sleep") {
    const ns = nights ?? sampleSleep
    const y = (m: number) => metricLinear(m, 60, 12, 540, 112)
    const shownTicks = ticks ?? ["11 pm", "3 am", "7 am"]
    height = 156
    label = chartLabel ?? `${ns.length} nights of sleep, bedtime to waking.`
    plot = (
      <>
        <Scale ys={[12, 62, 112]} ticks={shownTicks} />
        {ns.map((n, i) => {
          const last = i === ns.length - 1
          const top = y(n.asleep)
          return (
            <rect
              key={i}
              x={xAt(i, ns.length) - 3}
              y={top}
              width={6}
              height={Math.max(y(n.woke) - top, 2)}
              rx={3}
              className={
                last
                  ? "fill-brand dark:fill-white"
                  : "fill-brand/50 dark:fill-white/45"
              }
            />
          )
        })}
        <Ends top={138} start={start} end={end} />
      </>
    )
  } else if (form === "change-from-zero") {
    const v = (values ?? sampleChanges).map((n) => n ?? 0)
    const [min, max] = scale ?? [-0.5, 0.5]
    const y = (n: number) => metricLinear(n, min, 129, max, 19)
    const zero = y(0)
    const shownTicks = ticks ?? [`+${max}`, "0", `${min}`]
    height = 170
    label =
      chartLabel ??
      `${v.length} nights, change from your baseline. Last night ${(v.at(-1) ?? 0) > 0 ? "+" : ""}${v.at(-1) ?? 0}.`
    plot = (
      <>
        <MetricPlotText x={6} top={0}>
          {caption ?? "0 is your watch’s own baseline"}
        </MetricPlotText>
        <MetricPlotText x={METRIC_PLOT_LABEL_X} top={y(max) - 8}>
          {shownTicks[0]}
        </MetricPlotText>
        <MetricPlotText
          x={METRIC_PLOT_LABEL_X}
          top={zero - 8}
          size={13}
          tone="ink"
          strong
        >
          {shownTicks[1]}
        </MetricPlotText>
        <MetricPlotText x={METRIC_PLOT_LABEL_X} top={y(min) - 8}>
          {shownTicks[2]}
        </MetricPlotText>
        <line
          x1={METRIC_PLOT_X0}
          x2={METRIC_PLOT_X1}
          y1={zero}
          y2={zero}
          strokeWidth={1.5}
          className="stroke-brand/60 dark:stroke-white/60"
        />
        {v.map((n, i) => {
          const last = i === v.length - 1
          const cx = xAt(i, v.length)
          return (
            <g key={i}>
              <line
                x1={cx}
                x2={cx}
                y1={zero}
                y2={y(n)}
                strokeWidth={1.5}
                className={
                  last
                    ? "stroke-brand dark:stroke-white"
                    : "stroke-brand/60 dark:stroke-white/60"
                }
              />
              <MetricPlotDot cx={cx} cy={y(n)} kind={last ? "last" : "past"} />
            </g>
          )
        })}
        <Ends top={152} start={start} end={end} />
      </>
    )
  } else if (form === "stream-by-day") {
    const ds = days ?? sampleDays
    const [min, max] = scale ?? [40, 140]
    const y = (n: number) => metricLinear(n, min, 124, max, 10)
    const shownTicks = ticks ?? [max, (min + max) / 2, min]
    const lows = ds.map((r) => r.low)
    const highs = ds.map((r) => r.high)
    label =
      chartLabel ??
      `${ds.length} days, ${Math.min(...lows)} to ${Math.max(...highs)}, with each day’s average.`
    plot = (
      <>
        <Scale ys={[10, 67, 124]} ticks={shownTicks} />
        {ds.map((r, i) => {
          const cx = xAt(i, ds.length)
          return (
            <g key={i}>
              <rect
                x={cx - 3}
                y={y(r.high)}
                width={6}
                height={Math.max(y(r.low) - y(r.high), 2)}
                rx={3}
                className="fill-brand/30 dark:fill-white/25"
              />
              <rect
                x={cx - 4}
                y={y(r.average) - 1.25}
                width={8}
                height={2.5}
                rx={1.25}
                className="fill-brand dark:fill-white"
              />
            </g>
          )
        })}
        <Ends top={148} start={start} end={end} />
      </>
    )
  } else if (form === "day-totals") {
    const v = (values ?? sampleTotals).map((n) => n ?? 0)
    const [min, max] = scale ?? [0, 12000]
    const y = (n: number) =>
      metricLinear(Math.min(n, max * 1.04), min, 124, max, 10)
    const shownTicks = ticks ?? [fmt(max), fmt((min + max) / 2), fmt(min)]
    height = 170
    label =
      chartLabel ??
      `${v.length} days, ${fmt(Math.min(...v))} to ${fmt(Math.max(...v))}. Yesterday ${fmt(v.at(-1) ?? 0)}.`
    plot = (
      <>
        <Scale ys={[10, 67, 124]} ticks={shownTicks} />
        {v.map((n, i) => {
          const last = i === v.length - 1
          const top = y(n)
          return (
            <rect
              key={i}
              x={xAt(i, v.length) - 3.5}
              y={top}
              width={7}
              height={Math.max(124 - top, 1)}
              rx={1.5}
              className={
                last
                  ? "fill-brand dark:fill-white"
                  : "fill-brand/50 dark:fill-white/45"
              }
            />
          )
        })}
        <Ends top={152} start={start} end={end} />
      </>
    )
  } else if (form === "pairs") {
    const ps = pairs ?? samplePairs
    const y = (n: number) => 15 + (limits[0] - n) * 1.34
    const x = (day: number) => xAt(day, COUNT)
    const newest = ps.reduce(
      (a, b, i) => (b.day >= (ps[a]?.day ?? -1) ? i : a),
      0
    )
    const top = ps[newest]
    height = 160
    label =
      chartLabel ??
      `${ps.length} readings in ${COUNT} days. Newest ${top ? `${top.systolic} over ${top.diastolic}` : "none"}. Example limits ${limits[0]} over ${limits[1]}.`
    plot = (
      <>
        <MetricPlotDash
          x1={METRIC_PLOT_X0}
          x2={METRIC_PLOT_X1}
          y1={y(limits[0])}
          y2={y(limits[0])}
        />
        <MetricPlotDash
          x1={METRIC_PLOT_X0}
          x2={METRIC_PLOT_X1}
          y1={y(limits[1])}
          y2={y(limits[1])}
        />
        <MetricPlotText
          x={METRIC_PLOT_LABEL_X}
          top={y(limits[0]) - 8}
          size={13}
          tone="ink"
          strong
        >
          {limits[0]}
        </MetricPlotText>
        <MetricPlotText
          x={METRIC_PLOT_LABEL_X}
          top={y(limits[1]) - 8}
          size={13}
          tone="ink"
          strong
        >
          {limits[1]}
        </MetricPlotText>
        {ps.map((p, i) => {
          const isNewest = i === newest
          const cx = x(p.day)
          const t = y(p.systolic)
          const h = Math.max(y(p.diastolic) - t, 2)
          if (isNewest)
            return (
              <rect
                key={i}
                x={cx - 3.5}
                y={t}
                width={7}
                height={h}
                rx={3.5}
                className="fill-brand dark:fill-white"
              />
            )
          return p.moment === "morning" ? (
            <rect
              key={i}
              x={cx - 3.5}
              y={t}
              width={7}
              height={h}
              rx={3.5}
              className="fill-brand/60 dark:fill-white/60"
            />
          ) : (
            <rect
              key={i}
              x={cx - 2.75}
              y={t + 0.75}
              width={5.5}
              height={h - 1.5}
              rx={2.75}
              strokeWidth={1.5}
              className="fill-none stroke-brand/60 dark:stroke-white/60"
            />
          )
        })}
        {top ? (
          <>
            <MetricPlotText
              x={x(top.day) - 6}
              top={y(top.systolic) - 22}
              size={13}
              tone="ink"
              textAnchor="middle"
            >
              {top.systolic}
            </MetricPlotText>
            <MetricPlotText
              x={x(top.day) - 6}
              top={y(top.diastolic) + 6}
              size={13}
              tone="ink"
              textAnchor="middle"
            >
              {top.diastolic}
            </MetricPlotText>
          </>
        ) : null}
        <Ends top={142} start={start} end={end} />
      </>
    )
  }

  return (
    <MetricCardShell
      data-card="month"
      data-form={form}
      value={value ?? d.value}
      unit={unit ?? d.unit}
      date={date ?? d.date}
      chip={chip ?? d.chip}
      sentence={sentence ?? d.sentence}
      {...props}
    >
      <MetricPlot height={height} aria-label={label}>
        {plot}
      </MetricPlot>
      {form === "pairs" ? (
        <div
          data-slot="pairs-legend"
          className="-mt-1 flex w-full flex-wrap items-center gap-x-4 gap-y-1 text-[12px] leading-[1.25] text-subtle"
        >
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className="h-[5px] w-2.5 rounded-full bg-brand/60 dark:bg-white/60"
            />
            Morning
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className="h-[5px] w-2.5 rounded-full border-[1.25px] border-brand/60 dark:border-white/60"
            />
            Evening
          </span>
          <span>
            Dashed: example limits, {limits[0]} over {limits[1]}
          </span>
        </div>
      ) : null}
    </MetricCardShell>
  )
}

export {
  CardMonth,
  type CardMonthDayRange,
  type CardMonthForm,
  type CardMonthPair,
  type CardMonthProps,
  type CardMonthSleepNight,
}
