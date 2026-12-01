"use client"

import { ChartMethodsApart } from "@workspace/ui/predict/health/chart-methods-apart"

export function ChartMethodsApartOneMethod() {
  return (
    <div className="w-full max-w-[342px]">
      <ChartMethodsApart form="total" fill="one-method" />
    </div>
  )
}
