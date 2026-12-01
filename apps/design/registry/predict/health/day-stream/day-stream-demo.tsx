"use client"

import * as React from "react"

import { RangeControl } from "@workspace/ui/predict/health/range-control"
import { DayStream } from "@workspace/ui/predict/health/day-stream"

export function DayStreamDemo() {
  const [range, setRange] = React.useState<"day" | 7 | 30>("day")
  return (
    <div className="flex w-full max-w-[342px] flex-col gap-6">
      <RangeControl
        day
        selected={range}
        onSelectedChange={(value) => {
          if (value !== 90) setRange(value)
        }}
        aria-label="Chart range"
      />
      <DayStream range={range} workout="07:10" />
    </div>
  )
}
