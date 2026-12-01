"use client"

import { ElementDot } from "@workspace/ui/predict/health/element-dot"

export function ElementDotOffScale() {
  return (
    <div className="flex items-center gap-8">
      <ElementDot kind="off-scale" value="88%" aria-label="88%, below the chart's scale, Tue 24 Nov" />
      <ElementDot kind="off-scale-above" value="104 bpm" aria-label="104 bpm, above the chart's scale, Wed 25 Nov" />
    </div>
  )
}
