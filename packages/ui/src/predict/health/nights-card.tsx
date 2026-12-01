import * as React from "react"

import {
  DAY_X1,
  LABEL_X,
  PlotDayLabels,
  PlotDot,
  PlotGridLine,
  PlotOpenRing,
  PlotScaleLabel,
  WearableCard,
  WearableCardChip,
  WearableCardHead,
  WearableCardNote,
  WearableCardText,
  WearablePlot,
  dayX,
} from "@workspace/ui/predict/health/wearable-card"

// "Card / Nights": one reading a night (resting heart rate, HRV, oxygen) over
// the last seven nights, read against the band of your usual. Thirteen states
// cover a settled usual, one still forming, the first nights, gaps, a new
// device, two devices that disagree and a measure with no usual at all.

type NightsCardState =
  | "usual"
  | "usual-so-far"
  | "night-1"
  | "still-learning"
  | "above-usual"
  | "missed-night"
  | "not-synced"
  | "device-changed"
  | "two-devices-differ"
  | "no-usual"
  | "hrv"
  | "walking"
  | "above-three-nights"

/**
 * One night on the plot.
 * - a number: that night's reading
 * - `null`: no reading that night (a dotted ring under the plot)
 * - `undefined`: not synced yet (also a dotted ring)
 */
type NightsCardValue = number | null | undefined

/** One device's reading, for `two-devices-differ`. */
type NightsCardDeviceReading = {
  device: string
  value: number
  /** The reading Predict uses. */
  used?: boolean
}

type NightsCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Which Figma state to draw. Every other prop has an example default for it. */
  state?: NightsCardState
  /** The big number, or a short title when there is no reading. */
  value?: React.ReactNode
  unit?: React.ReactNode
  when?: React.ReactNode
  /** The one plain sentence. */
  text?: React.ReactNode
  /** The chip under the head. Pass `null` to hide it. */
  chip?: React.ReactNode
  /** A note under the plot. */
  note?: React.ReactNode
  /** Seven nights, oldest first. */
  nights?: readonly NightsCardValue[]
  /** Labels under the seven nights. */
  days?: readonly string[]
  /** Your usual range, low to high. */
  usual?: readonly [number, number]
  /** Scale bounds for `no-usual` and `walking`, low to high. */
  scale?: readonly [number, number]
  /** Nights recorded and nights needed, for `night-1`. */
  progress?: { done: number; total: number }
  /** First night on the new device, for `device-changed`. */
  changeAt?: number
  /** Old and new device names, for `device-changed`. */
  devices?: readonly [string, string]
  /** Both devices' readings, for `two-devices-differ`. */
  readings?: readonly NightsCardDeviceReading[]
  /** Scale for `two-devices-differ`, low to high. */
  readingScale?: readonly [number, number]
}

type Preset = Required<
  Pick<NightsCardProps, "value" | "unit" | "when" | "text" | "nights" | "days">
> &
  Pick<
    NightsCardProps,
    "chip" | "note" | "usual" | "scale" | "progress" | "changeAt" | "devices" | "readings" | "readingScale"
  >

const WEEK = ["T", "F", "S", "S", "M", "T", "Last night"] as const

