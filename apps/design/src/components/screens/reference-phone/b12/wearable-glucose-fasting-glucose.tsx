import { ReadingPage } from "./parts"

export const title = "Wearable: Glucose / Fasting glucose"

// Figma 903:8230: Fasting glucose, 92 mg/dL in your usual range, the last 14
// readings as a line, then Low 84, Average 91, High 99.
export default function WearableGlucoseFastingGlucose() {
  return (
    <ReadingPage
      title="Fasting glucose"
      value="92"
      unit="mg/dL"
      points={[8, 54.4, 88.8, 50.4, 12, 103.9, 103.9, 112, 84.7, 103.9, 97.9, 12, 16.1, 89.8]}
      low="84"
      average="91"
      high="99"
    />
  )
}
