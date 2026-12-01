"use client"

import { SourceLine } from "@workspace/ui/predict/health/source-line"

export function SourceLineNotSynced() {
  return <SourceLine kind="not-synced" device="Apple Watch" since="Wed 4 Nov" />
}
