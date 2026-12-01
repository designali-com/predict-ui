"use client"

import { TodayTile, type TodayTileForm } from "@workspace/ui/predict/health/today-tile"

const forms: TodayTileForm[] = ["nights", "spot", "sleep", "totals", "estimate", "pair", "trend", "change"]

export function TodayTileFilled() {
  return (
    <div className="grid w-full max-w-[372px] grid-cols-2 justify-items-center gap-3">
      {forms.map((form) => (
        <TodayTile key={form} form={form} state="filled" />
      ))}
    </div>
  )
}
