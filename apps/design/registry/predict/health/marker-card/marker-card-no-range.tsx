"use client"

import { MarkerCard } from "@workspace/ui/predict/health/marker-card"

export function MarkerCardNoRange() {
  return <MarkerCard state="no-lab-range" severity="none" value={4.62} />
}
