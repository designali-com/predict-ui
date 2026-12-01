"use client"

import { AppChip } from "@workspace/ui/predict/app/indicators"

export function IndicatorsChip() {
  return (
    <div className="flex flex-col items-center gap-4 font-app">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <AppChip>From Today: daily brief</AppChip>
        <AppChip tone="outline">Example</AppChip>
        <AppChip tone="brand">New</AppChip>
        <AppChip tone="warning">Needs review</AppChip>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <AppChip size="sm">In range</AppChip>
        <AppChip size="sm" tone="warning">Low</AppChip>
      </div>
    </div>
  )
}
