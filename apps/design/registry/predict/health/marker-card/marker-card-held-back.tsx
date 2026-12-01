"use client"

import { MarkerCard } from "@workspace/ui/predict/health/marker-card"

export function MarkerCardHeldBack() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <MarkerCard state="waiting-on-unit" />
      <MarkerCard state="not-read" />
    </div>
  )
}
