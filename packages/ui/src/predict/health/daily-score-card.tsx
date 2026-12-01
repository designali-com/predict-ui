"use client"

import * as React from "react"

import { HealthButton, type HealthButtonStyle } from "@workspace/ui/predict/health/health-button"
import {
  ScoreCardHeader,
  ScoreCardNote,
  ScoreCardShell,
  ScoreCardSkeleton,
  ScoreCardText,
} from "@workspace/ui/predict/health/score-card-shell"
import { cn } from "@workspace/ui/lib/utils"

// "Card/Score/Daily": the daily wellness score from the watch's nights. A ring
// with the score, a line of copy, five parts against your usual (or the nights
// so far while it learns), the "Not a diagnosis" line and one action.

type DailyScoreState =
  | "scored"
  | "early-score"
  | "learning-no-score"
  | "not-enough-nights"
  | "off-under-18"
  | "stale"
  | "recalculating"
  | "loading"

type ScorePartDirection = "inside" | "above" | "below" | "not-worn"

type DailyScorePart = {
  /** Short label under the column, "Resting HR". */
  label: string
  direction: ScorePartDirection
}

/* ------------------------------------------------------------------------ */
/* Ring                                                                     */
/* ------------------------------------------------------------------------ */

type ScoreRingProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** 0 to 100. Leave out to draw the track only. */
  value?: number
  /** Big number in the ring. Defaults to `value`. */
  label?: React.ReactNode
  /** Small caption under the number ("of 14"). */
  caption?: React.ReactNode
  /** Draw in the secondary colour: an old or pending score. */
  dim?: boolean
  size?: number
}

