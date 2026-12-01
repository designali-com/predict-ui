"use client"

import { DailyScoreCard } from "@workspace/ui/predict/health/daily-score-card"

export function DailyScoreCardLearning() {
  return <DailyScoreCard state="learning-no-score" nightsSoFar={6} />
}
