"use client"

import { ChartTwoLanes } from "@workspace/ui/predict/health/chart-two-lanes"

export function ChartTwoLanesSecondLane() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartTwoLanes form="nights" used="second" />
    </div>
  )
}
