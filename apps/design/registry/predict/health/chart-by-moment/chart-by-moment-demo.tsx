"use client"

import * as React from "react"

import { ChartByMoment } from "@workspace/ui/predict/health/chart-by-moment"
import { RangeControl, type RangeValue } from "@workspace/ui/predict/health/range-control"

export function ChartByMomentDemo() {
  const [range, setRange] = React.useState<RangeValue>(7)
  const days = range === "day" ? 7 : range
  return (
    <div className="flex w-full max-w-[342px] flex-col gap-6">
      <RangeControl selected={range} onSelectedChange={setRange} aria-label="Range" />
      <ChartByMoment range={days} />
    </div>
  )
}
