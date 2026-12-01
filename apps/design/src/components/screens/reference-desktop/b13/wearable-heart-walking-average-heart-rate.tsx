import { MetricPage } from "./parts"

export const title = "Wearable: Heart / Walking average heart rate"

const VALUES = [99.9, 101.9, 94.9, 91.3, 93.2, 94.3, 102.5, 90, 90.8, 101.2, 92.1, 104, 94.5, 102.1]

// Figma 903:18129: walking average heart rate on desktop, 96 bpm in the usual range, a 14-day line and low 90 / average 96 / high 104.
export default function WearableHeartWalkingAverageHeartRate() {
  return <MetricPage title="Walking average" value="96" unit="bpm" values={VALUES} stats={["90", "96", "104"]} />
}
