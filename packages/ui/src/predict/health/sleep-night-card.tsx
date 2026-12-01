import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"
import type { SleepSegment, SleepStage } from "@workspace/ui/predict/health/sleep-night"
import {
  WearableCard,
  WearableCardChip,
  WearableCardHead,
  WearableCardNote,
  WearableCardText,
  WearablePlot,
} from "@workspace/ui/predict/health/wearable-card"

// "Card / Sleep night": last night's sleep. A bar shows how long you slept on
// a 0 to 9.5 hour track, with a tick at your usual. Under it, the stages as
// four lanes across the time in bed, or one plain bar when the watch recorded
// no stages.

type SleepNightCardState = "stages" | "no-stages" | "still-learning" | "two-devices-differ" | "no-night-recorded"

/** One device's sleep length, for `two-devices-differ`. */
type SleepNightCardDevice = {
  device: string
  /** Minutes asleep. */
  minutes: number
  /** The device Predict uses. */
  used?: boolean
}

type SleepNightCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  state?: SleepNightCardState
  /** Minutes asleep. */
  asleep?: number
  /** Your usual, in minutes. Hidden while still learning. */
  usual?: number
  when?: React.ReactNode
  text?: React.ReactNode
  /** The chip under the head. Pass `null` to hide it. */
  chip?: React.ReactNode
  note?: React.ReactNode
  /** The stages, for `stages` and `still-learning`. */
  segments?: readonly SleepSegment[]
  /** Bedtime and wake time labels. */
  bedtime?: string
  wakeTime?: string
  /** Both devices, for `two-devices-differ`. */
  devices?: readonly SleepNightCardDevice[]
}

/** The track runs from 0 to 9.5 hours over 300px. */
const TRACK_W = 300
const TRACK_MIN = 9.5 * 60

/** "7 h 40 m". */
function formatSleep(minutes: number) {
  const m = Math.round(minutes)
  const h = Math.floor(m / 60)
  const rest = m % 60
  if (!h) return `${rest} m`
  return rest ? `${h} h ${rest} m` : `${h} h`
}

const SAMPLE_SEGMENTS: SleepSegment[] = (
  [
    ["light", 34],
    ["deep", 39],
    ["light", 41],
    ["rem", 18],
    ["awake", 5],
    ["light", 54],
    ["deep", 28],
    ["light", 34],
    ["rem", 28],
    ["awake", 7],
    ["light", 46],
    ["deep", 13],
    ["light", 23],
    ["rem", 28],
    ["awake", 5],
    ["light", 24],
    ["rem", 26],
  ] as const
).reduce<SleepSegment[]>((out, [stage, duration]) => {
  const prev = out[out.length - 1]
  out.push({ stage, start: prev ? prev.start + prev.duration : 0, duration })
  return out
}, [])

type Preset = Pick<SleepNightCardProps, "asleep" | "usual" | "when" | "text" | "chip" | "note" | "devices">

const presets: Record<SleepNightCardState, Preset> = {
  stages: {
    asleep: 460,
    usual: 500,
    when: "Last night",
    text: "7 h 40 m asleep, 40 min under your usual.",
  },
  "no-stages": {
    asleep: 460,
    usual: 500,
    when: "Last night",
    chip: "No stages last night",
    text: "7 h 40 m asleep, 40 min under your usual. Your watch recorded when you slept, not the stages.",
  },
  "still-learning": {
    asleep: 460,
    when: "Last night",
    chip: "6 of 14 nights",
    text: "7 h 40 m asleep. Your 6 nights so far ran from 7 h 5 m to 8 h 40 m.",
  },
  "two-devices-differ": {
    asleep: 505,
    when: "Mon 23 Nov",
    chip: "Two devices differ",
    text: "Your Garmin read 8 h 25 m and your Apple Watch read 7 h 40 m. Predict is using the Garmin, because it is built to measure sleep.",
    note: "No usual yet on your Garmin.",
    devices: [
      { device: "Garmin", minutes: 505, used: true },
      { device: "Apple Watch", minutes: 460 },
    ],
  },
  "no-night-recorded": {
    when: "Last night",
    text: "Your watch synced but recorded no sleep last night. Monday was 8 h 10 m.",
    note: "Wear it tonight and the next one counts.",
  },
}

