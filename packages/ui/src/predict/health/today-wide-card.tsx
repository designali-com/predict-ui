"use client"

import * as React from "react"

import { GlassCard } from "@workspace/ui/components/liquid-glass/glass-card"
import { ChartFiveMarks, type ChartFiveMarksPart } from "@workspace/ui/predict/health/chart-five-marks"
import { ChartMarks } from "@workspace/ui/predict/health/chart-marks"
import { HealthButton } from "@workspace/ui/predict/health/health-button"
import { cn } from "@workspace/ui/lib/utils"

// "Card/Today/Wide": the full-width card at the top of Today, 382 wide on G2
// glass. Last night (five marks, learning, partial, not worn, not synced) or the
// Daily score (settled or early). One action at the bottom, except Not worn,
// which has nothing to open.

type TodayWideContent =
  /** Last night: the five measures against your usual. */
  | "five-marks"
  /** Last night while the usual is still being learned: the nights row. */
  | "learning"
  /** Last night with one measure not worn. */
  | "partial"
  /** No readings last night. No chart, no button. */
  | "not-worn"
  /** The Daily score, settled, with its five marks. */
  | "daily-score"
  /** The Daily score while it is still early: the nights row. */
  | "early-score"
  /** The watch has not synced, so sleep is not in yet. */
  | "not-synced"

type TodayWidePart = {
  label: string
  /** `pending`: the reading is not in yet (draws an empty capsule). */
  state: ChartFiveMarksPart["state"] | "pending"
  /** The word under the label. Defaults by state ("Above", "Not in yet"). */
  status?: string
}

type TodayWideCardProps = Omit<React.ComponentProps<"div">, "title" | "content"> & {
  content?: TodayWideContent
  title?: React.ReactNode
  date?: React.ReactNode
  /** The first line ("4 of 5 inside your usual"). */
  summary?: React.ReactNode
  /** A second, quieter line ("Temperature above your usual."). */
  note?: React.ReactNode
  /** The score, on `daily-score` and `early-score`. */
  score?: number
  /** Words beside the score. */
  scoreCaption?: React.ReactNode
  /** The five parts, on the five-marks contents. */
  parts?: TodayWidePart[]
  /** Nights so far, on `learning` and `early-score`. */
  nightsSoFar?: number
  nightsNeeded?: number
  actionLabel?: React.ReactNode
  onAction?: () => void
  /** Makes each of the five parts a button that opens that measure. */
  onPartSelect?: (part: TodayWidePart, index: number) => void
}

const parts = (out: Record<number, TodayWidePart["state"]>, statuses: Record<number, string> = {}): TodayWidePart[] =>
  ["Resting HR", "HRV", "Breathing", "Temp", "Sleep"].map((label, i) => ({
    label,
    state: out[i] ?? "inside",
    status: statuses[i],
  }))

type ContentDefaults = {
  title: string
  summary?: string
  note?: string
  score?: number
  scoreCaption?: string
  parts?: TodayWidePart[]
  nights?: number
  action?: string
}

const contents: Record<TodayWideContent, ContentDefaults> = {
  "five-marks": {
    title: "Last night",
    summary: "4 of 5 inside your usual",
    note: "Temperature above your usual.",
    parts: parts({ 3: "above" }),
    action: "Open last night",
  },
  learning: {
    title: "Last night",
    summary: "5 of 14 nights. 9 more before your usual range.",
    nights: 5,
    action: "Open last night",
  },
  partial: {
    title: "Last night",
    summary: "3 of 4 worn measures inside your usual",
    parts: parts({ 3: "above", 4: "not-worn" }),
    action: "Open last night",
  },
  "not-worn": {
    title: "Last night",
    summary: "No readings from last night. Wear your watch tonight to see the next one.",
  },
  "daily-score": {
    title: "Daily score",
    score: 80,
    scoreCaption: "of 100, your own scale",
    parts: parts({ 3: "above" }),
    action: "What moved my score",
  },
  "early-score": {
    title: "Early score",
    score: 60,
    scoreCaption: "early, from 10 nights. Settles at 14.",
    nights: 10,
    action: "What moved my score",
  },
  "not-synced": {
    title: "Last night",
    summary: "Your watch hasn’t synced since 06:10, so last night’s sleep isn’t here yet.",
    parts: parts({ 3: "above", 4: "pending" }),
    action: "Sync now",
  },
}

const statusFor: Record<TodayWidePart["state"], string | null> = {
  inside: null,
  above: "Above",
  below: "Below",
  "not-worn": "Not worn",
  "no-sensor": "No sensor",
  pending: "Not in yet",
}

const capsule = "absolute h-6 w-14 rounded-xl border border-subtle bg-brand/12 dark:bg-brand/35"
const dot = "absolute size-3 rounded-full bg-foreground"

