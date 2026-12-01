"use client"

import { SystemRow } from "@workspace/ui/predict/health/system-row"

export function SystemRowNotMeasuredDemo() {
  return (
    <div className="w-full max-w-[342px]">
      <SystemRow state="not-measured" />
    </div>
  )
}
