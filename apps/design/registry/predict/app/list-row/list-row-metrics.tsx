"use client"

import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

export function ListRowMetrics() {
  return (
    <SurfaceCard className="w-[370px] max-w-full font-app" padding="sm">
      <ListGroup divided>
        <ListRow title="Resting heart rate" value="58" unit="bpm" />
        <ListRow title="Heart rate variability" value="46" unit="ms" />
        <ListRow
          title="Blood pressure"
          description="Last week"
          value="118/76"
          unit="mmHg"
          valueClassName="text-lg"
          unitClassName="text-[13px]"
        />
      </ListGroup>
    </SurfaceCard>
  )
}
