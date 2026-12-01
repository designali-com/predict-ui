import { MetricPage } from "./parts"

export const title = "Wearable: HRV / SDNN"

// Figma 903:18334: SDNN 48 ms, in your usual range, a 14-day line, and low 38 / average 48 / high 58.
const DAYS = [49.5, 54.8, 38, 56.6, 52.5, 52.5, 40.2, 45.1, 39.4, 58, 47.3, 50.7, 52.1, 50.5]

export default function WearableHrvSdnn() {
  return <MetricPage title="SDNN" value="48" unit="ms" values={DAYS} stats={["38", "48", "58"]} />
}
