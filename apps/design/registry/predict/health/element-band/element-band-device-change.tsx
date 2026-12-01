"use client"

import { ElementBand } from "@workspace/ui/predict/health/element-band"

export function ElementBandDeviceChange() {
  return (
    <div className="w-full max-w-[342px]">
      <ElementBand maturity="device-change" deviceLabel="New watch" />
    </div>
  )
}
