import { MetricPage } from "./parts"

export const title = "Wearable: Sleep / Sleep efficiency"

const DAYS = [91, 86.8, 94.2, 91.6, 93.3, 95, 86.9, 86.8, 91.9, 90.5, 87.8, 92, 85, 92.7]

// Figma 903:19614: sleep efficiency on desktop, 91 % in the usual range, a 14-day line over the usual-range band, and low 85 / average 90 / high 95.
export default function WearableSleepSleepEfficiency() {
  return <MetricPage title="Sleep efficiency" value="91" unit="%" values={DAYS} stats={["85", "90", "95"]} />
}
