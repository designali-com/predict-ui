"use client"

import { TodayWideCard } from "@workspace/ui/predict/health/today-wide-card"

export function TodayWideCardMissing() {
  return (
    <div className="flex w-full max-w-[382px] flex-col gap-4">
      <TodayWideCard content="partial" />
      <TodayWideCard content="not-synced" />
      <TodayWideCard content="not-worn" />
    </div>
  )
}
