"use client"

import { DailyScoreCard } from "@workspace/ui/predict/health/daily-score-card"

export function DailyScoreCardStale() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <DailyScoreCard state="stale" device="Apple Watch" lastScoreDate="Sat 21 Nov" />
      <DailyScoreCard state="recalculating" lastScoreDate="Sat 21 Nov" />
    </div>
  )
}