const presets: Record<NightsCardState, Preset> = {
  usual: {
    value: 58,
    unit: "bpm",
    when: "Last night",
    text: "58 bpm is inside your usual range, 55 to 62.",
    nights: [60, 57, 61, 59, 57, 60, 58],
    days: WEEK,
    usual: [55, 62],
  },
  "usual-so-far": {
    value: 58,
    unit: "bpm",
    when: "Last night",
    text: "58 bpm is inside your usual range so far, 55 to 62.",
    nights: [60, 57, 61, 59, 57, 60, 58],
    days: WEEK,
    usual: [55, 62],
  },
  "night-1": {
    value: 58,
    unit: "bpm",
    when: "Last night",
    chip: "1 of 14 nights",
    text: "58 bpm last night, from your Apple Watch.",
    note: "At least 13 nights left. A missed night waits.",
    nights: [],
    days: [],
    progress: { done: 1, total: 14 },
  },
  "still-learning": {
    value: 58,
    unit: "bpm",
    when: "Last night",
    chip: "6 of 14 nights",
    text: "58 bpm last night. Your 6 nights so far ran from 56 to 61.",
    nights: [undefined, 59, 58, 61, 57, 60, 58],
    days: WEEK,
  },
  "above-usual": {
    value: 65,
    unit: "bpm",
    when: "Last night",
    text: "65 bpm is above your usual range so far, 55 to 62. One night on its own tells us little.",
    nights: [58, 57, 59, 58, 60, 57, 65],
    days: WEEK,
    usual: [55, 62],
  },
  "missed-night": {
    value: 58,
    unit: "bpm",
    when: "Last night",
    text: "58 bpm is inside your usual range so far, 55 to 62. Saturday has no reading, and the count waits.",
    nights: [60, 57, null, 59, 57, 60, 58],
    days: WEEK,
    usual: [55, 62],
  },
  "not-synced": {
    value: "No reading yet",
    unit: null,
    when: "Since Sunday 22 Nov",
    text: "No new readings from your Apple Watch. Nothing since Sunday 22 Nov. Keep your Apple Watch near your phone, then sync.",
    nights: [60, 57, 61, 59, undefined, undefined, undefined],
    days: WEEK,
    usual: [55, 62],
  },
  "device-changed": {
    value: 58,
    unit: "bpm",
    when: "Last night",
    chip: "Your usual starts again",
    text: "Since 4 Nov you wear your Apple Watch at night, so nights before it are not compared with these.",
    nights: [60, 58, 61, 57, 59, 56.5, 58],
    days: ["1 Nov", "2", "3", "4", "5", "6", "Last night"],
    changeAt: 3,
    devices: ["Garmin", "Apple Watch"],
  },
  "two-devices-differ": {
    value: 62,
    unit: "bpm",
    when: "Mon 23 Nov",
    chip: "Two devices differ",
    text: "Your Garmin read 62 bpm and your Apple Watch read 58. Predict is using the Garmin, because it is worn through the night more reliably.",
    note: "No usual yet on your Garmin.",
    nights: [],
    days: [],
    readings: [
      { device: "Garmin", value: 62, used: true },
      { device: "Apple Watch", value: 58 },
    ],
    readingScale: [50, 70],
  },
  "no-usual": {
    value: 96,
    unit: "%",
    when: "Last night",
    chip: "Estimated by the watch",
    text: "Your watch estimated 96 % overnight. It is not a medical oximeter.",
    nights: [96, 97, 95, 96, null, 97, 96],
    days: WEEK,
    scale: [90, 100],
  },
  hrv: {
    value: 62,
    unit: "ms, SDNN",
    when: "Last night",
    text: "62 ms is inside your usual range so far, 48 to 71.",
    nights: [56, 67, 54, null, 70, 61, 62],
    days: WEEK,
    usual: [48, 71],
  },
  walking: {
    value: 96,
    unit: "bpm",
    when: "Today",
    text: "96 bpm while walking today, from your Apple Watch.",
    nights: [94, 99, 90, 97, 104, 96, 96],
    days: ["T", "F", "S", "S", "M", "T", "Today"],
    scale: [84, 110],
  },
  "above-three-nights": {
    value: 65,
    unit: "bpm",
    when: "Last night",
    text: "Your last 3 nights, 63, 64 and 65, were above your usual range so far, 55 to 62. A watch cannot say why.",
    nights: [58, 57, 59, 58, 63, 64, 65],
    days: WEEK,
    usual: [55, 62],
  },
}

function lastIndex(values: readonly NightsCardValue[]) {
  for (let i = values.length - 1; i >= 0; i--) if (typeof values[i] === "number") return i
  return -1
}

