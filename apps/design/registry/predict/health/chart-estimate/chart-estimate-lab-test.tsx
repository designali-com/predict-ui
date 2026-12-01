"use client"

import { ChartEstimate } from "@workspace/ui/predict/health/chart-estimate"

export function ChartEstimateLabTest() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartEstimate range={90} fill="with-lab-test" />
    </div>
  )
}
