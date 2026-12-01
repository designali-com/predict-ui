"use client"

import { WearableStoryRow } from "@workspace/ui/predict/health/wearable-story-row"

export function WearableStoryRowDailyScore() {
  return (
    <div className="flex w-full max-w-[382px] flex-col gap-3">
      <WearableStoryRow kind="daily-score-inside" scoreIndex={1} />
      <WearableStoryRow kind="daily-score-outside" scoreIndex={4} />
    </div>
  )
}
