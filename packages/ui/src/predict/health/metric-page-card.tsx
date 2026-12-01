"use client"

import * as React from "react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { HealthButton, type HealthButtonStyle } from "@workspace/ui/predict/health/health-button"
import { RangeControl } from "@workspace/ui/predict/health/range-control"
import { SourceLine, type SourceLineKind } from "@workspace/ui/predict/health/source-line"
import { cn } from "@workspace/ui/lib/utils"

// "Card/Metric/Page": the card at the top of a metric's own page. Header, the
// number, one plain sentence, a chart, the range, where the data comes from and
// one action. Ten states, each in an Inline or a Stacked layout (Stacked is
// for the largest text sizes). The card is G2 glass on the lavender surface.

type MetricPageState =
  | "filled"
  | "loading"
  | "no-data"
  | "learning"
  | "partial"
  | "stale"
  | "devices-disagree"
  | "error"
  | "disconnected"
  | "outside-usual"

type MetricPageLayout = "inline" | "stacked"

type MetricPageRange = 7 | 30 | 90

type MetricPageCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  state?: MetricPageState
  layout?: MetricPageLayout
  title?: React.ReactNode
  /** Date in the header. */
  date?: React.ReactNode
  value?: React.ReactNode
  unit?: React.ReactNode
  /** The one plain sentence under the value. Each state has its own default. */
  sentence?: React.ReactNode
  /** A second line under the sentence (the last saved value, on `error`). */
  note?: React.ReactNode
  /** Nightly values, oldest first. `null` is a night without a reading. */
  nights?: (number | null)[]
  /** The usual range, low and high, in the unit. */
  usual?: [number, number]
  /** The chart's value scale, low and high. */
  scale?: [number, number]
  /** Axis labels, start and end. Each range has a default. */
  axis?: [React.ReactNode, React.ReactNode]
  /** Replaces the chart (any Chart/* part). */
  chart?: React.ReactNode
  /** Accessible summary of the chart. */
  chartLabel?: string
  range?: MetricPageRange
  defaultRange?: MetricPageRange
  onRangeChange?: (range: MetricPageRange) => void
  /** `learning`: nights recorded so far, of 14. */
  nightsSoFar?: number
  /** `stale`: nights at the end that have not synced. */
  unsyncedNights?: number
  /** `devices-disagree`: the two lanes. */
  lanes?: [MetricLane, MetricLane]
  /** `loading`: show "Still reading your last night." */
  slowLoad?: boolean
  device?: string
  otherDevice?: string
  reason?: React.ReactNode
  since?: string
  app?: string
  onSourceClick?: () => void
  actionLabel?: React.ReactNode
  actionVariant?: HealthButtonStyle
  onAction?: () => void
}

type MetricLane = {
  label: React.ReactNode
  /** Seven values, used only for the count of marks. */
  nights?: number
}

/** 30 sample nights of resting heart rate (bpm), oldest first. */
const sampleNights = [
  57.6, 60.4, 57.7, 55.1, 52.9, 58.8, 59.4, 58.8, 54, 54.3, 58.7, 62, 55, 55.2, 55.7, 62.4, 60, 54.1, 54.2, 55.3, 58.7,
  58.7, 57.1, 54.9, 58.6, 60.7, 59.3, 53.1, 53.3, 58.5,
]

function nightsFor(range: MetricPageRange, base: (number | null)[]) {
  if (range === 7) return base.slice(-7)
  if (range === 90) {
    const longer: (number | null)[] = []
    for (let i = 0; i < 90 - base.length; i++) {
      const v = base[(i * 7) % base.length]
      longer.push(v === null || v === undefined ? null : Math.round((v + ((i % 5) - 2) * 0.6) * 10) / 10)
    }
    return [...longer, ...base]
  }
  return base
}

const defaultAxis: Record<MetricPageRange, [string, string]> = {
  7: ["Mon 16", "Sun 22 Nov"],
  30: ["24 Oct", "22 Nov"],
  90: ["25 Aug", "22 Nov"],
}

const nbsp = " "

