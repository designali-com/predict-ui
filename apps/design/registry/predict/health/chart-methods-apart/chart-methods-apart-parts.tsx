"use client"

import { ChartMethodsApart } from "@workspace/ui/predict/health/chart-methods-apart"

export function ChartMethodsApartParts() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartMethodsApart form="parts" fill="learning" />
    </div>
  )
}
