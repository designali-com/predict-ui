"use client"

import { CompactStateCard } from "@workspace/ui/predict/health/compact-state-card"

export function CompactStateCardDemo() {
  return <CompactStateCard layout="row" state="stale" since="Wed 4 Nov" />
}
