"use client"

import { MarkerRangeChart, type MarkerSeverity } from "@workspace/ui/predict/health/marker-range-chart"

const results: { severity: MarkerSeverity; value: number }[] = [
  { severity: "normal", value: 3.4 },
  { severity: "mild", value: 4.62 },
  { severity: "moderate", value: 5.1 },
  { severity: "severe", value: 5.8 },
  { severity: "extreme", value: 6.9 },
]

export function MarkerRangeChartSeverities() {
  return (
    <div className="flex w-full max-w-[342px] flex-col gap-6">
      {results.map((r) => (
        <MarkerRangeChart key={r.severity} severity={r.severity} value={r.value} />
      ))}
    </div>
  )
}
