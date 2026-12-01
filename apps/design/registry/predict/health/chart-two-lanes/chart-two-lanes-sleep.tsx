"use client"

import { ChartTwoLanes } from "@workspace/ui/predict/health/chart-two-lanes"

export function ChartTwoLanesSleep() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartTwoLanes form="sleep" used="first" />
    </div>
  )
}
