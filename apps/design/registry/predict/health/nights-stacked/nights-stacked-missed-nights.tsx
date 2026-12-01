"use client"

import { NightsStacked } from "@workspace/ui/predict/health/nights-stacked"

export function NightsStackedMissedNights() {
  return (
    <div className="w-full max-w-[342px]">
      <NightsStacked range={30} fill="missed-nights" />
    </div>
  )
}
