import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, PLACEHOLDER_CONTENT, TintField, WhitePage } from "./parts"

export const title = "Wearable: Blood pressure / Add blood pressure reading"

// Figma 903:8074: a form to add a blood pressure reading by hand (systolic, diastolic, time) and "Save reading".
export default function WearableBloodPressureAddBloodPressureReading() {
  return (
    <WhitePage title="Add blood pressure" lead="Add a reading by hand.">
      <TintField label="Systolic" defaultValue="120" inputMode="numeric" />
      <TintField label="Diastolic" defaultValue="80" inputMode="numeric" />
      <TintField label="Time" defaultValue="Now" />
      <GoodToKnow>{PLACEHOLDER_CONTENT}</GoodToKnow>
      <PredictButton block>Save reading</PredictButton>
    </WhitePage>
  )
}
