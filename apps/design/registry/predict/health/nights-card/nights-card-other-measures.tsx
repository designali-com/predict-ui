"use client"

import { NightsCard } from "@workspace/ui/predict/health/nights-card"

export function NightsCardOtherMeasures() {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <NightsCard state="no-usual" />
      <NightsCard state="hrv" />
      <NightsCard state="walking" />
    </div>
  )
}
