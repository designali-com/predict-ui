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

// "Card/Score/Blood": a score from a blood report, built from the eight parts of
// AHA Life's Essential 8, in that order. The method and "Not a diagnosis" stay
// on the face of the card.

type BloodScoreState = "scored" | "some-parts-missing" | "waiting-for-a-report" | "not-shown-under-18" | "loading"

type BloodScorePart = {
  label: string
  /** 0 to 100. `null` while the part is not scored yet. */
  value: number | null
}

type BloodScoreCardProps = Omit<React.ComponentProps<typeof ScoreCardShell>, "children" | "title"> & {
  state?: BloodScoreState
  title?: React.ReactNode
  /** The report date. */
  date?: React.ReactNode
  /** 0 to 100 on `scored`. */
  score?: number
  /** In LE8 order: Diet, Activity, Nicotine, Sleep, Weight (BMI), Cholesterol, Glucose, Blood pressure. */
  parts?: BloodScorePart[]
  /** The sentence under the value. Each state has its own default. */
  summary?: React.ReactNode
  note?: React.ReactNode
  actionLabel?: React.ReactNode
  actionVariant?: HealthButtonStyle
  onAction?: () => void
}

const scoredParts: BloodScorePart[] = [
  { label: "Diet", value: 63 },
  { label: "Activity", value: 72 },
  { label: "Nicotine", value: 90 },
  { label: "Sleep", value: 41 },
  { label: "Weight (BMI)", value: 59 },
  { label: "Cholesterol", value: 54 },
  { label: "Glucose", value: 68 },
  { label: "Blood pressure", value: 36 },
]

const missingParts: BloodScorePart[] = scoredParts.map((p) =>
  p.label === "Glucose" || p.label === "Blood pressure" ? { ...p, value: null } : p
)

type BloodScorePartsProps = Omit<React.ComponentProps<"div">, "children"> & {
  parts: BloodScorePart[]
}

/** "Card/Metric/Chart": one 6px bar per part, label on the left. */
function BloodScoreParts({ parts, className, ...props }: BloodScorePartsProps) {
  const label = parts
    .map((p) => (p.value == null ? `${p.label} not scored yet` : `${p.label} ${Math.round(p.value)} of 100`))
    .join(", ")
  return (
    <div role="img" aria-label={label} data-slot="blood-score-parts" className={cn("flex w-full flex-col gap-2", className)} {...props}>
      {parts.map((p) => (
        <div key={p.label} aria-hidden className="flex w-full items-center gap-2.5">
          <span className="w-[110px] shrink-0 text-[13px] leading-[1.3] text-subtle">{p.label}</span>
          {p.value == null ? (
            <span className="flex-1 text-[13px] leading-[1.3] text-subtle">Not scored yet</span>
          ) : (
            <span className="relative h-1.5 min-w-0 flex-1 rounded-[5px] bg-foreground/14 dark:bg-white/14">
              <span
                className="absolute inset-y-0 left-0 rounded-[5px] bg-foreground opacity-60"
                style={{ width: `${Math.min(100, Math.max(0, p.value))}%` }}
              />
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

function BloodScoreCard({
  state = "scored",
  title = "Blood score",
  date = "12 Nov",
  score = 68,
  parts,
  summary,
  note = "Method: AHA Life’s Essential 8. Not a diagnosis.",
  actionLabel,
  actionVariant = "glass",
  onAction,
  ...props
}: BloodScoreCardProps) {
  if (state === "loading") {
    return (
      <ScoreCardShell aria-busy data-state={state} {...props}>
        <ScoreCardHeader title={title} date={date} />
        <span className="sr-only">Loading your blood score</span>
        <ScoreCardSkeleton className="h-10 w-24 rounded-lg" />
        <div className="flex w-full flex-col gap-2">
          <ScoreCardSkeleton className="h-3 w-full" />
          <ScoreCardSkeleton className="h-3 w-[200px] max-w-full" />
        </div>
        <ScoreCardSkeleton className="h-[192px] w-full rounded-[14px]" />
        <ScoreCardNote>{note}</ScoreCardNote>
        <ScoreCardSkeleton className="h-[52px] w-full" />
      </ScoreCardShell>
    )
  }

  if (state === "not-shown-under-18") {
    return (
      <ScoreCardShell data-state={state} {...props}>
        <ScoreCardHeader title={title} />
        <ScoreCardText>{summary ?? "Blood score is shown from age 20."}</ScoreCardText>
      </ScoreCardShell>
    )
  }

  if (state === "waiting-for-a-report") {
    return (
      <ScoreCardShell data-state={state} {...props}>
        <ScoreCardHeader title={title} />
        <ScoreCardText>{summary ?? "Your blood score appears after your first report."}</ScoreCardText>
        {note ? <ScoreCardNote>{note}</ScoreCardNote> : null}
        <HealthButton variant={actionVariant} className="w-full" onClick={onAction}>
          {actionLabel ?? "Upload a report"}
        </HealthButton>
      </ScoreCardShell>
    )
  }

  const rows = parts ?? (state === "some-parts-missing" ? missingParts : scoredParts)
  const scored = rows.filter((p) => p.value != null)
  const missing = rows.filter((p) => p.value == null)
  const lowest = [...scored].sort((a, b) => (a.value ?? 0) - (b.value ?? 0)).slice(0, 2)
  const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)
  const copy =
    summary ??
    (state === "scored"
      ? `From ${rows.length} parts on your ${date} report. ${lowest.map((p, i) => (i === 0 ? p.label : lower(p.label))).join(" and ")} scored lowest.`
      : `Add ${missing.map((p) => lower(p.label)).join(" and ")} to finish.`)

  return (
    <ScoreCardShell data-state={state} {...props}>
      <ScoreCardHeader title={title} date={date} />
      <p className="flex w-full items-baseline gap-1.5 whitespace-nowrap">
        <span className="text-[40px] leading-none font-medium tracking-[-0.03em] tabular-nums">
          {state === "scored" ? score : scored.length}
        </span>
        <span className="text-[13px] leading-[1.3] text-subtle">
          {state === "scored" ? "of 100" : `of ${rows.length} parts`}
        </span>
      </p>
      <ScoreCardText>{copy}</ScoreCardText>
      <BloodScoreParts parts={rows} />
      {note ? <ScoreCardNote>{note}</ScoreCardNote> : null}
      <HealthButton variant={actionVariant} className="w-full" onClick={onAction}>
        {actionLabel ?? "What each part means"}
      </HealthButton>
    </ScoreCardShell>
  )
}

export {
  BloodScoreCard,
  BloodScoreParts,
  type BloodScoreCardProps,
  type BloodScoreState,
  type BloodScorePart,
  type BloodScorePartsProps,
}
