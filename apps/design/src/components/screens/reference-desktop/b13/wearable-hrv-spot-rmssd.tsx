import { MetricPage } from "./parts"

export const title = "Wearable: HRV / Spot RMSSD"

const VALUES = [40.8, 59.8, 32, 55.6, 40.4, 48, 32, 36.4, 36.9, 39.1, 40.6, 49, 60, 35.4]

// Figma 903:18464: spot RMSSD on desktop, 44 ms in the usual range, a 14-day line and low 32 / average 44 / high 60.
export default function WearableHrvSpotRmssd() {
  return <MetricPage title="Spot RMSSD" value="44" unit="ms" values={VALUES} stats={["32", "44", "60"]} />
}
