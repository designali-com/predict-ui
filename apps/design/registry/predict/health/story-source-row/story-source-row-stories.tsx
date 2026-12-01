"use client"

import { StorySourceRow } from "@workspace/ui/predict/health/story-source-row"

export function StorySourceRowStories() {
  return (
    <div className="flex w-full max-w-[342px] flex-col">
      <StorySourceRow kind="daily-score" />
      <StorySourceRow kind="plan" />
      <StorySourceRow kind="doctor" />
      <StorySourceRow kind="daily-score" pressed />
    </div>
  )
}
