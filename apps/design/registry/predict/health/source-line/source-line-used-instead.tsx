"use client"

import { SourceLine } from "@workspace/ui/predict/health/source-line"

export function SourceLineUsedInstead() {
  return (
    <SourceLine
      kind="used-instead"
      device="Apple Watch"
      otherDevice="Garmin"
      reason="Worn through the night more reliably"
    />
  )
}
