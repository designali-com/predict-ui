import { MetricPage } from "./parts"

export const title = "Wearable: Sleep / Awake time"

const DAYS = [37, 27, 39, 20, 23, 26, 22, 10, 40, 30, 11, 22, 33, 20]

// Figma 903:19549: awake time on desktop, 20 min in the usual range, a 14-day line over the usual-range band, and low 10 / average 22 / high 40.
export default function WearableSleepAwakeTime() {
  return <MetricPage title="Awake time" value="20" unit="min" values={DAYS} stats={["10", "22", "40"]} />
}
