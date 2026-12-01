"use client"

import { MarkerCard } from "@workspace/ui/predict/health/marker-card"

export function MarkerCardDemo() {
  return <MarkerCard state="filled" severity="normal" value={3.4} />
}
