"use client"

import { ChartMarks } from "@workspace/ui/predict/health/chart-marks"

export function ChartMarksProgress() {
  return (
    <div className="flex flex-col gap-2">
      <ChartMarks nightsSoFar={1} />
      <ChartMarks nightsSoFar={10} />
      <ChartMarks nightsSoFar={14} />
    </div>
  )
}
