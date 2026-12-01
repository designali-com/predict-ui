"use client"

import { MarkerRangeChart } from "@workspace/ui/predict/health/marker-range-chart"

export function MarkerRangeChartDates() {
  return (
    <div className="flex w-full max-w-[342px] flex-col gap-6">
      <MarkerRangeChart severity="normal" value={3.4} earlier={[{ value: 2.6, otherLab: true }]} />
      <MarkerRangeChart
        severity="mild"
        value={4.62}
        earlier={[
          { value: 2.6, otherLab: true },
          { value: 3.1 },
        ]}
      />
    </div>
  )
}