function defaultSentence(state: MetricPageState, value: React.ReactNode, unit: React.ReactNode, device: string, app: string) {
  switch (state) {
    case "filled":
      return `${value}${nbsp}${unit} last night, inside your usual range so far, 55${nbsp}to${nbsp}62.`
    case "no-data":
      return `No nights recorded yet. Wear your ${device} tonight and the first one appears${nbsp}here.`
    case "learning":
      return `5 of 14 nights. At least 9 more before Predict can show your usual${nbsp}range.`
    case "partial":
      return `27 of the last 30 nights have a reading. The open rings are the nights with${nbsp}none.`
    case "stale":
      return `Your ${device} hasn’t synced since Wed${nbsp}18${nbsp}Nov, so the last 4 nights aren’t here${nbsp}yet.`
    case "devices-disagree":
      return `Your ring and your watch disagree on last night: 58 and 63${nbsp}bpm. Predict is using the${nbsp}ring.`
    case "error":
      return `Resting heart rate didn’t${nbsp}load.`
    case "disconnected":
      return `Predict can’t read ${app}, so no new readings${nbsp}arrive.`
    case "outside-usual":
      return `${value}${nbsp}${unit} is above your usual. One night on its own tells us${nbsp}little.`
    default:
      return null
  }
}

const defaultAction: Record<MetricPageState, { label: string; variant: HealthButtonStyle }> = {
  filled: { label: "Ask Predict AI", variant: "glass" },
  loading: { label: "Ask Predict AI", variant: "glass" },
  "no-data": { label: "How to wear it", variant: "glass" },
  learning: { label: "Ask Predict AI", variant: "glass" },
  partial: { label: "Ask Predict AI", variant: "glass" },
  stale: { label: "Sync now", variant: "primary" },
  "devices-disagree": { label: "Ask Predict AI", variant: "glass" },
  error: { label: "Try again", variant: "primary" },
  disconnected: { label: "Open settings", variant: "primary" },
  "outside-usual": { label: "Ask Predict AI", variant: "glass" },
}

/** The 20px four-dot glyph in a metric header. */
function MetricGlyph({ className }: { className?: string }) {
  return (
    <svg aria-hidden width={20} height={20} viewBox="0 0 20 20" className={cn("shrink-0 fill-foreground", className)}>
      <circle cx={3.33} cy={11.67} r={1.67} />
      <circle cx={7.5} cy={9.17} r={1.67} />
      <circle cx={11.67} cy={12.5} r={1.67} />
      <circle cx={15.83} cy={8.33} r={1.67} />
    </svg>
  )
}

const W = 342
const X0 = 12
const X1 = 330

/** Chart/Nights: one mark per night on the usual band. */
function NightsPlot({
  nights,
  range,
  usual,
  scale,
  axis,
  variant,
  unsyncedNights,
  label,
}: {
  nights: (number | null)[]
  range: MetricPageRange
  usual: [number, number]
  scale: [number, number]
  axis: [React.ReactNode, React.ReactNode]
  variant: "plain" | "missed" | "not-synced" | "outside"
  unsyncedNights: number
  label: string
}) {
  const n = nights.length
  const x = (i: number) => (n <= 1 ? X1 : X0 + (i * (X1 - X0)) / (n - 1))
  const y = (v: number) => 120 - ((v - scale[0]) * 96) / (scale[1] - scale[0])
  const r = range === 7 ? 4 : range === 30 ? 3 : 1.5
  const lastR = range === 7 ? 4 : range === 30 ? 3 : 2
  const haloR = range === 7 ? 9.25 : 7.25
  const synced = variant === "not-synced" ? n - unsyncedNights : n
  let last = -1
  for (let i = synced - 1; i >= 0; i--) {
    if (nights[i] !== null && nights[i] !== undefined) {
      last = i
      break
    }
  }
  const missedCount = nights.slice(0, synced).filter((v) => v === null).length
  const bandTop = y(usual[1])
  const bandBottom = y(usual[0])
  const lastV = last >= 0 ? (nights[last] as number) : 0

  return (
    <div role="img" aria-label={label} className="w-full">
      <svg viewBox={`0 0 ${W} 160`} width="100%" className="block overflow-visible font-app text-[13px]">
        <rect x={0} y={bandTop} width={W} height={bandBottom - bandTop} className="fill-brand/12 dark:fill-white/10" />
        <line x1={0} x2={W} y1={bandTop - 0.5} y2={bandTop - 0.5} className="stroke-subtle" />
        <line x1={0} x2={W} y1={bandBottom - 0.5} y2={bandBottom - 0.5} className="stroke-subtle" />
        <text x={12} y={46} className="fill-subtle">
          Your usual
        </text>
        {nights.map((v, i) => {
          if (i >= synced || i === last) return null
          if (v === null || v === undefined) {
            if (variant !== "missed" || range === 90) return null
            return <circle key={i} cx={x(i)} cy={128} r={3.25} strokeWidth={1.5} className="fill-none stroke-subtle" />
          }
          return <circle key={i} cx={x(i)} cy={y(v)} r={r} className="fill-foreground" />
        })}
        {last >= 0 ? (
          <g>
            <circle cx={x(last)} cy={y(lastV)} r={haloR} strokeWidth={1.5} className="fill-none stroke-subtle" />
            <circle cx={x(last)} cy={y(lastV)} r={lastR} className="fill-foreground" />
          </g>
        ) : null}
        {variant === "outside" && last >= 0 ? (
          <text x={x(last) - haloR - 4} y={46} textAnchor="end" className="fill-subtle">
            Above your usual
          </text>
        ) : null}
        {variant === "not-synced" && unsyncedNights > 0 ? (
          <text x={X1} y={130} textAnchor="end" className="fill-subtle">
            {unsyncedNights} nights not synced
          </text>
        ) : null}
        <text x={X0} y={153} className="fill-subtle">
          {axis[0]}
        </text>
        {variant === "missed" && missedCount > 0 ? (
          <text x={W / 2} y={153} textAnchor="middle" className="fill-subtle">
            {missedCount} nights without a reading
          </text>
        ) : null}
        <text x={X1} y={153} textAnchor="end" className="fill-subtle">
          {axis[1]}
        </text>
      </svg>
    </div>
  )
}

