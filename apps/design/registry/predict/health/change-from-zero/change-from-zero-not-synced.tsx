"use client"

import { ChangeFromZero } from "@workspace/ui/predict/health/change-from-zero"

export function ChangeFromZeroNotSynced() {
  return (
    <div className="w-full max-w-[342px]">
      <ChangeFromZero range={30} fill="not-synced" />
    </div>
  )
}
