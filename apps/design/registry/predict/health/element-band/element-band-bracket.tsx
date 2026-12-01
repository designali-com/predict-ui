"use client"

import { ElementBand } from "@workspace/ui/predict/health/element-band"

export function ElementBandBracket() {
  return (
    <div className="w-full max-w-[342px]">
      <ElementBand maturity="bracket" />
    </div>
  )
}
