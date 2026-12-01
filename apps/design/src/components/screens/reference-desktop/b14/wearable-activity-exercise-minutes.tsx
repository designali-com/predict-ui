import { MetricPage } from "./parts"

export const title = "Wearable: Activity / Exercise minutes"

const DAYS = [32, 45, 23, 10, 42, 60, 37, 25, 52, 33, 34, 48, 52, 38]

// Figma 903:20012: exercise minutes on desktop, 34 min in the usual range, a 14-day line over the usual-range band, and low 10 / average 30 / high 60.
export default function WearableActivityExerciseMinutes() {
  return <MetricPage title="Exercise minutes" value="34" unit="min" values={DAYS} stats={["10", "30", "60"]} />
}
