"use client"

import { MarkerRangeChart } from "@workspace/ui/predict/health/marker-range-chart"

export function MarkerRangeChartDemo() {
  return (
    <div className="w-full max-w-[342px]">
      <MarkerRangeChart severity="normal" value={3.4} low={2.0} high={4.1} lab="City Lab" date="12 Nov" />
    </div>
  )
}
