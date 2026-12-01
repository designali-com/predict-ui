"use client"

import { RangeControl } from "@workspace/ui/predict/health/range-control"

export function RangeControlMenuOpen() {
  return <RangeControl fit="menu-open" defaultSelected={7} aria-label="Chart range" />
}
