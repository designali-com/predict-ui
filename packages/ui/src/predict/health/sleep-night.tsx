import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

// "Chart/Sleep night": one night of sleep. `length` is a bar on a 0 to 10 hour
// track, with your usual as a band and a tick. `stages` is four lanes (Awake,
// REM, Light, Deep) across the time in bed, with each lane's total.

type SleepNightForm = "length" | "stages"
type SleepNightFill =
  /** A full night. */
  | "filled"
  /** Part of the night was not recorded. */
  | "part-missing"
  /** No usual yet: no band or tick. */
  | "no-usual"
  /** The device has not synced the night. */
  | "not-synced"
  /** Stages form only: the device recorded the length but not the stages. Draws the length bar. */
  | "length-only"

type SleepStage = "awake" | "rem" | "light" | "deep"

type SleepSegment = {
  stage: SleepStage
  /** Minutes after bedtime. */
  start: number
  /** Minutes. */
  duration: number
}

type SleepNightProps = Omit<React.ComponentProps<"div">, "children"> & {
  form?: SleepNightForm
  fill?: SleepNightFill
  /** Minutes asleep. */
  asleep?: number
  /** Minutes in bed. Draws an outline around the bar on `length` + `filled`. */
  inBed?: number
  /** Your usual length, in minutes. */
  usual?: { low: number; high: number }
  /** The usual tick, in minutes. Defaults to the middle of the usual. */
  usualTick?: number
  /** The part of the night with no data, in minutes after bedtime. */
  missing?: { start: number; duration: number }
  /** The stages, tiled across the time in bed. */
  segments?: SleepSegment[]
  bedtime?: string
  wakeTime?: string
  /** The device, for the not-synced line. */
  device?: string
  lastSynced?: string
  /** The night, for the length-only line. */
  date?: string
  /** Replaces the state line under the chart. */
  caption?: React.ReactNode
}

const STAGES: { key: SleepStage; label: string }[] = [
  { key: "awake", label: "Awake" },
  { key: "rem", label: "REM" },
  { key: "light", label: "Light" },
  { key: "deep", label: "Deep" },
]

/** One night, Sun 22 Nov: 23:10 to 06:15, 7h05m in bed. Sample values. */
const defaultSegments: SleepSegment[] = [
  { stage: "awake", start: 0, duration: 8 },
  { stage: "light", start: 8, duration: 26 },
  { stage: "deep", start: 34, duration: 36 },
  { stage: "light", start: 70, duration: 31 },
  { stage: "rem", start: 101, duration: 18 },
  { stage: "light", start: 119, duration: 36 },
  { stage: "deep", start: 155, duration: 27 },
  { stage: "light", start: 182, duration: 31 },
  { stage: "awake", start: 213, duration: 9 },
  { stage: "rem", start: 222, duration: 27 },
  { stage: "light", start: 249, duration: 40 },
  { stage: "deep", start: 289, duration: 8 },
  { stage: "light", start: 297, duration: 35 },
  { stage: "rem", start: 332, duration: 39 },
  { stage: "light", start: 371, duration: 18 },
  { stage: "awake", start: 389, duration: 36 },
]

/** 372 -> "6h12m", 53 -> "53m". */
function formatMinutes(minutes: number) {
  const m = Math.round(minutes)
  const h = Math.floor(m / 60)
  const rest = m % 60
  return h ? `${h}h${String(rest).padStart(2, "0")}m` : `${rest}m`
}

/** Cut a window out of the segments. */
function clipSegments(
  segments: SleepSegment[],
  cut?: { start: number; duration: number }
) {
  if (!cut) return segments
  const cutEnd = cut.start + cut.duration
  return segments.flatMap((segment) => {
    const end = segment.start + segment.duration
    if (end <= cut.start || segment.start >= cutEnd) return [segment]
    const parts: SleepSegment[] = []
    if (segment.start < cut.start)
      parts.push({ ...segment, duration: cut.start - segment.start })
    if (end > cutEnd)
      parts.push({ ...segment, start: cutEnd, duration: end - cutEnd })
    return parts
  })
}

