"use client"

import * as React from "react"

import { RangeControl } from "@workspace/ui/predict/health/range-control"
import { DayTotals } from "@workspace/ui/predict/health/day-totals"

export function DayTotalsDemo() {
  const [range, setRange] = React.useState<7 | 30 | 90>(7)
  const [picked, setPicked] = React.useState<number | null>(null)
  return (
    <div className="flex w-full max-w-[342px] flex-col gap-6">
      <RangeControl
        selected={range}
        onSelectedChange={(value) => {
          if (value !== "day") setRange(value)
          setPicked(null)
        }}
        aria-label="Chart range"
      />
      <DayTotals range={range} onDaySelect={setPicked} />
      <p className="font-app text-[13px] text-subtle" aria-live="polite">
        {picked === null
          ? "Tap a day to open its hours."
          : `Opened slot ${picked + 1} of ${range === 90 ? 13 : range}.`}
      </p>
    </div>
  )
}
