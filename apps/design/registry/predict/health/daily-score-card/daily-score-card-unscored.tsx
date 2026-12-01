"use client"

import { DailyScoreCard } from "@workspace/ui/predict/health/daily-score-card"

export function DailyScoreCardUnscored() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <DailyScoreCard state="not-enough-nights" />
      <DailyScoreCard state="off-under-18" />
    </div>
  )
}
