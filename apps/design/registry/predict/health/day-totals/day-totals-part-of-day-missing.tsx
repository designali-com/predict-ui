"use client"

import { DayTotals } from "@workspace/ui/predict/health/day-totals"

export function DayTotalsPartOfDayMissing() {
  return (
    <div className="w-full max-w-[342px]">
      <DayTotals range={30} fill="part-of-day-missing" />
    </div>
  )
}
