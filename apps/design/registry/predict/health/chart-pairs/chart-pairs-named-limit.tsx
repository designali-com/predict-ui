"use client"

import { ChartPairs } from "@workspace/ui/predict/health/chart-pairs"

export function ChartPairsNamedLimit() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartPairs range={30} fill="named-limit" />
    </div>
  )
}
