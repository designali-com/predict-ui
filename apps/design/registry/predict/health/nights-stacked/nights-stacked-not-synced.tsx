"use client"

import { NightsStacked } from "@workspace/ui/predict/health/nights-stacked"

export function NightsStackedNotSynced() {
  return (
    <div className="w-full max-w-[342px]">
      <NightsStacked range={7} fill="not-synced" />
    </div>
  )
}
