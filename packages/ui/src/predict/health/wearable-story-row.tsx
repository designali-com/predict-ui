"use client"

import * as React from "react"

import { DailyScoreGlyph, MetricExplain, MetricStoryRow } from "@workspace/ui/predict/app/metric-charts"
import { cn } from "@workspace/ui/lib/utils"

// "Row / Story and source" (Wearable metrics): the lavender pill rows under a
// metric's chart, 382 wide. Where the data came from, what it feeds (the Daily
// score, a plan, a doctor's visit), and "What this measures", which opens in
// place. Built on the app kit's MetricStoryRow and MetricExplain.

type WearableStoryKind =
  | "source"
  | "daily-score-inside"
  | "daily-score-outside"
  | "plan"
  | "doctor"
  | "explain-closed"
  | "explain-open"

type WearableStoryRowProps = {
  kind?: WearableStoryKind
  title?: React.ReactNode
  /** The line under the title, or the explanation on the explain kinds. */
  description?: React.ReactNode
  /** Which of the five is this measure, on the Daily score kinds (0 to 4). */
  scoreIndex?: number
  /** Opens what the row leads to. Not used on the explain kinds. */
  onClick?: () => void
  /** Open state on the explain kinds. Leave unset to let the row keep its own. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}

const copy: Record<WearableStoryKind, { title: string; description: string }> = {
  source: { title: "Apple Watch", description: "21 of the last 28 nights. See how sure we are." },
  "daily-score-inside": { title: "One of the five in your Daily score", description: "Inside your usual range so far." },
  "daily-score-outside": { title: "The one outside in your Daily score", description: "4 of 5 in your usual range." },
  plan: { title: "Magnesium trial, day 12 of 28", description: "You started it. Sleep is its main result." },
  doctor: { title: "Ask Dr. Mehta", description: "Thu 3 Dec, 10:30 am, video. Bring these readings." },
  "explain-closed": {
    title: "What this measures",
    description:
      "The heart rate your watch records when you are still and calm. It moves with sleep, heat, illness, alcohol and training. A watch cannot say which.",
  },
  "explain-open": {
    title: "What this measures",
    description:
      "The heart rate your watch records when you are still and calm. It moves with sleep, heat, illness, alcohol and training. A watch cannot say which.",
  },
}

function WearableStoryRow({
  kind = "source",
  title,
  description,
  scoreIndex = 1,
  onClick,
  open,
  onOpenChange,
  className,
}: WearableStoryRowProps) {
  const c = copy[kind]
  const shownTitle = title ?? c.title
  const shownDescription = description ?? c.description

  if (kind === "explain-closed" || kind === "explain-open") {
    return (
      <MetricExplain
        data-kind={kind}
        title={shownTitle}
        defaultOpen={kind === "explain-open"}
        open={open}
        onOpenChange={onOpenChange ? (next: boolean) => onOpenChange(next) : undefined}
        className={cn("max-w-[382px] font-app", className)}
      >
        {shownDescription}
      </MetricExplain>
    )
  }

  const outside = kind === "daily-score-outside"
  const leading =
    kind === "daily-score-inside" || outside ? (
      <DailyScoreGlyph current={scoreIndex} outside={outside ? [scoreIndex] : []} />
    ) : null

  return (
    <MetricStoryRow
      data-kind={kind}
      leading={leading}
      // A source names a device, not a story: its title is ink, not violet.
      title={kind === "source" ? <span className="text-foreground">{shownTitle}</span> : shownTitle}
      description={shownDescription}
      onClick={onClick}
      className={cn("max-w-[382px] font-app", className)}
    />
  )
}

export { WearableStoryRow, type WearableStoryKind, type WearableStoryRowProps }
