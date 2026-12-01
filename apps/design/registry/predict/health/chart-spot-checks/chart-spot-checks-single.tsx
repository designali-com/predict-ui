"use client"

import { ChartSpotChecks } from "@workspace/ui/predict/health/chart-spot-checks"

export function ChartSpotChecksSingle() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartSpotChecks form="single-checks" range={30} />
    </div>
  )
}
