"use client"

import { QualityChip, type QualityChipKind } from "@workspace/ui/predict/health/quality-chip"

const kinds: QualityChipKind[] = [
  "no_source",
  "stale_sync",
  "gap",
  "device_switch",
  "immature_baseline",
  "sparse",
  "conflict",
  "clean",
]

export function QualityChipDemo() {
  return (
    <div className="flex max-w-xl flex-wrap gap-2">
      {kinds.map((kind) => (
        <QualityChip key={kind} kind={kind} />
      ))}
    </div>
  )
}
