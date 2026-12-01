"use client"

import * as React from "react"

import { RangeControl } from "@workspace/ui/predict/health/range-control"
import { ChangeFromZero } from "@workspace/ui/predict/health/change-from-zero"

export function ChangeFromZeroDemo() {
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
      <ChangeFromZero range={range} />
    </div>
  )
}