/** Five marks with a part that is not in yet. Same geometry as Chart/Five marks. */
function PendingFiveMarks({ parts, label }: { parts: TodayWidePart[]; label: string }) {
  return (
    <div role="img" aria-label={label} className="relative h-[108px] w-[342px] max-w-full shrink-0 font-app">
      {parts.map((part, i) => {
        const status = part.status ?? statusFor[part.state]
        return (
          <div key={`${part.label}-${i}`} data-state={part.state} className="absolute top-0 h-[108px] w-[62px]" style={{ left: i * 70 }}>
            {part.state !== "no-sensor" ? <span aria-hidden className={cn(capsule, "top-5 left-[3px]")} /> : null}
            {part.state === "inside" ? <span aria-hidden className={cn(dot, "top-[26px] left-[25px]")} /> : null}
            {part.state === "above" ? <span aria-hidden className={cn(dot, "top-0 left-[25px]")} /> : null}
            {part.state === "below" ? <span aria-hidden className={cn(dot, "top-[52px] left-[25px]")} /> : null}
            <span aria-hidden className="absolute inset-x-0 top-[72px] text-center text-[13px] leading-[1.3] text-subtle">
              {part.label}
              {status ? <span className="block font-medium">{status}</span> : null}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function pendingLabel(parts: TodayWidePart[]) {
  const measured = parts.filter((p) => ["inside", "above", "below"].includes(p.state))
  const inside = measured.filter((p) => p.state === "inside").length
  const words = parts
    .filter((p) => p.state !== "inside")
    .map((p) => `${p.label} ${(p.status ?? statusFor[p.state] ?? "").toLowerCase()}`)
  return `${inside} of ${measured.length} inside your usual. ${words.join(". ")}.`
}

function TodayWideCard({
  content = "five-marks",
  title,
  date = "Sun 22 Nov",
  summary,
  note,
  score,
  scoreCaption,
  parts: partsProp,
  nightsSoFar,
  nightsNeeded = 14,
  actionLabel,
  onAction,
  onPartSelect,
  className,
  ...props
}: TodayWideCardProps) {
  const d = contents[content]
  const shownParts = partsProp ?? d.parts
  const shownSummary = summary ?? d.summary
  const shownNote = note ?? d.note
  const shownScore = score ?? d.score
  const shownAction = actionLabel ?? d.action
  const nights = nightsSoFar ?? d.nights
  const hasPending = shownParts?.some((p) => p.state === "pending" || p.status !== undefined)

  let chart: React.ReactNode = null
  if (nights !== undefined) {
    chart = <ChartMarks nightsSoFar={nights} nightsNeeded={nightsNeeded} className="max-w-full" />
  } else if (shownParts) {
    chart = hasPending ? (
      <PendingFiveMarks parts={shownParts} label={pendingLabel(shownParts)} />
    ) : (
      <ChartFiveMarks
        parts={shownParts as ChartFiveMarksPart[]}
        onPartSelect={onPartSelect ? (part, i) => onPartSelect(part, i) : undefined}
        className="max-w-full"
      />
    )
  }

  return (
    <GlassCard
      material="tinted"
      data-slot="today-wide-card"
      data-content={content}
      className={cn(
        "relative isolate flex w-full max-w-[382px] flex-col items-start gap-3 rounded-[20px] border border-white/90 bg-lavender p-5 font-app text-foreground shadow-[0_10px_34px_-8px_rgb(11_6_17/0.18),inset_0_1px_0_rgb(255_255_255/0.55),inset_0_-1px_0_rgb(255_255_255/0.05)] dark:border-white/10 dark:shadow-[0_10px_34px_-8px_rgb(0_0_0/0.5)]",
        className
      )}
      {...props}
    >
      <div className="flex w-full items-start gap-2">
        <h3 className="min-w-0 flex-1 text-[17px] leading-[1.25] font-medium tracking-[-0.005em] break-words">
          {title ?? d.title}
        </h3>
        <p className="shrink-0 text-[13px] leading-[1.3] whitespace-nowrap text-subtle">{date}</p>
      </div>
      {shownScore !== undefined ? (
        <p className="flex w-full flex-wrap items-baseline gap-x-1.5">
          <span className="text-[56px] leading-none font-medium tracking-[-0.035em] tabular-nums">{shownScore}</span>
          <span className="text-[13px] leading-[1.3] text-subtle">{scoreCaption ?? d.scoreCaption}</span>
        </p>
      ) : null}
      {shownSummary ? <p className="w-full text-[15px] leading-[1.35]">{shownSummary}</p> : null}
      {shownNote ? <p className="w-full text-[15px] leading-[1.35] text-subtle">{shownNote}</p> : null}
      {chart}
      {shownAction ? (
        <HealthButton variant="glass" onClick={onAction} className="w-full">
          {shownAction}
        </HealthButton>
      ) : null}
    </GlassCard>
  )
}

export { TodayWideCard, type TodayWideCardProps, type TodayWideContent, type TodayWidePart }