const lanes: { stage: SleepStage; label: string; fill: string }[] = [
  { stage: "awake", label: "Awake", fill: "fill-brand/20" },
  { stage: "rem", label: "REM", fill: "fill-brand/36" },
  { stage: "light", label: "Light", fill: "fill-brand/54" },
  { stage: "deep", label: "Deep", fill: "fill-brand/82" },
]

const LANE_TOP = 48
const LANE_STEP = 24
const LANE_H = 17
const STAGE_X0 = 50
const STAGE_X1 = 340

function track(minutes: number) {
  return (Math.max(0, Math.min(TRACK_MIN, minutes)) / TRACK_MIN) * TRACK_W
}

function LengthBar({ asleep, usual, y }: { asleep: number; usual?: number; y: number }) {
  return (
    <g>
      <rect x={0} y={y} width={TRACK_W} height={16} rx={8} className="fill-brand/10" />
      <rect x={0} y={y} width={track(asleep)} height={16} rx={8} className="fill-brand" />
      {usual !== undefined ? (
        <g>
          <line x1={track(usual)} x2={track(usual)} y1={y - 6} y2={y + 22} strokeWidth={2} className="stroke-foreground" />
          <text x={track(usual)} y={y - 10} textAnchor="end" className="fill-subtle">
            {formatSleep(usual)}, your usual
          </text>
        </g>
      ) : null}
    </g>
  )
}

function StageLanes({
  segments,
  y,
  bedtime,
  wakeTime,
}: {
  segments: readonly SleepSegment[]
  y: number
  bedtime: string
  wakeTime: string
}) {
  const end = segments.reduce((m, s) => Math.max(m, s.start + s.duration), 0) || 1
  const x = (min: number) => STAGE_X0 + (min / end) * (STAGE_X1 - STAGE_X0)
  const laneY = (stage: SleepStage) => y + LANE_TOP + lanes.findIndex((l) => l.stage === stage) * LANE_STEP
  return (
    <g>
      {lanes.map((lane, i) => (
        <text key={lane.stage} x={0} y={y + LANE_TOP + i * LANE_STEP + 12} className="fill-subtle">
          {lane.label}
        </text>
      ))}
      {segments.map((s, i) => {
        const next = segments[i + 1]
        const x1 = x(s.start)
        const w = Math.max(2, x(s.start + s.duration) - x1 - 1)
        const fill = lanes.find((l) => l.stage === s.stage)?.fill
        return (
          <g key={i}>
            <rect x={x1} y={laneY(s.stage)} width={w} height={LANE_H} rx={Math.min(5, w / 2)} className={fill} />
            {next ? (
              <line
                x1={x(next.start)}
                x2={x(next.start)}
                y1={laneY(s.stage) + LANE_H / 2}
                y2={laneY(next.stage) + LANE_H / 2}
                strokeWidth={1}
                className="stroke-brand/30"
              />
            ) : null}
          </g>
        )
      })}
      <text x={STAGE_X0} y={y + 154} className="fill-subtle">
        {bedtime}
      </text>
      <text x={STAGE_X1} y={y + 154} textAnchor="end" className="fill-subtle">
        {wakeTime}
      </text>
    </g>
  )
}

function stageSummary(segments: readonly SleepSegment[]) {
  return lanes
    .map((l) => `${l.label} ${formatSleep(segments.filter((s) => s.stage === l.stage).reduce((t, s) => t + s.duration, 0))}`)
    .join(", ")
}