/** Chart/Marks: nights so far toward the 14 a usual range needs. */
function LearningMarks({ soFar, label }: { soFar: number; label: string }) {
  const slots = 14
  const pitch = (X1 - X0) / (slots - 1)
  return (
    <div role="img" aria-label={label} className="w-full">
      <svg viewBox={`0 0 ${W} 40`} width="100%" className="block overflow-visible">
        {Array.from({ length: slots }, (_, i) => {
          const cx = X0 + i * pitch
          if (i < soFar - 1) return <circle key={i} cx={cx} cy={20} r={5} className="fill-foreground" />
          if (i === soFar - 1)
            return (
              <g key={i}>
                <circle cx={cx} cy={20} r={9.25} strokeWidth={1.5} className="fill-none stroke-subtle" />
                <circle cx={cx} cy={20} r={5} className="fill-foreground" />
              </g>
            )
          return <circle key={i} cx={cx} cy={20} r={2} className="fill-subtle" />
        })}
      </svg>
    </div>
  )
}

/** Chart/Two lanes: the device in use above, the other device below. */
function TwoLanes({ lanes, axis, label }: { lanes: [MetricLane, MetricLane]; axis: [React.ReactNode, React.ReactNode]; label: string }) {
  const count = (lane: MetricLane) => lane.nights ?? 7
  const xs = (k: number) => Array.from({ length: k }, (_, i) => (k <= 1 ? X1 : X0 + (i * (X1 - X0)) / (k - 1)))
  return (
    <div role="img" aria-label={label} className="w-full">
      <svg viewBox={`0 0 ${W} 146`} width="100%" className="block overflow-visible font-app text-[13px]">
        <text x={X0} y={25} className="fill-foreground">
          {lanes[0].label}
        </text>
        {xs(count(lanes[0])).map((cx, i) => (
          <circle key={`a${i}`} cx={cx} cy={43} r={4} className="fill-foreground" />
        ))}
        <text x={X0} y={86} className="fill-subtle">
          {lanes[1].label}
        </text>
        {xs(count(lanes[1])).map((cx, i) => (
          <circle key={`b${i}`} cx={cx} cy={104} r={3} className="fill-subtle" />
        ))}
        <text x={X0} y={140} className="fill-subtle">
          {axis[0]}
        </text>
        <text x={X1} y={140} textAnchor="end" className="fill-subtle">
          {axis[1]}
        </text>
      </svg>
    </div>
  )
}

const skeleton = "bg-foreground/8 dark:bg-white/10"

