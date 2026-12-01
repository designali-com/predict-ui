"use client"

import { DropletIcon } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard, SplitLayout } from "./parts"

export const title = "Twin / All markers"

const MARKERS = [
  { name: "Vitamin D", value: "31 ng/mL" },
  { name: "Ferritin", value: "88 ng/mL" },
  { name: "HbA1c", value: "5.3 %" },
  { name: "TSH", value: "2.1 mIU/L" },
  { name: "Creatinine", value: "0.9 mg/dL" },
]

// Figma 903:11385: all blood markers on desktop. One row per marker with its latest value, and a note.
export default function TwinAllMarkers() {
  return (
    <DesktopPage>
      <SplitLayout
        title="All markers"
        lead="24 markers"
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <RowsCard
          label="Markers"
          rows={MARKERS.map((marker) => ({
            icon: <DropletIcon />,
            title: marker.name,
            meta: marker.value,
          }))}
        />
      </SplitLayout>
    </DesktopPage>
  )
}
