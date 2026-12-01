"use client"

import { WearableTodayTile } from "@workspace/ui/predict/health/wearable-today-tile"

export function WearableTodayTileStates() {
  return (
    <div className="grid w-full max-w-[364px] grid-cols-2 justify-items-center gap-3">
      <WearableTodayTile tile="still-learning" nightsSoFar={6} />
      <WearableTodayTile tile="no-reading" />
    </div>
  )
}
