import { MetricPage } from "./parts"

export const title = "Wearable: HRV / Overnight RMSSD"

const VALUES = [44.7, 58.7, 40, 60.9, 59.1, 59.7, 47.8, 62.1, 64, 48.6, 57.2, 62.8, 55.8, 63.6]

// Figma 903:18399: overnight RMSSD on desktop, 52 ms in the usual range, a 14-day line and low 40 / average 52 / high 64.
export default function WearableHrvOvernightRmssd() {
  return <MetricPage title="Overnight RMSSD" value="52" unit="ms" values={VALUES} stats={["40", "52", "64"]} />
}
