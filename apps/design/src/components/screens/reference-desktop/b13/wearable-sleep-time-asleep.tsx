import { MetricPage } from "./parts"

export const title = "Wearable: Sleep / Time asleep"

const VALUES = [6.75, 6.1, 7.2, 7.7, 6.43, 7.23, 6.13, 6.98, 6.67, 6.48, 7.49, 7.71, 7.8, 6.34]

// Figma 903:19225: time asleep on desktop, 7.2 h in the usual range, a 14-day line and low 6.1 / average 7.0 / high 7.8.
export default function WearableSleepTimeAsleep() {
  return <MetricPage title="Time asleep" value="7.2" unit="h" values={VALUES} stats={["6.1", "7.0", "7.8"]} />
}
