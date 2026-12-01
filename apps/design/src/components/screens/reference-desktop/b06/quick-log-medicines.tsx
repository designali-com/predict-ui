import { Pill } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DesktopShell, ListCard, PageHeading, TwoColumn } from "./parts"

export const title = "Quick log / Medicines"

// Figma 903:14665: today's medicines (taken or due) and an Add medicine action.
export default function QuickLogMedicines() {
  return (
    <DesktopShell>
      <PageHeading title="Medicines" lead="Today" />
      <TwoColumn>
        <ListCard
          items={[
            { icon: <Pill />, title: "Vitamin D", meta: "Taken" },
            { icon: <Pill />, title: "Metformin", meta: "8:00 pm" },
            { icon: <Pill />, title: "Predict +", meta: "Taken" },
          ]}
        />
        <PredictButton>Add medicine</PredictButton>
      </TwoColumn>
    </DesktopShell>
  )
}
