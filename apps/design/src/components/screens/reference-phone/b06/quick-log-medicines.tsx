import { Pill } from "lucide-react"
import { ListGroup, ListRow } from "@workspace/ui/predict/app/list-row"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"
import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { FlowNote, FlowPage } from "./parts"

export const title = "Quick log / Medicines"

// Figma 903:5309: Medicines, Today. Vitamin D taken, Metformin due at 8:00 pm,
// Predict + taken, the placeholder note and Add medicine.

const MEDICINES = [
  { name: "Vitamin D", status: "Taken" },
  { name: "Metformin", status: "8:00 pm" },
  { name: "Predict +", status: "Taken" },
]

export default function QuickLogMedicines() {
  return (
    <FlowPage title="Medicines" lead="Today">
      <SurfaceCard tone="lavender" radius="lg" padding="none" className="w-full p-2">
        <ListGroup divided className="divide-[#dadada] dark:divide-white/10">
          {MEDICINES.map((medicine) => (
            <ListRow
              key={medicine.name}
              leading={
                <IconTile className="bg-transparent">
                  <Pill strokeWidth={1.75} />
                </IconTile>
              }
              title={medicine.name}
              meta={medicine.status}
              className="hover:bg-white/40 dark:hover:bg-white/5"
            />
          ))}
        </ListGroup>
      </SurfaceCard>
      <FlowNote radius="lg" glow>
        Placeholder content for design review. Values are examples.
      </FlowNote>
      <PredictButton block>Add medicine</PredictButton>
    </FlowPage>
  )
}