function numbers(values: readonly NightsCardValue[]) {
  return values.filter((v): v is number => typeof v === "number")
}

function describeNights(values: readonly NightsCardValue[], days: readonly string[], unit: React.ReactNode) {
  return values
    .map((v, i) => `${days[i] ?? `Night ${i + 1}`}: ${typeof v === "number" ? `${v}${unit ? ` ${unit}` : ""}` : v === null ? "no reading" : "not synced"}`)
    .join(", ")
}

// Band plot: the band sits from y 44.8 (high) to 95.2 (low).
const BAND_TOP = 44.8
const BAND_BOTTOM = 95.2
const RING_Y = 128
const DAYS_Y = 160

function BandPlot({
  nights,
  days,
  usual,
  settled,
  newest,
  unit,
}: {
  nights: readonly NightsCardValue[]
  days: readonly string[]
  usual: readonly [number, number]
  settled: boolean
  newest: boolean
  unit: React.ReactNode
}) {
  const [low, high] = usual
  const perUnit = (BAND_BOTTOM - BAND_TOP) / (high - low || 1)
  const y = (v: number) => Math.max(10, Math.min(150, BAND_TOP + (high - v) * perUnit))
  const last = newest ? lastIndex(nights) : -1
  const n = nights.length
  const label = `Last ${n} nights against your usual${settled ? "" : " so far"}, ${low} to ${high}. ${describeNights(nights, days, unit)}.`

  return (
    <WearablePlot height={166} label={label}>
      <rect x={0} y={BAND_TOP} width={304} height={BAND_BOTTOM - BAND_TOP} rx={10} className="fill-brand/10" />
      {[BAND_TOP, BAND_BOTTOM].map((edge) => (
        <line
          key={edge}
          x1={4}
          x2={300}
          y1={edge}
          y2={edge}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeDasharray={settled ? undefined : "4 4"}
          className="stroke-brand/50"
        />
      ))}
      <text x={6} y={37} className="fill-subtle">
        {settled ? "Your usual" : "Your usual so far"}
      </text>
      <PlotScaleLabel y={BAND_TOP} strong>
        {high}
      </PlotScaleLabel>
      <PlotScaleLabel y={BAND_BOTTOM} strong>
        {low}
      </PlotScaleLabel>
      {nights.map((v, i) => {
        const cx = dayX(i, n)
        if (typeof v !== "number") return <PlotOpenRing key={i} cx={cx} cy={RING_Y} />
        const outside = v > high || v < low
        return (
          <PlotDot key={i} cx={cx} cy={y(v)} kind={i === last ? "last" : "past"} halo={i === last && outside} />
        )
      })}
      <PlotDayLabels labels={days} y={DAYS_Y} />
    </WearablePlot>
  )
}

function ScalePlot({
  nights,
  days,
  scale,
  unit,
}: {
  nights: readonly NightsCardValue[]
  days: readonly string[]
  scale: readonly [number, number]
  unit: React.ReactNode
}) {
  const [min, max] = scale
  const mid = Math.round((min + max) / 2)
  const y = (v: number) => 12 + ((max - v) / (max - min || 1)) * 116
  const last = lastIndex(nights)
  const n = nights.length
  return (
    <WearablePlot height={168} label={`Last ${n} readings on a scale of ${min} to ${max}. ${describeNights(nights, days, unit)}.`}>
      {[max, mid, min].map((v) => (
        <g key={v}>
          <PlotGridLine y={y(v)} />
          <PlotScaleLabel y={y(v)} x={LABEL_X - 4}>
            {v}
          </PlotScaleLabel>
        </g>
      ))}
      {nights.map((v, i) =>
        typeof v === "number" ? (
          <PlotDot key={i} cx={dayX(i, n)} cy={y(v)} kind={i === last ? "last" : "past"} />
        ) : (
          <PlotOpenRing key={i} cx={dayX(i, n)} cy={143} />
        )
      )}
      <PlotDayLabels labels={days} y={162} />
    </WearablePlot>
  )
}

