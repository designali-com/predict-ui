import { MetricPage } from "./parts"

export const title = "Wearable: Sleep / REM sleep"

const DAYS = [1.52, 1.58, 1.72, 1.33, 2.1, 1.91, 1.4, 1.3, 2.03, 1.61, 2.08, 1.98, 1.71, 1.74]

// Figma 903:19419: REM sleep on desktop, 1.8 h in the usual range, a 14-day line over the usual-range band, and low 1.3 / average 1.7 / high 2.1.
export default function WearableSleepRemSleep() {
  return <MetricPage title="REM sleep" value="1.8" unit="h" values={DAYS} stats={["1.3", "1.7", "2.1"]} />
}
