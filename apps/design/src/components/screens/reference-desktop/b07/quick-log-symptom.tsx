import { SurfaceCard } from "@workspace/ui/predict/app/surface-card"

import { DesktopPage, GoodToKnow, SwitchRow } from "../b01/parts"
import { PrimaryAction } from "./parts"

export const title = "Quick log / Symptom"

const SYMPTOMS = [
  { label: "Headache", on: false },
  { label: "Nausea", on: true },
  { label: "Tiredness", on: true },
  { label: "Cramps", on: false },
]

// Figma 903:14962: desktop symptom log, four switch rows (Nausea and Tiredness on), Save, and a Good to know card.
export default function QuickLogSymptom() {
  return (
    <DesktopPage title="Any symptoms?" lead="Switch on what applies." aside={<GoodToKnow />}>
      <SurfaceCard tone="lavender" padding="none" className="w-full divide-y divide-border p-2">
        {SYMPTOMS.map((symptom) => (
          <SwitchRow key={symptom.label} label={symptom.label} defaultChecked={symptom.on} />
        ))}
      </SurfaceCard>
      <div className="flex gap-3">
        <PrimaryAction>Save</PrimaryAction>
      </div>
    </DesktopPage>
  )
}