function SpreadPlot({
  nights,
  days,
  unit,
}: {
  nights: readonly NightsCardValue[]
  days: readonly string[]
  unit: React.ReactNode
}) {
  const vals = numbers(nights)
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  const y = (v: number) => 112 - ((v - lo) / (hi - lo || 1)) * 52
  const last = lastIndex(nights)
  const n = nights.length
  const bx = DAY_X1 + 18
  return (
    <WearablePlot height={166} label={`Your ${vals.length} nights so far ran from ${lo} to ${hi}. ${describeNights(nights, days, unit)}.`}>
      {nights.map((v, i) =>
        typeof v === "number" ? (
          <PlotDot key={i} cx={dayX(i, n)} cy={y(v)} kind={i === last ? "last" : "past"} />
        ) : null
      )}
      <path
        d={`M${bx - 5} ${y(hi)}H${bx}V${y(lo)}H${bx - 5}`}
        strokeWidth={1.5}
        className="fill-none stroke-brand/60"
      />
      <PlotScaleLabel y={y(hi)} strong x={bx + 8}>
        {hi}
      </PlotScaleLabel>
      <PlotScaleLabel y={y(lo)} strong x={bx + 8}>
        {lo}
      </PlotScaleLabel>
      <PlotDayLabels labels={days} y={DAYS_Y} />
    </WearablePlot>
  )
}

function DevicePlot({
  nights,
  days,
  changeAt,
  devices,
  unit,
}: {
  nights: readonly NightsCardValue[]
  days: readonly string[]
  changeAt: number
  devices: readonly [string, string]
  unit: React.ReactNode
}) {
  const vals = numbers(nights)
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  const y = (v: number) => 110 - ((v - lo) / (hi - lo || 1)) * 64
  const last = lastIndex(nights)
  const n = nights.length
  const divider = (dayX(changeAt - 1, n) + dayX(changeAt, n)) / 2
  return (
    <WearablePlot
      height={166}
      label={`${devices[0]} before ${days[changeAt]}, ${devices[1]} from then. Nights before the change are not compared. ${describeNights(nights, days, unit)}.`}
    >
      <line x1={divider} x2={divider} y1={20} y2={148} strokeWidth={1.5} strokeDasharray="2 3" className="stroke-brand/60" />
      <text x={divider - 8} y={14} textAnchor="end" className="fill-subtle">
        {devices[0]}
      </text>
      <text x={divider + 8} y={14} className="fill-subtle">
        {devices[1]}
      </text>
      {nights.map((v, i) =>
        typeof v === "number" ? (
          <PlotDot
            key={i}
            cx={dayX(i, n)}
            cy={y(v)}
            kind={i === last ? "last" : i < changeAt ? "faded" : "past"}
          />
        ) : (
          <PlotOpenRing key={i} cx={dayX(i, n)} cy={RING_Y} />
        )
      )}
      <PlotDayLabels labels={days} y={DAYS_Y} />
    </WearablePlot>
  )
}

