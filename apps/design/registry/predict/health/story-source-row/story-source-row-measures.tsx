"use client"

import { StorySourceRow } from "@workspace/ui/predict/health/story-source-row"

export function StorySourceRowMeasures() {
  return (
    <div className="flex w-full max-w-[342px] flex-col">
      <StorySourceRow kind="measures" />
      <StorySourceRow kind="measures" defaultOpen />
    </div>
  )
}
