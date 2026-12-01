"use client"

import { ChartMarks } from "@workspace/ui/predict/health/chart-marks"

export function ChartMarksMissedNight() {
  return (
    <div className="flex flex-col gap-2">
      <ChartMarks nightsSoFar={5} missedNight />
      <ChartMarks nightsSoFar={13} missedNight />
    </div>
  )
}
