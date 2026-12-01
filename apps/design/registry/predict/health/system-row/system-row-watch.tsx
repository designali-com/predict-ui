"use client"

import { SystemRow } from "@workspace/ui/predict/health/system-row"

export function SystemRowWatchDemo() {
  return (
    <div className="w-full max-w-[342px]">
      <SystemRow state="watch" name="Liver" detail="ALT and GGT outside the lab range" />
    </div>
  )
}
