"use client"

import { NightsCard } from "@workspace/ui/predict/health/nights-card"

export function NightsCardAboveUsual() {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <NightsCard state="above-usual" />
      <NightsCard state="above-three-nights" />
    </div>
  )
}
