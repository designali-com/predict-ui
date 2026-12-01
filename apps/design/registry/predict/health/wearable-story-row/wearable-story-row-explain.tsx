"use client"

import { WearableStoryRow } from "@workspace/ui/predict/health/wearable-story-row"

export function WearableStoryRowExplain() {
  return (
    <div className="flex w-full max-w-[382px] flex-col gap-3">
      <WearableStoryRow kind="explain-closed" />
      <WearableStoryRow kind="explain-open" />
    </div>
  )
}
