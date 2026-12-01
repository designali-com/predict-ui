"use client"

import { TodayWideCard } from "@workspace/ui/predict/health/today-wide-card"

export function TodayWideCardScore() {
  return (
    <div className="flex w-full max-w-[382px] flex-col gap-4">
      <TodayWideCard content="daily-score" score={80} />
      <TodayWideCard content="early-score" score={60} nightsSoFar={10} />
    </div>
  )
}
