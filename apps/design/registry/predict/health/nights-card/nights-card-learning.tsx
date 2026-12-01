"use client"

import { NightsCard } from "@workspace/ui/predict/health/nights-card"

export function NightsCardLearning() {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <NightsCard state="night-1" />
      <NightsCard state="still-learning" />
      <NightsCard state="usual-so-far" />
    </div>
  )
}
