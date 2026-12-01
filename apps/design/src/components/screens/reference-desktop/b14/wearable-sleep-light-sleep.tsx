import { MetricPage } from "./parts"

export const title = "Wearable: Sleep / Light sleep"

const DAYS = [4.15, 4.1, 3.21, 4.34, 4.38, 3.21, 3.05, 4.25, 4.4, 3, 4.22, 4.1, 3.74, 4.03]

// Figma 903:19484: light sleep on desktop, 3.7 h in the usual range, a 14-day line over the usual-range band, and low 3.0 / average 3.6 / high 4.4.
export default function WearableSleepLightSleep() {
  return <MetricPage title="Light sleep" value="3.7" unit="h" values={DAYS} stats={["3.0", "3.6", "4.4"]} />
}
