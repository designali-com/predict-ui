import * as React from "react"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { StatTile } from "../b01/parts"

// Shared parts of the "Reference layouts > Desktop views" frames, batch b10.
// The page chrome, ring, rows, fields and tiles come from b01; the action row, the
// centred notice page and the 14-day trend card from b08 (both read-only). This file
// adds the lavender fact card (a 17px title over a grey line).

export { StatTile }
export {
  DesktopPage,
  GoodToKnow,
  RingCard,
  RowsCard,
  TintField,
} from "../b01/parts"
export { Actions, NoticePage, TrendCard } from "../b08/parts"

/** A lavender card with a 17px title and a 14px grey line ("24 markers / 21 in range"). */
export function FactCard({ title, text }: { title: React.ReactNode; text: React.ReactNode }) {
  return (
    <SurfaceCard tone="lavender" className="w-full gap-1 p-[18px]">
      <p className="text-[17px] leading-none font-medium text-foreground">{title}</p>
      <p className="text-sm leading-5 text-subtle">{text}</p>
    </SurfaceCard>
  )
}

/** The three small tinted tiles above "Good to know". */
export function StatTiles({ stats }: { stats: { label: string; value: string }[] }) {
  return (
    <div className="flex w-full gap-2.5">
      {stats.map((stat) => (
        <StatTile key={stat.label} label={stat.label} value={stat.value} />
      ))}
    </div>
  )
}
