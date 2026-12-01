import { MetricPage } from "./parts"

export const title = "Wearable: HRV / Overnight RMSSD"

// Figma 903:7042: Overnight RMSSD, 52 ms, in your usual range. A line of the last 14 days, then Low 40, Average 52, High 64.

const POINTS = [91.6, 31.1, 112, 21.3, 29.3, 26.7, 78.2, 16, 8, 74.7, 37.3, 13.3, 43.6, 9.8]

export default function WearableHrvOvernightRmssd() {
  return (
    <MetricPage
      title="Overnight RMSSD"
      value="52"
      unit="ms"
      points={POINTS}
      chartLabel="Overnight RMSSD over the last 14 days, ending at the latest reading."
      low="40"
      average="52"
      high="64"
    />
  )
}
