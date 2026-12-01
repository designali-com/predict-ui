"use client"

import { RangeControl } from "@workspace/ui/predict/health/range-control"

export function RangeControlDay() {
  return <RangeControl day defaultSelected={7} aria-label="Heart rate range" />
}
