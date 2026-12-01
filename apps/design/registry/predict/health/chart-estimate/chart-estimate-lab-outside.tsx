"use client"

import { ChartEstimate } from "@workspace/ui/predict/health/chart-estimate"

export function ChartEstimateLabOutside() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartEstimate range={30} fill="with-lab-test" />
    </div>
  )
}
