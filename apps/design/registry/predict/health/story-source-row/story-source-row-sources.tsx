"use client"

import { StorySourceRow } from "@workspace/ui/predict/health/story-source-row"

export function StorySourceRowSources() {
  return (
    <div className="flex w-full max-w-[342px] flex-col">
      <StorySourceRow kind="source-used" device="Apple Watch" />
      <StorySourceRow kind="source-used-other" device="Apple Watch" otherDevice="Garmin" />
      <StorySourceRow kind="source-not-synced" device="Apple Watch" since="Wed 4 Nov" />
      <StorySourceRow kind="source-disconnected" app="Apple Health" />
    </div>
  )
}
