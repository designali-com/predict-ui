import { ReadingPage } from "./parts"

export const title = "Wearable: Glucose / General glucose"

// Figma 903:8145: General glucose, 96 mg/dL in your usual range, the last 14
// readings as a line, then Low 82, Average 96, High 118.
export default function WearableGlucoseGeneralGlucose() {
  return (
    <ReadingPage
      title="General glucose"
      value="96"
      unit="mg/dL"
      points={[84.8, 64.4, 55.6, 27.4, 112, 89.6, 8, 79.9, 25.5, 17.7, 38.1, 39.1, 26.5, 105.2]}
      low="82"
      average="96"
      high="118"
    />
  )
}
