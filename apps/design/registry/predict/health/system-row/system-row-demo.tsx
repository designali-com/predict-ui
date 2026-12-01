"use client"

import { SystemRow } from "@workspace/ui/predict/health/system-row"

export function SystemRowDemo() {
  return (
    <div className="flex w-full max-w-[342px] flex-col">
      <SystemRow state="in-range" />
      <SystemRow state="watch" />
      <SystemRow state="not-measured" />
    </div>
  )
}
