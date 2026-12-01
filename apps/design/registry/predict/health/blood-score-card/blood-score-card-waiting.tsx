"use client"

import { BloodScoreCard } from "@workspace/ui/predict/health/blood-score-card"

export function BloodScoreCardWaiting() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <BloodScoreCard state="waiting-for-a-report" />
      <BloodScoreCard state="not-shown-under-18" />
    </div>
  )
}
