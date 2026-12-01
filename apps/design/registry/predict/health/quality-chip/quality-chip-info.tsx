"use client"

import { QualityChip } from "@workspace/ui/predict/health/quality-chip"

export function QualityChipInfo() {
  return (
    <div className="flex flex-wrap gap-2">
      <QualityChip kind="immature_baseline" />
      <QualityChip kind="device_switch" />
    </div>
  )
}
