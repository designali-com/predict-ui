"use client"

import { WearableTodayTile, type WearableTodayTileKind } from "@workspace/ui/predict/health/wearable-today-tile"

const tiles: WearableTodayTileKind[] = ["resting-heart-rate", "hrv", "steps", "blood-pressure", "glucose", "weight"]

export function WearableTodayTileAll() {
  return (
    <div className="grid w-full max-w-[364px] grid-cols-2 justify-items-center gap-3">
      {tiles.map((tile) => (
        <WearableTodayTile key={tile} tile={tile} />
      ))}
    </div>
  )
}
