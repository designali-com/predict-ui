"use client"

import { DailyScoreCard } from "@workspace/ui/predict/health/daily-score-card"

export function DailyScoreCardEarly() {
  return <DailyScoreCard state="early-score" score={60} earlyNights={10} />
}
