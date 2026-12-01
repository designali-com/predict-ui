"use client"

import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { AppChip } from "@workspace/ui/predict/app/indicators"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

export function ListRowStatic() {
  return (
    <SurfaceCard tone="white" className="w-[370px] max-w-full font-app" padding="sm">
      <ListGroup divided>
        <ListRow static dense title="Haemoglobin" value="14.2" unit="g/dL" />
        <ListRow static dense title="Vitamin D" value="18" unit="ng/mL" trailing={<AppChip size="sm" tone="warning">Low</AppChip>} />
        <ListRow static dense title="LDL cholesterol" value="96" unit="mg/dL" />
      </ListGroup>
    </SurfaceCard>
  )
}
