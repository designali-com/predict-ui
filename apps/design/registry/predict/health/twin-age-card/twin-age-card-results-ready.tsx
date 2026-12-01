"use client"

import { TwinAgeCard } from "@workspace/ui/predict/health/twin-age-card"

export function TwinAgeCardResultsReadyDemo() {
  return (
    <div className="w-full max-w-[382px]">
      <TwinAgeCard state="results-ready" />
    </div>
  )
}
