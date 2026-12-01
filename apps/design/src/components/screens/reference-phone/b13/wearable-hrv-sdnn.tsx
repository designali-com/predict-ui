import { MetricPage } from "./parts"

export const title = "Wearable: HRV / SDNN"

// Figma 903:7007: SDNN, 48 ms, in your usual range. A line of the last 14 days, then Low 38, Average 48, High 58.

const POINTS = [51.9, 24.6, 112, 15, 36, 36, 101.5, 75.3, 105, 8, 63.9, 45.6, 38.6, 46.5]

export default function WearableHrvSdnn() {
  return (
    <MetricPage
      title="SDNN"
      value="48"
      unit="ms"
      points={POINTS}
      chartLabel="SDNN over the last 14 days, ending at the latest reading."
      low="38"
      average="48"
      high="58"
    />
  )
}
