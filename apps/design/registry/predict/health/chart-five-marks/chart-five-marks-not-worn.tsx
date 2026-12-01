"use client"

import { ChartFiveMarks } from "@workspace/ui/predict/health/chart-five-marks"

export function ChartFiveMarksNotWorn() {
  return (
    <div className="flex flex-col gap-6">
      <ChartFiveMarks inUsual={2} fill="some-not-worn" />
      <ChartFiveMarks inUsual={4} fill="one-not-on-this-device" />
    </div>
  )
}
