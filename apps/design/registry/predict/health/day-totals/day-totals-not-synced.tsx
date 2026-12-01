"use client"

import { DayTotals } from "@workspace/ui/predict/health/day-totals"

export function DayTotalsNotSynced() {
  return (
    <div className="w-full max-w-[342px]">
      <DayTotals range={7} fill="not-synced" />
    </div>
  )
}
