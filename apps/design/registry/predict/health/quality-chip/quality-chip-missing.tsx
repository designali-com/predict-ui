"use client"

import { QualityChip } from "@workspace/ui/predict/health/quality-chip"

export function QualityChipMissing() {
  return (
    <div className="flex flex-wrap gap-2">
      <QualityChip kind="stale_sync">Not synced since 28 Nov</QualityChip>
      <QualityChip kind="gap">3 nights without a reading</QualityChip>
    </div>
  )
}
