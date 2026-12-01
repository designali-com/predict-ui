"use client"

import { CompactStateCard, type CompactState } from "@workspace/ui/predict/health/compact-state-card"

const states: CompactState[] = ["loading", "no-data", "stale", "disconnected", "error", "devices-disagree", "partial"]

export function CompactStateCardTiles() {
  return (
    <div className="grid w-full max-w-[372px] grid-cols-2 gap-3">
      {states.map((state) => (
        <CompactStateCard key={state} layout="tile" state={state} />
      ))}
    </div>
  )
}
