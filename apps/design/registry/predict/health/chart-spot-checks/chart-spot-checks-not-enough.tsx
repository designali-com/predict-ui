"use client"

import { ChartSpotChecks } from "@workspace/ui/predict/health/chart-spot-checks"

export function ChartSpotChecksNotEnough() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartSpotChecks form="place-lines" range={7} fill="not-enough" />
    </div>
  )
}