function ComparePlot({
  readings,
  scale,
  unit,
}: {
  readings: readonly NightsCardDeviceReading[]
  scale: readonly [number, number]
  unit: React.ReactNode
}) {
  const [min, max] = scale
  const x = (v: number) => ((Math.max(min, Math.min(max, v)) - min) / (max - min || 1)) * 296
  const ticks = Array.from({ length: 5 }, (_, i) => Math.round(min + ((max - min) * i) / 4))
  const label = readings
    .map((r) => `${r.device}${r.used ? ", used" : ""}: ${r.value}${unit ? ` ${unit}` : ""}`)
    .join(". ")
  return (
    <WearablePlot height={20 + readings.length * 50} label={`${label}.`}>
      {readings.map((r, i) => {
        const top = i * 50
        const lineY = top + 32
        const cx = x(r.value)
        return (
          <g key={r.device}>
            <text x={0} y={top + 12} className={r.used ? "fill-foreground font-medium" : "fill-subtle"}>
              {r.device}
              {r.used ? ", used" : ""}
            </text>
            <line x1={0} x2={296} y1={lineY} y2={lineY} strokeWidth={1.5} className="stroke-brand/20" />
            {r.used ? (
              <circle cx={cx} cy={lineY} r={8} className="fill-brand" />
            ) : (
              <rect
                x={cx - 4.5}
                y={lineY - 4.5}
                width={9}
                height={9}
                transform={`rotate(45 ${cx} ${lineY})`}
                strokeWidth={1.5}
                className="fill-lavender stroke-brand"
              />
            )}
            <PlotScaleLabel y={lineY} strong={r.used} x={LABEL_X - 4}>
              {r.value}
            </PlotScaleLabel>
          </g>
        )
      })}
      {ticks.map((t, i) => (
        <text
          key={t}
          x={x(t)}
          y={readings.length * 50 + 14}
          textAnchor={i === 0 ? "start" : i === ticks.length - 1 ? "end" : "middle"}
          className="fill-subtle"
        >
          {t}
        </text>
      ))}
    </WearablePlot>
  )
}

function MarksPlot({ done, total }: { done: number; total: number }) {
  return (
    <WearablePlot height={26} label={`${done} of ${total} nights recorded.`}>
      {Array.from({ length: total }, (_, i) => {
        const cx = 12 + i * 24
        if (i < done - 1) return <PlotDot key={i} cx={cx} cy={13} kind="past" />
        if (i === done - 1) return <PlotDot key={i} cx={cx} cy={13} kind="last" />
        return <PlotOpenRing key={i} cx={cx} cy={13} r={6.4} />
      })}
    </WearablePlot>
  )
}

function NightsCard({ state = "usual", className, ...props }: NightsCardProps) {
  const preset = presets[state]
  const {
    value = preset.value,
    unit = preset.unit,
    when = preset.when,
    text = preset.text,
    chip = preset.chip,
    note = preset.note,
    nights = preset.nights,
    days = preset.days,
    usual = preset.usual ?? [55, 62],
    scale = preset.scale ?? [90, 100],
    progress = preset.progress ?? { done: 1, total: 14 },
    changeAt = preset.changeAt ?? 3,
    devices = preset.devices ?? ["Garmin", "Apple Watch"],
    readings = preset.readings ?? [],
    readingScale = preset.readingScale ?? [50, 70],
    ...rest
  } = props

  let plot: React.ReactNode
  switch (state) {
    case "night-1":
      plot = <MarksPlot done={progress.done} total={progress.total} />
      break
    case "still-learning":
      plot = <SpreadPlot nights={nights} days={days} unit={unit} />
      break
    case "device-changed":
      plot = <DevicePlot nights={nights} days={days} changeAt={changeAt} devices={devices} unit={unit} />
      break
    case "two-devices-differ":
      plot = <ComparePlot readings={readings} scale={readingScale} unit={unit} />
      break
    case "no-usual":
    case "walking":
      plot = <ScalePlot nights={nights} days={days} scale={scale} unit={unit} />
      break
    default:
      plot = (
        <BandPlot
          nights={nights}
          days={days}
          usual={usual}
          settled={state === "usual"}
          newest={state !== "not-synced"}
          unit={unit}
        />
      )
  }

  return (
    <WearableCard data-slot="nights-card" data-state={state} className={className} {...rest}>
      <WearableCardHead value={value} unit={unit} when={when} size={state === "not-synced" ? "title" : "number"} />
      {chip ? <WearableCardChip>{chip}</WearableCardChip> : null}
      <WearableCardText>{text}</WearableCardText>
      {plot}
      {note ? <WearableCardNote>{note}</WearableCardNote> : null}
    </WearableCard>
  )
}

export { NightsCard, type NightsCardDeviceReading, type NightsCardProps, type NightsCardState, type NightsCardValue }