function SleepNightCard({ state = "stages", className, ...props }: SleepNightCardProps) {
  const preset = presets[state]
  const {
    asleep = preset.asleep ?? 0,
    usual = preset.usual,
    when = preset.when,
    text = preset.text,
    chip = preset.chip,
    note = preset.note,
    segments = SAMPLE_SEGMENTS,
    bedtime = "11:10 pm",
    wakeTime = "7:10 am",
    devices = preset.devices ?? [],
    ...rest
  } = props

  const showUsual = state === "stages" || state === "no-stages" ? usual : undefined
  const barY = showUsual !== undefined ? 20 : 4

  let plot: React.ReactNode = null
  if (state === "stages" || state === "still-learning") {
    plot = (
      <WearablePlot
        height={barY + 170}
        label={`${formatSleep(asleep)} asleep${showUsual !== undefined ? `, your usual is ${formatSleep(showUsual)}` : ""}. From ${bedtime} to ${wakeTime}. ${stageSummary(segments)}.`}
      >
        <LengthBar asleep={asleep} usual={showUsual} y={barY} />
        <StageLanes segments={segments} y={barY} bedtime={bedtime} wakeTime={wakeTime} />
      </WearablePlot>
    )
  } else if (state === "no-stages") {
    plot = (
      <WearablePlot
        height={barY + 86}
        label={`${formatSleep(asleep)} asleep${showUsual !== undefined ? `, your usual is ${formatSleep(showUsual)}` : ""}. From ${bedtime} to ${wakeTime}. No stages recorded.`}
      >
        <LengthBar asleep={asleep} usual={showUsual} y={barY} />
        <rect x={0} y={barY + 40} width={316} height={18} rx={6} className="fill-brand/36" />
        <text x={0} y={barY + 80} className="fill-subtle">
          {bedtime}
        </text>
        <text x={316} y={barY + 80} textAnchor="end" className="fill-subtle">
          {wakeTime}
        </text>
      </WearablePlot>
    )
  } else if (state === "two-devices-differ") {
    plot = (
      <WearablePlot
        height={devices.length * 50}
        label={devices.map((d) => `${d.device}${d.used ? ", used" : ""}: ${formatSleep(d.minutes)}`).join(". ") + "."}
      >
        {devices.map((d, i) => {
          const top = i * 50
          return (
            <g key={d.device}>
              <text x={0} y={top + 12} className={d.used ? "fill-foreground font-medium" : "fill-subtle"}>
                {d.device}
                {d.used ? ", used" : ""}
              </text>
              <text
                x={TRACK_W}
                y={top + 12}
                textAnchor="end"
                className={d.used ? "fill-foreground font-medium" : "fill-subtle"}
              >
                {formatSleep(d.minutes)}
              </text>
              <rect x={0} y={top + 20} width={TRACK_W} height={16} rx={8} className="fill-brand/10" />
              <rect
                x={d.used ? 0 : 0.75}
                y={top + (d.used ? 20 : 20.75)}
                width={d.used ? track(d.minutes) : track(d.minutes) - 1.5}
                height={d.used ? 16 : 14.5}
                rx={d.used ? 8 : 7.25}
                strokeWidth={d.used ? 0 : 1.5}
                className={cn(d.used ? "fill-brand" : "fill-brand/10 stroke-brand")}
              />
            </g>
          )
        })}
      </WearablePlot>
    )
  } else {
    plot = (
      <WearablePlot height={18} label="No sleep recorded last night.">
        <rect
          x={0.75}
          y={0.75}
          width={TRACK_W - 1.5}
          height={15}
          rx={7.5}
          strokeWidth={1.5}
          strokeDasharray="4 3"
          className="fill-brand/10 stroke-brand/60"
        />
      </WearablePlot>
    )
  }

  const empty = state === "no-night-recorded"
  return (
    <WearableCard data-slot="sleep-night-card" data-state={state} className={className} {...rest}>
      <WearableCardHead
        value={empty ? "No night yet" : formatSleep(asleep)}
        unit={empty ? null : "asleep"}
        when={when}
        size={empty ? "title" : "long"}
      />
      {chip ? <WearableCardChip>{chip}</WearableCardChip> : null}
      <WearableCardText>{text}</WearableCardText>
      {plot}
      {note ? <WearableCardNote>{note}</WearableCardNote> : null}
    </WearableCard>
  )
}

export { SleepNightCard, formatSleep, type SleepNightCardDevice, type SleepNightCardProps, type SleepNightCardState }
