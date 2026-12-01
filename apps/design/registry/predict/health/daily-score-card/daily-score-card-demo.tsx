"use client"

import { DailyScoreCard } from "@workspace/ui/predict/health/daily-score-card"

export function DailyScoreCardDemo() {
  return <DailyScoreCard state="scored" score={80} />
}
