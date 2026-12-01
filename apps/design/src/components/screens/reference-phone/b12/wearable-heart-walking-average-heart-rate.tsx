import { ReadingPage } from "./parts"

export const title = "Wearable: Heart / Walking average heart rate"

// Figma 903:6892: Walking average heart rate, 96 bpm in your usual range, the
// last 14 days as a line, then Low 90, Average 96, High 104.
export default function WearableHeartWalkingAverageHeartRate() {
  return (
    <ReadingPage
      title="Walking average"
      value="96"
      unit="bpm"
      points={[38.7, 23.8, 75.4, 102.1, 88.2, 80.3, 18.9, 112, 106.1, 28.8, 96.2, 8, 78.3, 21.9]}
      low="90"
      average="96"
      high="104"
    />
  )
}
