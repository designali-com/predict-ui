"use client"

import * as React from "react"

import { RangeControl, type RangeValue } from "@workspace/ui/predict/health/range-control"

export function RangeControlMenu() {
  const [range, setRange] = React.useState<RangeValue>(30)
  return <RangeControl fit="menu" selected={range} onSelectedChange={setRange} aria-label="Chart range" />
}
