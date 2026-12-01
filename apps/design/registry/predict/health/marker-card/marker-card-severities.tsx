"use client"

import { MarkerCard } from "@workspace/ui/predict/health/marker-card"

export function MarkerCardSeverities() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <MarkerCard state="filled" severity="mild" />
      <MarkerCard state="filled" severity="extreme" />
    </div>
  )
}