const W = 342
/** Length scale: 10 hours across the full width. */
const lx = (minutes: number) => (minutes / 600) * W
const text = "fill-subtle text-[13px]"

function SleepNight({
  form = "length",
  fill = "filled",
  asleep = 372,
  inBed = 425,
  usual = { low: 350, high: 460 },
  usualTick,
  missing = { start: 249, duration: 91 },
  segments = defaultSegments,
  bedtime = "23:10",
  wakeTime = "06:15",
  device = "ring",
  lastSynced = "07:02",
  date = "Sun 22 Nov",
  caption,
  className,
  "aria-label": ariaLabel,
  ...props
}: SleepNightProps) {
  const lengthForm = form === "length" || fill === "length-only"
  const tick = usualTick ?? (usual.low + usual.high) / 2
  const showUsual = fill !== "no-usual" && fill !== "not-synced"

  if (lengthForm) {
    const recorded =
      fill === "part-missing" ? asleep - missing.duration : asleep
    const state =
      caption ??
      {
        filled: `${formatMinutes(asleep)} asleep of ${formatMinutes(inBed)} in bed`,
        "part-missing": `${formatMinutes(recorded)} asleep recorded. Part of the night is missing.`,
        "no-usual": `${formatMinutes(asleep)} asleep. No usual yet.`,
        "not-synced": `Not synced. Your ${device} last synced ${lastSynced}.`,
        "length-only": `${formatMinutes(asleep)} asleep on ${date}. Your ${device} recorded the length but not enough to estimate stages.`,
      }[fill]
    const label =
      ariaLabel ??
      (fill === "not-synced"
        ? `Sleep not synced. Last synced ${lastSynced}.`
        : `Asleep ${formatMinutes(recorded)}${fill === "filled" ? ` of ${formatMinutes(inBed)} in bed` : ""}${
            showUsual
              ? `, usual ${formatMinutes(usual.low)} to ${formatMinutes(usual.high)}`
              : ""
          }.`)

    return (
      <div
        data-slot="sleep-night"
        data-form="length"
        data-fill={fill}
        className={cn(
          "flex w-full max-w-[342px] flex-col gap-1.5 font-app text-[13px] leading-[1.3]",
          className
        )}
        {...props}
      >
        <svg
          role="img"
          aria-label={label}
          viewBox={`0 0 ${W} 78`}
          className="w-full overflow-visible"
        >
          {showUsual ? (
            <rect
              x={lx(usual.low)}
              y={2}
              width={lx(usual.high) - lx(usual.low)}
              height={36}
              rx={4}
              className="fill-brand/12 dark:fill-brand/35"
            />
          ) : null}
          {fill === "not-synced" ? (
            <rect
              x={0.5}
              y={10.5}
              width={W - 1}
              height={19}
              rx={9.5}
              className="fill-foreground/8 stroke-subtle"
              strokeDasharray="3 2"
            />
          ) : (
            <rect
              x={0}
              y={10}
              width={W}
              height={20}
              rx={10}
              className="fill-foreground/8"
            />
          )}
          {fill === "filled" ? (
            <rect
              x={0.5}
              y={7.5}
              width={lx(inBed) - 1}
              height={25}
              rx={12.5}
              className="fill-none stroke-subtle"
            />
          ) : null}
          {fill === "part-missing" ? (
            <g>
              <rect
                x={lx(recorded)}
                y={10.5}
                width={lx(missing.duration)}
                height={19}
                rx={9.5}
                className="fill-background"
              />
              <rect
                x={lx(recorded)}
                y={10.5}
                width={lx(missing.duration)}
                height={19}
                rx={9.5}
                className="fill-foreground/8 stroke-subtle"
                strokeDasharray="3 2"
              />
            </g>
          ) : null}
          {fill !== "not-synced" ? (
            <rect
              x={0}
              y={10}
              width={lx(recorded)}
              height={20}
              rx={10}
              className="fill-foreground"
            />
          ) : null}
          {showUsual ? (
            <rect
              x={lx(tick) - 1}
              y={0}
              width={2}
              height={6}
              className="fill-subtle"
            />
          ) : null}
          <text x={0} y={72.5} className={text}>
            0h
          </text>
          <text x={W / 2} y={72.5} textAnchor="middle" className={text}>
            5h
          </text>
          <text x={W - 2} y={72.5} textAnchor="end" className={text}>
            10h
          </text>
        </svg>
        <p className="text-subtle">{state}</p>
      </div>
    )
  }

  // Stages lanes.
  const drawn =
    fill === "part-missing" ? clipSegments(segments, missing) : segments
  const scale = 212 / inBed
  const sx = (minutes: number) => 70 + minutes * scale
  const totals = Object.fromEntries(
    STAGES.map(({ key }) => [
      key,
      drawn
        .filter((s) => s.stage === key)
        .reduce((sum, s) => sum + s.duration, 0),
    ])
  ) as Record<SleepStage, number>
  const showData = fill !== "not-synced"
  const state =
    caption ??
    {
      filled: null,
      "part-missing": "Part of the night is missing.",
      "no-usual": "No usual yet.",
      "not-synced": `Not synced. Your ${device} last synced ${lastSynced}.`,
      "length-only": null,
    }[fill]
  const label =
    ariaLabel ??
    (showData
      ? `Sleep stages, ${bedtime} to ${wakeTime}: ${STAGES.map(({ key, label: name }) => `${name} ${formatMinutes(totals[key])}`).join(", ")} (estimate).`
      : `Sleep stages not synced. Last synced ${lastSynced}.`)

  return (
    <div
      data-slot="sleep-night"
      data-form="stages"
      data-fill={fill}
      className={cn(
        "flex w-full max-w-[342px] flex-col gap-1.5 font-app text-[13px] leading-[1.3]",
        className
      )}
      {...props}
    >
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${W} 140`}
        className="w-full overflow-visible"
      >
        {STAGES.map(({ key, label: name }, row) => {
          const top = 8 + row * 28
          return (
            <g key={key}>
              <text x={0} y={top + 14} className={text}>
                {name}
              </text>
              <rect
                x={70}
                y={top}
                width={212}
                height={18}
                rx={4}
                className="fill-foreground/14"
              />
              {showData
                ? drawn
                    .filter((segment) => segment.stage === key)
                    .map((segment) => (
                      <rect
                        key={segment.start}
                        x={sx(segment.start)}
                        y={top}
                        width={Math.max(1, segment.duration * scale)}
                        height={18}
                        rx={2.3}
                        className="fill-foreground"
                      />
                    ))
                : null}
              {fill === "part-missing" ? (
                <rect
                  x={sx(missing.start)}
                  y={top + 0.5}
                  width={missing.duration * scale}
                  height={17}
                  rx={3.5}
                  className="fill-foreground/8 stroke-subtle"
                  strokeDasharray="3 2"
                />
              ) : null}
              {showData ? (
                <text x={W} y={top + 13} textAnchor="end" className={text}>
                  {formatMinutes(totals[key])}
                </text>
              ) : null}
            </g>
          )
        })}
        <text x={70} y={132.5} className={text}>
          {bedtime}
        </text>
        <text x={282} y={132.5} textAnchor="end" className={text}>
          {wakeTime}
        </text>
      </svg>
      {state || showData ? (
        <div className="flex items-start justify-between gap-4 text-subtle">
          <p>{state}</p>
          {showData ? <p className="shrink-0">Estimate</p> : null}
        </div>
      ) : null}
    </div>
  )
}

export {
  SleepNight,
  formatMinutes,
  type SleepNightFill,
  type SleepNightForm,
  type SleepNightProps,
  type SleepSegment,
  type SleepStage,
}
