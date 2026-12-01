import { ReadingPage } from "./parts"

export const title = "Wearable: Heart / Resting heart rate"

// Figma 903:6857: Resting heart rate, 58 bpm in your usual range, the last 14
// days as a line, then Low 55, Average 58, High 62.
export default function WearableHeartRestingHeartRate() {
  return (
    <ReadingPage
      title="Resting heart rate"
      value="58"
      unit="bpm"
      points={[58.7, 60.4, 97.8, 43.6, 8, 62.2, 72, 17.8, 29.3, 49.8, 89.8, 96, 112, 62.2]}
      low="55"
      average="58"
      high="62"
    />
  )
}
