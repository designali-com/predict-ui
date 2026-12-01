"use client"

import { ChartTwoLanes } from "@workspace/ui/predict/health/chart-two-lanes"

export function ChartTwoLanesSpot() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartTwoLanes form="spot" used="second" />
    </div>
  )
}
