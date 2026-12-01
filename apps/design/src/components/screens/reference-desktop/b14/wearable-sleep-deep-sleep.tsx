import { MetricPage } from "./parts"

export const title = "Wearable: Sleep / Deep sleep"

const DAYS = [1.01, 1, 1.45, 1.3, 1.08, 1.02, 1.69, 1.09, 1.53, 1.6, 1.04, 1.7, 1.33, 1.01]

// Figma 903:19354: deep sleep on desktop, 1.4 h in the usual range, a 14-day line over the usual-range band, and low 1.0 / average 1.3 / high 1.7.
export default function WearableSleepDeepSleep() {
  return <MetricPage title="Deep sleep" value="1.4" unit="h" values={DAYS} stats={["1.0", "1.3", "1.7"]} />
}
