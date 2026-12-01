import { AppField, AppFieldLabel, AppInput, PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, MeasuresPage } from "./parts"

export const title = "Add blood pressure reading"

// Figma 915:5898: Add blood pressure by hand. Systolic 120, Diastolic 80, Time
// Now, a Good to know note and Save reading.

const FIELDS = [
  { label: "Systolic", value: "120", inputMode: "numeric" as const },
  { label: "Diastolic", value: "80", inputMode: "numeric" as const },
  { label: "Time", value: "Now", inputMode: undefined },
]

export default function AddBloodPressureReading() {
  return (
    <MeasuresPage title="Add blood pressure" lead="Add a reading by hand.">
      {FIELDS.map((field) => (
        <AppField key={field.label} className="gap-1.5">
          <AppFieldLabel className="ps-0 text-[13px] text-subtle">{field.label}</AppFieldLabel>
          <AppInput
            defaultValue={field.value}
            inputMode={field.inputMode}
            className="h-[52px] rounded-[16px] border-[#dadada] bg-tint px-4 text-base text-subtle dark:border-white/15 dark:bg-white/8"
          />
        </AppField>
      ))}
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Save reading</PredictButton>
    </MeasuresPage>
  )
}
