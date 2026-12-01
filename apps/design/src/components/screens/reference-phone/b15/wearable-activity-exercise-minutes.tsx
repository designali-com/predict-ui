import { MetricDetail } from "./parts"

export const title = "Wearable: Activity / Exercise minutes"

// Figma 903:7934: Exercise minutes detail. 34 min, in your usual range, the 14-day line, Low / Average / High and "Good to know".

export default function WearableActivityExerciseMinutes() {
  return (
    <MetricDetail
      title="Exercise minutes"
      value="34"
      unit="min"
      points={[66, 40.2, 85.3, 112, 44.8, 8, 56.8, 80.7, 24.6, 63.2, 62.3, 32.8, 24.6, 53.1]}
      low="10"
      average="30"
      high="60"
    />
  )
}
