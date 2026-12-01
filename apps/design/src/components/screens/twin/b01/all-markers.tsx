import { Droplet } from "lucide-react"

import { IconTile, ListGroup, ListRow } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { CardHeader, OpenButton, TwinCard, TwinPage } from "./parts"

export const title = "All markers"

// Figma 1211:10531: the 24 markers of the report, above first (LDL), then
// waiting (ferritin, unit unclear), then the rest with their readings.

const MARKERS: { name: string; reading: string; flagged?: boolean }[] = [
  { name: "LDL", reading: "102, above", flagged: true },
  { name: "Ferritin", reading: "88, unit unclear", flagged: true },
  { name: "Vitamin D", reading: "31 ng/mL" },
  { name: "HDL", reading: "54 mg/dL" },
  { name: "Triglycerides", reading: "118 mg/dL" },
  { name: "HbA1c", reading: "5.3 %" },
  { name: "TSH", reading: "2.1 mIU/L" },
  { name: "Creatinine", reading: "0.9 mg/dL" },
]

const flaggedText = "font-medium text-brand dark:text-primary"

export default function AllMarkers() {
  return (
    <Screen>
      <TwinPage>
        <TwinCard className="gap-6">
          <CardHeader
            title="All markers"
            detail="24 markers. Above first, then waiting."
            icon={<OpenButton label="Open all markers" />}
          />
          <ListGroup className="gap-[3px]">
            {MARKERS.map((marker) => (
              <ListRow
                key={marker.name}
                leading={
                  <IconTile>
                    <Droplet className="fill-current" strokeWidth={1.5} />
                  </IconTile>
                }
                title={<span className={marker.flagged ? flaggedText : undefined}>{marker.name}</span>}
                meta={<span className={marker.flagged ? flaggedText : undefined}>{marker.reading}</span>}
              />
            ))}
          </ListGroup>
        </TwinCard>
      </TwinPage>
    </Screen>
  )
}
