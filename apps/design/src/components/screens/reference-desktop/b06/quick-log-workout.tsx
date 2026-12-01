import { AppField, AppFieldLabel, AppInput } from "@workspace/ui/predict/app/app-field"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DesktopShell, PageHeading, TwoColumn } from "./parts"

export const title = "Quick log / Workout"

// Figma 903:14795: workout form (type, length, effort) with a Save workout action.
const fields = [
  { label: "Type", value: "Strength" },
  { label: "Length", value: "45 min" },
  { label: "Effort", value: "Medium" },
]

export default function QuickLogWorkout() {
  return (
    <DesktopShell>
      <PageHeading title="Log a workout" lead="Add what you did." />
      <TwoColumn>
        {fields.map((field) => (
          <AppField key={field.label}>
            <AppFieldLabel className="ps-0">{field.label}</AppFieldLabel>
            <AppInput
              defaultValue={field.value}
              className="h-auto rounded-[16px] border-border bg-tint p-4 text-base text-subtle"
            />
          </AppField>
        ))}
        <PredictButton>Save workout</PredictButton>
      </TwoColumn>
    </DesktopShell>
  )
}
