"use client"

import * as React from "react"

import { RangeControl } from "@workspace/ui/predict/health/range-control"
import { NightsStacked } from "@workspace/ui/predict/health/nights-stacked"

export function NightsStackedDemo() {
  const [range, setRange] = React.useState<7 | 30 | 90>(7)
  return (
    <div className="flex w-full max-w-[342px] flex-col gap-6">
      <RangeControl
        selected={range}
        onSelectedChange={(value) => {
          if (value !== "day") setRange(value)
        }}
        aria-label="Chart range"
      />
      <NightsStacked range={range} />
    </div>
  )
}
