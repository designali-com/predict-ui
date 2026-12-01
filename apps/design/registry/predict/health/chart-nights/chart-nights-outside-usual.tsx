"use client"

import { ChartNights } from "@workspace/ui/predict/health/chart-nights"

export function ChartNightsOutsideUsual() {
  return (
    <div className="flex flex-col gap-6">
      <ChartNights range={30} fill="outside-usual" />
      <ChartNights range={7} fill="outside-usual-three-nights" />
    </div>
  )
}
