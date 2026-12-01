"use client"

import * as React from "react"

import { RangeControl } from "@workspace/ui/predict/health/range-control"
import { SleepWeek } from "@workspace/ui/predict/health/sleep-week"

export function SleepWeekWhenYouSlept() {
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
      <SleepWeek range={range} form="when-you-slept" />
    </div>
  )
}
