import { MetricPage } from "./parts"

export const title = "Wearable: Heart / Hourly heart rate (mean, min, max)"

const VALUES = [76.6, 54, 95.4, 96.6, 94.1, 95.4, 59, 100.4, 119.8, 121.1, 102.9, 128, 115.5, 114.2]

// Figma 903:18194: hourly heart rate on desktop, 72 bpm in the usual range, a 14-day line and low 54 / average 72 / high 128.
export default function WearableHeartHourlyHeartRateMeanMinMax() {
  return <MetricPage title="Hourly heart rate" value="72" unit="bpm" values={VALUES} stats={["54", "72", "128"]} />
}