/** "Card/Score/Ring": an 88px ring that fills clockwise from the top. */
function ScoreRing({ value, label, caption, dim = false, size = 88, className, ...props }: ScoreRingProps) {
  const stroke = 5
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = value == null ? 0 : Math.min(100, Math.max(0, value)) / 100
  const shown = label ?? value
  return (
    <div
      data-slot="score-ring"
      className={cn("relative flex shrink-0 flex-col items-center justify-center", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg aria-hidden width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} className="fill-none stroke-foreground/10 dark:stroke-white/14" strokeWidth={stroke} />
        {pct > 0 ? (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            className={cn("fill-none", dim ? "stroke-subtle" : "stroke-foreground")}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${c * pct} ${c}`}
          />
        ) : null}
      </svg>
      {shown != null ? (
        <span
          className={cn(
            "relative text-[28px] leading-[1.05] font-medium tracking-[-0.02em] tabular-nums",
            dim ? "text-subtle" : "text-foreground"
          )}
        >
          {shown}
        </span>
      ) : null}
      {caption ? <span className="relative mt-0.5 text-[13px] leading-[1.3] text-subtle">{caption}</span> : null}
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Five marks                                                               */
/* ------------------------------------------------------------------------ */

type ScoreFiveMarksProps = Omit<React.ComponentProps<"div">, "children"> & {
  parts: DailyScorePart[]
  dim?: boolean
}

const statusWord: Record<ScorePartDirection, string | null> = {
  inside: null,
  above: "Above",
  below: "Below",
  "not-worn": "Not worn",
}

/** "Chart/Five marks": five 62px columns. A 56 × 24 capsule is your usual; the dot is last night. */
function ScoreFiveMarks({ parts, dim = false, className, ...props }: ScoreFiveMarksProps) {
  const worn = parts.filter((p) => p.direction !== "not-worn")
  const inside = worn.filter((p) => p.direction === "inside")
  const out = worn.filter((p) => p.direction !== "inside")
  const label =
    `${inside.length} of ${worn.length} inside your usual: ${inside.map((p) => p.label).join(", ")}.` +
    (out.length ? ` ${out.map((p) => p.label).join(", ")} above or below.` : "")

  return (
    <div
      role="img"
      aria-label={label}
      data-slot="score-five-marks"
      className={cn("grid w-full gap-2", className)}
      style={{ gridTemplateColumns: `repeat(${parts.length}, minmax(0, 1fr))` }}
      {...props}
    >
      {parts.map((part) => {
        const status = statusWord[part.direction]
        const markTop = part.direction === "above" ? 0 : part.direction === "below" ? 52 : 26
        return (
          <div key={part.label} aria-hidden className="relative h-[108px]">
            <div className="absolute inset-x-[3px] top-5 h-6 rounded-xl border border-subtle bg-[rgb(94_61_148/0.12)] dark:bg-white/10" />
            {part.direction !== "not-worn" ? (
              <span
                className={cn("absolute left-1/2 size-3 -translate-x-1/2 rounded-full", dim ? "bg-subtle" : "bg-foreground")}
                style={{ top: markTop }}
              />
            ) : null}
            <p className="absolute inset-x-0 top-[72px] text-center text-[13px] leading-[1.3] text-subtle">
              {part.label}
              {status ? <span className="block font-medium">{status}</span> : null}
            </p>
          </div>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Nights marks                                                             */
/* ------------------------------------------------------------------------ */

type ScoreNightsMarksProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Nights recorded so far, 0 to 14. */
  nightsSoFar: number
  /** Nights needed before the score shows. */
  needed?: number
  /** Number of missed nights; each adds a position. */
  missedNights?: number
}

/** "Chart/Marks": one slot per night until the score appears. */
function ScoreNightsMarks({ nightsSoFar, needed = 14, missedNights = 0, className, ...props }: ScoreNightsMarksProps) {
  const total = needed + missedNights
  const pitch = 318 / (total - 1)
  const recorded = Math.min(nightsSoFar, needed)
  // Missed nights sit right after the recorded ones; tonight follows them.
  const kinds = Array.from({ length: total }, (_, i) => {
    if (i < recorded) return "recorded" as const
    if (i < recorded + missedNights) return "missed" as const
    if (i === recorded + missedNights) return "tonight" as const
    return "empty" as const
  })
  const left = needed - recorded
  return (
    <div
      role="img"
      aria-label={`${recorded} of ${needed} nights. ${left} more before your usual range.`}
      data-slot="score-nights-marks"
      className={cn("w-full", className)}
      {...props}
    >
      <svg aria-hidden viewBox="0 0 342 40" className="block h-auto w-full">
        {kinds.map((kind, i) => {
          const cx = 12 + i * pitch
          if (kind === "recorded") return <circle key={i} cx={cx} cy={20} r={5} className="fill-foreground" />
          if (kind === "missed")
            return <circle key={i} cx={cx} cy={20} r={3.25} className="fill-none stroke-subtle" strokeWidth={1.5} />
          if (kind === "tonight")
            return (
              <g key={i}>
                <circle cx={cx} cy={20} r={9.25} className="fill-none stroke-subtle" strokeWidth={1.5} />
                <circle cx={cx} cy={20} r={4.25} className="fill-none stroke-subtle" strokeWidth={1.5} />
              </g>
            )
          return <circle key={i} cx={cx} cy={20} r={2} className="fill-subtle" />
        })}
      </svg>
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Card                                                                     */
/* ------------------------------------------------------------------------ */

type DailyScoreCardProps = Omit<React.ComponentProps<typeof ScoreCardShell>, "children" | "title"> & {
  state?: DailyScoreState
  /** Defaults to "Daily score", or "Early score" on `early-score`. */
  title?: React.ReactNode
  date?: React.ReactNode
  /** 0 to 100. */
  score?: number
  /** The sentence next to the ring. Each state has its own default. */
  summary?: React.ReactNode
  parts?: DailyScorePart[]
  /** `learning-no-score`: nights so far. */
  nightsSoFar?: number
  nightsNeeded?: number
  missedNights?: number
  /** `early-score`: the nights the early score is from. */
  earlyNights?: number
  /** `stale` and `recalculating`: the date of the last score. */
  lastScoreDate?: string
  /** `stale`: the device that has not synced. */
  device?: string
  note?: React.ReactNode
  actionLabel?: React.ReactNode
  /** Glass by default; `stale` uses primary. Set primary only when this card holds the view's one violet. */
  actionVariant?: HealthButtonStyle
  onAction?: () => void
}

const defaultParts: DailyScorePart[] = [
  { label: "Resting HR", direction: "inside" },
  { label: "HRV", direction: "inside" },
  { label: "Breathing", direction: "inside" },
  { label: "Temp", direction: "above" },
  { label: "Sleep", direction: "inside" },
]

const earlyParts: DailyScorePart[] = [
  { label: "Resting HR", direction: "inside" },
  { label: "HRV", direction: "inside" },
  { label: "Breathing", direction: "inside" },
  { label: "Temp", direction: "above" },
  { label: "Sleep", direction: "below" },
]

function DailyScoreCard({
  state = "scored",
  title,
  date = "Sun 22 Nov",
  score,
  summary,
  parts,
  nightsSoFar = 6,
  nightsNeeded = 14,
  missedNights = 0,
  earlyNights = 10,
  lastScoreDate = "Sat 21 Nov",
  device = "Apple Watch",
  note = "A wellness score from your watch’s nights. Not a diagnosis.",
  actionLabel,
  actionVariant,
  onAction,
  ...props
}: DailyScoreCardProps) {
  const heading = title ?? (state === "early-score" ? "Early score" : "Daily score")
  const marks = parts ?? (state === "early-score" ? earlyParts : defaultParts)
  const value = score ?? (state === "early-score" ? 60 : 80)
  const worn = marks.filter((p) => p.direction !== "not-worn")
  const inside = worn.filter((p) => p.direction === "inside").length

  if (state === "loading") {
    return (
      <ScoreCardShell aria-busy data-state={state} {...props}>
        <ScoreCardHeader title={heading} date={date} />
        <span className="sr-only">Loading your daily score</span>
        <div className="flex w-full items-center gap-4">
          <ScoreRing />
          <div className="flex flex-1 flex-col gap-3">
            <ScoreCardSkeleton className="h-2.5 w-[200px] max-w-full" />
            <ScoreCardSkeleton className="h-2.5 w-[120px]" />
          </div>
        </div>
        <ScoreCardSkeleton className="h-[108px] w-full rounded-[14px]" />
        <ScoreCardNote>{note}</ScoreCardNote>
        <ScoreCardSkeleton className="h-[52px] w-full" />
      </ScoreCardShell>
    )
  }

  if (state === "off-under-18") {
    return (
      <ScoreCardShell data-state={state} {...props}>
        <ScoreCardHeader title={heading} date={date} />
        <ScoreCardText>{summary ?? "Daily score is not shown under 18."}</ScoreCardText>
      </ScoreCardShell>
    )
  }

  const dim = state === "stale" || state === "recalculating"
  const copy =
    summary ??
    {
      scored: `${inside} of ${worn.length} parts inside your usual.`,
      "early-score": `Early: from ${earlyNights} nights. It settles at ${nightsNeeded}.`,
      "learning-no-score": `Your score appears after night ${nightsNeeded}.`,
      "not-enough-nights": "Not enough nights this week to score. Wear your watch tonight.",
      stale: `From ${lastScoreDate}. Your ${device} hasn’t synced since.`,
      recalculating: `${value} on ${lastScoreDate}. Today’s score is being worked out.`,
    }[state]

  const label =
    actionLabel ??
    {
      scored: "What moved my score",
      "early-score": "What moved my score",
      "learning-no-score": "How it is calculated",
      "not-enough-nights": "How it is calculated",
      stale: "Sync now",
      recalculating: null,
    }[state]

  return (
    <ScoreCardShell data-state={state} {...props}>
      <ScoreCardHeader title={heading} date={date} />
      {state === "not-enough-nights" ? (
        <ScoreCardText>{copy}</ScoreCardText>
      ) : (
        <div className="flex w-full items-center gap-4">
          {state === "learning-no-score" ? (
            <ScoreRing label={Math.min(nightsSoFar, nightsNeeded)} caption={`of ${nightsNeeded}`} />
          ) : (
            <ScoreRing value={value} dim={dim} aria-label={`Score ${value} of 100`} role="img" />
          )}
          <ScoreCardText className="flex-1">{copy}</ScoreCardText>
        </div>
      )}
      {state === "learning-no-score" ? (
        <ScoreNightsMarks nightsSoFar={nightsSoFar} needed={nightsNeeded} missedNights={missedNights} />
      ) : state !== "not-enough-nights" ? (
        <ScoreFiveMarks parts={marks} dim={dim} />
      ) : null}
      {note ? <ScoreCardNote>{note}</ScoreCardNote> : null}
      {label ? (
        <HealthButton
          variant={actionVariant ?? (state === "stale" ? "primary" : "glass")}
          className="w-full"
          onClick={onAction}
        >
          {label}
        </HealthButton>
      ) : null}
    </ScoreCardShell>
  )
}

export {
  DailyScoreCard,
  ScoreRing,
  ScoreFiveMarks,
  ScoreNightsMarks,
  type DailyScoreCardProps,
  type DailyScoreState,
  type DailyScorePart,
  type ScorePartDirection,
  type ScoreRingProps,
  type ScoreFiveMarksProps,
  type ScoreNightsMarksProps,
}
