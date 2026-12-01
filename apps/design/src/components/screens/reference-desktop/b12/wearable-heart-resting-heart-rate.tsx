import { MetricPage } from "./parts"

export const title = "Wearable: Heart / Resting heart rate"

// Figma 903:18064: resting heart rate 58 bpm, in your usual range, a 14-day line, and low 55 / average 58 / high 62.
const DAYS = [58.6, 58.5, 56, 59.6, 62, 58.4, 57.7, 61.3, 60.5, 59.2, 56.5, 56.1, 55, 58.4]

export default function WearableHeartRestingHeartRate() {
  return <MetricPage title="Resting heart rate" value="58" unit="bpm" values={DAYS} stats={["55", "58", "62"]} />
}
