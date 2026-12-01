"use client"

import { CompactStateCard, type CompactState } from "@workspace/ui/predict/health/compact-state-card"

const states: CompactState[] = ["loading", "no-data", "stale", "disconnected", "error", "devices-disagree", "partial", "pressed"]

export function CompactStateCardRows() {
  return (
    <div className="flex w-full max-w-[342px] flex-col gap-3">
      {states.map((state) => (
        <CompactStateCard key={state} layout="row" state={state} />
      ))}
    </div>
  )
}
