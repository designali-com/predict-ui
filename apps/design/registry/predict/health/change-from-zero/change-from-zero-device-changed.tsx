"use client"

import { ChangeFromZero } from "@workspace/ui/predict/health/change-from-zero"

export function ChangeFromZeroDeviceChanged() {
  return (
    <div className="w-full max-w-[342px]">
      <ChangeFromZero range={7} fill="device-changed" />
    </div>
  )
}
