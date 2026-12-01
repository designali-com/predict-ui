import { MetricPage } from "./parts"

export const title = "Wearable: HRV / Spot RMSSD"

// Figma 903:7077: Spot RMSSD, 44 ms, in your usual range. A line of the last 14 days, then Low 32, Average 44, High 60.

const POINTS = [79.2, 8.9, 112, 24.4, 81, 52.7, 112, 95.6, 93.8, 85.5, 80.1, 49.1, 8, 99.2]

export default function WearableHrvSpotRmssd() {
  return (
    <MetricPage
      title="Spot RMSSD"
      value="44"
      unit="ms"
      points={POINTS}
      chartLabel="Spot RMSSD over the last 14 days, ending at the latest reading."
      low="32"
      average="44"
      high="60"
    />
  )
}
