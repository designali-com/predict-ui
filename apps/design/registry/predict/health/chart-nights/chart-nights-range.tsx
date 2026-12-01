"use client"

import * as React from "react"

import { ChartNights } from "@workspace/ui/predict/health/chart-nights"
import { RangeControl } from "@workspace/ui/predict/health/range-control"

export function ChartNightsRange() {
  const [range, setRange] = React.useState<7 | 30 | 90>(7)
  return (
    <div className="flex w-[342px] flex-col gap-4">
      <RangeControl
        selected={range}
        onSelectedChange={(value) => value !== "day" && setRange(value)}
        aria-label="Chart range"
      />
      <ChartNights range={range} fill="solid-band" />
    </div>
  )
}