function MetricPageCard({
  state = "filled",
  layout = "inline",
  title = "Resting heart rate",
  date,
  value,
  unit = "bpm",
  sentence,
  note,
  nights,
  usual = [54, 61],
  scale = [50, 66],
  axis,
  chart,
  chartLabel,
  range,
  defaultRange = 30,
  onRangeChange,
  nightsSoFar = 5,
  unsyncedNights = 4,
  lanes,
  slowLoad = true,
  device,
  otherDevice,
  reason,
  since = "Wed 18 Nov",
  app = "Apple Health",
  onSourceClick,
  actionLabel,
  actionVariant,
  onAction,
  className,
  ...props
}: MetricPageCardProps) {
  const [ownRange, setOwnRange] = React.useState<MetricPageRange>(defaultRange)
  const currentRange = range ?? ownRange
  const setRange = (next: MetricPageRange) => {
    if (range === undefined) setOwnRange(next)
    onRangeChange?.(next)
  }

  const stacked = layout === "stacked"
  const disagree = state === "devices-disagree"
  const usedDevice = device ?? (disagree ? "Oura Ring" : "Apple Watch")
  const unusedDevice = otherDevice ?? (disagree ? "Apple Watch" : "Garmin")
  const shownValue = value ?? (state === "outside-usual" ? 65 : 58)
  const shownDate = date ?? (state === "stale" ? "Wed 18 Nov" : "Sun 22 Nov")
  const hasValue = !["loading", "no-data", "error", "disconnected"].includes(state)
  const hasRange = ["filled", "partial", "stale", "outside-usual"].includes(state)
  const shownSentence = sentence ?? defaultSentence(state, shownValue, unit, usedDevice, app)
  const shownNote =
    note ?? (state === "error" ? `${shownValue}${nbsp}${unit} on Sat${nbsp}21${nbsp}Nov is the last one saved.` : null)
  const shownAxis = axis ?? (disagree ? defaultAxis[7] : defaultAxis[currentRange])
  const action = defaultAction[state]

  const sourceKind: SourceLineKind =
    state === "stale" ? "not-synced" : disagree ? "used-instead" : state === "disconnected" ? "disconnected" : "one-device"

  // Sample nights for the state: missed nights 18, 19 and 21 Nov on `partial`,
  // a last night above the usual on `outside-usual`.
  const sample: (number | null)[] = [...sampleNights]
  if (state === "partial") [25, 26, 28].forEach((i) => (sample[i] = null))
  if (state === "outside-usual") sample[sample.length - 1] = 64
  const plotNights = nights ?? nightsFor(currentRange, sample)
  const variant =
    state === "partial" ? "missed" : state === "stale" ? "not-synced" : state === "outside-usual" ? "outside" : "plain"
  const plotLabel =
    chartLabel ??
    `${typeof title === "string" ? title : "Metric"}, ${plotNights.length} nights. Usual range ${usual[0]} to ${usual[1]} ${
      typeof unit === "string" ? unit : ""
    }.`

  let chartNode: React.ReactNode = chart
  if (chartNode === undefined) {
    if (state === "learning") {
      chartNode = (
        <LearningMarks soFar={nightsSoFar} label={chartLabel ?? `${nightsSoFar} of 14 nights. ${14 - nightsSoFar} more before your usual range.`} />
      )
    } else if (disagree) {
      chartNode = (
        <TwoLanes
          lanes={
            lanes ?? [
              { label: `${usedDevice} · 58 bpm last night · in your numbers` },
              { label: `${unusedDevice} · 63 bpm last night · not in your numbers` },
            ]
          }
          axis={shownAxis}
          label={chartLabel ?? `Your ${usedDevice} and your ${unusedDevice} disagree. Predict is using the ${usedDevice}.`}
        />
      )
    } else if (hasRange) {
      chartNode = (
        <NightsPlot
          nights={plotNights}
          range={currentRange}
          usual={usual}
          scale={scale}
          axis={shownAxis}
          variant={variant}
          unsyncedNights={unsyncedNights}
          label={plotLabel}
        />
      )
    } else {
      chartNode = null
    }
  }

  const header = stacked ? (
    <div data-slot="metric-page-header" className="flex w-full flex-col items-start gap-1">
      <MetricGlyph />
      <h3 className="text-[17px] leading-[1.25] font-medium tracking-[-0.005em] break-words text-foreground">{title}</h3>
      <p className="text-[13px] leading-[1.3] text-subtle">{shownDate}</p>
    </div>
  ) : (
    <div data-slot="metric-page-header" className="flex w-full items-start gap-2">
      <MetricGlyph />
      <h3 className="min-w-0 flex-1 text-[17px] leading-[1.25] font-medium tracking-[-0.005em] break-words text-foreground">
        {title}
      </h3>
      <p className="shrink-0 text-[13px] leading-[1.3] whitespace-nowrap text-subtle">{shownDate}</p>
    </div>
  )

  return (
    <GlassCard
      material="tinted"
      data-slot="metric-page-card"
      data-state={state}
      data-layout={layout}
      aria-busy={state === "loading" || undefined}
      className={cn(
        "relative isolate flex w-full max-w-[382px] flex-col items-start gap-4 rounded-[20px] border border-white/90 bg-lavender p-5 font-app text-foreground shadow-[0_10px_34px_-8px_rgb(11_6_17/0.18),inset_0_1px_0_rgb(255_255_255/0.55),inset_0_-1px_0_rgb(255_255_255/0.05)] dark:border-white/10 dark:shadow-[0_10px_34px_-8px_rgb(0_0_0/0.5)]",
        className
      )}
      {...props}
    >
      {header}

      {state === "loading" ? (
        <>
          <div aria-hidden className={cn("h-10 w-24 rounded-lg", skeleton)} />
          <div aria-hidden className="flex w-full flex-col gap-2">
            <div className={cn("h-3 w-full rounded-md", skeleton)} />
            <div className={cn("h-3 w-[200px] max-w-full rounded-md", skeleton)} />
          </div>
          <div className={cn("relative flex h-40 w-full items-center justify-center rounded-xl", skeleton)}>
            {slowLoad ? (
              <p role="status" className="px-4 text-center text-[13px] leading-[1.3] text-subtle">
                Still reading your last night.
              </p>
            ) : (
              <span className="sr-only">Loading</span>
            )}
          </div>
          <div aria-hidden className={cn("h-12 rounded-full", stacked ? "w-[150px]" : "w-full", skeleton)} />
          <div aria-hidden className="flex h-[60px] w-full flex-col gap-2 pt-3.5 pl-[18px]">
            <div className={cn("h-3 w-[180px] max-w-full rounded-md", skeleton)} />
            <div className={cn("h-3 w-[110px] rounded-md", skeleton)} />
          </div>
          <div aria-hidden className={cn("h-[51px] w-full rounded-full", skeleton)} />
        </>
      ) : (
        <>
          {hasValue ? (
            <p data-slot="metric-page-value" className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="text-[40px] leading-none font-medium tracking-[-0.03em] text-foreground">{shownValue}</span>
              <span className="text-[15px] leading-[1.35] text-subtle">{unit}</span>
            </p>
          ) : null}
          {shownSentence ? (
            <p data-slot="metric-page-sentence" className="w-full text-[15px] leading-[1.35] break-words text-foreground">
              {shownSentence}
            </p>
          ) : null}
          {shownNote ? (
            <p data-slot="metric-page-note" className="w-full text-[15px] leading-[1.35] break-words text-foreground">
              {shownNote}
            </p>
          ) : null}
          {chartNode ? (
            <div data-slot="metric-page-chart" className="w-full">
              {chartNode}
            </div>
          ) : null}
          {hasRange ? (
            stacked ? (
              <RangeControl fit="menu" selected={currentRange} onSelectedChange={(v) => v !== "day" && setRange(v)} aria-label="Chart range" />
            ) : (
              <RangeControl
                selected={currentRange}
                onSelectedChange={(v) => v !== "day" && setRange(v)}
                aria-label="Chart range"
                className="max-w-none"
              />
            )
          ) : null}
          <SourceLine
            kind={sourceKind}
            device={usedDevice}
            otherDevice={unusedDevice}
            reason={reason ?? "Worn through the night more reliably"}
            since={since}
            app={app}
            onClick={onSourceClick}
            className="max-w-none"
          />
          <HealthButton variant={actionVariant ?? action.variant} onClick={onAction} className="w-full">
            {actionLabel ?? action.label}
          </HealthButton>
        </>
      )}
    </GlassCard>
  )
}

export {
  MetricPageCard,
  MetricGlyph,
  type MetricLane,
  type MetricPageCardProps,
  type MetricPageLayout,
  type MetricPageRange,
  type MetricPageState,
}
