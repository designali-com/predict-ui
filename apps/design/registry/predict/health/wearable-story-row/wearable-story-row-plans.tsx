"use client"

import { WearableStoryRow } from "@workspace/ui/predict/health/wearable-story-row"

export function WearableStoryRowPlans() {
  return (
    <div className="flex w-full max-w-[382px] flex-col gap-3">
      <WearableStoryRow kind="plan" />
      <WearableStoryRow kind="doctor" />
    </div>
  )
}
