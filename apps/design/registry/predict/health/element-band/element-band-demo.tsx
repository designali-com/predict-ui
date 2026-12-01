"use client"

import { ElementBand } from "@workspace/ui/predict/health/element-band"

export function ElementBandDemo() {
  return (
    <div className="w-full max-w-[342px]">
      <ElementBand maturity="solid" aria-label="Your usual: 55 to 62 bpm, from your last 30 nights on Apple Watch" />
    </div>
  )
}
