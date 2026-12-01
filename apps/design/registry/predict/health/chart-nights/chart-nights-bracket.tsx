"use client"

import { ChartNights } from "@workspace/ui/predict/health/chart-nights"

export function ChartNightsBracket() {
  return (
    <div className="flex flex-col gap-6">
      <ChartNights range={7} fill="bracket" />
      <ChartNights range={30} fill="broken-band" />
    </div>
  )
}
